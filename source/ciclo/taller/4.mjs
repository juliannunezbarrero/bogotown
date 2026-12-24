// Calle 85 con Carrera 7. Referencia visual de febrero de 2025.
const modelos = new Map([
  [422234051,{celda:'-2_4',tipo:'esquinasP50Calle85',soloCerca:true}],
  [1773436970,{celda:'-2_4',tipo:'esquinasP50Calle85',soloCerca:true}],
  [565204903,{celda:'-2_3',tipo:'esquinasP50Calle85',soloCerca:true}],
  [2068349099,{celda:'-1_4',tipo:'esquinasP50Calle85',soloCerca:true}],
  [1046160861,{celda:"-1_4",tipo:"esquinasP50Calle85",soloCerca:true}],
  [38824617,{celda:"-1_4",tipo:"esquinasP50Calle85",soloCerca:true}],
  [1488252832,{celda:"-1_4",tipo:"esquinasP50Calle85",soloCerca:true}],
  [79247351,{celda:"-1_4",tipo:"oficinasP49Calle85",soloCerca:true}],
  [1126395270,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [390767877,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [650612539,{celda:"-1_4",tipo:"frentesCarreraDiecinueveBP48",soloCerca:true}],
  [1791979744,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [810095084,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [645048886,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [35449388,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [1617136289,{celda:'-1_4',tipo:'frentesCarreraDiecinueveBP48',soloCerca:true}],
  [554358899,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [10344542,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [498598962,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [603961945,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [2133219365,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [1637734028,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],
  [2109849003,{celda:'-1_4',tipo:'frentesDiecinueveP46Calle85',soloCerca:true}],

  [888027265,{celda:'-1_3',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1636526641,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1458697873,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1560917300,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [932731439,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1494151763,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1295022818,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [1125530120,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.13,soloCerca:true}],
  [488565019,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.16,soloCerca:true}],
  [1986873995,{celda:'0_4',tipo:'frentesCarreraDieciocho85',paso:3.12,soloCerca:true}],
  [1244695220,{celda:'-1_4',tipo:'frentesCarreraDieciocho85',paso:3.12,soloCerca:true}],
  [1143755213,{celda:'0_4',tipo:'costadosP42Calle85',paso:3.16,soloCerca:true}],
  [1452264494,{celda:'0_4',tipo:'costadosP42Calle85',paso:3.12,soloCerca:true}],
  [1024388269,{celda:'0_4',tipo:'costadosP42Calle85',paso:3.16,soloCerca:true}],
  [1456521900,{celda:'0_4',tipo:'frentesDieciséisAP41',paso:3.06,soloCerca:true}],
  [1602854379,{celda:'0_4',tipo:'frentesDieciséisAP41',paso:3.06,soloCerca:true}],
  [823029211,{celda:'0_4',tipo:'frentesDieciséisAP41',paso:3.06,soloCerca:true}],
  [87372613,{celda:'0_4',tipo:'frentesDieciséisAP41',paso:3.06,soloCerca:true}],
  [1959317113,{celda:'0_4',tipo:'frentesDieciséisP39',paso:3.04,soloCerca:true}],
  [915947569,{celda:'0_4',tipo:'frentesDieciséisP39',paso:3.04,soloCerca:true}],
  [959728085,{celda:'0_4',tipo:'frentesDieciséisP39',paso:3.04,soloCerca:true}],
  [1548708945,{celda:'0_4',tipo:'almiranteColon85',paso:3.19,soloCerca:true}],
  [1108869473,{celda:'0_4',tipo:'cremaQuinceP37',paso:3.02,soloCerca:true}],
  [1246535126,{celda:'0_4',tipo:'cremaQuinceP37',paso:3.02,soloCerca:true}],
  [103405909,{celda:'0_4',tipo:'cremaQuinceP37',paso:3.02,soloCerca:true}],
  [27779405,{celda:'0_4',tipo:'azulQuinceP37',paso:3.02,soloCerca:true}],
  [1855265906,{celda:'1_4',tipo:'preseaP35Calle85',paso:3.02,soloCerca:true}],
  [1601343818,{celda:'1_4',tipo:'kfcP35Calle85',paso:3.02,soloCerca:true}],
  [335603580, {celda:'1_4', tipo:'graficaVecinaGef85', paso:3.14, soloCerca:true}],
  [1411714277, {celda:'1_4', tipo:'gefCarreraTrece85', paso:3.14, soloCerca:true}],
  [1470883878, {celda:'1_4', tipo:'mariaDolores85', paso:3.14, soloCerca:true}],
  [1470385432, {celda:'5_4', tipo:'torre85', paso:3.14}],
  [449839619, {celda:'5_4', tipo:'vidrio', paso:3.14}],
  [249702951, {celda:'4_4', tipo:'gimnasio', paso:3.54}],
  [603697195, {celda:'4_4', tipo:'torreBeige', paso:3.54}],
  [423335668, {celda:'4_4', tipo:'vecinoLadrillo', paso:3.14, soloCerca:true}],
  [964971860, {celda:'4_4', tipo:'torreJardin', paso:3.14, soloCerca:true}],
  [462712695, {celda:'5_4', tipo:'prismaSur', paso:3.14, soloCerca:true}],
  [79988094, {celda:'4_4', tipo:'pabellon85', paso:3.48, soloCerca:true}],
  [406515507, {celda:'4_4', tipo:'blancoTras7A', paso:3.14, soloCerca:true}],
  [986589564, {celda:'4_4', tipo:'torreClaraCarrera8', paso:3.54, soloCerca:true}],
  [372328248, {celda:'4_4', tipo:'esquinaCurvaCarrera8', paso:3.14, soloCerca:true}],
  [651895622, {celda:'4_4', tipo:'torreMixtaCarrera8', paso:3.54, soloCerca:true}],
  [921762668, {celda:'4_4', tipo:'pabellonClaroCarrera8', paso:3.24, soloCerca:true}],
  [618861058, {celda:'4_4', tipo:'terrazaBajaCarrera8', paso:3.14, soloCerca:true}],
  [363344747, {celda:'4_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
  // 781422197 lo resuelve el modelo específico de Octava en los tres niveles.
  [576957518, {celda:'4_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
  [20840488, {celda:'4_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
  [340796989, {celda:'4_4', tipo:'residencialBlancoNovena', paso:3.14, soloCerca:true}],
  [165803735, {celda:'4_4', tipo:'concretoNovena', paso:3.14, soloCerca:true}],
  [1402076131, {celda:'1_3', tipo:'ladrilloAlNorteBBC', paso:3.14, soloCerca:true}],
  [287357529, {celda:'1_4', tipo:'bbvaPunto33Calle85', paso:3.12, soloCerca:true}],
  [335603580, {celda:'1_4', tipo:'ropaPunto33Calle85', paso:3.12, soloCerca:true}],
  [725114485, {celda:'1_4', tipo:'corralPunto33Calle85', paso:3.12, soloCerca:true}],
  [1888045639, {celda:'1_4', tipo:'bbcCarreraTrece85', paso:3.12, soloCerca:true}],
  [1564799341, {celda:'1_4', tipo:'tejaCarreraTrece85', paso:3.12, soloCerca:true}],
  [808998858, {celda:'1_4', tipo:'luchaCarreraTrece85', paso:3.12, soloCerca:true}],
  [1306316606, {celda:'1_4', tipo:'localesOficialCentral85', paso:3.12, soloCerca:true}],
  [1986798247, {celda:'1_4', tipo:'localCentralPunto85', paso:3.12, soloCerca:true}],
  [1987841262, {celda:'1_4', tipo:'localJuliaPunto85', paso:3.12, soloCerca:true}],
  [2012790216, {celda:'1_4', tipo:'chapaNumero41', paso:3.12, soloCerca:true}],
  [548906164, {celda:'1_4', tipo:'torreCyglo85', paso:3.12, soloCerca:true}],
  [924948369, {celda:'1_4', tipo:'contenedorFama85', paso:3.14, soloCerca:true}],
  [695350113, {celda:'2_4', tipo:'fachadasTrece85', paso:3.14, soloCerca:true}],
  [1349626577, {celda:'2_4', tipo:'fachadasTrece85', paso:3.14, soloCerca:true}],
  [548310358, {celda:'2_4', tipo:'fachadasTrece85', paso:3.14, soloCerca:true}],
  [1049931783, {celda:'2_4', tipo:'fachadasTrece85', paso:3.14, soloCerca:true}],
  [2112290056, {celda:'2_4', tipo:'fachadasTrece85', paso:3.14, soloCerca:true}],
  [876441722, {celda:'2_4', tipo:'costadosCarreraDoce85', paso:3.14, soloCerca:true}],
  [1161402127, {celda:'2_4', tipo:'costadosCarreraDoce85', paso:3.14, soloCerca:true}],
  [1339303166, {celda:'2_4', tipo:'panelesMetalCarreraDoce85', paso:3.14, soloCerca:true}],
  [1225927837, {celda:'2_4', tipo:'frenteBrandDoce85', paso:3.14, soloCerca:true}],
  [1755236200, {celda:'2_4', tipo:'frenteComercialHotelDoce85', paso:3.12, soloCerca:true}],
  [848846413, {celda:'2_4', tipo:'frenteComercialHotelDoce85', paso:3.12, soloCerca:true}],
  [2142357128, {celda:'2_4', tipo:'localesBarrioOnce85', paso:3.22, soloCerca:true}],
  [1150696574, {celda:'2_4', tipo:'localesBarrioOnce85', paso:3.22, soloCerca:true}],
  [1578034173, {celda:'2_4', tipo:'localesBarrioOnce85', paso:3.22, soloCerca:true}],
  [1152591483, {celda:'2_4', tipo:'localesBarrioOnce85', paso:3.22, soloCerca:true}],
  [1196884069, {celda:'2_4', tipo:'localesBarrioOnce85', paso:3.22, soloCerca:true}],
  [1848076248, {celda:'2_4', tipo:'obraBarrioOnce85', paso:3.13, soloCerca:true}],
  [474735141, {celda:'2_3', tipo:'residencialDecima85', paso:3.05, soloCerca:true}],
  [1811332593, {celda:'3_4', tipo:'notariaOeste85', paso:3.01, soloCerca:true}],
  [280138264, {celda:'2_4', tipo:'localPaseoOnce85', paso:3.24, soloCerca:true}],
  [1256861875, {celda:'2_4', tipo:'joerOeste85', paso:2.83, soloCerca:true}],
  [1380046758, {celda:'2_4', tipo:'casaAntiguaOeste85', paso:2.96, soloCerca:true}],
  [1973659130, {celda:'3_4', tipo:'anexoOeste85', paso:3.01, soloCerca:true}],
  [1197992373, {celda:'2_4', tipo:'miradorOeste85', paso:2.92, soloCerca:true}],
  [159196723, {celda:'2_4', tipo:'casaPiedraOeste85', paso:2.92, soloCerca:true}],
  [1232485392, {celda:'3_4', tipo:'oficinaOeste85', paso:3.19, soloCerca:true}],
  [915158017, {celda:'3_4', tipo:'casonaDecima85', paso:2.69, soloCerca:true}],
  [1972026121, {celda:'3_4', tipo:'casonaDecima85', paso:2.96, soloCerca:true}],
  [1375186979, {celda:'3_4', tipo:'residencialDecima85', paso:3.05, soloCerca:true}],
  [914351097, {celda:'3_4', tipo:'residencialDecima85', paso:3.05, soloCerca:true}],
  [926727378, {celda:'3_4', tipo:'residencialDecima85', paso:3.05, soloCerca:true}],
  [1849888958, {celda:'3_4', tipo:'residencialDecima85', paso:3.05, soloCerca:true}],
  [1241232416, {celda:'3_4', tipo:'balconesDelSurNovena', paso:3.14, soloCerca:true}],
  [1470430513, {celda:'3_4', tipo:'pastaioNovena85', paso:3.36, soloCerca:true}],
  [165874043, {celda:'3_4', tipo:'casaTerrazaNovena85', paso:3.10, soloCerca:true}],
  [2111121089, {celda:'3_4', tipo:'comercioRetiro85', paso:3.10, soloCerca:true}],
  [1834213326, {celda:'3_4', tipo:'balconesDelSurNovena', paso:3.14, soloCerca:true}],
  [1486057694, {celda:'3_4', tipo:'torreAzulNovena85', paso:3.05, soloCerca:true}],
  [748785404, {celda:'3_4', tipo:'concretoNovena', paso:3.14, soloCerca:true}],
  [1248647582, {celda:'3_4', tipo:'ladrilloBarrioNovena85', paso:3.14, soloCerca:true}],
  [1404848073, {celda:'3_4', tipo:'ladrilloBarrioNovena85', paso:3.14, soloCerca:true}],
  [1811098152, {celda:'3_4', tipo:'localNovena85', paso:4.12, soloCerca:true}],
  [1717419203, {celda:'3_4', tipo:'balconesDelSurNovena', paso:3.14, soloCerca:true}],
  [1205593362, {celda:'3_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
  [99389724, {celda:'3_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
  [1837102350, {celda:'3_4', tipo:'residencialSurCarrera8', paso:3.14, soloCerca:true}],
])
const ladrilloNovena85=0xbb8068
const originales = Symbol('fachadas85')
const letras = {
  B:['110','101','110','101','110'], O:['111','101','101','101','111'],
  D:['110','101','101','101','110'], Y:['101','101','010','010','010'],
  T:['111','010','010','010','010'], E:['111','100','110','100','111'],
  C:['111','100','100','100','111'], H:['101','101','111','101','101'],
  A:['010','101','111','101','101'], L:['100','100','100','100','111'],
  R:['110','101','110','101','101'], '8':['111','101','111','101','111'],
  '5':['111','100','111','001','111'],
  F:['111','100','110','100','100'], I:['111','010','010','010','111'],
  ' ':['000','000','000','000','000'],
}

const quicio85 = [1164.46,1168.53]
// En el sardinel el vado se recoge al oeste del árbol de 1167,6 / 871,4.
const boca85 = [1163.47,1166.70]
const bordeVado85 = x => 871.9+(x-1152)*1.1/26.7

function abrirVado85(bordes){
  return bordes.flatMap(r=>{
    const i=r.findIndex(([x,z],i)=>x===1178.7&&z===873&&r[i+1]?.[0]===1152&&r[i+1]?.[1]===871.9)
    if(i<0)return [r]
    return [[...r.slice(0,i+1),[boca85[1],bordeVado85(boca85[1])]],
      [[boca85[0],bordeVado85(boca85[0])],...r.slice(i+1)]]
  })
}

function vado85(b,n){
  if(!n)return
  const P=(s,t,altura)=>{
    const quicio=quicio85[0]+(quicio85[1]-quicio85[0])*s
    const boca=boca85[0]+(boca85[1]-boca85[0])*s
    const x=quicio+(boca-quicio)*t
    const z=863.09+(bordeVado85(x)-863.09)*t
    return [x,altura,z]
  }
  const h=t=>t<.45?.204:t<.71?.204+.104*(t-.45)/.26:
    t<.83?.308:.308-.106*(t-.83)/.17
  const plano=(material,color,a,e,t,T,vuelo)=>{
    b.face(material,[P(a,T,h(T)+vuelo),P(e,T,h(T)+vuelo),P(e,t,h(t)+vuelo),P(a,t,h(t)+vuelo)],
      color,[a*1.64,T*3.4,e*1.64,T*3.4,e*1.64,t*3.4,a*1.64,t*3.4])
  }
  const num=16
  for(let i=0;i<num;i++){
    const t=i/num,T=(i+1)/num
    plano('paving',0xb4b6ad,0,1,t,T,.005)
    for(const s of [0,1]){
      const p=P(s,t,h(t)+.005),q=P(s,T,h(T)+.005)
      const A=[p[0],p[1]-.105,p[2]],B=[q[0],q[1]-.105,q[2]]
      b.face('cement',s?[q,p,A,B]:[p,q,B,A],0xa09e93)
    }
  }
  // Restituir la guía peatonal que cruza perpendicularmente el garaje.
  plano('paving',0xcfae70,0,1,.803,.839,.013)
  if(n===2){
    for(let j=0;j<28;j++)for(let i=0;i<3;i++){
      const s=(j+.35+(i%2)*.25)/28,t=.809+i*.010
      plano('solid',0xd8b875,s,s+.013,t,t+.0039,.021)
    }
  }
}

const bocaGimnasio=[1142.81,1148.18]
const bordeGimnasio=x=>884+(x-1087.3)*2.8/64.7

function abrirVadoGimnasio(bordes){
  return bordes.flatMap(r=>{
    const i=r.findIndex(([x,z],i)=>x===1087.3&&z===884&&r[i+1]?.[0]===1152&&r[i+1]?.[1]===886.8)
    if(i<0)return [r]
    return [[...r.slice(0,i+1),[bocaGimnasio[0],bordeGimnasio(bocaGimnasio[0])]],
      [[bocaGimnasio[1],bordeGimnasio(bocaGimnasio[1])],...r.slice(i+1)]]
  })
}

function vadoGimnasio(b,n) {
  if(!n)return
  const P=(s,t)=>{
    const x=(1143.13+(1147.39-1143.13)*s)*t+(bocaGimnasio[0]+(bocaGimnasio[1]-bocaGimnasio[0])*s)*(1-t)
    const z=bordeGimnasio(x)*(1-t)+895.75*t
    const y=t<.26?.207+.105*t/.26:t<.72?.312:.312-.168*(t-.72)/.28
    return [x,y,z]
  }
  for(let i=0;i<12;i++){
    const t=i/12,e=(i+1)/12
    b.face('cement',[P(0,e),P(1,e),P(1,t),P(0,t)],0x918d86,[0,e*4,2,e*4,2,t*4,0,t*4])
  }
}

export function preparar(t, d, n) {
  const predios = d[1].filter(([id]) => {
    const modelo=modelos.get(id)
    return modelo?.celda===t.id&&(!modelo.soloCerca||n>0)
  })
  if (!predios.length) return d
  // El sector de render conserva una copia, mientras el registro físico usa los datos originales.
  const elegidos=new Set(predios.map(([id])=>id))
  const local = d.slice()
  local[1] = d[1].filter(([id]) => !elegidos.has(id))
  local[originales] = predios
  if(n&&t.id==='-1_4'&&elegidos.has(79247351)){
    local[3]=d[3].map(p=>{
      const [x,z]=p
      if((x===-3150&&z===8198)||(x===-3234&&z===8223)||(x===-315&&z===819.8)||(x===-323.4&&z===822.3))
        return [x,z,9.1,4,1]
      return p
    })
  }
  if(t.id==='0_4'&&n&&d[6]&&elegidos.has(959728085))
    local[6]=d[6].filter(([x,z,,,,nombre])=>{
      if(nombre==='Electrolux'&&((x===-7.7&&z===810.6)||(x===-77&&z===8106)))return false
      if(nombre==='Calimio'&&elegidos.has(1959317113)&&((x===-21&&z===809.8)||(x===-210&&z===8098)))return false
      return true
    })
  if(t.id==='0_4'&&n&&elegidos.has(1602854379)){
    const separador=[[-63,833.8],[-57,833.4]]
    local[3]=d[3].filter(([x,z])=>!separador.some(([a,b])=>(x===a&&z===b)||(x===Math.round(a*10)&&z===Math.round(b*10))))
  }
  if(n&&(elegidos.has(488565019)||elegidos.has(1986873995))){
    const objetivo=elegidos.has(488565019)?[-130,820.7,11.1]:[-115.4,816,9.7]
    const [u,v,h]=objetivo
    local[3]=[...local[3].filter(([x,z])=>!((x===u&&z===v)||(x===Math.round(u*10)&&z===Math.round(v*10)))),
      [u,v,h,7,13]]
  }
  if(t.id==='2_4'&&n&&d[6]&&elegidos.has(1755236200))
    local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Ediciones El Grillo'&&((x===446.7&&z===834.8)||(x===4467&&z===8348)))&&
      !(nombre==='Puppis'&&elegidos.has(695350113)&&((x===411.8&&z===861.6)||(x===4118&&z===8616)))&&
      !(nombre?.toUpperCase()==='TERIYAKI'&&elegidos.has(1049931783)&&((x>388&&x<443&&z>815&&z<839)||(x>3880&&x<4430&&z>8150&&z<8390))))
  if(t.id==='1_4'&&n&&d[6]){
    const avisos=[
      [1411714277,'Gef',243.4,855.8],
      [1601343818,'KFC',170.5,851.8],
      [335603580,'Bostonian',231.4,856.2],
      [924948369,'La Fama',365.9,859.5],
      [548906164,'El Libanés',351.9,858.1],
      [1987841262,'Julia',337.2,857.9],
      [1306316606,'Oficial',334.0,828.8],
      [1986798247,'Cevicheria Central',321.1,828.1]
    ]
    local[6]=d[6].filter(([x,z,,,,nombre])=>!avisos.some(([id,marca,a,e])=>
      elegidos.has(id)&&marca===nombre&&((x===a&&z===e)||(x===Math.round(a*10)&&z===Math.round(e*10)))))
  }
  if(t.id==='3_4'&&n&&d[6])
    local[6]=d[6].filter(([x,z,,,,nombre])=>nombre!=='Carulla'||!(x===798.3&&z===880||x===7983&&z===8800))
  if(n&&(t.id==='3_4'||t.id==='2_4')){
    const árboles=t.id==='3_4'?[[688.9,852.2,14,3,4],[698.1,844.9,12,7,13],[703.9,871.1,12,7,14],[670.9,848.9,6.1,3,12],[653.1,841.2,7.0,6,17]]:[[401.22,858.76,6.40,3,4],[409.73,859.02,7.82,7,13],[418.4,861.01,11.7,7,13],[424.95,861.34,12.8,7,14],[415.72,866.37,9.1,3,1],[627.12,848.83,14.8,3,4],[631.1,836.8,10.5,7,13],[638.9,874.51,11.8,3,1],[483.71,831.55,4.5,3,4]]
    local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<1.9)),...árboles]
  }
  if(t.id==='5_4'&&n)local[4]=abrirVado85(d[4])
  if(t.id==='4_4'&&n)local[4]=abrirVadoGimnasio(d[4])
  if(t.id==='-1_4'&&n&&d[6]&&elegidos.has(2133219365))
    local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Zafar'&&((x===-220&&z===814.2)||(x===-2200&&z===8142))))
  return local
}

function fachada(b, a, e, relieve, sentido) {
  const largo = Math.hypot(e[0]-a[0], e[1]-a[1])
  const ux = (e[0]-a[0])/largo, uz = (e[1]-a[1])/largo
  const punto = (s,h,d) => {
    const x = a[0]+s*ux+d*uz*sentido, z = a[1]+s*uz-d*ux*sentido
    return [x,h+relieve(x,z,h),z]
  }
  function paño(m, c, x, y, w, h, d=0) {
    if (w<=0 || h<=0) return
    const p = [punto(x,y,d),punto(x,y+h,d),punto(x+w,y+h,d),punto(x+w,y,d)]
    const uv = [x*.42,y*.43,x*.42,(y+h)*.43,(x+w)*.42,(y+h)*.43,(x+w)*.42,y*.43]
    b.face(m,sentido>0?p:p.reverse(),c,sentido>0?uv:[uv[6],uv[7],uv[4],uv[5],uv[2],uv[3],uv[0],uv[1]])
  }
  function pieza(m,c,x,y,w,h,desde,fondo) {
    paño(m,c,x,y,w,h,desde+fondo)
    const p = (s,v,d) => punto(x+s,y+v,desde+d)
    const caras = [
      [p(0,0,0),p(0,h,0),p(0,h,fondo),p(0,0,fondo)],
      [p(w,0,fondo),p(w,h,fondo),p(w,h,0),p(w,0,0)],
      [p(0,h,fondo),p(0,h,0),p(w,h,0),p(w,h,fondo)],
      [p(0,0,0),p(0,0,fondo),p(w,0,fondo),p(w,0,0)],
    ]
    for (const cara of caras) b.face(m,sentido>0?cara:cara.reverse(),c)
  }
  return {largo, paño, pieza, punto, sentido, frenteX:uz*sentido, frenteZ:-ux*sentido}
}

function rotulo(f, texto, y, escala, color, distancia, centro=f.largo*.5) {
  const orden = f.sentido < 0 ? [...texto] : [...texto].reverse()
  let x = centro-(texto.length*4-1)*escala*.5
  for (const letra of orden) {
    letras[letra].forEach((fila,i) => {
      const bits = f.sentido < 0 ? fila : [...fila].reverse().join('')
      for (const tramo of bits.matchAll(/1+/g)) {
        f.pieza('solid',color,x+tramo.index*escala,y+(4-i)*escala,
          tramo[0].length*escala,.9*escala,distancia,.045)
      }
    })
    x += escala*4
  }
}

function muroCortina(b,f,pisos,paso,n,arista) {
  const {largo,paño,pieza} = f
  const modulos = Math.max(1,Math.round(largo/(n===2?1.42:n===1?3.1:5.8)))
  const ancho = largo/modulos
  if(arista===10) {
    const inicio=.30, fin=4.98, piso=-.52, techo=2.51, fondo=-3.1
    paño('cement',0xb8ab96,0,-1.8,inicio,4.54)
    paño('cement',0xb9ad9a,fin,-1.8,largo-fin,4.54)
    paño('cement',0xcac0ac,inicio,techo,fin-inicio,.86)
    paño('solid',0x424947,inicio,piso,fin-inicio,techo-piso,fondo)
    pieza('cement',0xb7b09e,inicio,piso,.29,techo-piso,fondo,-fondo)
    pieza('cement',0xb4aa97,fin-.35,piso,.35,techo-piso,fondo,-fondo)
    pieza('cement',0xb7af9f,2.06,piso,.34,techo-piso,-.60,.29)
    for(const [a,e] of [[inicio+.37,1.99],[2.48,fin-.39]]){
      paño('solid',0x3c4344,a,piso+.12,e-a,2.39,fondo+.12)
      for(let y=piso+.20;y<piso+2.45;y+=n===2?.112:.224)
        paño('solid',0x515857,a,y,e-a,.022,fondo+.138)
    }
    for(const a of [inicio+.16,fin-.43])
      pieza('solid',0xc7bda7,a,techo, .24,.13,-1.70,.33)
    const p=f.punto
    b.face('solid',[p(inicio,techo,.07),p(fin,techo,.07),
      p(fin,techo,fondo),p(inicio,techo,fondo)],0x8a887e)
    if(n===2){
      pieza('solid',0x355165,3.53,2.65,1.14,.27,0,.053)
      rotulo(f,'CALLE',2.80,.019,0xe5e2d7,.053,4.06)
      rotulo(f,'85',2.68,.023,0xe5e2d7,.053,4.06)
    }
  }else{
    paño('cement',0xc0b39d,0,-.55,largo,3.59)
    const pilares=Math.ceil(largo/1.62)
    for(let k=0;k<pilares;k++){
      const a=k*largo/pilares,e=(k+1)*largo/pilares
      const A=f.punto(a,-.549,.008),E=f.punto(e,-.549,.008)
      if(Math.max(A[1],E[1])<-.025)continue
      const pie=([x,y,z])=>[x,Math.min(-.081,y-.021),z]
      const puntos=[pie(A),A,E,pie(E)]
      b.face('cement',f.sentido>0?puntos:puntos.reverse(),0xa6977f,
        f.sentido>0?[a*.55,0,a*.55,.8,e*.55,.8,e*.55,0]:[e*.55,0,e*.55,.8,a*.55,.8,a*.55,0])
    }
    for(let i=0;i<modulos;i++){
      if(i%3!==0)paño('solid',0x56645f,i*ancho+.08,.55,ancho-.16,2.12,.012)
    }
  }
  const esquina=arista===9||arista===10
  const vidrios = [0x6e7d77,0x798882,0x62716d,0x829084,0x70817c]
  for(let planta=1;planta<pisos;planta++){
    const y = .22+planta*paso
    if(n===2 && largo>4) pieza('steel',0x898985,0,y,largo,.15,0,.13)
    else paño('steel',0x898985,0,y,largo,.15,.034)
    for(let i=0;i<modulos;i++){
      const x = i*ancho
      paño('solid',vidrios[(i+planta*3)%vidrios.length],x,y+.15,ancho,paso-.15,.013)
      if(n===2&&esquina&&(i+planta)%4===0)
        paño('solid',0xa3aaa0,x+.09,y+.31,ancho*.48,paso-.66,.020)
      if(largo>2) paño('steel',0x6c7471,x,y+.15,.047,paso-.15,.043)
      if(n===2 && largo>4) paño('steel',0x878b84,x,y+1.03,ancho,.057,.035)
    }
    if(n===2&&largo>4){
      paño('solid',0xa2a19a,0,y+.17,largo,.07,.139)
      if(esquina)paño('solid',0xb1aea6,0,y+.30,largo,.051,.130)
      paño('solid',0x737976,0,y+.37,largo,.043,.111)
    }
  }
  if(arista===9)pieza('solid',0x743e4a,largo-.49,3.05,.34,pisos*paso-2.83,0,.17)
  if(arista===10)pieza('solid',0x6a3b47,.15,3.05,.34,pisos*paso-2.83,0,.18)
  pieza('steel',0x626764,0,.22+pisos*paso,largo,.21,0,.14)
}

function torreLadrillo(b,f,pisos,paso,n) {
  const {largo,paño,pieza,punto} = f
  for(let x=0;x<largo;x+=2){
    const w=Math.min(2,largo-x)
    paño('brick',0xe5b99a,x,-.68,w,4.05)
    paño('brick',0xe5b99a,x,3.37,w,6.63)
  }
  paño('brick',0xe5b99a,0,10,largo,pisos*paso-9.63)
  const modulos = Math.max(1,Math.round(largo/3.1)), ancho = largo/modulos
  const sobreSeptima = f.frenteX < -.80 && largo > 30
  if(sobreSeptima){
    paño('solid',0x363330,0,5.65,largo,.79,.016)
    pieza('brick',0xe5b99a,0,6.44,largo,2.42,0,.21)
    pieza('brick',0xe5b99a,0,3.05,largo,2.60,0,.20)
    if(n===2){
      rotulo(f,'TORRE',4.21,.145,0xb49a71,.21)
      rotulo(f,'85',3.49,.119,0xb49a71,.21)
    }
  }
  if(sobreSeptima){
    for(let x=0;x<largo;x+=1.6){
      const a=Math.min(x+1.6,largo), y=.176
      b.face('pavers',[punto(x,y,.03),punto(a,y,.03),punto(a,y,2.2),punto(x,y,2.2)],
        0xd8c4b2,[x*.65,0,a*.65,0,a*.65,1.41,x*.65,1.41])
    }
  }
  for(let i=0;i<modulos;i++){
    const x = i*ancho+.18, w = ancho-.36
    const acceso=sobreSeptima&&i===Math.floor(modulos/2)
    paño('solid',acceso?0x534c46:0x393f3e,x,.23,w,2.76,.017)
    if(acceso){
      paño('glass',0x38474c,x+.09,.31,w-.18,2.52,.039)
      pieza('steel',0x555654,x+w*.5-.12,1.17,.032,.42,.045,.065)
      pieza('steel',0x555654,x+w*.5+.088,1.17,.032,.42,.045,.065)
    }else{
      paño('glass',0x394748,x+.09,.51,w-.18,2.28,.035)
      paño('solid',0x5d6261,x+.13,1.08,w-.26,.24,.041)
    }
    if(n===2 && w>.38){
      pieza('steel',0xa3a3a0,x+w*.5,.23,.045,2.76,.016,.04)
      paño('steel',0x94948f,x,.58,w,.06,.045)
    }
  }
  for(let planta=sobreSeptima?3:1;planta<pisos;planta++){
    const y = .42+planta*paso
    if(sobreSeptima){
      const a=largo*.07,w=largo*.86/modulos,h=paso*.56
      const tonos=[0x526367,0x5e6d6e,0x687675,0x596a6c]
      for(let i=0;i<modulos;i++){
        const s=a+i*w
        paño('solid',tonos[(i+planta)%4],s+.06,y+.075,w-.12,h-.14,.025)
        paño('solid',0x808681,s,y,.060,h,.092)
        if(n===2&&(i+planta*2)%5===0)
          paño('solid',0x959a93,s+.12,y+.20,w*.31,h-.31,.031)
      }
      pieza('solid',0x7f7d73,a,y-.015,largo*.86,.080,.01,.115)
      pieza('solid',0x695f56,a,y+h-.068,largo*.86,.086,.01,.094)
    }else{
      for(let i=0;i<modulos;i++) paño('glass',0x687479,i*ancho+.15,y,ancho-.30,paso*.58,.014)
    }
  }
}

function escaleraGimnasio(b,f,n) {
  const a=15.76,e=10.43,interior=.24,exterior=1.95,llegada=1.77
  const p=f.punto
  const inicio=.15-p(a,0,(interior+exterior)*.5)[1]
  const vuelos=[[a,13.78,inicio,inicio+(llegada-inicio)*.46],
    [12.84,e,inicio+(llegada-inicio)*.46,llegada]]
  const piso=(s,t,y)=>b.face('cement',[p(s,y,exterior),p(t,y,exterior),
    p(t,y,interior),p(s,y,interior)],0xc0b8a8)
  for(const [s,t,bajo,alto] of vuelos){
    const escalones=Math.max(2,Math.ceil((alto-bajo)/.16))
    for(let i=0;i<escalones;i++){
      const X=s+(t-s)*i/escalones,Z=s+(t-s)*(i+1)/escalones
      const y0=bajo+(alto-bajo)*i/escalones,y1=bajo+(alto-bajo)*(i+1)/escalones
      piso(X,Z,y1)
      b.face('solid',[p(X,y0,interior),p(X,y0,exterior),p(X,y1,exterior),p(X,y1,interior)],0xa9a49a)
      b.face('cement',[p(X,y0-.33,exterior),p(Z,y1-.33,exterior),p(Z,y1,exterior),p(X,y1,exterior)],0xb6afa3)
      const borde=X+(Z-X)*.17
      b.face('solid',[p(X,y1+.006,exterior),p(borde,y1+.006,exterior),
        p(borde,y1+.006,interior),p(X,y1+.006,interior)],0xd1c9bb)
    }
    if(n===2){
      b.rod('solid',0x566362,p(s,bajo+.86,exterior),p(t,alto+.86,exterior),.027,.027,7)
      for(const k of [.05,.50,.94]){
        const x=s+(t-s)*k,y=bajo+(alto-bajo)*k
        b.rod('solid',0x566362,p(x,y+.13,exterior),p(x,y+.86,exterior),.024,.024,7)
      }
    }
  }
  const [s0,e0,base0,cima0]=vuelos[0]
  const pendiente=s=>base0+(cima0-base0)*(s-s0)/(e0-s0)
  const opalino=(s,y,d)=>p(s,pendiente(s)+y,d)
  b.face('solid',[opalino(14.16,-.29,exterior+.02),opalino(14.16,-.03,exterior+.02),
    opalino(15.35,-.03,exterior+.02),opalino(15.35,-.29,exterior+.02)],0x8c9692)
  b.face('solid',[opalino(14.21,-.24,exterior+.029),opalino(14.21,-.079,exterior+.029),
    opalino(15.30,-.079,exterior+.029),opalino(15.30,-.24,exterior+.029)],0xb7bcb3)
  piso(13.78,12.84,vuelos[0][3])
  piso(e,8.74,llegada)
  if(n===2){
    const y=vuelos[0][3]
    b.face('vidrioGimnasio85',[p(12.87,y+.10,exterior),p(12.87,y+.83,exterior),
      p(13.75,y+.83,exterior),p(13.75,y+.10,exterior)],0xa7b2ae)
    b.rod('solid',0x697674,p(12.84,y+.851,exterior),p(13.78,y+.851,exterior),.025,.025,7)
  }
}

function zocaloGimnasio(b,f,n,alto) {
  const {largo,paño,pieza,punto}=f
  const a=.77,e=5.32,bajo=-1.69,umbral=-1.32,dintel=1.18,fondo=-2.02
  paño('cement',0x454645,0,-2.23,a,alto+2.23,-.04)
  paño('cement',0x51514c,a,dintel,e-a,alto-dintel,-.04)
  paño('cement',0x62615b,e,-2.23,largo-e,alto+2.23,-.04)
  if(!n)return
  paño('solid',0x313739,a,umbral,e-a,dintel-umbral,fondo)
  pieza('cement',0x434747,a-.13,bajo,.23,dintel-bajo,fondo,2.06)
  pieza('cement',0x454848,e-.10,bajo,.23,dintel-bajo,fondo,2.06)
  pieza('cement',0x66625a,a-.13,dintel,e-a+.26,.30,-.10,.28)
  const plano=(a,e,y,d,alto)=>[punto(a,y,d),punto(e,y,d),punto(e,alto,.13),punto(a,alto,.13)]
  b.face('cement',plano(a+.13,e-.13,umbral,fondo,umbral-.19),0x6e6c63)
  for(const [s,w] of [[5.73,2.54],[11.17,2.61]]){
    pieza('solid',0x4e5452,s,-.99,w,2.13,.003,.045)
    paño('glass',0x465955,s+.092,-.88,w-.184,1.83,.058)
    pieza('solid',0x6b746e,s+w*.53,-.88,.047,1.83,.063,.037)
  }
  pieza('solid',0x9da5a0,13.96,-.17,.84,1.18,.005,.031)
  if(n!==2)return
  const pozo=(s,y)=>punto(6.99-s,-.32+y,.125)
  paño('solid',0x25353e,5.99,-.57,2.04,.83,.106)
  const letras=[
    [[-.76,-.16],[-.62,.33],[-.26,.30]],[[-.72,.10],[-.42,.10]],
    [[-.17,.10],[-.30,.035],[-.29,-.16],[-.10,-.14],[-.03,.035],[-.17,.10]],
    [[.02,-.16],[.11,.10],[.29,.12]],
    [[.52,.08],[.40,.10],[.29,-.09],[.39,-.16],[.56,-.10],[.65,.34],[.54,-.12],[.73,-.13]]
  ]
  for(const letra of letras)for(let i=1;i<letra.length;i++){
    const a=letra[i-1],e=letra[i]
    if(a[0]!==e[0]||a[1]!==e[1])b.rod('solid',0xe2e5e2,pozo(...a),pozo(...e),.021,.021,7)
  }
}

function gimnasio(b,f,alto,n,arista,mats,T) {
  const {largo,paño,pieza,punto}=f
  const vidrio=arista===1||arista===2
  if(!vidrio){
    paño('cement',0x889089,0,-.58,largo,alto+.58)
    if(n&&arista===0){
      for(const [nivel,desde] of [[3.22,.76],[6.18,2.23]]){
        const fin=largo-.63
        paño('solid',0x394649,desde,nivel+.36,fin-desde,1.93,.021)
        pieza('solid',0x454844,desde,nivel,fin-desde,.31,.024,.42)
        pieza('solid',0x4c5352,desde,nivel+2.23,fin-desde,.25,.011,.31)
        for(let s=desde+.18;s<fin-.19;s+=2.12){
          pieza('solid',0x646c69,s,nivel+.35,.052,1.91,.022,.046)
          if(n===2&&Math.round(s)%3===1)
            paño('solid',0x586e53,s+.12,nivel+.37,1.57,.39,.079)
        }
      }
      pieza('cement',0xa59987,1.28,.43,largo-2.34,.32,.01,.21)
    }else if(n===2)for(let y=3.58;y<alto-.94;y+=.23)paño('solid',0x757c75,0,y,largo,.018,.014)
  }else{
    const escalera=arista===1
    if(n&&!mats.vidrioGimnasio85)mats.vidrioGimnasio85=new T.MeshPhongMaterial({
      vertexColors:true,transparent:true,opacity:.31,depthWrite:false,
      specular:0x596369,shininess:37,envMap:mats.env??null,reflectivity:.13,combine:T.MixOperation
    })
    const y0=escalera?1.63:1.07
    const modulos=Math.round(largo/2.20), paso=largo/modulos
    if(escalera)zocaloGimnasio(b,f,n,y0)
    else paño('cement',0x777a74,0,-.62,largo,y0+.62,-.20)
    for(let planta=0;planta<2;planta++){
      const suelo=planta===0?y0:5.69, techo=planta===0?5.49:alto-1.02
      for(let i=0;i<modulos;i++){
        const s=i*paso
        const tinte=[0x556b72,0x5f7780,0x697f86,0x506771][(i+planta)%4]
        if(!n)paño('solid',tinte,s,suelo,paso,techo-suelo,-.14)
        else{
          const a=s+.035,e=s+paso-.035
          paño('solid',i%4===2?0x574b47:0x615f56,a,suelo,e-a,techo-suelo,-2.17)
          b.face('solid',[punto(a,suelo,-2.17),punto(e,suelo,-2.17),punto(e,suelo,-.13),punto(a,suelo,-.13)],0x514f49)
          b.face('solid',[punto(a,techo,-.13),punto(e,techo,-.13),punto(e,techo,-2.17),punto(a,techo,-2.17)],0x79766c)
          pieza('solid',0x9d9787,a+.14,techo-.38,e-a-.28,.060,-1.52,.15)
          if(n===2&&i%3!==2){
            paño('warm',0xffffff,a+.18,techo-.342,e-a-.36,.024,-1.34)
            const c=(a+e)*.5
            pieza('solid',0x3d4747,c-.37,suelo+.17,.74,.15,-.98,.26)
            for(const x of [c-.26,c+.17])
              pieza('solid',0x4f5552,x,suelo+.27,.085,.78,-1.09,.10)
            pieza('solid',0x3d4747,c-.32,suelo+1.05,.63,.085,-1.08,.125)
          }
          paño('vidrioGimnasio85',tinte,s,suelo,paso,techo-suelo,-.14)
        }
        pieza('solid',0xa6a8a0,s-.024,suelo,.098,techo-suelo,-.12,.19)
        if(n===2)paño('solid',0x76969b,s,suelo+(techo-suelo)*.44,paso,.081,-.042)
      }
      pieza('solid',0xa3a7a2,0,suelo-.068,largo,.16,-.10,.173)
      pieza('solid',0x899e9d,0,techo-.065,largo,.16,-.10,.173)
      if(escalera&&n){
        for(let i=1;i<modulos-1;i+=2){
          b.rod('solid',0xc1c2b9,punto(i*paso,suelo+.14,-.096),
            punto((i+1)*paso,techo-.12,-.096),.033,.033,7)
        }
      }
    }
    if(escalera){
      pieza('solid',0x7c8582,8.74,1.77,2.30,2.93,-.13,.10)
      if(n)for(const [s,y,w,h] of [[8.34,1.85,.27,1.21],[11.28,2.14,.89,.53],[13.08,2.18,.67,.49]]){
        pieza('solid',0x486580,s,y,w,h,-.082,.108)
        if(n===2)paño('solid',0xb8cad0,s+w*.12,y+h*.59,w*.69,.048,.029)
      }
      paño('solid',0x414f52,8.84,1.81,2.09,2.72,.006)
      pieza('solid',0xb1b6ad,9.86,1.81,.065,2.72,-.004,.070)
      escaleraGimnasio(b,f,n)
    }
  }
  pieza('solid',0x262a2b,0,alto-.95,largo,.88,0,.13)
  if(n===2&&vidrio){
    rotulo(f,'BODYTECH',alto-.87,.155,0xf1f0e9,.13)
    const centro=largo*.5-3.18, y=alto-.51
    b.rod('solid',0xf1f0e9,punto(centro-.23,y-.24,.163),punto(centro+.04,y+.27,.163),.052,.052,6)
    b.rod('solid',0xf1f0e9,punto(centro+.04,y+.27,.163),punto(centro+.26,y-.24,.163),.052,.052,6)
  }
}

function accesoTorreBeige(b,f,n) {
  const a=.53,e=4.02, fondo=-.92, vuelo=1.44
  const q=f.punto
  const suelo=.125-q((a+e)*.5,0,.88)[1]
  const tope=suelo+2.56
  f.pieza('solid',0x77756c,a,tope,e-a,.225,-.07,vuelo)
  f.paño('solid',0x424b4b,a+.37,suelo+.03,e-a-.75,2.31,fondo)
  f.pieza('cement',0xb8a58b,a,suelo,.31,2.55,fondo,vuelo+.21)
  f.pieza('cement',0xb9a68b,e-.35,suelo,.35,2.55,fondo,vuelo+.21)
  f.pieza('solid',0x6d736c,(a+e)*.5-.029,suelo+.045,.058,2.27,fondo,.093)
  const pts=[q(a+.32,suelo+.009,fondo),q(e-.35,suelo+.009,fondo),
    q(e-.35,suelo+.009,vuelo-.12),q(a+.32,suelo+.009,vuelo-.12)]
  b.face('paving',f.sentido>0?pts:pts.reverse(),0xb8ab97)
  if(n===2){
    f.paño('solid',0xd2c6af,a+.12,tope-.051,e-a-.23,.067,vuelo+.014)
    const reja=vuelo+.19
    for(let x=a+.02;x<a+1.09;x+=.125)
      f.paño('solid',0x505752,x,suelo,.026,.57,reja)
    f.paño('solid',0x505752,a+.02,suelo+.54,1.08,.041,reja)
  }
}

function follajeBajo85(b,p,s,y,d,ancho,alto,tono){
  const u=[0,0,0,1,1,1,1,0]
  b.face('oak',[p(s-ancho*.5,y,d),p(s-ancho*.5,y+alto,d),
    p(s+ancho*.5,y+alto,d),p(s+ancho*.5,y,d)],tono,u)
  b.face('oak',[p(s,y,d-ancho*.34),p(s,y+alto,d-ancho*.34),
    p(s,y+alto,d+ancho*.34),p(s,y,d+ancho*.34)],tono,u)
}

function torreBeige(b,f,pisos,paso,n,arista) {
  const {largo,paño,pieza} = f
  if(largo<1.25){
    paño('solid',0xdcc9aa,0,-.56,largo,pisos*paso+.99)
    return
  }
  const modulos=Math.max(1,Math.round(largo/3.18)), ancho=largo/modulos
  if(n===0){
    paño('solid',0xcab695,0,-.56,largo,pisos*paso+.99)
    for(let p=0;p<pisos;p++)for(let j=0;j<modulos;j++)
      paño('solid',0x505754,(j+.15)*ancho,.70+p*paso,ancho*.70,1.81,.014)
    return
  }
  if(arista===6){
    accesoTorreBeige(b,f,n)
    paño('solid',0xb6a184,4.03,-.56,largo-4.03,1.26)
  }else paño('solid',0xb6a184,0,-.56,largo,1.26)
  const lateral=f.frenteX>.55||arista===0,hacia85=f.frenteZ<-.72
  if(hacia85&&arista===3){
    // El seto sigue la rasante local. El alzado de la vivienda conserva su cota.
    const p=(s,y,d)=>{
      const [x,,z]=f.punto(s,0,d)
      return [x,y,z]
    }
    const cara=(m,c,q)=>b.face(m,f.sentido>0?q:q.reverse(),c)
    const frente=(m,c,a,e,y,h,d)=>cara(m,c,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)])
    const volado=(m,c,a,e,y,d,D)=>cara(m,c,[p(a,y,d),p(e,y,d),p(e,y,D),p(a,y,D)])
    const pasillos=[[.35,5.08],[6.72,largo-.34]]
    const verde=[0x556a48,0x5a704b,0x566848,0x61754e]
    for(const [a,e] of pasillos){
      frente('cement',0xb2a48a,a,e,.09,.45,1.21)
      volado('solid',0xb6a88c,a,e,.45,.53,1.21)
      for(let s=a+.035;s<e-.03;s+=.62){
        const t=Math.min(e-.03,s+.622),i=Math.floor(s*6)
        const h=1.52+.085*Math.sin(i*.85),d=1.185+.051*Math.sin(i*1.42)
        frente('solid',verde[i%verde.length],s,t,.43,h,d)
        volado('solid',verde[(i+2)%verde.length],s,t,h,.60,d)
        if(n===2)follajeBajo85(b,p,(s+t)*.5,h-.23,d-.049,.65,.44,verde[(i+1)%verde.length])
      }
      for(let s=a+.05;s<e-.068;s+=.25)
        frente('solid',0x394340,s,s+.024,.48,1.71,.472)
      frente('solid',0x434e46,a,e,1.625,1.663,.472)
    }
    pieza('solid',0xd2cec2,.12,2.89,largo-.25,.425,-.11,.76)
    paño('solid',0x9e9b8d,.16,2.82,largo-.32,.070,.658)
    const a=5.18,e=6.58
    for(let j=0;j<4;j++){
      const d=2.28-j*.29,y=.286+j*.141
      volado('solid',0xc4bcaa,a,e,y,d-.29,d)
      frente('solid',0x9f9887,a,e,y-.132,y,d)
    }
    volado('solid',0xb8b09e,a,e,.85,.042,1.128)
    frente('solid',0x9b9487,a,e,.71,.85,1.128)
    paño('solid',0x49564d,a,.85,e-a,1.12,-.045)
  }
  for(let nivel=0;nivel<pisos;nivel++){
    const y=.70+nivel*paso, h=1.81
    paño('solid',0xcdb897,0,y+h,largo,paso-h)
    if(n===2)paño('solid',0xb29d81,0,y+h+.24,largo,.017,.014)
    let borde=0
    for(let j=0;j<modulos;j++){
      const alterno=(j+nivel*3)%7
      const x=(j+.14)*ancho
      const machon=arista===0?3.22:0
      if(x>=largo-machon-.19)continue
      const w=Math.min(largo-machon-x,ancho*((hacia85&&j===0)?.40:hacia85&&j>=2&&j<modulos-2?.86:.72))
      const marco=hacia85&&arista===3&&nivel>0&&nivel<9&&(j%3!==1||j>modulos*.64)
      const terraza=(marco||lateral&&j%3!==1||hacia85&&(j===modulos-1||j===modulos-2))&&largo>7&&nivel>0&&
        (arista!==0||nivel<9)
      const retiro=terraza?-.94:hacia85&&nivel===0?-.71:-.23
      if(arista===6&&nivel===0&&x<4.03){
        borde=Math.max(4.03,x+w)
        continue
      }
      paño('solid',0xcdb897,borde,y,x-borde,h)
      borde=x+w
      paño('solid',hacia85&&nivel===0?0x343e3d:0x42494a,x,y,w,h,retiro)
      const q=f.punto
      b.face('solid',[q(x,y,0),q(x,y+h,0),q(x,y+h,retiro),q(x,y,retiro)],0x877c67)
      b.face('solid',[q(x+w,y,retiro),q(x+w,y+h,retiro),
        q(x+w,y+h,0),q(x+w,y,0)],0x847862)
      const dintel=[q(x,y+h,0),q(x+w,y+h,0),q(x+w,y+h,retiro),q(x,y+h,retiro)]
      const alfeizar=[q(x,y,retiro),q(x+w,y,retiro),q(x+w,y,0),q(x,y,0)]
      b.face('solid',f.sentido>0?dintel:dintel.reverse(),0x807765)
      b.face('solid',f.sentido>0?alfeizar:alfeizar.reverse(),0xa2957c)
      const cortina=alterno===2||alterno===4
      if(n===2&&cortina&&!(hacia85&&nivel===0))
        paño('solid',alterno===2?0xb6b6a8:0xa2a69b,x+w*.14,y+.095,w*.43,h-.19,retiro+.023)
      if(n&&w>1.18)paño('solid',0x565752,x+w*.53,y,.059,h,retiro+.061)
      if(terraza){
        const vuelta=arista===0
        const vuelo=marco?.86:vuelta?.95:.25
        const cant=vuelta?Math.min(x+w+ancho*.22,largo-machon-.035):x+w+.07
        pieza('cement',0xbca988,x-.07,y-.111,cant-x+.07,vuelta?.32:.235,retiro,vuelo-retiro)
        if(vuelta){
          paño('solid',0x747f78,x+.031,y+.17,cant-x-.057,.59,vuelo-.071)
          for(const s of [x+.014,(x+cant)*.5,cant-.024])
            paño('solid',0x65726b,s,y+.17,.031,.65,vuelo-.066)
        }
        if(marco){
          const marcoOcre=0xc4ad8c
          for(const s of [x-.192,x+w]){
            pieza('solid',marcoOcre,s,y-.098,.192,h+.274,-.062,vuelo+.087)
            if(n===2&&nivel<6)for(let v=y-.022;v<y+h+.135;v+=.125)
              paño('solid',0x9f8c73,s,v,.192,.009,vuelo+.027)
          }
          pieza('solid',0xcab697,x-.191,y+h-.018,w+.382,.203,-.053,vuelo+.061)
          if(n===2)for(const v of [y+h+.043,y+h+.127])
            paño('solid',0xa59378,x-.191,v,w+.382,.008,vuelo+.010)
          paño('solid',0x747f78,x+.072,y+.12,w-.144,.66,vuelo-.112)
          if(j>modulos*.52&&j+1<modulos)
            pieza('cement',0xc5b398,x+w,y-.105,ancho-w+.14,.19,retiro,vuelo-retiro)
        }
        pieza('solid',0x535855,x-.039,y+.79,w+.078,.060,vuelo-.103,.046)
        if(n===2){
          const tramos=Math.ceil(w/(nivel<6?.27:.45))
          for(let k=1;k<tramos;k++){
            const s=x+k*w/tramos
            paño('solid',0x505652,s,y+.047,.024,.76,vuelo-.052)
          }
        }
      }else if(n===2){
        pieza('solid',0xc8b395,x-.065,y-.082,w+.13,.074,-.10,.22)
      }
    }
    paño('solid',0xcdb897,borde,y,largo-borde,h)
  }
  const techo=pisos*paso+.43
  pieza('solid',0xd0ba9a,0,techo-.05,largo,.29,0,.13)
  if(n===2&&(hacia85||lateral)&&largo>7){
    pieza('solid',0x515652,.13,techo+.61,largo-.26,.037,0,.045)
    for(let s=.33;s<largo-.13;s+=1.33)
      paño('solid',0x575a54,s,techo+.23,.031,.40,.040)
  }
}

function vecinoLadrillo(b,f,pisos,paso,n,arista) {
  const {largo,paño,pieza}=f
  const esquina=arista===2||arista===3
  const modulos=Math.max(1,Math.round(largo/3.30)), ancho=largo/modulos
  if(arista!==3)paño('brick',0xc39b85,0,-.48,largo,.92)
  for(let p=0;p<pisos;p++){
    const y=.44+p*paso, antepecho=p===0?.25:.78
    if(arista===3&&p===0){
      const a=largo*.19,e=largo*.83,d=-2.03,c=(a+e)*.5
      paño('brick',0xc89f86,0,-.48,a,3.03)
      paño('brick',0xc89f86,e,-.48,largo-e,3.03)
      paño('solid',0x333a38,a,.03,e-a,2.22,d)
      for(const [s,t] of [[a+.22,c-.25],[c+.25,e-.23]]){
        paño('solid',0x424b46,s,.08,t-s,2.02,d+.067)
        if(n===2)for(let y=.26;y<2.05;y+=.23)
          paño('solid',0x545d54,s,y,t-s,.025,d+.079)
      }
      for(const s of [a-.13,c-.226,e-.08])
        pieza('brick',0xb4856b,s,.03,s===c-.226?.452:.23,2.23,d+.45,1.73)
      pieza('cement',0xab9f8e,a-.17,2.25,e-a+.34,.39,d,2.41)
      const q=(s,t,y)=>{const [x,,z]=f.punto(s,0,t);return [x,y,z]}
      const rampa=(a,e,d,D,y,Y)=>{
        const p=[q(a,d,y),q(e,d,y),q(e,D,Y),q(a,D,Y)]
        b.face('pavers',f.sentido>0?p:p.reverse(),0x928d7d)
      }
      rampa(a,e,-.51,3.62,.20,.29)
      rampa(a+.107,c-.228,d+.096,-.51,.157,.20)
      rampa(c+.228,e-.084,d+.096,-.51,.157,.20)
      continue
    }
    if(arista===3&&p===1){
      const a=largo*.21,e=largo*.69
      pieza('solid',0x505352,a,y+.27,e-a,1.80,-.97,.053)
      pieza('cement',0xbab09d,a-.08,y+.10,e-a+.16,.24,-.13,.61)
      pieza('solid',0x525651,a,y+.80,e-a,.047,.44,.049)
      if(n===2)for(let s=a+.18;s<e-.13;s+=.245)paño('solid',0x5d5e57,s,y+.35,.027,.49,.49)
    }
    paño('brick',0xc89f86,0,y,largo,antepecho)
    paño('brick',0xd1a48b,0,y+2.35,largo,paso-2.35)
    let anterior=0
    for(let j=0;j<modulos;j++){
      const vuelo=esquina&&p>0&&(arista===3?j===0:j===modulos-1||j%4===1)
      const w=ancho*(vuelo?.88:j%4===2?.51:.73), x=(j+.5)*ancho-w*.5
      const fondo=vuelo?-.29:-.13, h=2.35-antepecho
      paño('brick',0xc89f86,anterior,y+antepecho,x-anterior,h)
      anterior=x+w
      paño('solid',j%3===0?0x5d6767:0x505d5e,x,y+antepecho,w,h,fondo)
      if(n===2){
        pieza('solid',0x8a8580,x+w*.51,y+antepecho,.049,h,fondo,.055)
        if((p+j)%3===1)paño('solid',0xa6a7a0,x+.10,y+antepecho+.09,w*.34,h-.18,fondo+.025)
      }
      if(vuelo){
        pieza('cement',0xaaa095,x-.055,y+antepecho-.14,w+.11,.16,-.09,.55)
        pieza('brick',0xd1a78a,x-.05,y+2.31,w+.10,.13,-.04,.40)
        paño('solid',0x555d5d,x-.025,y+antepecho+.08,w+.05,.51,.455)
      }
    }
    paño('brick',0xc89f86,anterior,y+antepecho,largo-anterior,2.35-antepecho)
  }
  pieza('brick',0xcba890,0,pisos*paso+.31,largo,.34,0,.18)
}

function torreJardin85(b,f,pisos,paso,n,arista,mats,T){
  const {largo,paño,pieza,punto}=f
  const ladrillo=0xb6927f,claro=0xd7d6c9
  const frente=arista===3||arista===4||arista===6
  const modulos=Math.max(1,Math.round(largo/3.27)),ancho=largo/modulos
  if(!frente){
    if(arista!==7){
      paño('brick',ladrillo,0,-.55,largo,pisos*paso+.98)
      for(let piso=0;piso<pisos;piso++)for(let j=0;j<modulos;j++)
        paño('solid',0x657071,(j+.15)*ancho,.83+piso*paso,ancho*.69,1.83,.015)
      return
    }
    paño('brick',ladrillo,0,-.55,largo,.30)
    for(let piso=0;piso<pisos;piso++){
      const y=piso*paso+.68,h=y+1.78
      paño('brick',ladrillo,0,piso*paso-.25,largo,.93)
      paño('brick',ladrillo,0,h,largo,(piso+1)*paso-.25-h+(piso===pisos-1?.68:0))
      for(let j=0;j<modulos;j++){
        const s=j*ancho,a=s+ancho*.15,w=ancho*.69,E=a+w
        paño('brick',ladrillo,s,y,a-s,h-y)
        paño('brick',ladrillo,E,y,s+ancho-E,h-y)
        paño('solid',0x566460,a,y,w,h-y,-.16)
        paño('solid',0x807c6e,a-.038,y-.07,w+.076,.07,.08)
        const tapa=[punto(a-.038,y,-.166),punto(E+.038,y,-.166),punto(E+.038,y,.08),punto(a-.038,y,.08)]
        b.face('solid',f.sentido>0?tapa:tapa.reverse(),0x8a8679)
        if(n===2){
          paño('solid',0x464e49,a,y,.062,h-y,-.102)
          paño('solid',0x69716a,a+w*.48,y,.064,h-y,-.104)
          paño('solid',0x464e49,E-.062,y,.062,h-y,-.102)
        }
      }
    }
    return
  }
  if(n===2&&!mats.vidrioJardin85)mats.vidrioJardin85=new T.MeshPhongMaterial({
    vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,
    specular:0x252e2b,shininess:27,reflectivity:.072
  })
  for(let j=2;j<modulos-1;j+=3){
    const anchoMachon=Math.min(.61,ancho*.192), x=(j+1)*ancho-anchoMachon*.5
    pieza('solid',claro,x,.283,anchoMachon,pisos*paso,-.022,.146)
  }
  if(arista===4){
    const q=(s,d,y)=>{const [x,,z]=punto(s,0,d);return [x,y,z]}
    const borde=(a,e,h,m,c,d,D)=>{
      const p=[q(a,d,h),q(e,d,h),q(e,D,h),q(a,D,h)]
      b.face(m,f.sentido>0?p:p.reverse(),c)
    }
    const a=largo*.53,e=largo*.72
    for(const [s,t] of [[.18,a-.1],[e+.1,largo-.14]]){
      borde(s,t,1.22,'grass',0x718358,1.02,4.63)
      if(n===2)for(let u=s+.48;u<t-.43;u+=.57){
        const fase=Math.floor(u*3)%4, d=[3.02,3.62,3.81,3.40][fase]
        const y=1.20-punto(u,0,d)[1]
        follajeBajo85(b,punto,u,y,d,.69,.37+fase*.052,
          [0x6e884e,0x7b8f53,0x5e7a46,0x72874c][fase])
      }
      const y=.26-punto((s+t)*.5,0,4.68)[1]
      for(let j=0;j<4;j++){
        const h=y+j*.253
        pieza('cement',j%2?0xc2b9a8:0xbcb3a2,s,h,t-s,.227,4.43,4.64-4.43)
        if(n===2)for(let u=s+.39+(j%2)*.32;u<t-.08;u+=.77)
          paño('solid',0x9b9589,u,h,.017,.23,4.647)
      }
    }
    const centro=(a+e)*.5
    borde(a,e,1.272,'paving',0x938f85,-.16,2.43)
    for(let j=0;j<8;j++){
      const d=4.56-j*.267,h=.33+j*.134
      borde(a,e,h,'cement',0x63645e,d-.27,d)
      b.face('solid',[q(a,d,h-.129),q(a,d,h),q(e,d,h),q(e,d,h-.129)],0x555750)
    }
    for(let j=0;j<3;j++){
      const d=4.53-j*.67,y=.35+j*.323
      b.rod('solid',0x92988f,q(centro,d,y),q(centro,d,y+.81),.029,.026,7)
    }
    b.rod('solid',0xb0b5aa,q(centro,4.55,1.16),q(centro,2.84,1.98),.032,.032,8)
    for(const s of [a+.32,e-.32])
      b.rod('solid',0xb0b5aa,q(centro,2.84,1.98),q(s,2.38,2.096),.031,.031,7)
    for(let j=0;j<10;j++){
      const s=largo*.19+j*.88,e=Math.min(largo-.09,s+.61)
      borde(s,e,.337,'paving',[0xa8aaa3,0x71756f,0x90938e][j%3],4.57,5.48)
    }
    if(n===2){
      for(let x=.29;x<a-.13;x+=.18)
        paño('solid',0x474c43,x,1.24,.024,.647,4.62)
      pieza('solid',0x4d534a,.22,1.83,a-.32,.035,4.59,.042)
      pieza('solid',0x4b4e48,a-.49,1.34,.28,.19,4.44,.206)
    }
  }
  for(let piso=0;piso<pisos;piso++){
    const y=.30+piso*paso,umbral=piso===0?y+.21:y+.59,dintel=y+2.59
    paño('brick',ladrillo,0,piso===0?-.55:y,largo,umbral-(piso===0?-.55:y))
    paño('brick',ladrillo,0,dintel,largo,y+paso-dintel)
    let anterior=0
    for(let j=0;j<modulos;j++){
      const loncha=j*ancho,a=loncha+ancho*.11,w=ancho*.78
      const balcon=frente&&piso>0&&j%3!==1
      const d=frente?(piso===0?-1.24:balcon?-.67:-.26):-.16
      paño('brick',ladrillo,anterior,umbral,a-anterior,dintel-umbral)
      anterior=a+w
      paño(n===2?'vidrioJardin85':'solid',piso===0?0x293b34:0x485553,a,umbral,w,dintel-umbral,d)
      // Cerrar el vano lateral y verticalmente antes de añadir marcos.
      const caras=[
        [punto(a,umbral,0),punto(a,umbral,d),punto(a,dintel,d),punto(a,dintel,0)],
        [punto(a+w,umbral,d),punto(a+w,umbral,0),punto(a+w,dintel,0),punto(a+w,dintel,d)],
        [punto(a,umbral,d),punto(a,umbral,0),punto(a+w,umbral,0),punto(a+w,umbral,d)],
        [punto(a,dintel,0),punto(a,dintel,d),punto(a+w,dintel,d),punto(a+w,dintel,0)]
      ]
      for(const [i,cara] of caras.entries())
        b.face('solid',f.sentido>0?cara.reverse():cara,[0x756d61,0x6a655a,0x9d9381,0x62594d][i])
      paño('solid',0x353e3d,a+w*.51,umbral,.073,dintel-umbral,d+.058)
      if(balcon){
        const vuelo=j%3===0?.72:.43
        pieza('cement',claro,a-.07,umbral-.19,w+.14,.198,-.26,vuelo+.26)
        pieza('solid',0x505954,a-.036,umbral+.80,w+.073,.051,vuelo-.161,.064)
        if(n===2&&piso<4&&j%3===0){
          pieza('solid',0xccc8b8,a+.07,umbral+.04,w*.45,.25,vuelo-.37,.24)
          const q=f.punto
          for(let k=0;k<4;k++){
            const s=a+.18+k*w*.09
            b.rod('solid',0x566b4a,q(s,umbral+.26,vuelo-.24),
              q(s+.02,umbral+.61+.12*(k%2),vuelo-.24),.038,.027,6)
          }
        }
        if(n===2)for(let s=a+.145;s<a+w-.10;s+=.40)
          paño('solid',0x505954,s,umbral,.024,.81,vuelo-.108)
      }
    }
    paño('brick',ladrillo,anterior,umbral,largo-anterior,dintel-umbral)
  }
  pieza('solid',claro,0,pisos*paso+.30,largo,.137,-.04,.15)
}

function pabellonColumnas85(b,f,n,arista,pisos,paso,altura){
  const {largo:l,paño,pieza,punto:p,sentido}=f
  const alto=pisos*paso+.43, ladrillo=0xd1b29e, claro=0xc9c4b5
  const cara=(m,c,a)=>b.face(m,sentido>0?a:a.reverse(),c)
  const arco=(s,y,r,h,d,color)=>{
    const q=t=>p(s+r*Math.cos(t),y+h*Math.sin(t),d)
    for(let j=0;j<12;j++){
      const a=Math.PI*(12-j)/12,e=Math.PI*(11-j)/12
      cara('solid',color,[q(a),q(e),p(s,y,d)])
    }
  }
  const ala=arista===14||arista===18||arista===20
  if(arista!==22&&(!ala||l<2.1))paño('brick',ladrillo,0,-.45,l,alto+.45)
  if(l<2.1)return
  pieza('solid',claro,.012,alto-.24,l-.024,.26,-.024,.151)
  if(arista===22){
    const centro=l*.5,cuerpo=alto+.048,alza=1.49,vuelo=1.12
    const a=.27,e=l-.27
    const radio=1.02,arranque=2.32,D=-.83
    const A=centro-radio,E=centro+radio
    paño('brick',ladrillo,0,-.45,A,alto+.45)
    paño('brick',ladrillo,E,-.45,l-E,alto+.45)
    paño('brick',ladrillo,A,3.56,2*radio,alto-3.56)
    paño('solid',0x48443b,A,.16,2*radio,3.37,D)
    paño('solid',0x5e5147,A+.034,.22,radio-.064,2.08,D+.034)
    paño('solid',0x65564b,centro+.031,.22,radio-.071,2.08,D+.034)
    pieza('solid',0x99917d,centro-.026,.18,.052,2.14,D-.019,.083)
    const q=(a,r,d)=>p(centro+r*Math.cos(a),arranque+(r*.89)*Math.sin(a),d)
    for(let k=0;k<16;k++){
      const a=Math.PI*(16-k)/16,e=Math.PI*(15-k)/16
      const s=centro+(radio+.02)*Math.cos(a),t=centro+(radio+.02)*Math.cos(e)
      cara('brick',ladrillo,[q(a,radio+.02,.003),p(s,3.56,.003),p(t,3.56,.003),q(e,radio+.02,.003)])
      cara('solid',0x8c7868,[q(a,radio,.195),q(e,radio,.195),q(e,radio,D),q(a,radio,D)])
      cara('solid',k%2?0xb79780:0xb99c86,[q(a,radio+.19,.194),q(e,radio+.19,.194),q(e,radio,.194),q(a,radio,.194)])
    }
    for(const s of [A-.155,E])
      pieza('solid',0xa58d7b,s,.25,.155,2.08,D,.99)
    const terreno=(s,d,y)=>{
      const [x,,z]=p(s,0,d)
      return [x,y,z]
    }
    const yUmbral=(s)=>{
      const [x,y,z]=p(s,.217,0)
      return altura(x,z)+y
    }
    const pie=(s)=>{
      const [x,,z]=p(s,0,4.23)
      return altura(x,z)+.319
    }
    const escalon=(s,d,t)=>{
      const [x,,z]=p(s,0,d)
      return [x,pie(s)+(yUmbral(s)-pie(s))*t-altura(x,z),z]
    }
    const desde=A-.056,hasta=E+.056
    cara('cement',0xc0b2a0,[escalon(desde,D,1),escalon(hasta,D,1),
      escalon(hasta,1.03,1),escalon(desde,1.03,1)])
    for(const [x,invertir] of [[desde,true],[hasta,false]]){
      const v=[terreno(x,D,.16),escalon(x,D,1),escalon(x,1.03,1),terreno(x,1.03,.16)]
      cara('brick',0xbd9b81,invertir?v.reverse():v)
    }
    for(let j=0;j<11;j++){
      const d=1.03+j*.29,E=d+.29,t=1-j/11,H=1-(j+1)/11
      const a=escalon(desde,d,t),b=escalon(hasta,d,t)
      const c=escalon(hasta,E,t),e=escalon(desde,E,t)
      cara('cement',j%4===0?0xc2b4a2:0xb9ae9e,[a,b,c,e])
      cara('cement',0x918577,[escalon(desde,E,H),e,c,escalon(hasta,E,H)])
      cara('brick',0xb48f78,[terreno(desde,E,.16),e,a,terreno(desde,d,.16)])
      cara('brick',0xb4937d,[terreno(hasta,d,.16),b,c,terreno(hasta,E,.16)])
    }
    // Solera independiente entre descanso y sendero, asentada a altura local.
    cara('pavers',0xb3aa9b,[terreno(desde,4.21,.319),terreno(hasta,4.21,.319),
      terreno(hasta,9.65,.319),terreno(desde,9.65,.319)])
    pieza('solid',0xbda990,centro-.221,3.291,.442,.326,.116,.114)
    b.rod('solid',0x97866f,p(centro,3.36,.258),p(centro,3.49,.258),.12,.102,10)
    for(const u of [l*.17,l*.83]){
      const y=1.29
      paño('solid',0x535d58,u-.43,y,.86,1.13,.033)
      arco(u,y+1.12,.43,.245,.039,0x535d58)
      pieza('solid',0xb6a08d,u-.49,y-.11,.98,.093,.008,.184)
    }
    for(const s of [l*.30,l*.70]){
      paño('solid',0x465454,s-.54,4.21,1.08,1.44,.031)
      paño('solid',0xa4a398,s-.021,4.217,.041,1.41,.046)
    }
    pieza('solid',claro,a,alto-.42,e-a,.49,-.11,vuelo+.18)
    pieza('solid',0xcfc5b0,a-.03,alto-.17,e-a+.06,.151,1.23,.154)
    if(n===2)for(let s=a+.16;s<e-.1;s+=.31)
      pieza('solid',0xbab09c,s,alto-.295,.108,.123,1.12,.183)
    const medio=(a+e)*.5,y=cuerpo
    cara('solid',0xb89983,[p(a,y,vuelo),p(medio,y+alza,vuelo),p(e,y,vuelo)])
    for(const d of [.16,vuelo+.05]){
      b.rod('solid',0xcfc9b9,p(a,y,d),p(medio,y+alza,d),.075,.075,7)
      b.rod('solid',0xcfc9b9,p(medio,y+alza,d),p(e,y,d),.075,.075,7)
    }
    cara('cement',0xa29b8b,[p(a,y,vuelo),p(a,y,.12),p(medio,y+alza,.12),p(medio,y+alza,vuelo)])
    cara('cement',0xa29b8b,[p(medio,y+alza,vuelo),p(medio,y+alza,.12),p(e,y,.12),p(e,y,vuelo)])
    arco(centro,y+.22,.62,.51,vuelo+.034,0x524b42)
    for(const k of [.102,.369,.632,.897]){
      const s=k*l
      pieza('cement',0xb8b3a5,s-.263,.06,.526,.16,.61,.59)
      b.rod('solid',claro,p(s,.23,.88),p(s,alto-.39,.88),.152,.131,n===2?12:8)
      pieza('solid',0xc7c3b4,s-.182,alto-.49,.364,.19,.72,.33)
      pieza('solid',0xd2cbba,s-.199,alto-.335,.398,.09,.69,.38)
    }
    for(const [a,e] of [[.17,centro-1.10],[centro+1.10,l-.17]]){
      for(const x of [a+.15,e-.15]){
        const [X,,Z]=terreno(x,4.10,0)
        b.box('cement',0xa59d8e,X,.617,Z,.30,.67,.30)
        b.box('cement',0xbeb4a3,X,.976,Z,.35,.07,.34)
      }
      const q=(x,d,y)=>terreno(x,d,y)
      cara('cement',0xa29a8a,[q(a,4.29,.17),q(a,4.29,.39),q(e,4.29,.39),q(e,4.29,.17)])
      for(const h of [.43,1.02])
        b.rod('solid',0x535851,q(a+.25,4.265,h),q(e-.25,4.265,h),.027,.027,7)
      for(let s=a+.31;s<e-.28;s+=n===2?.165:.33)
        b.rod('solid',0x545953,q(s,4.26,.392),q(s,4.26,1.015),.016,.016,6)
    }
    return
  }
  if(ala){
    paño('solid',0x4b4b42,0,-.45,l,3.55,-.68)
    paño('brick',ladrillo,0,-.45,.42,3.62)
    paño('brick',ladrillo,l-.42,-.45,.42,3.62)
    paño('brick',ladrillo,.42,-.45,l-.84,.68)
    if(arista===14){
      const s=l*.39,e=l*.63
      pieza('solid',0x656156,s-.05,.22,e-s+.10,.18,-.60,.54)
      paño('solid',0x334340,s,.40,e-s,2.48,-.61)
      paño('solid',0x8a8c80,(s+e)*.5-.03,.41,.06,2.46,-.58)
      pieza('cement',0x969083,s-.12,2.87,e-s+.24,.16,-.67,.16)
    }
    pieza('solid',claro,.045,3.10,l-.09,.28,.014,.701)
    if(n===2)for(let j=1;j<=3;j++){
      const s=l*j/4
      pieza('solid',0xc3bcab,s-.138,.26,.276,2.89,.49,.29)
    }
    if(n===2&&arista===20)for(const s of [l*.25,l*.77]){
      const [x,,z]=p(s,0,2.06)
      b.box('solid',0x69675d,x,.14,z,.45,.23,.45)
      b.box('solid',0xc5bda9,x,.60,z,.285,.69,.28)
      b.box('solid',0xd0c9b7,x,1.02,z,.41,.15,.39)
    }
  }
  const M=Math.max(1,Math.round(l/(ala?3.88:2.74))),w=l/M
  if(ala){
    paño('brick',ladrillo,0,3.17,l,1.17)
    paño('brick',ladrillo,0,5.86,l,alto-5.86)
  }
  for(let k=0;k<M;k++){
    const s=(k+.21)*w,e=(k+.79)*w
    if(ala){
      paño('brick',ladrillo,k*w,4.34,s-k*w,1.52)
      paño('brick',ladrillo,e,4.34,(k+1)*w-e,1.52)
    }
    for(const y of ala?[4.34]:[1.11,4.42]){
      if(!ala){
        paño('solid',0x586261,s,y,e-s,1.52,.031)
        paño('solid',0x8d948a,(s+e)*.5-.021,y+.03,.042,1.47,.055)
        paño('solid',0xb29f8d,s-.10,y-.093,e-s+.20,.097,.131)
        continue
      }
      const d=-.22
      paño('solid',0x4b5049,s,y,e-s,1.52,d)
      paño('solid',k%2?0x505a53:0x45504c,s+.066,y+.078,e-s-.132,1.37,d+.027)
      for(const x of [s+.013,e-.072])paño('solid',0x675c52,x,y,.06,1.52,d+.058)
      if(n===2&&k%3===1)paño('solid',0x768076,s+.107,y+.117,(e-s)*.35,1.28,d+.046)
      pieza('solid',0x72635a,s-.063,y+1.47,e-s+.126,.071,d,.136)
      paño('solid',0x83887d,(s+e)*.5-.021,y+.03,.042,1.47,d+.046)
      pieza('solid',0xb59c83,s-.10,y-.093,e-s+.20,.097,d,.167-d)
    }
  }
}

function residencialClaro85(b,f,pisos,paso,n,arista){
  const {largo:l,paño,pieza,punto:p,sentido}=f
  const alto=pisos*paso+.43,muro=0xc4c3b7
  const portal=arista===5
  const visible=portal||arista===7||arista===8
  if(portal){
    const blanco=0xdbd8cc
    const pasos=[[.45,2.04,'madera'],[l*.26,l*.49,'peaton'],[l*.58,l-.57,'garaje']]
    let s=0
    for(const [a,e,tipo] of pasos){
      const d=tipo==='garaje'?-.53:-.48
      paño('solid',blanco,s,-.37,a-s,3.14)
      const tonos={madera:0x7f5e49,peaton:0x536460,garaje:0x363d3a}
      paño('solid',tonos[tipo],a,.25,e-a,2.56,d)
      const G=.064
      for(const c of [a,e-G])
        pieza('solid',tipo==='madera'?0x745b47:0x696f62,c,.28,G,2.45,d,.071)
      if(n===2&&tipo!=='peaton'){
        for(let y=.38;y<2.74;y+=tipo==='madera'?.219:.112)
          paño('solid',tipo==='madera'?0x9b826d:0x59615c,a+.065,y,e-a-.127,.031,d+.024)
      }else if(tipo==='peaton'){
        paño('solid',0x626e69,(a+e)*.5-.039,.26,.078,2.49,d+.047)
        paño('solid',0x8c9186,a+.16,1.39,e-a-.34,.039,d+.046)
      }
      const cara=(m,c,v)=>b.face(m,sentido>0?v:v.reverse(),c)
      cara('solid',0xa69f8e,[p(a,.22,0),p(a,2.81,0),p(a,2.81,d),p(a,.22,d)])
      cara('solid',0xaaa28f,[p(e,.22,d),p(e,2.81,d),p(e,2.81,0),p(e,.22,0)])
      cara('solid',0xc3beb2,[p(a,2.81,0),p(e,2.81,0),p(e,2.81,d),p(a,2.81,d)])
      const y=.21
      cara('solid',0xadab9f,[p(a,y,d),p(e,y,d),p(e,y,tipo==='garaje'?1.86:1.34),p(a,y,tipo==='garaje'?1.86:1.34)])
      if(tipo==='peaton')for(let i=0;i<3;i++){
        const h=.22-.041*i,frente=.56+(i+1)*.265
        pieza('cement',0xbcb9af,a-.14,h-.089,e-a+.28,.089,frente-.265,.267)
      }
      s=e
    }
    paño('solid',blanco,s,-.37,l-s,3.14)
    pieza('solid',0xd9d7ce,0,2.79,l,.58,-.13,.49)
    pieza('solid',0xdedbd2,l*.23,2.93,l*.69,.38,.359,.072)
    if(n===2)rotulo(f,'EDIFICIO EL RETIRO',3.014,.071,0x3d423c,.435,l*.565)
  }
  if(arista===8){
    const a=.76,e=l-.74,d=-.97
    paño('solid',0xb7a995,0,-.45,a,3.61)
    paño('solid',0xb7a995,e,-.45,l-e,3.61)
    paño('solid',0xd4cebf,a,3.02,e-a,.61)
    paño('solid',0x4b5851,a,.422,e-a,2.582,d)
    const {sentido}=f
    const cara=(c,vs)=>b.face('solid',sentido>0?vs:vs.reverse(),c)
    cara(0xaa9e8e,[p(a,3.02,0),p(e,3.02,0),p(e,3.02,d),p(a,3.02,d)])
    cara(0xbaa998,[p(a,.416,d),p(e,.416,d),p(e,.416,.11),p(a,.416,.11)])
    for(const s of [a-.057,e-.056])
      pieza('solid',0xc7c3b6,s,.21,.137,2.79,d,.211-d)
    for(let s=a+.39;s<e-.17;s+=.77)
      paño('solid',0x78887e,s,.46,.038,2.51,d+.064)
    const A=e-1.32
    paño('solid',0x896b54,A,.43,1.23,2.25,d+.076)
    if(n===2)for(let y=.54;y<2.64;y+=.158)
      paño('solid',0xa4866d,A+.025,y,1.18,.041,d+.105)
    for(let j=0;j<4;j++)
      pieza('cement',0xc1b8a8,a+.06,.207+j*.091,e-a-.092,.085,.79-(j+1)*.198,.2)
  }else if(!portal){
    paño('cement',0xa3a093,0,-.43,l,1.09,visible?-.12:0)
    pieza('solid',0xc3beb0,0,.63,l,.48,-.122,.19)
  }
  const M=Math.max(1,Math.round(l/(visible?4.71:2.88))),w=l/M
  for(let k=0;k<pisos;k++){
    const y=1.11+k*paso,h=Math.min(alto,y+paso)
    if((portal||arista===8)&&k===0){
      paño('solid',muro,0,arista===8?3.61:3.33,l,h-(arista===8?3.61:3.33))
      continue
    }
    if(h-y<.65){paño('solid',muro,0,y,l,h-y);continue}
    const z=y+(portal?.67:.49),H=h-.41,d=visible?-.39:-.129
    paño('solid',muro,0,y,l,z-y)
    paño('solid',muro,0,H,l,h-H)
    if(portal)pieza('solid',0xd1d0c4,.04,y+.12,l-.08,.463,-.025,.342)
    if(arista===8){
      pieza('solid',0xdcd8ca,0,y+.23,l,.227,.02,.324)
      pieza('solid',0xcac7be,l*.15,y+.451,.23,h-y-.46,.019,.40)
    }
    for(let j=0;j<M;j++){
      const s=j*w
      const grupo=visible&&j%3!==2
      const a=s+(grupo?.12:.23)*w,e=s+(grupo?.89:.81)*w
      paño('solid',muro,s,z,a-s,H-z)
      paño('solid',muro,e,z,s+w-e,H-z)
      paño('solid',j%3?0x55615c:0x49534d,a,z,e-a,H-z,d)
      if(grupo)paño('solid',0x747d74,a+.071,z+.071,(e-a)*.35,H-z-.13,d+.026)
      if(visible){
        const v=[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)]
        b.face('solid',sentido>0?v:v.reverse(),0x909082)
        pieza('solid',0xc8c5b8,a-.078,z-.11,e-a+.156,.145,-.17,.37)
        for(const S of [a,e-.062])
          paño('solid',0x626a62,S,z,.062,H-z,d+.046)
      }
      if(visible&&n===2){
        const u=(a+e)*.5
        paño('solid',0x9aa199,u-.037,z+.036,.075,H-z-.083,d+.05)
      }
    }
  }
  pieza('solid',0xd1cfc0,0,alto-.211,l,.22,-.013,.131)
}

function torreClaraCarrera8(b,f,pisos,paso,n,arista){
  const {largo:l,paño,pieza,punto:p,sentido}=f,alto=.43+pisos*paso
  const principal=arista===1||arista===2
  const crema=[0xbec0b8,0xc3c5bc,0xc0c2b9]
  if(l<1.0){paño('solid',crema[arista%3],0,-.42,l,alto+.42);return}
  paño('solid',0x777e76,0,-.41,l,.72)
  if(!principal){
    paño('solid',0x7d817b,0,.29,l,3.50)
    paño('solid',crema[arista%3],0,3.78,l,alto-3.78)
    const M=Math.max(1,Math.ceil(l/4.2)),w=l/M
    for(let k=1;k<pisos;k++){
      const y=k*paso+1.08
      for(let j=0;j<M;j++)
        paño('solid',0x667773,j*w+w*.24,y,w*.52,1.63,.021)
    }
    pieza('solid',0xb9b8ab,0,alto-.27,l,.28,-.041,.173)
    return
  }
  const grupos=Math.ceil(l/5.8),w=l/grupos
  for(let j=0;j<grupos;j++){
    const s=j*w,a=s+w*(principal?.24:.29),e=s+w*(principal?.78:.69)
    const patio=arista===1||j===0&&arista===2
    const d=patio?-1.91:-.53,frente=patio?-.34:.0
    paño('solid',patio?0x464c47:0x4d5651,s,.28,w,3.54,d)
    pieza('solid',0x9ca095,s,.28,a-s,3.56,d,frente-d+.188)
    pieza('solid',0x969b91,e,.28,s+w-e,3.56,d,frente-d+.151)
    pieza('solid',0xbbbaad,s,3.08,w,.43,d,.118-d)
    const Q=(c,pts)=>b.face('solid',sentido>0?pts:pts.reverse(),c)
    Q(0xaaa99c,[p(a,.29,d),p(e,.29,d),p(e,.29,1.07),p(a,.29,1.07)])
    Q(0x787e75,[p(a,3.078,.118),p(e,3.078,.118),p(e,3.078,d),p(a,3.078,d)])
    for(let x=a+.13;x<e-.12;x+=n===2?.46:.91)
      paño('solid',0x768279,x,.307,.031,2.708,d+.046)
    if(patio&&n===2){
      const [x,,z]=p((a+e)*.5,0,1.82)
      b.box('solid',0x94978b,x,.275,z,Math.min(.81,w*.153),.167,.86,-.083)
      for(const d of [-.14,.15])
        b.rod('solid',0x687751,[x,.34,z+d],[x-.061,.68,z+d],.157,.187,7)
    }
    pieza('solid',crema[j%3],s,3.78,a-s,alto-3.78,0,principal?.228:.102)
    pieza('solid',crema[(j+1)%3],e,3.78,s+w-e,alto-3.78,0,principal?.175:.101)
    for(let k=1;k<pisos;k++){
      const y=k*paso+.30,h=y+paso,Y=y+.64,H=Math.min(alto-.17,h-.396)
      const d=principal?-.44:-.20
      if(H<=Y)continue
      paño('solid',0x9f9685,a,y,e-a,Y-y)
      paño('solid',crema[j%3],a,H,e-a,Math.min(h,alto)-H)
      paño('solid',k%4===1?0x63777d:0x5b6d72,a,Y,e-a,H-Y,d)
      const q=(c,puntos)=>b.face('solid',sentido>0?puntos:puntos.reverse(),c)
      q(0x81857c,[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)])
      q(0x9d9d90,[p(a,Y,d),p(e,Y,d),p(e,Y,.071),p(a,Y,.071)])
      q(0x95978c,[p(a,Y,0),p(a,H,0),p(a,H,d),p(a,Y,d)])
      q(0x95978c,[p(e,Y,d),p(e,H,d),p(e,H,0),p(e,Y,0)])
      if(n===2&&principal){
        for(const x of [a+.094,(a+e)*.5,e-.112])
          paño('solid',0x9fa8a1,x,Y+.028,.035,H-Y-.051,d+.077)
        if((j+k)%5===1)paño('solid',0x84958e,a+.14,Y+.107,(e-a)*.37,H-Y-.22,d+.041)
      }
      if(principal)paño('solid',0xa09b8c,a-.036,Y-.107,e-a+.071,.126,.116)
    }
  }
  pieza('solid',0xb9b8ab,0,alto-.27,l,.28,-.041,.173)
  if(principal){
    const rectos=arista===2?[.08,.49,.91]:[.10,.48,.89]
    for(const [i,s] of rectos.entries()){
      const a=s*l,w=Math.min(l*.11,i===1?.97:.73)
      pieza('solid',crema[(i+1)%3],a-w*.5,3.81,w,alto-3.81,.19,.28)
      if(n===2&&i===1)paño('solid',0xa39f91,a+.121,4.31,.041,alto-4.44,.477)
    }
    const a=l*.485,e=l*.595,d=.243
    for(let k=1;k<pisos;k++){
      const y=k*paso+.31,h=Math.min(y+paso,alto-.14)
      paño('solid',0x576c76,a,y+.31,e-a,h-y-.63,d+.012)
      paño('solid',0x777f7e,a,y+.18,e-a,.148,d+.019)
      if(n===2)paño('solid',0xa0a7a2,(a+e)*.5-.021,y+.32,.042,h-y-.68,d+.043)
    }
    pieza('solid',0x586b6b,.22,alto-2.20,l-.44,1.65,.25,.043)
    pieza('cement',0xb6b8ad,0,alto-.511,l,.285,.04,.46)
    if(n===2)for(let q=.86;q<l-.51;q+=1.54)
      paño('solid',0x92998e,q,alto-2.18,.043,1.62,.312)
    const bases=[[l*.115,l*.396],[l*.514,l*.89]]
    for(const [a,e] of bases){
      pieza('solid',0x8e9087,a,.215,e-a,.373,.89,.23)
      pieza('solid',0xb4b4a8,a,.576,e-a,.094,.873,.281)
      for(let s=a+.055;s<e;s+=n===2?.163:.317)
        paño('solid',0xa1a89c,s,.637,.028,.853,1.098)
      paño('solid',0xa6aba0,a,1.48,e-a,.047,1.127)
      for(const q of [a-.11,e-.10])pieza('cement',0xb8baae,q,.21,.21,1.40,.88,.28)
    }
  }
}

function esquinaCurvaCarrera8(b,ring,pisos,paso,n,altura,T){
  const cotas=ring.map(([x,z])=>altura(x,z))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const area=ring.reduce((s,[x,z],i)=>{
    const [X,Z]=ring[(i+1)%ring.length]
    return s+x*Z-X*z
  },0)
  const sentido=Math.sign(area),relieve=(x,z)=>base-altura(x,z)
  const piedra=0xc3b6a2,crema=0xc9c0b2,ladrillo=0xa26f5e
  const frente=new Set([9,10,11,12])
  const recortado=ring.map(([x,z])=>[982.4+.889*(x-982.4),907.8+.889*(z-907.8)])
  const terraza=.34+(pisos-1)*paso,alto=.43+pisos*paso
  const azotea=(ring,h,color)=>{
    for(const tri of T.ShapeUtils.triangulateShape(ring.map(v=>new T.Vector2(...v)),[])){
      const p=tri.map(i=>[ring[i][0],h+relieve(...ring[i]),ring[i][1]]),[a,e,c]=p
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
      b.face('cement',p,color)
    }
  }
  const ojo=(f,x,y,r,prof)=>{
    const {punto:p}=f
    const R=(a,r,prof)=>p(x+r*Math.cos(a),y+r*Math.sin(a),prof)
    for(let j=0;j<12;j++){
      const a=Math.PI*2*(12-j)/12,e=Math.PI*2*(11-j)/12
      const c=[R(a,r,prof),R(e,r,prof),p(x,y,prof)]
      b.face('solid',sentido>0?c:c.reverse(),0x55564e)
      const arco=[R(a,r+.063,prof+.065),R(e,r+.063,prof+.065),R(e,r,prof+.065),R(a,r,prof+.065)]
      b.face('solid',sentido>0?arco:arco.reverse(),0xbab2a2)
    }
  }
  for(const [r,primero,ultimo] of [[ring,1,pisos-1],[recortado,pisos-1,pisos]]){
    for(let i=0;i<r.length;i++){
      const f=fachada(b,r[i],r[(i+1)%r.length],relieve,sentido),l=f.largo
      if(l<.10)continue
      const {pieza,paño,punto:p}=f,curva=i===10||i===11,visible=frente.has(i)
      if(!visible){
        const y=primero===1?-.35:terraza
        const h=ultimo===pisos?alto:terraza
        paño('solid',ladrillo,0,y,l,h-y)
        if(l>1.95)for(let k=primero;k<ultimo;k++){
          const a=.27,e=l-.27,h=.83+k*paso
          paño('solid',0x596764,a,h,e-a,1.71,.027)
          paño('solid',0xb9aa99,a,h-.076,e-a,.069,.07)
        }
        continue
      }
      if(primero===1){
        if(visible){
          const a=Math.min(l*.24,1.44),e=l-a
          paño('solid',ladrillo,0,-.35,a,3.82)
          paño('solid',ladrillo,e,-.35,l-e,3.82)
          paño('solid',0x414c44,a,.31,e-a,2.66,-.41)
          pieza('solid',piedra,a,3.00,e-a,.438,-.14,.32)
          if(n===2)for(let s=a+.18;s<e-.08;s+=.61)
            pieza('solid',0x727d70,s,.32,.032,2.65,-.29,.076)
          if(i===9){
            const A=l*.60,E=l*.751,media=(A+E)*.5
            for(const [a,e] of [[.48,A-.26],[E+.26,l-.43]]){
              pieza('solid',ladrillo,a,.11,e-a,.437,.89,.38)
              pieza('cement',piedra,a-.019,.541,e-a+.038,.097,.85,.463)
              for(let x=a+.081;x<e-.06;x+=n===2?.184:.366){
                b.rod('solid',0x414b42,p(x,.636,1.237),p(x,1.483,1.237),.020,.019,6)
                if(n===2){
                  b.rod('solid',0x424c45,p(x,1.484,1.237),p(x,1.573,1.237),.024,.008,6)
                  if(x%1>.55)b.rod('solid',0x718055,p(x,.51,.896),p(x+.046,.887,.896),.114,.132,7)
                }
              }
              b.rod('solid',0x47554a,p(a+.07,1.433,1.237),p(e-.06,1.433,1.237),.032,.031,7)
            }
            for(const s of [A-.19,E+.19]){
              pieza('solid',ladrillo,s-.215,.118,.43,1.59,.86,.492)
              pieza('solid',0xc0b39e,s-.245,1.708,.49,.108,.823,.564)
              const r=.145,y=1.956
              for(let k=0;k<9;k++){
                const a=Math.PI*k/9,e=Math.PI*(k+1)/9
                b.rod('solid',0xd0c7b5,p(s,y-r*Math.cos(a),1.119),p(s,y-r*Math.cos(e),1.119),
                  r*Math.sin(a)+.007,r*Math.sin(e)+.007,12)
              }
            }
            for(const s of [A,E-.055,media-.033])
              pieza('solid',0x404943,s,.247,.055,1.36,1.133,.089)
            for(const y of [.276,.71,1.507])
              pieza('solid',0x48544b,A,y,E-A,.041,1.13,.093)
            for(let s=A+.063;s<E-.067;s+=n===2?.105:.192)
              pieza('solid',0xaa815a,s,.298,n===2?.087:.166,1.207,1.181,.042)
            pieza('solid',0x55725f,E+.061,1.286,.202,.109,1.353,.043)
            pieza('solid',0x70746c,E+.074,1.036,.124,.176,1.353,.051)
            const q=(s,d,y)=>[p(s,0,d)[0],y,p(s,0,d)[2]]
            const cara=[q(A,-.37,.183),q(E,-.37,.183),q(E+.155,3.68,.244),q(A-.155,3.68,.244)]
            b.face('paving',sentido>0?cara:cara.reverse(),0xb0a595,[0,0,2.09,0,2.09,1.94,0,1.94])
          }
        }else paño('solid',ladrillo,0,-.35,l,3.82)
      }
      for(let k=primero;k<ultimo;k++){
        const y=.34+k*paso,h=y+paso,d=curva?-.132:visible?-.42:-.21
        const Y=y+.61,H=h-.54
        paño('solid',curva?crema:ladrillo,0,y,l,Y-y)
        paño('solid',curva?crema:ladrillo,0,H,l,h-H)
        const a=curva?0:Math.min(l*.18,.64),e=l-a
        if(!curva){
          paño('solid',ladrillo,0,Y,a,H-Y)
          paño('solid',ladrillo,e,Y,l-e,H-Y)
        }
        const vidrio=[0x5b6d72,0x60777c,0x586d71,0x4f636a][(i+k)%4]
        paño('solid',vidrio,a,Y,e-a,H-Y,d)
        if(!curva){
          const grupos=Math.max(2,Math.round((e-a)/3.67))
          for(let j=1;j<grupos;j++){
            const s=a+j*(e-a)/grupos
            pieza('solid',ladrillo,s-.195,Y,.39,H-Y,d,.032-d)
          }
        }
        const columnas=Math.max(1,Math.round((e-a)/(visible?1.15:2.4)))
        for(let j=0;j<columnas;j++){
          const s=a+j*(e-a)/columnas
          paño('solid',0x677572,s+.015,Y,.047,H-Y,d+.06)
        }
        const canto=(color,v)=>b.face('solid',sentido>0?v:v.reverse(),color)
        canto(0x908b7e,[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)])
        canto(0xb3aa98,[p(a,Y,d),p(e,Y,d),p(e,Y,.19),p(a,Y,.19)])
        if(curva)pieza('solid',crema,0,y+.25,l,.364,-.069,.423)
        if(curva){
          const exterior=.68
          const previa=fachada(b,r[i-1],r[i],relieve,sentido)
          const siguiente=fachada(b,r[(i+1)%r.length],r[(i+2)%r.length],relieve,sentido)
          const arco=(u,h,d)=>{
            const [x,y,z]=p(u*l,h,0)
            const salida=d+.14*Math.sin(Math.PI*u)
            const empalme=i===10?siguiente:previa
            const factor=.5*(i===10?u**4:(1-u)**4)
            const X=x+salida*(f.frenteX+(empalme.frenteX-f.frenteX)*factor)
            const Z=z+salida*(f.frenteZ+(empalme.frenteZ-f.frenteZ)*factor)
            return [X,y+relieve(X,Z)-relieve(x,z),Z]
          }
          for(let j=0;j<7;j++){
            const a=j/7,e=(j+1)/7
            for(const [bajo,alto,color] of [[Y-.218,Y-.056,0xd6cbb9],[H-.081,H+.041,0xbdb29f]])
              canto(color,[arco(a,bajo,exterior),arco(a,alto,exterior),arco(e,alto,exterior),arco(e,bajo,exterior)])
            canto(vidrio,[arco(a,Y-.055,exterior-.086),arco(a,H-.080,exterior-.086),
              arco(e,H-.080,exterior-.086),arco(e,Y-.055,exterior-.086)])
            canto(0xbcb19f,[arco(a,H+.041,0),arco(e,H+.041,0),arco(e,H+.041,exterior),arco(a,H+.041,exterior)])
            if(n===2)
              b.rod('solid',0x546164,arco(a,Y-.055,exterior-.073),arco(a,H-.079,exterior-.073),.023,.022,7)
          }
          const extremo=i===10?0:1
          const retorno=[arco(extremo,Y,-.029),arco(extremo,H,-.029),
            arco(extremo,H,exterior),arco(extremo,Y,exterior)]
          canto(vidrio,i===10?retorno:retorno.reverse())
        }
        if(i===12||i===9){
          const s=i===9?l*.74:l*.13,E=i===9?l*.935:l*.33,D=i===9?1.18:1.15
          pieza('solid',piedra,s,Y-.189,E-s,.186,d,D-d)
          if(n===2)for(let x=s+.082;x<E-.085;x+=.24)
            paño('solid',0x5b6560,x,Y,.024,.762,D-.028)
          paño('solid',0x646f6a,s,Y+.746,E-s,.061,D-.018)
          if(i===12&&k>2&&l>2.65)ojo(f,l*.071,y+1.48,.213,.028)
          if(i===9&&k>2&&l>2.65){
            pieza('solid',crema,l*.042,Y-.091,.79,H-Y+.183,0,.087)
            ojo(f,l*.042+.397,y+1.52,.237,.101)
          }
        }
      }
      if(visible)pieza('solid',crema,0,(primero===1?terraza:alto)-.132,l,.163,-.062,.191)
      if(primero!==1&&i===11&&l>2){
        const a=l*.19,e=l*.82
        pieza('solid',crema,a,alto-.19,e-a,.87,-.31,.398)
        for(let j=0;j<4;j++)ojo(f,a+(j+.5)*(e-a)/4,alto+.26,.138,.101)
      }
    }
  }
  azotea(ring,terraza,0xa39c8d)
  azotea(recortado,alto,0x99978d)
  const [x,z]=[991.35,886.78]
  for(let k=0;k<4;k++){
    const a=k/4,e=(k+1)/4
    b.rod('solid',0x908069,[x-.40*a*a,.19+4.58*a,z+.15*a],[x-.40*e*e,.19+4.58*e,z+.15*e],.167-.061*a,.167-.061*e,10)
  }
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5,u=Math.cos(a),v=Math.sin(a),r=1.52+.28*Math.sin(j*1.68)
    const A=[x-.40,4.81,z+.15],B=[x-.40+u*.71,5.22,z+.15+v*.71],C=[x-.40+u*r,4.82-(j%3)*.18,z+.15+v*r]
    b.rod('solid',0x6c8456,A,B,.044,.025,7)
    b.rod('solid',0x6e8858,B,C,.024,.012,7)
    for(let k=1;k<4;k++){
      const t=k/4
      const m=[B[0]+(C[0]-B[0])*t,B[1]+(C[1]-B[1])*t,B[2]+(C[2]-B[2])*t]
      for(const lado of [-1,1]){
        const L=[m[0]+u*.10-v*lado*.31,m[1]-.061,m[2]+v*.10+u*lado*.31]
        const E=[m[0]+u*.36-v*lado*.42,m[1]-.17,m[2]+v*.36+u*lado*.42]
        const f=[m,L,E,[m[0]+u*.19,m[1]-.03,m[2]+v*.19]]
        b.face('solid',f,0x728759)
        b.face('solid',[...f].reverse(),0x728759)
      }
    }
  }
}

function numeroMarquesina85(b,f,centro,y,h,d,torre=false){
  const trazos=[
    [[.50,.50],[.22,.56],[.08,.72],[.14,.91],[.47,1],[.81,.91],[.89,.72],[.74,.56],[.50,.50],[.19,.43],[.07,.26],[.15,.09],[.49,0],[.82,.09],[.91,.26],[.77,.43],[.50,.50]],
    [[.21,.47],[.76,.47]],
    [[.10,.87],[.36,1],[.67,.96],[.84,.82],[.69,.62],[.43,.53],[.69,.47],[.88,.29],[.80,.11],[.62,.01],[.30,.01],[.10,.14]],
    [[.73,0],[.73,1],[.07,.29],[.93,.29]]
  ]
  if(torre){
    trazos[2]=trazos[0]
    trazos[3]=[[.46,0],[.20,.09],[.08,.32],[.08,.68],[.20,.91],[.46,1],[.72,.91],[.86,.68],[.86,.32],[.72,.09],[.46,0]]
  }
  for(const [i,linea] of trazos.entries()){
    const P=([x,v])=>f.punto(centro+(.69*(i-1.5)+.55*(x-.5))*(-f.sentido)*h,y+v*h,d)
    for(let j=1;j<linea.length;j++)
      b.rod('solid',0x42443d,P(linea[j-1]),P(linea[j]),.008,.008,5)
  }
}

function residencialSurCarrera8(b,f,pisos,paso,n,arista,id){
  const {largo:l,paño,pieza,punto:p}=f
  const ladrillo=id===99389724?ladrilloNovena85:id===1837102350?0xbe886d:0xca967d,altura=.43+pisos*paso,blanco=id===340796989,ochentaYCinco=id===1205593362
  const torreOccidental=id===1837102350
  if(blanco){
    paño('brick',ladrillo,0,-.36,l,paso+.36)
    if(l<3.2)paño('brick',ladrillo,0,paso,l,altura-paso)
    else paño('solid',0xe3e1da,0,paso,l,altura-paso)
    pieza('solid',0xc8c6bd,0,altura-.29,l,.61,0,.105)
  }else paño('brick',ladrillo,0,-.36,l,altura+.36)
  if(l<2.6)return
  if(id===99389724){
    for(let k=0;k<pisos;k++){
      const y=.64+k*paso
      paño('glass',0x54666b,.12,y,l-.24,k===0?2.14:1.61,.045)
      for(let a=.38;a<l-.24;a+=n===2?1.42:2.84)
        paño('solid',0x535a57,a,y,.037,k===0?2.14:1.61,.061)
    }
    return
  }
  const frente=ochentaYCinco?f.frenteZ>.28||f.frenteX>.50:f.frenteZ<-.28
  const M=Math.max(1,Math.round(l/(frente?3.72:5.2))),w=l/M
  for(let k=0;k<pisos;k++){
    const y=.70+k*paso
    for(let j=0;j<M;j++){
      const a=(j+(torreOccidental&&frente?.08:.16))*w
      const ancho=(torreOccidental&&frente?.84:.69)*w
      paño(blanco?'solid':'glass',blanco?0x566066:0x536065,a,y,ancho,1.86,.034)
      if(torreOccidental&&frente&&j===0)
        paño('cement',k>pisos-3?0xcac7bc:0xb6a595,.09,y-.16,l-.18,.11,.064)
      if(n===2&&frente&&(torreOccidental||ochentaYCinco))
        paño('solid',0x444b47,a+ancho*.51,y+.02,.035,1.81,.056)
      if(frente&&k>0&&(blanco||(arista+j)%3!==2)){
        if(blanco&&j===0){
          pieza('solid',0xe0ded4,.12,y-.25,l-.24,.23,-.01,n===2?.78:.40)
          paño('solid',0xd0d1c9,.12,y+.59,l-.24,.057,n===2?.795:.415)
        }
        const d=n===2?.72:.36
        pieza(blanco?'cement':'brick',blanco?0xc1bfb4:ladrillo,a-.08,y-.22,ancho+.16,.24,.017,d)
        const tono=ochentaYCinco?0x394340:0x879795
        paño(ochentaYCinco?'solid':'glass',tono,a,y+.01,ancho,.68,d+.031)
        paño('solid',0x535c54,a,y+.69,ancho,.052,d+.044)
        if(!blanco&&n===2&&ancho>1.24){
          const cara=(v,c)=>b.face('solid',f.sentido>0?v:v.reverse(),c)
          for(const [s,t,D,F] of [[a-.22,a,d-.22,d+.031],[a+ancho,a+ancho+.22,d+.031,d-.22]]){
            cara([p(s,y+.01,D),p(s,y+.66,D),p(t,y+.66,F),p(t,y+.01,F)],tono)
          }
        }
        if(n===2)paño('solid',blanco?0x979c96:0x626964,a+ancho*.54,y+.03,.029,.67,d+.053)
      }
    }
  }
  if(frente&&(id===576957518||id===20840488)&&n===2&&l>5){
    const a=l*.17,e=l*.66
    const claro=id===20840488
    pieza('solid',claro?0x747b72:0xa09578,a,.17,e-a,1.73,.10,.33)
    for(let x=a+.11;x<e;x+=.25)paño('solid',claro?0xc9c8be:0xb1926d,x,.29,claro?.027:.13,1.35,.468)
    if(claro)for(const y of [.33,1.58])paño('solid',0xc9c8be,a,y,e-a,.045,.48)
    for(const x of [a-.46,e+.16]){
      pieza('cement',0xa39f94,x,.16,.29,.44,.42,.59)
      b.rod('solid',0x697552,p(x+.15,.65,.74),p(x+.17,.95,.74),.16,.20,7)
    }
  }
}

const letrasCabrera85={
  C:[[[.67,.88],[.53,1],[.18,1],[0,.78],[0,.21],[.18,0],[.53,0],[.68,.12]]],
  A:[[[0,0],[.34,1],[.68,0]],[[.15,.39],[.54,.39]]],
  B:[[[0,0],[0,1],[.49,1],[.66,.83],[.66,.66],[.44,.52],[0,.52]],[[.44,.52],[.67,.35],[.67,.15],[.48,0],[0,0]]],
  R:[[[0,0],[0,1],[.49,1],[.66,.84],[.66,.65],[.49,.50],[0,.50]],[[.36,.50],[.69,0]]],
  E:[[[.67,1],[0,1],[0,0],[.67,0]],[[0,.53],[.54,.53]]]
}

function muroCabrera85(b,f,n){
  const {largo:l,punto:p,sentido}=f
  const a=l*.66,e=l-.23,arco=s=>1.07+.62*Math.sin(Math.PI*(s-a)/(e-a)*.88)
  const P=(s,y,d=0)=>p(s,y,arco(s)+d)
  const frente=(m,v,c)=>b.face(m,sentido>0?v:v.reverse(),c)
  const N=n===2?16:8
  for(let j=0;j<N;j++){
    const s=a+j*(e-a)/N,t=a+(j+1)*(e-a)/N
    frente('solid',[P(s+.011,.20),P(s+.011,1.23),P(t-.010,1.23),P(t-.010,.20)],0xa87660)
    frente('solid',[P(t-.01,1.23,-.22),P(t-.01,1.23),P(s+.011,1.23),P(s+.011,1.23,-.22)],0xa17a66)
    for(const y of [1.31,1.90])b.rod('solid',0x333733,P(s,y,.02),P(t,y,.02),.024,.024,6)
    b.rod('solid',0x333733,P(s+.07,1.23,.01),P(s+.06,1.69,.04),.017,.015,6)
    b.rod('solid',0x333733,P(s+.06,1.69,.04),P(s+.10,1.90,.14),.015,.012,6)
  }
  if(n!==2)return
  let paso=l*.84
  for(const letra of 'CABRERA'){
    for(const linea of letrasCabrera85[letra])for(let j=1;j<linea.length;j++){
      const [a,y]=linea[j-1],[e,h]=linea[j]
      b.rod('solid',0x393b33,P(paso-sentido*a*.135,.91+y*.20,.027),
        P(paso-sentido*e*.135,.91+h*.20,.027),.012,.012,6)
    }
    paso-=sentido*.143
  }
}

function torreOchenta85(b,ring,pisos,paso,n,altura,T){
  const cotas=ring.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z)=>base-altura(x,z)
  const ladrillo=0xcf987f
  const cx=ring.reduce((s,p)=>s+p[0],0)/ring.length,cz=ring.reduce((s,p)=>s+p[1],0)/ring.length
  const signo=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  for(const [desde,hasta,escala] of [[0,pisos-5,1],[pisos-5,pisos-2,.86],[pisos-2,pisos,.71]]){
    const planta=ring.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala])
    const alto=.43+hasta*paso
    for(let i=0;i<planta.length;i++){
      const f=fachada(b,planta[i],planta[(i+1)%planta.length],relieve,signo)
      const {largo:l,paño,pieza,punto:p}=f
      const calle=i===3
      if(!desde&&calle){
        const ingreso=l*.45
        for(const [a,e] of [[.45,ingreso-.26],[ingreso+3.5,l-.44]]){
          pieza('brick',ladrillo,a,.16,e-a,.49,1.63,.26)
          for(const h of [.73,1.57])paño('solid',0x454843,a,h,e-a,.053,1.92)
          for(let j=a+.19;j<e-.10;j+=n===2?.22:.45){
            b.rod('solid',0x373d37,p(j,.67,1.87),p(j,1.43,1.87),.015,.013,5)
            if(n===2)b.rod('solid',0x373d37,p(j,1.43,1.87),p(j,1.59,1.94),.014,.012,5)
          }
        }
        muroCabrera85(b,f,n)
        if(n===2){
          pieza('cement',0xbab8ad,ingreso-.67,1.05,.41,.23,1.91,.066)
          numeroMarquesina85(b,f,ingreso-.47,1.115,.10,1.991,true)
          for(const q of [ingreso-1.39,ingreso+4.29]){
            pieza('brick',ladrillo,q-.63,.22,1.26,.31,1.94,.62)
            for(let j=0;j<7;j++){
              const ang=j*Math.PI*2/7
              b.rod('solid',0x62754d,p(q,.52,2.24),p(q+.29*Math.cos(ang),.80+.07*(j%3),2.24+.21*Math.sin(ang)),.031,.077,5)
            }
          }
        }
      }
      paño('brick',ladrillo,0,desde?.43+desde*paso:-.36,l,alto-(desde?.43+desde*paso:-.36))
      const M=Math.max(1,Math.round(l/(calle?4.0:5.2))),w=l/M
      for(let k=desde;k<hasta;k++){
        const y=.73+k*paso
        for(let j=0;j<M;j++){
          const a=(j+.14)*w,e=(j+.86)*w,centro=j>=M*.31&&j<=M*.64
          const vuelo=calle&&!centro&&k>0?.53:0
          if(vuelo){
            const q=a-.09,r=e+.10,d1=vuelo-.20,d2=vuelo+.035
            const Q=(m,c,v)=>b.face(m,signo>0?v:v.reverse(),c)
            for(const [z,Y] of [[y-.25,y],[y+1.78,y+2.06]]){
              pieza('brick',ladrillo,q,z,r-q,Y-z,0,vuelo)
            }
            Q('solid',0x6b7a75,[p(q-.29,y,.048),p(q-.29,y+1.78,.048),p(q,y+1.78,d1),p(q,y,d1)])
            Q('solid',0x6b7a75,[p(r,y,d1),p(r,y+1.78,d1),p(r+.25,y+1.78,.048),p(r+.25,y,.048)])
            paño('solid',0x626c68,q,y,r-q,1.78,d2)
            if(n===2)for(const s of [q+.13,(q+r)*.5,r-.12])paño('solid',0x4f5a54,s,y,.032,1.78,d2+.012)
          }else paño('glass',0x51635f,a,y,e-a,1.78,.031)
          if(calle&&centro&&k>0){
            const d=n===2?.72:.43
            pieza('brick',ladrillo,a-.14,y-.27,e-a+.26,.25,0,d)
            paño('glass',0x75817a,a,y+.014,e-a,.61,d+.026)
            paño('solid',0x3c443e,a,y+.62,e-a,.046,d+.042)
            if(n===2&&j===Math.round(M*.48)&&k%2===1){
              pieza('brick',ladrillo,e-.48,y-.01,.42,.24,d-.40,.31)
              b.rod('solid',0x67764f,p(e-.28,y+.19,d-.19),p(e-.24,y+.46,d-.16),.114,.132,6)
            }
          }
        }
      }
      pieza('brick',ladrillo,0,alto-.12,l,.29,-.04,.10)
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>[planta[i][0],alto+relieve(...planta[i]),planta[i][1]])
      const [a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa7a295)
    }
  }
}

function concretoNovena85(b,f,pisos,paso,n,arista){
  const {largo:l,paño,pieza,punto:p}=f
  const gris=0xbdb9ac,alto=.43+pisos*paso
  paño('cement',gris,0,-.36,l,alto+.36)
  if(l<1.64)return
  const frente=f.frenteZ>.44&&l>3.8
  if(frente){
    pieza('cement',gris,.04,2.77,l-.08,.36,-.035,.82)
    for(let k=0;k<3;k++)pieza('cement',gris,.29,.104+.13*k,l-.58,.14,.11,1.21-.24*k)
    for(const x of [.37,l-.41]){
      pieza('cement',0xb2aca0,x-.16,.21,.39,.47,1.01,.69)
      b.rod('solid',0x66764e,p(x,.64,1.39),p(x+.11,.97,1.43),.17,.20,7)
    }
  }
  for(let k=0;k<pisos;k++){
    const y=(k===0?.43:.74)+k*paso
    const margen=frente?.39:l*.19
    paño('solid',0x546563,margen,y,l-2*margen,k===0?2.08:1.70,.039)
    if(frente&&k>0){
      pieza('cement',gris,.04,y-.32,l-.08,.24,-.035,.46)
      if(n===2)for(let x=margen+.94;x<l-margen-.21;x+=1.09)
        paño('solid',0x777e74,x,y,.039,1.70,.055)
    }
  }
  if(arista%2===0)paño('solid',0xa9a79a,0,alto-.28,l,.30,.054)
}

function frentesOccidentalesCarrera8(b,f,pisos,paso,n,i,tipo){
  const {largo:l,paño,pieza,punto:p}=f,alto=.43+pisos*paso
  if(l<.20)return
  const bajo=tipo==='pabellonClaroCarrera8',terraza=tipo==='terrazaBajaCarrera8'
  const arcilla=0xa27260,claro=terraza?0xbcb3a0:0xc8c4b9
  const frente=f.frenteZ>.28||f.frenteX>.39
  const bloque=bajo?claro:frente&&i%3!==0?claro:arcilla
  if(terraza&&i===2){
    const corte=l*.56,muro=0xb6b2a5
    paño('cement',muro,0,2.79,l,alto-2.79)
    paño('solid',0x556059,0,.21,l,2.58,-1.11)
    for(let j=1;j<6;j++)paño('solid',0x73796e,j*l/6,.23,.055,2.48,-1.045)
    pieza('cement',muro,corte-.20,.21,.38,2.71,-1.12,1.17)
    pieza('cement',muro,0,2.72,l,.23,-1.15,1.47)
    for(let k=1;k<pisos;k++){
      const y=k*paso+.51
      for(let j=0;j<3;j++){
        const a=corte+j*(l-corte)/3+.23
        const w=(l-corte)/3-.47
        pieza('solid',0x4c5552,a,y,w,1.69,.028,.093)
        paño('solid',0x6e8380,a+.074,y+.072,w-.148,1.54,.131)
        if(n===2)paño('solid',0x4b5350,a+w*.50,y+.069,.038,1.545,.153)
      }
      pieza('solid',0x4e5a57,.27,y,corte-.52,1.66,.009,.055)
      pieza('cement',muro,.10,y-.28,corte-.12,.225,0,.55)
      if(n===2){
        for(let x=.80;x<corte-.14;x+=.94)
          paño('solid',0x9b9e93,x,y,.028,1.62,.074)
        for(let j=0;j<4;j++){
          const x=.41+j*(corte-.80)/4
          b.rod('solid',0x667d53,p(x,y+.02,.45),p(x+.09,y-.22,.57),.117,.10,6)
        }
      }
    }
    pieza('cement',muro,.09,alto-.12,l-.18,.34,0,.31)
    for(let j=0;j<5;j++){
      const a=.42+j*(l-.83)/5
      b.rod('solid',0x65794e,p(a,alto+.25,.15),p(a+.17,alto+.63,.14),.16,.20,7)
    }
    if(n===2){
      const a=l-.19,e=a-2.12
      pieza('cement',0xbcbcaa,e,2.68,2.16,.38,.02,.84)
      numeroMarquesina85(b,f,e+1.07,2.81,.15,.879)
      pieza('solid',0x806949,e-.37,.68,.065,.084,.14,.67)
      pieza('cement',0xaf9d79,e-.52,.23,.28,.49,.16,.71)
      pieza('solid',0xa57850,.28,.22,1.17,.34,.70,.62)
      for(let j=0;j<5;j++){
        const q=.44+j*.18
        b.rod('solid',0x6f804e,p(q,.55,1.02),p(q+.03,.88+.055*(j%3),1.02),.14,.18,6)
        b.rod('solid',0xad5d7b,p(q+.03,.83,1.02),p(q+.05,.98+.026*j,1.03),.057,.044,6)
      }
      for(let x=e+.11;x<a;x+=.10)
        pieza('solid',0xad6f43,x,.25,.065,2.28,-.09,.051)
      for(let j=0;j<3;j++)
        pieza('cement',0xa7a299,e-.10,.21+.09*j,2.40,.09,.67-.18*j,.19)
      for(let x=.37;x<e-.30;x+=.33)
        b.rod('solid',0x70805b,p(x,.31,.68),p(x+.05,.63,.70),.155,.166,7)
    }
    return
  }
  paño('solid',bloque,0,-.44,l,alto+.44)
  const naves=Math.max(1,Math.round(l/(bajo?3.87:3.43))),w=l/naves
  for(let k=0;k<pisos;k++){
    const y=.35+k*paso,h=y+(k===0?2.15:2.41)
    for(let j=0;j<naves;j++){
      const margen=bajo?.292:terraza?.131:j%5===1?.32:.14
      const a=j*w+w*margen,e=(j+1)*w-w*(bajo?.31:.14)
      if(e-a<.13)continue
      const d=frente?.031:.020
      paño('solid',j%3!==2?0x576560:0x64716b,a,y,e-a,h-y,d)
      if(!bajo&&frente){
        paño('solid',0x859088,(a+e)*.5-.026,y+.045,.053,h-y-.09,d+.034)
        pieza('solid',claro,a-.047,y-.088,e-a+.096,.107,0,terraza?.42:.22)
      }
      if(!terraza&&!bajo&&frente&&j%5===1)
        pieza('solid',arcilla,j*w,y-.31,w*.27,paso,.022,.17)
    }
  }
  pieza('solid',claro,0,alto-.221,l,.264,-.04,terraza?.31:.139)
  if(bajo&&frente){
    for(let s=.33;s<l-.22;s+=n===2?.47:.92){
      const [x,y,z]=p(s,.42,1.78)
      b.rod('solid',0x72835c,[x,y-.19,z],[x+.027,y+.46+.138*Math.sin(s*1.43),z-.03],.20,.226,7)
    }
  }else if(frente&&!terraza&&l>7){
    for(let s=.67;s<l-1.58;s+=2.6){
      const e=s+1.73,y=alto+.1,h=y+.72
      b.rod('solid',0xa2a69b,p(s,y,.0),p(s,h,.06),.04,.039,7)
      b.rod('solid',0xa2a69b,p(s,h,.06),p((s+e)*.5,h+.286,-.59),.045,.044,7)
      b.rod('solid',0xa2a69b,p((s+e)*.5,h+.286,-.59),p(e,h,.06),.045,.044,7)
    }
  }
}

function antejardinCarrera8(b,n){
  const contorno=[[1003.42,.316,844.41],[1003.69,.316,856.27],[1008.69,.316,857.61],[1009.09,.316,845.61]]
  b.face('grass',contorno,0x889374,[0,0,0,5.21,2.49,5.8,2.69,.11])
  const x=1008.23
  for(const [a,e] of [[845.73,849.48],[851.19,856.82]]){
    b.box('solid',0xa3a497,x,.311,(a+e)*.5,.272,.188,e-a,.027)
    if(n===2)for(let z=a+.11;z<e-.083;z+=.212)
      b.rod('solid',0x818d81,[x,.393,z],[x,.873,z],.016,.016,6)
    b.rod('solid',0x939c92,[x,.874,a],[x,.874,e],.026,.025,7)
  }
  if(n===2)for(let k=0;k<8;k++){
    const z=845.29+k*1.24,x=1006.81+.37*Math.sin(k*1.21)
    b.rod('solid',0x768455,[x,.25,z],[x-.023,.40+.19*Math.sin(k*2.73)**2,z],.126,.184,7)
  }
}

function mobiliarioCruceCarrera8(b,n){
  for(const [x,z] of [[1024.48,861.95],[1044.87,856.73]]){
    for(const d of [0,1.04])
      b.box('cement',0xb6b4a8,x+d,.318,z,.86,.068,.61,.028)
  }
  const postes=[[1022.58,857.85],[1015.94,849.25]]
  for(const [x,z] of postes){
    b.rod('cement',0xa5a69a,[x,.19,z],[x-.02,7.14,z+.028],.144,.092,10)
    b.box('solid',0x777f77,x+.111,2.61,z,.22,.58,.392)
    if(n===2)for(let y=5.36;y<6.01;y+=.272)
      b.rod('solid',0x565b51,[x-.019,y,z],[x-.042,y,z+.466],.025,.025,6)
  }
  if(n===2)for(let k=0;k<3;k++){
    const tramo=t=>[postes[0][0]+t*(postes[1][0]-postes[0][0]),5.38+k*.27-.29*Math.sin(t*Math.PI),
      postes[0][1]+t*(postes[1][1]-postes[0][1])]
    for(let j=0;j<10;j++)b.rod('solid',0x575c56,tramo(j/10),tramo((j+1)/10),.014,.014,6)
  }
  const a=1004.04,d=882.85
  b.box('cement',0xa6a49b,a,1.06,d,.72,1.89,.57,.06)
  b.box('solid',0x757970,a,1.62,d-.292,.386,.227,.024,.06)
  if(n===2)for(const [[x,y],[X,Y]] of [
    [[-.18,1.33],[-.06,.97]],[[-.06,.97],[.10,1.38]],[[.07,1.15],[.194,1.33]],[[.194,1.33],[.25,1.12]]
  ])b.rod('solid',0x756e69,[a+x,y,d-.306],[a+X,Y,d-.306],.022,.022,6)
}

function gimnasioEsquinaCarrera8(b,n){
  const x=1025.49,z=855.32
  b.box('cement',0xb0ad9f,x,.24,z,3.11,.128,2.54,.055)
  const p=(a,h,d)=>[x+a,h,z+d]
  for(const a of [-.69,.64]){
    b.rod('solid',0x5f7489,p(a,.295,-.35),p(a,1.72,-.311),.069,.062,9)
    b.rod('solid',0x5f7489,p(a,.295,.63),p(a,.919,.39),.063,.055,9)
    b.rod('solid',0x9fa9a9,p(a,1.22,-.313),p(a,.56,.44),.043,.040,8)
    b.rod('solid',0x547183,p(a,1.73,-.31),p(a,1.84,-.08),.051,.045,8)
    const [x,y,z]=p(a,.532,.534)
    b.box('solid',0x626b69,x,y,z,.235,.059,.39,.05)
  }
  b.rod('solid',0x899695,p(-.69,1.22,-.29),p(.64,1.22,-.29),.055,.055,9)
  if(n===2){
    b.rod('solid',0x747f79,p(1.13,.21,-.46),p(1.13,1.78,-.46),.032,.032,7)
    const cara=(m,c,a,e,y,h,d)=>b.face(m,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],c)
    cara('solid',0xe0ded3,.907,1.353,1.31,1.78,-.427)
    cara('solid',0x557688,.923,1.339,1.693,1.756,-.423)
    for(const y of [1.42,1.46,1.50,1.54])
      cara('solid',0x7d8984,.959,1.289,y,y+.015,-.42)
  }
}

function plazaFrentePabellon85(b,n){
  const esquina=[[1043.1,.309,851.75],[1043.9,.309,861.92],[1071.9,.309,861.24],[1074.6,.309,853.52]]
  b.face('grass',esquina,0x7e8b64,[0,0,0,6.1,18,6.1,18,0])
  b.face('grass',[[1043.1,.309,851.75],[1074.6,.309,853.52],[1072.6,.309,848.2],[1044.7,.309,847.5]],
    0x7d8963,[0,2.2,18,3.1,17,0,1,0])
  if(n===2)for(const [x,z] of [[1069.7,857.65],[1049.4,856.60]]){
    b.box('cement',0xbfb9a8,x,.322,z,.57,.046,.42,.045)
    b.box('solid',0x9e9c8d,x,.348,z,.481,.012,.327,.045)
  }
}

function parqueElRetiro85(b,n){
  const x=1043.8,z=886.91,ancho=15.96,fondo=8.74
  const R=(s,t,y)=>[x+s-.041*t,y,z+t+.041*s]
  const plano=(m,c,a,e,p,q,y)=>b.face(m,[R(a,p,y),R(a,q,y),R(e,q,y),R(e,p,y)],c,
    [a*.55,p*.53,a*.55,q*.53,e*.55,q*.53,e*.55,p*.53])
  plano('pavers',0xc1a58c,-1.42,ancho+1.14,-1.20,.07,.209)
  plano('solid',0x6b9384,0,ancho,0,fondo,.215)
  plano('solid',0x5e8391,.055,ancho*.56,.052,fondo-.053,.221)
  const lados=[[0,0,ancho,0],[ancho,0,ancho,fondo],[ancho,fondo,0,fondo],[0,fondo,0,0]]
  for(const [x,z,X,Z] of lados){
    const largo=Math.hypot(X-x,Z-z),u=(X-x)/largo,v=(Z-z)/largo
    const P=(a,h)=>R(x+a*u,z+a*v,h)
    for(let j=0,m=Math.ceil(largo/2.01);j<m;j++){
      const s=j*largo/m,e=(j+1)*largo/m
      b.rod('solid',0x46564b,P(s,.196),P(s,1.34),.044,.043,7)
      if(x===0&&z===0&&j===3)continue
      for(const y of [.36,.94,1.31])b.rod('solid',0x46594b,P(s,y),P(e,y),.031,.031,6)
      if(n===2){
        for(let a=s+.151;a<e-.05;a+=.268){
          b.rod('solid',0x405549,P(a,.355),P(a,.941),.009,.009,5)
          b.rod('solid',0x43574a,P(a,.946),P(a,1.305),.015,.015,6)
        }
        for(const y of [.56,.74])b.rod('solid',0x516359,P(s+.044,y),P(e-.039,y),.009,.009,5)
      }
    }
  }
  const s=5.29,t=3.17
  for(const u of [-.76,.76])for(const v of [-.61,.61])
    b.rod('solid',0x91a64c,R(s+u,t+v,.25),R(s+u,t+v,3.26),.069,.065,9)
  plano('solid',0x76964f,s-.79,s+.79,t-.63,t+.63,1.43)
  for(let i=0;i<10;i++){
    const a=Math.PI*i/10,e=Math.PI*(i+1)/10
    const arco=(a,t)=>R(s+.924*Math.cos(a),t,3.14+.42*Math.sin(a))
    b.face('solid',[arco(e,t-.78),arco(e,t+.78),arco(a,t+.78),arco(a,t-.78)],
      i<3||i>6?0x94b3c6:0xc4d6dc)
  }
  for(let i=0;i<8;i++){
    const a=i/8,e=(i+1)/8
    const Q=(k,d,y=0)=>R(s+d,t+.59+2.96*k,.27+1.18*(1-k)**1.61+y)
    b.face('solid',[Q(a,-.367),Q(e,-.367),Q(e,.367),Q(a,.367)],0x55869c)
    for(const d of [-.365,.365])b.rod('solid',0x5687a0,Q(a,d,.035),Q(e,d,.035),.045,.041,7)
  }
  const domo=(a,k)=>R(11.96+1.58*Math.cos(a)*Math.cos(k),4.91+1.58*Math.sin(a)*Math.cos(k),.27+1.17*Math.sin(k))
  for(let j=0;j<12;j++){
    const a=Math.PI*j/6
    for(let i=0;i<5;i++){
      const k=Math.PI*i/10,e=(i+1)*Math.PI/10
      b.rod('solid',0x526057,domo(a,k),domo(a,e),.029,.029,7)
      if(i<4)b.rod('solid',0x526057,domo(a,k),domo(a+Math.PI/6,k),.029,.029,7)
    }
  }
  const P=R(2.11,-1.59,1.0)
  b.box('solid',0x7d776a,...P,.58,1.58,.51,.042)
  const placa=R(2.11,-1.88,1.41)
  b.rod('solid',0x98785a,placa,R(2.11,-1.925,1.41),.161,.153,18)
  if(n===2){
    const relieve=([x,y])=>R(2.11+x,-1.941,1.41+y)
    for(const banda of [
      [[-.054,-.047],[-.070,.062],[-.012,.099],[.043,.074]],
      [[-.054,-.047],[.043,.074],[.055,.018],[.008,-.041]],
      [[-.058,-.053],[.008,-.041],[.070,-.102],[-.082,-.103]]
    ])b.face('solid',banda.map(relieve).reverse(),0xa88762)
    const a=R(ancho-.26,-1.62,.18),e=R(ancho-.26,-1.62,.91)
    b.rod('solid',0x606760,a,e,.189,.208,12)
    b.rod('solid',0x747a70,R(ancho-.26,-1.62,.85),e,.211,.216,12)
  }
  const [X,,Z]=R(ancho-1.2,-1.68,0)
  b.box('solid',0xa18169,X,.62,Z,1.58,.114,.43,.041)
  for(const d of [-.64,.64])b.box('solid',0x5d6255,X+d,.34,Z,.08,.56,.36)
}

function silleriaVuelta85(b,f,n){
  const {largo:l,punto:p,sentido}=f
  const cara=(c,v)=>b.face('solid',sentido>0?v:v.reverse(),c)
  const Q=(s,d,y)=>{
    const [x,,z]=p(s,0,d)
    return [x,y,z]
  }
  const fin=Math.min(11.68,l-.55)
  const linea=s=>1.24-.50*Math.max(0,1-s/2.21)**2
  const tono=[0xb29f83,0xbca888,0xb7a68a,0xb3a18a]
  const zocalo=(s,e,d,D,y,h,c)=>cara(c,[Q(s,d,y),Q(s,d,h),Q(e,D,h),Q(e,D,y)])
  for(let s=.36;s<fin;s+=.55){
    const e=Math.min(fin,s+.55),d=linea(s),D=linea(e)
    zocalo(s,e,d,D,-.085,.197,0x9c8a72)
    for(let j=0;j<4;j++){
      const y=.19+j*.264,h=y+.245
      zocalo(s,e,d,D,y,h,tono[(Math.floor(s/.55)+j)%4])
      zocalo(s,e,d+.003,D+.003,h,h+.019,0x987765)
      if(n===2){
        for(let fila=1;fila<=3;fila++){
          const h=y+fila*.057
          zocalo(s,e,d+.006,D+.006,h,h+.010,0xa18d76)
        }
      }
    }
    cara(0xb6a48b,[Q(s,d,1.246),Q(e,D,1.246),Q(e,D-.25,1.246),Q(s,d-.25,1.246)])
    b.rod('solid',0x69716c,Q(s,d-.043,1.86),Q(e,D-.043,1.86),.028,.028,7)
    for(let x=s+.09;x<e;x+=n===2?.175:.275){
      const t=linea(x)
      b.rod('solid',0x5f6963,Q(x,t-.038,1.245),Q(x,t-.038,1.84),.023,.020,7)
      b.rod('solid',0x5f6963,Q(x,t-.038,1.84),Q(x,t-.141,1.975),.02,.017,6)
    }
  }
  for(const [s,extender] of [[.36,-.28],[fin,.36]]){
    const d=linea(s),e=s+extender
    const interior=extender<0?.16:.31
    const final=[Q(s,d,-.085),Q(s,d,1.246),Q(e,interior,1.246),Q(e,interior,-.085)]
    cara(0xa9977e,extender<0?final.reverse():final)
  }
}

function prismaSur(b,f,pisos,paso,n,arista) {
  const {largo,paño,pieza,punto}=f
  const alto=.43+pisos*paso, sobreSeptima=arista===3
  paño('brick',0xd2a083,0,-.48,largo,alto+.48)
  const w=largo/Math.max(1,Math.round(largo/3.27))
  for(let p=0;p<pisos;p++){
    const y=.47+p*paso
    for(let j=0;j*w<largo-.05;j++){
      const s=j*w+w*.18
      if(sobreSeptima&&p>0&&j*w>largo*.68)continue
      const vano=Math.min(largo-s-.10,w*(p===0?.78:.64))
      const altura=p===0?2.10:1.62, base=y+(p===0?0:.38)
      paño('solid',0x4b585b,s,base,vano,altura,.031)
      paño('solid',p%3===1?0x677572:0x576765,s+.067,base+.068,vano-.13,altura-.13,.043)
      if(n)paño('solid',0x8e8c80,s,base,vano,.068,.097)
      if(n===2)paño('solid',0x8d9085,s+vano*.49,y+(p===0?0:.38),.054,p===0?2.10:1.62,.049)
    }
  }
  if(sobreSeptima){
    const c=largo*.80, y=alto-2.95, r=.57, segmentos=n===2?16:10
    const p=(i,radio,d)=>punto(c+radio*Math.cos(i*2*Math.PI/segmentos),
      y+radio*Math.sin(i*2*Math.PI/segmentos),d)
    for(let i=0;i<segmentos;i++){
      b.face('solid',[punto(c,y,.029),p(i+1,r,.029),p(i,r,.029)],0x514e47)
      b.face('brick',[p(i,r,.044),p(i+1,r,.044),p(i+1,r+.095,.044),p(i,r+.095,.044)],0xb4856a)
    }
    for(const a of [.12,largo-.77])pieza('brick',0xca987a,a,alto-1.51,.65,1.89,0,.17)
  }
  pieza('brick',0xd7a686,0,alto-.13,largo,.31,0,.12)
}

// Revestimiento del cruce ciclista sobre el carril existente en la Séptima.
function cruceCiclista(b,d) {
  const tramo=d[2].filter(([tipo])=>tipo===7).flatMap(([,r])=>
    r.slice(1).map((p,i)=>[r[i],p])).find(([[x,z],[X,Z]])=>
      z<873.2&&Z>887.3&&x>1183&&X<1189&&X>1182)
  if(!tramo)return
  const [[x,z],[X,Z]]=tramo
  // El refugio central ocupa x>=1185,8 en este cruce. Ambas marcas
  // quedan por fuera de su cara oeste, incluida la nariz del sardinel.
  const P=(l,s,y)=>[x+(X-x)*(l-z)/(Z-z)+s-.94,y,l]
  const plano=(m,c,a,e,s,t,y)=>b.face(m,
    [P(a,s,y),P(e,s,y),P(e,t,y),P(a,t,y)],c,
    [s/6.3,a/6.3,s/6.3,e/6.3,t/6.3,e/6.3,t/6.3,a/6.3])
  for(let i=0;i<14;i++){
    const a=873.2+i, e=Math.min(a+1,887.3)
    plano('road',i%4===2?0xbac5a3:0xc5d0ad,a,e,-1.07,1.07,.203)
    if(i%4===1)plano('paint',0xb99e60,a+.09,a+.85,-.038,.038,.212)
    for(const signo of [-1,1]){
      const borde=signo*.98
      plano('paint',0xd0cebd,a+.14,a+.63,borde-.065,borde+.065,.213)
    }
  }
}

// Jardín perimetral de la torre vidriada, observación de octubre de 2025.
// Los dos paños quedan dentro del antejardín y dejan libre la esquina.
function jardinTorreVidrio(b,n) {
  const paños=[[[1170.25,850.0],[1170.25,863.35]],[[1164.19,867.36],[1158.9,867.31]]]
  for(const [a,e] of paños){
    const l=Math.hypot(e[0]-a[0],e[1]-a[1]), ux=(e[0]-a[0])/l, uz=(e[1]-a[1])/l
    const P=(s,t,h)=>[a[0]+ux*s+uz*t,h,a[1]+uz*s-ux*t]
    const N=Math.ceil(l/1.3)
    for(let i=0;i<N;i++){
      const t=i*l/N,u=(i+1)*l/N
      for(const borde of [-1,1]){
        const a=P(t,borde*.45,.06),c=P(u,borde*.45,.06)
        const d=P(u,borde*.45,.51),e=P(t,borde*.45,.51)
        b.face('cement',borde>0?[a,e,d,c]:[a,c,d,e],0xbcb7ae,
          borde>0?[t,0,t,.45,u,.45,u,0]:[t,0,u,0,u,.45,t,.45])
        const s=borde*.33
        const tapa=[P(t,borde*.45,.54),P(t,s,.54),P(u,s,.54),P(u,borde*.45,.54)]
        b.face('solid',borde>0?tapa:tapa.reverse(),0x9d9c95)
      }
      b.face('grass',[P(t,-.33,.49),P(u,-.33,.49),P(u,.33,.49),P(t,.33,.49)],0x71805b)
    }
    for(const [s,invertir] of [[0,false],[l,true]]){
      const final=[P(s,.45,.06),P(s,-.45,.06),P(s,-.45,.54),P(s,.45,.54)]
      b.face('cement',invertir?final.reverse():final,0xbcb7ae)
    }
    if(n!==2)continue
    for(let i=1;i*1.02<l-.22;i++){
      const s=i*1.02
      const t=i%2?.12:-.12
      for(let hoja=0;hoja<7;hoja++){
        const a=hoja*2.4, alcance=.13+.02*(hoja%3)
        const d=Math.cos(a)*alcance,e=Math.sin(a)*alcance
        const p=[P(s-.016,t,.50),P(s+.016,t,.50),P(s+d,t+e,.70+.018*((i+hoja)%4))]
        const color=[0x526542,0x687950,0x75895d][(i+hoja)%3]
        b.face('solid',p,color)
        b.face('solid',[p[0],p[2],p[1]],color)
      }
    }
  }
}

function espacioCarreraNovena85(b,n){
  if(!n)return
  const x=879.4,z=-.015
  const P=(y,Z)=>[x+z*(Z-846),y,Z]
  for(const [a,e] of [[834.3,842.1],[843.0,849.3]])for(let s=a;s<e-.05;s+=1.69){
    const t=Math.min(e,s+1.69)
    b.face('solid',[P(.24,s),P(1.48,s),P(1.48,t),P(.24,t)],0x577b91)
    b.face('solid',[P(.24,t),P(1.48,t),P(1.48,s),P(.24,s)],0x577b91)
    if(n===2)b.rod('solid',0x667475,P(.20,s),P(1.50,s),.024,.022,6)
  }
  if(n!==2)return
  for(const Z of [850.48,851.92,853.41]){
    const X=x-.43-.19*(Z-850)
    b.rod('solid',0xcc8847,[X,.18,Z],[X,.71,Z],.18,.042,8)
    b.rod('solid',0xe1dbcd,[X,.50,Z],[X,.59,Z],.096,.073,8)
  }
  b.box('solid',0x8e9088,880.23,.55,862.02,.37,.65,.33)
  for(const [X,Z] of [[881.04,860.11],[882.26,860.81],[883.51,861.49]])for(let j=0;j<4;j++){
    const y=.21+j*.137
    b.rod('solid',j%2?0x544e40:0xc1a44d,[X,y,Z],[X,y+.137,Z],.048,.047,7)
  }
}

function terrazaRetraidaNovena85(b,x,z,alto,relieve,n){
  const y=alto+relieve(x,z)
  b.box('glass',0x667970,x,y+.45,z,4.3,1.08,5.1)
  b.box('cement',0xada99d,x,y+1.06,z,4.48,.15,5.31)
  if(n===2)for(const a of [-1.34,0,1.34])
    b.rod('solid',0x4d5853,[x+a,y+.03,z+2.56],[x+a,y+.98,z+2.56],.023,.023,6)
}

function balconesDelSurNovena85(b,f,pisos,paso,n,i,id){
  const {largo:l,punto:p,paño,pieza,sentido}=f
  const muro=ladrilloNovena85,claro=0xc4bfb1,alto=.43+pisos*paso
  const frente=id===1241232416?i===2||i===4||i===14:i===1||i===3||i===6
  paño('brick',muro,0,-.36,l,alto+.36)
  if(l<1.9)return
  const M=Math.max(1,Math.round(l/3.4)),w=l/M
  for(let k=0;k<pisos;k++){
    const y=.64+k*paso
    if(k&&frente)paño('cement',claro,.09,y-.27,l-.18,.115,.045)
    for(let j=0;j<M;j++){
      const x=j*w,a=x+w*.18,e=(j+1)*w-w*.18
      paño('glass',0x596a72,a,y,e-a,1.78,.018)
      if(n===2&&frente)paño('solid',0x727771,(a+e)*.5-.024,y,.048,1.78,.034)
      if(k&&frente&&(id===1241232416?i===2:i===1||i===3)&&j===0){
        const centro=(a+e)/2,r=(e-a)*.55,Y=y-.05
        const N=n===2?10:6
        const Q=(a,y,d=1)=>p(centro+r*Math.cos(a),y,.035+d*.74*Math.sin(a))
        for(let k=0;k<N;k++){
          const a=k*Math.PI/N,e=(k+1)*Math.PI/N
          const tapa=[p(centro,Y,.035),Q(a,Y),Q(e,Y)]
          b.face('cement',sentido>0?tapa:tapa.reverse(),claro)
          const canto=[Q(a,Y-.16),Q(e,Y-.16),Q(e,Y),Q(a,Y)]
          b.face('cement',sentido>0?canto.reverse():canto,claro)
          const cristal=[Q(a,Y+.10),Q(e,Y+.10),Q(e,Y+.73),Q(a,Y+.73)]
          b.face('solid',sentido>0?cristal.reverse():cristal,0x738987)
          b.rod('solid',0x545f59,Q(a,Y+.76),Q(e,Y+.76),.026,.025,6)
          if(n===2&&k%2===0)b.rod('solid',0x646d67,Q(a,Y+.02),Q(a,Y+.75),.019,.019,6)
        }
      }
    }
  }
  pieza('cement',claro,0,alto-.16,l,.225,0,.10)
}

function comercioRetiro85(f,pisos,paso,n){
  const {largo:l,paño,pieza,frenteZ}=f
  const muro=0xa05244
  const techo=.43+pisos*paso
  paño('cement',muro,0,-.28,l,techo+.28)
  if(frenteZ<.6||l<2.65)return
  paño('glass',0x475653,l*.17,.42,l*.62,2.06,.072)
  for(const x of [.15,l*.78])
    pieza('cement',0xb7a176,x,.15,l*.08,2.73,.02,.19)
  for(let k=1;k<pisos;k++){
    const y=.69+k*paso
    for(const a of [l*.12,l*.54])
      paño('glass',0x4d5a54,a,y,l*.34,1.66,.068)
    pieza('cement',muro,.10,y-.19,l-.20,.16,.02,.32)
  }
  pieza('cement',0xbdbbb1,0,techo-.19,l,.23,.02,n===2?.34:.18)
}

function localNovena85(f,paso,n){
  const {largo:l,paño,pieza,frenteZ}=f
  const blanco=0xefeee8,oscuro=0x404641
  paño('solid',blanco,0,-.38,l,paso+.81)
  if(frenteZ>-.55||l<4)return
  const a=l*.10,e=l*.92,puerta=l*.44,anchoPuerta=1.63,persiana=l*.62
  paño('glass',0x657570,a,.53,puerta-a,2.17,.062)
  paño('glass',0x485b56,puerta,.22,anchoPuerta,2.48,.086)
  paño('glass',0x64726b,puerta+anchoPuerta,.53,persiana-puerta-anchoPuerta,2.17,.062)
  pieza('cement',0xbebdb3,puerta-.14,.15,anchoPuerta+.28,.13,.02,.27)
  for(const x of [a,puerta,puerta+anchoPuerta*.50,puerta+anchoPuerta,e])
    paño('solid',oscuro,x,.23,.06,2.48,.112)
  if(n===2)for(const x of [puerta+.69,puerta+.94])
    pieza('solid',0xb8b8ac,x,1.06,.028,.29,.12,.05)
  paño('solid',0x828888,persiana,.28,e-persiana,2.22,.10)
  for(let y=.36;y<2.46;y+=n===2?.13:.30)
    paño('solid',0x717879,persiana,y,e-persiana,.019,.111)
  pieza('solid',0xae4046,0,2.83,l,.53,.019,.26)
  pieza('solid',blanco,0,3.34,l,.24,.016,.29)
}

function pastaioNovena85(b,f,paso,n){
  const {largo:l,paño,pieza,frenteZ,sentido,punto:p}=f
  paño('solid',0xd9dbd3,0,-.38,l,paso+.81)
  if(frenteZ<-.72&&l>7){
    const a=l*.14,e=l*.69
    paño('glass',0x51645d,a,.39,e-a,2.12,.065)
    pieza('solid',0x536052,a,2.52,e-a,.16,.047,.17)
    for(const s of [a,a+1.56,a+2.35,e])
      paño('solid',0x4a514a,s,.36,.064,2.23,.088)
    pieza('cement',0xc1beb2,a-.09,.14,1.73,.13,.055,.28)
  }
  if(Math.abs(frenteZ)>.75||l<4)return
  const desde=sentido>0?l-3.5:1.9
  for(const [dx,y,w,h,color] of [[0,1.2,.58,.36,0x677d53],[.19,1.8,.76,.34,0x829465],[.46,.92,.59,.45,0xb98052],[.58,1.54,.40,.30,0x9a5246],[1.18,1.21,.96,.38,0x788a56],[1.36,1.96,.61,.43,0x626f47]]){
    const Q=(i)=>p(desde+dx+w*Math.cos(i*Math.PI/5)*.5,y+h*Math.sin(i*Math.PI/5)*.5,.025)
    const centro=p(desde+dx,y,.025)
    for(let i=0;i<10;i++){
      const a=Q(i),e=Q(i+1)
      b.face('solid',sentido>0?[centro,e,a]:[centro,a,e],color)
    }
  }
}

function ladrilloBarrioNovena85(f,pisos,paso,n){
  const {largo:l,paño,frenteZ}=f
  paño('brick',ladrilloNovena85,0,-.34,l,.77+pisos*paso)
  if(l<3.3)return
  const modulos=Math.max(1,Math.round(l/4.6)),w=l/modulos
  for(let k=0;k<pisos;k++){
    const y=.72+k*paso
    for(let j=0;j<modulos;j++){
      const a=j*w+w*.16
      paño('glass',0x5e6c70,a,y,w*.68,1.59,.028)
      if(n===2&&frenteZ>.62)
        paño('solid',0x717975,a+w*.34,y,.045,1.59,.041)
    }
  }
}

function casaTerrazaNovena85(b,f,pisos,paso,n){
  const {largo:l,paño,pieza,punto:p,frenteZ}=f
  const claro=0xdddcd3,alto=.43+pisos*paso
  paño('solid',0x777d7c,0,-.38,l,paso+.38)
  paño('solid',claro,0,paso,l,alto-paso)
  if(l<2.3)return
  for(let x=.09;x<l-.07;x+=n===2?.78:1.56)
    paño('solid',0x616968,x,.27,.028,paso-.30,.024)
  pieza('cement',0xbebfb6,0,alto-.08,l,.38,.01,.14)
  paño('glass',0x546767,l*.17,paso+.70,l*.66,1.43,.032)
  if(frenteZ>.60)for(let x=.45;x<l-.32;x+=1.61){
    pieza('solid',0x646456,x,alto+.26,.54,.27,.02,.29)
    b.rod('solid',0x697948,p(x+.27,alto+.49,.19),p(x+.29,alto+.88,.17),.19,.14,8)
  }
}

function torreAzulNovena85(b,f,pisos,paso,n){
  const {largo:l,paño,pieza}=f
  const base=0xc4b9a5,marco=0x313934
  paño('solid',base,0,-.38,l,paso+.39)
  if(l<2.2){
    paño('cement',0xb1b4ad,0,paso,l,.43+(pisos-1)*paso)
    return
  }
  const ancho=l-.23
  paño('glass',0x566c70,.115,.48,ancho,paso-.65,.053)
  pieza('solid',marco,0,paso-.17,l,.20,.03,.32)
  for(let x=.14;x<l;x+=n===2?1.36:2.72)
    pieza('solid',marco,x,.45,.066,paso-.53,.09,.057)
  for(let k=1;k<pisos;k++){
    const y=k*paso
    paño('glass',0x558095,.09,y+.28,l-.18,paso-.30,.035)
    pieza('cement',0xb1b4ad,0,y+.01,l,.40,.027,.17)
    for(let x=2.15;x<l-.1;x+=n===2&&f.frenteZ>.63?2.15:4.30)
      paño('solid',0x53646b,x,y+.39,.049,paso-.37,.058)
  }
  pieza('cement',0xa4aba9,0,.30+pisos*paso,l,.23,.015,.12)
}

function andenesFrenteNovena85(b,n){
  function piso(material,a,e,d,D,y,color){
    b.face(material,[[a,y,d],[a,y,D],[e,y,D],[e,y,d]],color,
      [a*.49,d*.49,a*.49,D*.49,e*.49,D*.49,e*.49,d*.49])
  }
  piso('pavers',778.5,815.5,849.35,856.18,.238,0xb57b65)
  piso('solid',774.5,809.0,871.97,878.6,.241,0x827463)
  for(const x of [780.5,794.3,805.2])
    piso('solid',x,x+1.98,872.84,877.8,.246,0x8d7b67)
  for(const x of [776.12,782.14,789.82,800.04,807.12]){
    const z=872.1
    b.box('solid',0xbf763d,x,.39,z,1.55,.33,.47)
    b.box('solid',0xda904a,x,.65,z,1.39,.29,.29)
    if(n===2)b.box('solid',0xe4dbb8,x,.67,z-.153,.39,.094,.018)
  }
  for(const x of [777.2,778.9,780.6,782.3,784.0,797.4,799.1,800.8,802.5,804.2,805.9]){
    const z=877.08,X=x+1.6
    const cara=[[x,.32,z],[x,1.52,z],[X,1.52,z],[X,.32,z]]
    b.face('solid',cara,0x63879c)
    b.face('solid',[...cara].reverse(),0x63879c)
    if(n===2)b.rod('solid',0x686b59,[x,.21,z],[x,1.54,z],.018,.016,6)
  }
  for(let x=786.0;x<797;x+=.25)
    b.box('solid',Math.round(x*4)%2?0xc49e46:0x52493e,x,.86,873.52,.245,.086,.035)
  for(const x of [775.6,787.8,799.2,813.3])
    b.rod('cement',0x9f9b8b,[x,.17,855.96],[x,.75,855.96],.154,.146,9)
  for(const x of [783.35,786.20]){
    b.box('brick',ladrilloNovena85,x,.40,852.6,2.55,.36,1.28)
    b.box('solid',0x646944,x,.62,852.6,2.33,.13,1.05)
    if(n===2)for(const dx of [-.7,-.21,.25,.73])
      b.rod('solid',0x718052,[x+dx,.67,852.6],[x+dx+.08,.97,852.63],.15,.12,7)
  }
  const x=806.4,z=856.05
  b.rod('cement',0xa7a394,[x,.12,z],[x,6.72,z],.158,.105,10)
  b.box('solid',0x727a71,x+.17,5.18,z,.40,.69,.28)
  const brazo=[[x,6.56,z],[x+.04,7.0,z+.24],[x+.10,7.19,z+.68],[x+.10,7.18,z+1.21]]
  for(let i=1;i<brazo.length;i++)b.rod('solid',0x676d66,brazo[i-1],brazo[i],.049,.041,8)
  b.box('solid',0x626861,x+.10,7.16,z+1.28,.28,.11,.44)
  b.box('solid',0xdfd9b2,x+.10,7.095,z+1.31,.20,.038,.34)
}

function plazoletaCarreraNovena85(b,n){
  const a=820.65,e=829.63,d=857.08,D=860.00
  const piso=(a,e,d,D,y,c)=>b.face('pavers',[[a,y,d],[a,y,D],[e,y,D],[e,y,d]],c,
    [a*.52,d*.52,a*.52,D*.52,e*.52,D*.52,e*.52,d*.52])
  piso(a,e,d,D,.226,0xb4826a)
  piso(a,e,858.28,858.53,.231,0xadaba0)
  if(n===2){
    const x=823.16,z=858.87
    b.rod('solid',0x6d716a,[x,.231,z],[x,.246,z],.302,.302,16)
    b.rod('solid',0x535d57,[x,.246,z],[x,.253,z],.261,.260,16)
  }
}

const letrasAccion85=
  '/wD/AP8AmAABAQFYAlsBMPsAAVgD/wGD+gABBQHcAv8BzgEG+gABbAL/AfUBJ/oAAQcB6QL/AWT8AAFgAWgBXLsAASUBnwGxAf8BywFC'
  + 'CwABDAFnAbMB0QLtAdQBrQFZAQkJAAEMAWcBswHRAu0B1AGtAVkBCQUAAQgBmgKfAYQHAAEqAY8BvwHcAfIB4QHEAZwBOwcAAVIDnwEr'
  + 'BwABEwGdAp8BcqAAAYYE/wG0CgABaAHyCP8B0AEeBwABaAHyCP8B0AEeBAABFwP/AeYFAAEUAbYJ/wHOASYFAAGXA/8B0AEGBgABLQP/'
  + 'AcqfAAEBAeAE/wH7ARQIAAGWC/8B6QE8BQABlgv/AekBPAMAARcD/wHmBAABKgHgC/8B8AFDBAABlwT/AYgGAAEtA/8Byp8AAT0G/wFr'
  + 'BwABZQX/AeQBswHBAfAE/wH5AS8DAAFlBf8B5AGzAcEB8AT/AfkBLwIAARcD/wHmAwABBwHUBP8B/gHIAawBvwH6BP8B7AEYAwABlwT/'
  + 'Af0BPQUAAS0D/wHKnwABmAb/AcYGAAEZAfIE/wFtAQQCAAECAYEB/QP/AbkCAAEZAfIE/wFtAQQCAAECAYEB/QP/AbkCAAEXA/8B5gMA'
  + 'AYUE/wHTASoDAAEbAbgE/wGuAwABlwX/Ad8BDQQAAS0D/wHKngABBgHtAv8B8wHUA/8BIgUAAXQE/wGHBgABcAP/Af4BEwEAAXQE/wGH'
  + 'BgABcAP/Af4BEwEAARcD/wHmAgABBAHrA/8B7AEhBQABDgHXA/8B/QEaAgABlwb/AZ8EAAEtA/8Byp4AAU8D/wGnAXkD/wF9BQABywP/'
  + 'AbwBAgYAAQcB5gP/AUwBAAHLA/8BvAECBgABBwHmA/8BTAEAARcD/wHmAgABRwP/Af4BQgcAAScB8wP/AXACAAGXB/8BUQMAAS0D/wHK'
  + 'ngABqwP/AVMBJgP/AdgEAAEGAf4D/wFdCAABOgNfAQ8BBgH+A/8BXQgAAToDXwEPAQABFwP/AeYCAAGDA/8B3QkAAbcD/wGrAgABlwP/'
  + 'AecD/wHrARgCAAEtA/8Byp0AAQ8B9wL/AfUBCgEAAdID/wE0AwABHQT/AS4NAAEdBP8BLg4AARcD/wHmAgABnAP/Aa0JAAGHA/8BxAIA'
  + 'AZcD/wFmAc4D/wG1AgABLQP/AcqdAAFiA/8BrAIAAX4D/wGPAwABNgP/AfoBBQ0AATYD/wH6AQUOAAEXA/8B5gIAAbUD/wF9CQABWAP/'
  + 'Ad0CAAGXA/8BYAErAfcD/wFoAQABLQP/AcqdAAG9A/8BWAIAASsD/wHnAQMCAAE8A/8B9A4AATwD/wH0DwABFwP/AeYCAAG7A/8BcQkA'
  + 'AUwD/wHkAgABlwP/AWABAAFwA/8B9AElAS0D/wHKnAABGwH9A/8BMgMlAfwD/wFGAgABJgT/AR4NAAEmBP8BHg4AARcD/wHmAgABpQP/'
  + 'AZwJAAF1A/8BzgIAAZcD/wFgAQABAQG9A/8ByAExA/8BypwAAXQM/wGhAgABDgT/AUwNAAEOBP8BTA4AARcD/wHmAgABjAP/AcwJAAGl'
  + 'A/8BtQIAAZcD/wFgAgABHQHvA/8BrAP/AcqcAAHQDP8B8wEKAgAB5gP/AYsIAAHAA/sBRQEAAeYD/wGLCAABwAP7AUUBAAEXA/8B5gIA'
  + 'AWUD/wH3ARQHAAEGAd4D/wGNAgABlwP/AWADAAFbB/8BypsAASwO/wFYAgABkwP/AfwBQgYAAT4E/wEtAQABkwP/AfwBQgYAAT4E/wEt'
  + 'AQABFwP/AeYCAAEVAfwD/wG+AQQGAAGaBP8BOAIAAZcD/wFgBAABqQb/AcqbAAGHA/8BywYUAZ4D/wG0AgABOQT/AesBHgQAAS4B3AP/'
  + 'AeUBAQEAATkE/wHrAR4EAAEuAdwD/wHlAQEBAAEXA/8B5gMAAbYE/wGRBQABZgT/AdwDAAGXA/8BYAQAARIB5QX/AcqaAAEBAeED/wFi'
  + 'BgABNgP/AfoBFAIAAaME/wHxAYoBUwFgAZMB9gT/AWcDAAGjBP8B8QGKAVMBYAGTAfYE/wFnAgABFwP/AeYDAAEoAfcE/wHJAWgBYAFf'
  + 'AbUF/wFGAwABlwP/AWAFAAFGAf4E/wHKmgABPgP/AfsBEwYAAQEB4QP/AWoCAAERAd4M/wGcAQMDAAERAd4M/wGcAQMCAAEXA/8B5gQA'
  + 'AWoN/wGQBAABlwP/AWAGAAGTBP8BypoAAZkD/wG7CAABjwP/AcYDAAEVAcEJ/wH8AW4GAAEVAcEJ/wH8AW4EAAEXA/8B5gUAAVgB9Qn/'
  + 'Af0BdwUAAZcD/wFgBgABCQHYA/8BypoAAc0D/wFnCAABOwP/AfQBBQMAAQUBXQHGBf8B/AG7AUEIAAEFAV0BxgX/AfwBuwFBBQABEQH6'
  + 'Av8B2wYAASIBiwHsBf8B9QGcATEGAAGLA/8BVQcAATQB+wL/Ab6zAAETATEBQAFEATUBEg0AARMBMQFAAUQBNQESFAABBAEfAT0BOwFC'
  + 'ASQBB/8A/wD/AP8A/wD/AP8A/wD/AP8AcQA='

const letrasPastaio85=
  '/wD/AP8A/wD/AP8A/wD/AP8AUwABUgGfAv8B1AOfAZIBWgEeCQABJQGfAbEB/wHLAUIKAAE1AXQBpQHXAfIBzQGdAW0BJAMAAQ0BnA6f'
  + 'ARsEAAF1AZ8C/wGRCAABUgOfATQGAAEIAV4BrwHOAesB7gHTAbUBcAERmQABlwr/AdsBKQcAAYYE/wG0CAABAgGBAf4H/wH0AVgCAAEi'
  + 'D/8BPgMAAQ8B9wT/ATQHAAGXA/8BZgUAAV0B7gj/AfYBfQEBlwABlwv/AekBLAUAAQEB4AT/AfsBFAYAAQkBtQv/AYUBAAEiD/8BPgMA'
  + 'AWEF/wGQBwABlwP/AWYEAAGLDP8BrgEGlgABlwT/Ar8B1QH4BP8B6wESBAABPQb/AWsGAAFxBP8B7QGxAZsBvQH7A/8B+gETARUB0wTW'
  + 'AfQD/wH4BdYBKQMAAb0F/wHnAQMGAAGXA/8BZgMAAVwF/wHoAbQBsAHeBf8BhZYAAZcD/wFmAwABDQGQBP8BbwQAAZgG/wHGBgABygP/'
  + 'AcEBFgMAATYB4gP/AWYGAAFxA/8BjAgAARsB/Qb/AUYGAAGXA/8BZgIAARYB7wT/AXYBBwIAAQIBWAH5A/8B/AEylQABlwP/AWYFAAGz'
  + 'A/8BrQMAAQYB7QL/AfMB1AP/ASIFAAHuA/8BRgUAAWUD/wGvBgABcQP/AYwIAAF0A/8BxwP/AaIGAAGXA/8BZgIAAXAE/wGOBgABZQT/'
  + 'AZiVAAGXA/8BZgUAAV8D/wHJAwABTwP/AacBeQP/AX0FAAHlA/8BagUAAQkDTgEpBgABcQP/AYwIAAHPA/8BLwHxAv8B8wEKBQABlwP/'
  + 'AWYCAAHIA/8BvQEDBwABmQP/AesBBJQAAZcD/wFmBQABXAP/AcsDAAGrA/8BUwEmA/8B2AUAAagD/wH9AYwBLQ4AAXED/wGMBwABKwP/'
  + 'AdMBAAGlA/8BWQUAAZcD/wFmAQABBQH+A/8BXQgAATYE/wErlAABlwP/AWYFAAGlA/8BrwIAAQ8B9wL/AfUBCgEAAdID/wE0BAABYQb/'
  + 'AeEBqgFwAR0KAAFxA/8BjAcAAYYD/wGAAQABUgP/AbQFAAGXA/8BZgEAAR0E/wEuCAABCQH8A/8BRJQAAZcD/wFmAwABBAF0BP8BdwIA'
  + 'AWID/wGsAgABfgP/AY8FAAGNCP8B/gHEAWQIAAFxA/8BjAYAAQEB4AP/ASwBAAEJAfQC/wH7ARQEAAGXA/8BZgEAATYD/wH5AQUJAAHX'
  + 'A/8BXZQAAZcE/wGhAaIBtwHkBP8B8wEXAgABvQP/AVgCAAErA/8B5wEDBQABcQHfCf8BlAEBBgABcQP/AYwGAAE9A/8B2AMAAasD/wFr'
  + 'BAABlwP/AWYBAAE8A/8B8goAAcsD/wFjlAABlwv/AfEBOgIAARsB/QP/ATIDJQH8A/8BRgYAAQEBOwGTAc8B+wb/AX0GAAFxA/8BjAYA'
  + 'AZkD/wGqAyUBfAP/AcYEAAGXA/8BZgEAASYE/wEcCAABAQHzA/8BTZQAAZcK/wHtATcDAAF0DP8BoQoAAQoBSgGkAf0D/wHJBgABcQP/'
  + 'AYwFAAEGAe4M/wEiAwABlwP/AWYBAAENBP8BTAgAASQE/wE0lAABlwT/A7cBqgFxATUBBAQAAdAM/wHzAQoMAAF9A/8B+wEKBQABcQP/'
  + 'AYwFAAFQDf8BfQMAAZcD/wFmAgAB5gP/AYwIAAFjA/8B+wERlAABlwP/AWYKAAEsDv8BWAEAAUUD7wGZBgABHAT/ARoFAAFxA/8BjAUA'
  + 'AasN/wHYAwABlwP/AWYCAAGRA/8B/AFFBgABJwHxA/8BuJUAAZcD/wFmCgABhwP/AcsGFAGeA/8BtAEAAUAD/wH7ATYFAAFtA/8B+QEC'
  + 'BQABcQP/AYwEAAEPAfcD/wFLBRQBJAT/ATQCAAGXA/8BZgIAATcE/wHtASMEAAEOAdcE/wFdlQABlwP/AWYJAAEBAeED/wFiBgABNgP/'
  + 'AfoBFAEMAfED/wH8AZUBUgE4AVQBoQT/Ab0GAAFxA/8BjAQAAWID/wHhBwABtgP/AY8CAAGXA/8BZgMAAZ8E/wHzAY8BWgFfAX8B6AT/'
  + 'AcMBApUAAZcD/wFmCQABPgP/AfsBEwYAAQEB4QP/AWoBAAF2DP8B+AE+BgABcQP/AYwEAAG+A/8BjwcAAWID/wHnAQMBAAGXA/8BZgMA'
  + 'AQ8B2wz/Ae0BI5YAAZcD/wFmCQABmQP/AbsIAAGPA/8BxgIAAWQB9Qn/AeIBNQcAAXED/wGMAwABHAH9A/8BOwcAARMB+wP/AUYBAAGX'
  + 'A/8BZgQAARIBuwr/AdMBIpcAAYsD/wFbCQABzQP/AWcIAAE7A/8B9AEFAgABKQGyAeME/wH7AdQBngEVCAABZQP/AYEDAAFNA/8B5QEB'
  + 'CAABuwP/AXoBAAGLA/8BWwUAAQMBWAHABv8B0QFoAQq+AAEPAjsBLwEGNAABEAEuAUUBPgEzARb/AP8A/wD/AP8A/wD/AP8A/wD/AFsA'

const letrasCentroNegocios85=
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AOAABGAFGAVoBLgEBBAABBAcIAQIBAAEEAQgBBQUAAQUBCAEDAQABBggIAQYB'
  + 'AAEEBAgBBQkAAS0BUQFXATkBCAgAAQQECAECBwAHCAEGBgACCAEBBAABAQEIAQcCAAEEBwgBAgQAARMBQgFbATcBBggAAS0BUQFXATkBCAcA'
  + 'ARgBRgFaAS4BAQQAAQQBCAEFBQABEQFAAVsBSgEgBwABEgFIAVMBIEoAAQwBoAH7A/8B7QF+AwABwQf/AXYBAAHBAf8B6AEXBAAB4QH/AacB'
  + 'AAH3CP8B+wELAcEE/wH9AdQBlwEQBAABPgHRBP8B6gFuBwABwQT/AfMBugF9ASYDAAFBB/8B9gUAAUEC/wF/BAABYQL/AScBAAHBB/8BdgIA'
  + 'AQgBlAH3A/8B+AGiAQsEAAE+AdEE/wHqAW4EAAEMAaAB+wP/Ae0BfgMAAcEB/wHaAwABBwGRAfYE/wG4ASADAAEZAcAB/gP/AeIBPkcAAQQB'
  + 'ygf/AaUBAQEAAckH/wF+AQAByQL/AbkBAQMAAekB/wGvAQAK/wEOAckH/wHPARECAAFGAfkH/wGIBgAByQf/AfIBQgIAAUkH/wH+BQABSQL/'
  + 'AfwBPgMAAWkC/wEvAQAByQf/AX4BAAECAb4H/wHUARMCAAFGAfkH/wGIAgABBAHKB/8BpQEBAQAByQH/AeICAAECAb0H/wHpAR8BAAEMAeUG'
  + '/wH7ATpGAAFtAv8B/AGmAWIBlwP/AT4BAAHJAf8B/AV/ATQBAAHJA/8BdgMAAekB/wGvAQABdAJ/AbEC/wG5An8BeAEDAckB/wH5AWkBbAG0'
  + 'Af0C/wFeAQABBgHdAv8B4wGFAXMByQL/AfwBLgUAAckB/wH8AX8BjAHPA/8B4gELAQABSQL/AbsEfwF0BQABSQP/AeMBEgIAAWkC/wEvAQAB'
  + 'yQH/AfwFfwE0AQABZAL/Af4BrAFoAZkB8QL/AXUBAAEGAd0C/wHjAYUBcwHJAv8B/AEuAQABbQL/AfwBpgFiAZcD/wE+AQAByQH/AeICAAFk'
  + 'A/8BsgFqAZgB8gL/AasBAAFMAv8B4AFUAUcBugL/AZRGAAHEAv8BdwMAAXMC/wGZAQAByQH/AeIHAAHJA/8B+gE3AgAB6QH/Aa8EAAFOAv8B'
  + 'XQQAAckB/wHiAwABbwL/AZkBAAE/Av8B6QEeAgABAwG8Av8BhgUAAckB/wHiAwABOQHyAv8BUwEAAUkC/wFiCgABSQT/AbECAAFpAv8BLwEA'
  + 'AckB/wHiBwABvwL/AX4DAAFKAf4B/wHZAQABPwL/AekBHgIAAQMBvAL/AYYBAAHEAv8BdwMAAXMC/wGZAQAByQH/AeICAAG/Av8BiAMAAUMB'
  + '/AH/AfsBCgGJAv8BTQIAAQUB1wHvAbZFAAEEAfYB/wHTAQEDAAEEAZcBnwGAAQAByQH/AeIHAAHJBP8B3gEPAQAB6QH/Aa8EAAFOAv8BXQQA'
  + 'AckB/wHiAwABSQL/AaYBAAF3Av8BWgQAARUB/QH/Ab4FAAHJAf8B4gQAAVUC/wGMAQABSQL/AWIKAAFJBf8BbQEAAWkC/wEvAQAByQH/AeIG'
  + 'AAEDAfQB/wHUAQEEAAFRAWgBWQEAAXcC/wFaBAABFQH9Af8BvgEEAfYB/wHTAQEDAAEEAZcBnwGAAQAByQH/AeIBAAEDAfQB/wHXAQIEAAGS'
  + 'Av8BPgF0Av8BxAFBAQVJAAExAv8BnAkAAckC/wTeAd0BIgEAAckB/wHSAb4C/wGpAQAB6QH/Aa8EAAFOAv8BXQQAAckB/wHuASkBKgFeAc4C'
  + '/wFdAQABsAL/AR0FAAHWAf8B8wEDBAAByQH/AeIEAAEPAf4B/wHFAQABSQL/AfME3gGQBQABSQL/AZQB/QH/AfgBMAFpAv8BLwEAAckC/wTe'
  + 'Ad0BIgEwAv8BmwIAARMERQFCAQEBsAL/AR0FAAHWAf8B8wEzAv8BnAkAAckB/wHiAQABMAL/AZ0FAAFWAv8BdwEkAe4D/wH4AcoBfwEmRgAB'
  + 'RAL/AYoJAAHJB/8BLwEAAckB/wHPARYB5AL/AWUB6QH/Aa8EAAFOAv8BXQQAAckH/wHVAQ8BAAHDAv8BCQUAAcUB/wH+AQsEAAHJAf8B4gQA'
  + 'AQIB+AH/AdUBAAFJB/8BrwUAAUkC/wFPAXsC/wHZAXUC/wEvAQAByQf/AS8BRgL/AYQCAAFnBf8BGQHDAv8BCQUAAcUB/wH+AUwC/wGKCQAB'
  + 'yQH/AeIBAAFDAv8BiwUAAUQC/wGKAQABKgGuAfcE/wH4AVZFAAETAv8BtQkAAckB/wHuBCsBKgEBAQAByQH/Ac8BAAE5AfoB/wH2Av8BrwQA'
  + 'AU4C/wFdBAAByQL/AdEB3AL/AekBBgIAAZAC/wE4BAABAQHxAf8B1wUAAckB/wHiBAABKgL/AaIBAAFJAv8BhAQrARYFAAFJAv8BTwEBAbIF'
  + '/wEvAQAByQH/Ae4EKwEqAQEBIAL/AakCAAFAArMB+gL/ARUBkAL/ATgEAAEBAfEB/wHXARMC/wG1CQAByQH/AeIBAAESAf4B/wG4BQABcgL/'
  + 'AVcDAAEMAUMBgQHbAv8B4kYAAdoB/wH1AS0DAAEdAfUB/QGxAQAByQH/AeIHAAHJAf8BzwIAAWwE/wGvBAABTgL/AV0EAAHJAf8B4gEAAQYB'
  + '3QL/AU4CAAFWAv8BqwEBAwABaAL/AZ0FAAHJAf8B4gMAAQYBswL/AWgBAAFJAv8BYgoAAUkC/wFPAQABEAHcBP8BLwEAAckB/wHiBgABAQHz'
  + 'Af8B+gElAwABBAHbAf8B7AEAAVYC/wGrAQEDAAFoAv8BnQEAAdoB/wH1AS0DAAEdAfUB/QGxAQAByQH/AeICAAHWAf8B9wE1AwABEAHXAv8B'
  + 'HQFgAYYBdQMAAQIB4wL/ARBFAAGMAv8B3wFTARsBQAHRAv8BZAEAAckB/wHwBTUBEgEAAckB/wHPAwABpQP/Aa8EAAFOAv8BXQQAAckB/wHi'
  + 'AgABVAL/Ad0BCAEAARcB7gL/AZ8BOgErAXQB+wH/Af4BTQUAAckB/wHwATUBPwFyAcMC/wHrAR8BAAFJAv8BiwQ1AS0FAAFJAv8BTwIAAS8B'
  + '9gP/AS8BAAHJAf8B8AU1ARIBAAF/Av8B4wFPARgBNgG6Av8BqAEAARcB7gL/AZ8BOgErAXQB+wH/Af4BTQEAAYwC/wHfAVMBGwFAAdEC/wFk'
  + 'AQAByQH/AeICAAGGAv8B6AFcASMBSQHDAv8BzAEAAagC/wF/ARIBCAFUAfQB/wHYRgABBAGwB/8BygEIAQAByQf/AX4BAAHJAf8BzwMAAQsB'
  + '0wL/Aa8EAAFOAv8BXQQAAckB/wHiAwABwwL/AX0CAAE1AfEH/wFtBgAByQf/AeoBLQIAAUkH/wH+BQABSQL/AU8DAAFeA/8BLwEAAckH/wF+'
  + 'AQABBwHLB/8B6AEWAgABNQHxB/8BbQIAAQQBsAf/AcoBCAEAAckB/wHiAgABAgGkB/8B1gEWAQABOgH6B/8BdEcAAQcBkAHaA/8B7wGQAQYC'
  + 'AAHAB/8BdQEAAcAB/wHGBAABJgHxAf8BpgQAAUUC/wFUBAABwAH/AdkDAAE1Af4B/wHqAQECAAE4AbIB8AL/AfoBwwFiBwABwAT/Ae4BtQF5'
  + 'ASMDAAFAB/8B9QUAAUAC/wFGBAABlwL/ASYBAAHAB/8BdQIAAQYBhgHzA/8B/QGoARkEAAE4AbIB8AL/AfoBwwFiBAABBwGQAdoD/wHvAZAB'
  + 'BgIAAcAB/wHZAwABAwGGAdIB/gL/AeQBogEZAwABNAHSBP8B5wFeSwABHQE2ASQBATQAAQMBMQEwAQo9AAEBASQBNgExAQkIAAEDATEBMAEK'
  + 'CQABHQE2ASQBAQ0AARUBNQElCAABDgE4ATMBF/8A/wD/AP8A/wD/AP8A/wAuAA=='

const letrasRetiro85=
  '/wD/AP8A/wD/AP8A/wD/AP8ASAABCAGaC58BdgIAAVIDnwE0EAABUgefAZsBcAE7AQoFAAFSDJ8BJgENAZwOnwEbAQABUgOfATQCAAFS'
  + 'B58BmwFwATsBCgoAASsBjwG/Ad0B8wHiAcQBnAE8hAABFwz/AdACAAGXA/8BZhAAAZcK/wH8AYgEAAGXDP8BUAEiD/8BPgEAAZcD/wFm'
  + 'AgABlwr/AfwBiAcAARQBtgn/Ac4BJoIAARcM/wHQAgABlwP/AWYQAAGXDP8BnwEEAgABlwz/AVABIg//AT4BAAGXA/8BZgIAAZcM/wGf'
  + 'AQQEAAEqAeAL/wHwAUOBAAEXBP8I1gGjAgABlwP/AWYQAAGXA/8B4QK5AbwB3AH+BP8BbQIAAZcD/wHyCNYBNwEVAdME1gH0A/8B+AXW'
  + 'ASkBAAGXA/8BZgIAAZcD/wHhArkBvAHcAf4E/wFtAwABBwHUBP8B/gHIAasBvwH6BP8B7AEYgAABFwP/AeYLAAGXA/8BZhAAAZcD/wFm'
  + 'BAABOQHiA/8BrwIAAZcD/wFmDwABcQP/AYwHAAGXA/8BZgIAAZcD/wFmBAABOQHiA/8BrwMAAYYE/wHTASoDAAEbAbgE/wGugAABFwP/'
  + 'AeYLAAGXA/8BZhAAAZcD/wFmBQABSQP/Ae0BAQEAAZcD/wFmDwABcQP/AYwHAAGXA/8BZgIAAZcD/wFmBQABSQP/Ae0BAQEAAQQB6wP/'
  + 'AewBIQUAAQ4B1wP/Af0BGn8AARcD/wHmCwABlwP/AWYQAAGXA/8BZgUAAQoE/wEgAQABlwP/AWYPAAFxA/8BjAcAAZcD/wFmAgABlwP/'
  + 'AWYFAAEKBP8BIAEAAUgD/wH+AUIHAAEmAfMD/wFwfwABFwP/AeYLAAGXA/8BZhAAAZcD/wFmBQABJgT/AQ8BAAGXA/8BZg8AAXED/wGM'
  + 'BwABlwP/AWYCAAGXA/8BZgUAASYE/wEPAQABhAP/Ad0JAAG2A/8Bq38AARcE/wihASkCAAGXA/8BZhAAAZcD/wFmBAABBQGwA/8B6gIA'
  + 'AZcD/wHSB6EBeQcAAXED/wGMBwABlwP/AWYCAAGXA/8BZgQAAQUBsAP/AeoCAAGdA/8BrgkAAYYD/wHEfwABFwz/AVMCAAGXA/8BZhAA'
  + 'AZcD/wGvAmYBaQGHAdcE/wGLAgABlwv/AdMHAAFxA/8BjAcAAZcD/wFmAgABlwP/Aa8CZgFpAYcB1wT/AYsCAAG2A/8BfgkAAVcD/wHd'
  + 'fwABFwz/AVMCAAGXA/8BZhAAAZcM/wHiARcCAAGXC/8B0wcAAXED/wGMBwABlwP/AWYCAAGXDP8B4gEXAgABvAP/AXIJAAFKA/8B438A'
  + 'ARcE/wi2AS8CAAGXA/8BZhAAAZcL/wHUASgDAAGXA/8B3we2AYsHAAFxA/8BjAcAAZcD/wFmAgABlwv/AdQBKAMAAaYD/wGcCQABdAP/'
  + 'Ac1/AAEXA/8B5gsAAZcD/wFmEAABlwP/AfgC4AHvBP8BDwQAAZcD/wFmDwABcQP/AYwHAAGXA/8BZgIAAZcD/wH4AuAB7wT/AQ8EAAGN'
  + 'A/8BzAkAAaQD/wG0fwABFwP/AeYLAAGXA/8BZhAAAZcD/wFmAgABLwH+A/8BgAQAAZcD/wFmDwABcQP/AYwHAAGXA/8BZgIAAZcD/wFm'
  + 'AgABLwH+A/8BgAQAAWYD/wH4ARMHAAEGAd0D/wGMfwABFwP/AeYLAAGXA/8BZhAAAZcD/wFmAwABpwP/AfMBFwMAAZcD/wFmDwABcQP/'
  + 'AYwHAAGXA/8BZgIAAZcD/wFmAwABpwP/AfMBFwMAARUB/AP/Ab0BBAYAAZkE/wE4fwABFwP/AeYLAAGXA/8BZhAAAZcD/wFmAwABJQH7'
  + 'A/8BlgMAAZcD/wFmDwABcQP/AYwHAAGXA/8BZgIAAZcD/wFmAwABJQH7A/8BlgQAAbcE/wGRBQABZgT/AdyAAAEXA/8B/Qh2AVQCAAGX'
  + 'A/8BuQd2AW0BAQcAAZcD/wFmBAABmwP/AfsBJgIAAZcD/wG5CHYBGQYAAXED/wGMBwABlwP/AWYCAAGXA/8BZgQAAZsD/wH7ASYDAAEo'
  + 'AfcE/wHJAWcBYAFfAbUF/wFHgAABFwz/AdACAAGXDP8BCQcAAZcD/wFmBAABHQH4A/8BrQIAAZcM/wFQBgABcQP/AYwHAAGXA/8BZgIA'
  + 'AZcD/wFmBAABHQH4A/8BrQQAAWoN/wGRgQABFwz/AdACAAGXDP8BCQcAAZcD/wFmBQABjgT/ATgBAAGXDP8BUAYAAXED/wGMBwABlwP/'
  + 'AWYCAAGXA/8BZgUAAY4E/wE4BAABWAH1Cf8B/QF4ggABEQH6C/8BxAIAAYsL/wH3AQcHAAGLA/8BWwUAARUB8wP/AZMBAAGLDP8BRAYA'
  + 'AWUD/wGBBwABiwP/AVsCAAGLA/8BWwUAARUB8wP/AZMFAAEjAYwB7AX/AfUBnQEy9wABBAEgAT0BPAFCASQBB/8A/wD/AP8A/wD/AP8A'
  + '/wD/AP8AUAA='

const letrasJenagro85=
  '/wD/AP8A/wD/AP8A/wD/AP8AUwABQwOfAUMCAAFSDJ8BJgEAAQgBmgKfAXsIAAFhA58BIgcAASUBnwGxAf8BywFCCwABDAFmAbIB0QHt'
  + 'AecBtgGCAU4BDwUAAQgBmgefAYoBVgEhCgABCAFeAa8BzgHrAe4B0wG1AXABEZEAAX4D/wF/AgABlwz/AVABAAEXBP8BVgcAAa0D/wFK'
  + 'BwABhgT/AbQKAAFpAfII/wHgATMEAAEXC/8B3QEoBwABXQHuCP8B9gF9AQGPAAF+A/8BfwIAAZcM/wFQAQABFwT/Ae0BGgYAAa0D/wFK'
  + 'BgABAQHgBP8B+wEUCAABmAv/AfgBYwMAARcM/wHsATcFAAGLDP8BrgEGjgABfgP/AX8CAAGXA/8B8gjWATcBAAEXBf8BuQEBBQABrQP/'
  + 'AUoGAAE9Bv8BawcAAWcF/wHhAbEBsgHiBf8BPAIAARcE/wO5AckB8gT/AesBAQMAAVwF/wHoAbQBsAHeBf8BhY4AAX4D/wF/AgABlwP/'
  + 'AWYKAAEXBv8BbQUAAa0D/wFKBgABmAb/AcYGAAEbAfQD/wH9AWEBAwIAAQMBaAH+A/8BsQIAARcD/wHmBAABCgGRBP8BLwIAARYB7wT/'
  + 'AXYBBwIAAQIBWAH5A/8B/AEyjQABfgP/AX8CAAGXA/8BZgoAARcG/wH2ASgEAAGtA/8BSgUAAQYB7QL/AfMB1AP/ASIFAAF2BP8BdgYA'
  + 'AY8D/wH+ASgBAAEXA/8B5gUAAQEByAP/AW8CAAFwBP8BjgYAAWUE/wGYjQABfgP/AX8CAAGXA/8BZgoAARcH/wHMAQUDAAGtA/8BSgUA'
  + 'AU8D/wGnAXkD/wF9BQABzgP/AawHAAEGAcoD9wFfAQABFwP/AeYGAAGNA/8BoAIAAcgD/wG9AQMHAAGZA/8B6wEEjAABfgP/AX8CAAGX'
  + 'A/8BZgoAARcD/wH6AewD/wGDAwABrQP/AUoFAAGrA/8BUwEmA/8B2AQAAQcE/wFVDgABFwP/AeYGAAGmA/8BjwEAAQUB/gP/AV0IAAE2'
  + 'BP8BK4wAAX4D/wF/AgABlwP/AdIHoQF5AgABFwP/AeABVAP/AfwBOQIAAa0D/wFKBAABDwH3Av8B9QEKAQAB0gP/ATQDAAEfBP8BJg4A'
  + 'ARcD/wHmBQABOgH7A/8BagEAAR0E/wEuCAABCQH8A/8BRIwAAX4D/wF/AgABlwv/AdMCAAEXA/8B4AEAAaID/wHcAQsBAAGtA/8BSgQA'
  + 'AWID/wGsAgABfgP/AY8DAAE3A/8B9gECBAABiQeWAVYBAAEXA/8B/ANmAXQBpAH7A/8B9gEVAQABNgP/AfkBBQkAAdcD/wFdjAABfgP/'
  + 'AX8CAAGXC/8B0wIAARcD/wHgAQABDwHhA/8BmgEAAa0D/wFKBAABvQP/AVgCAAErA/8B5wEDAgABOQP/AesFAAH8B/8BpgEAARcN/wF8'
  + 'AgABPAP/AfIKAAHLA/8BY4wAAX4D/wF/AgABlwP/Ad8HtgGLAgABFwP/AeACAAFBAf4D/wFNAa0D/wFKAwABGwH9A/8BMgMlAfwD/wFG'
  + 'AgABFQT/AQoEAAH8B/8BpgEAARcL/wHyAVMDAAEmBP8BHAgAAQEB8wP/AU2MAAF+A/8BfwIAAZcD/wFmCgABFwP/AeADAAGNA/8B6AHD'
  + 'A/8BSgMAAXQM/wGhAwAB7gP/AS8EAAGZA6YB5wP/AZQBAAEXBP8D4AT/AYwEAAENBP8BTAgAASQE/wE0jAABhQP/AX8CAAGXA/8BZgoA'
  + 'ARcD/wHgAwABBwHTB/8BSgMAAdAM/wHzAQoCAAHIA/8BlwgAAZsD/wFqAQABFwP/AeYDAAGtA/8B7gERBAAB5gP/AYwIAAFjA/8B+wER'
  + 'gwABLwPlAaQEAAHGA/8BbQIAAZcD/wFmCgABFwP/AeAEAAEvAfkG/wFKAgABLA7/AVgCAAGWA/8B+gEgBgABCgHkA/8BQQEAARcD/wHm'
  + 'AwABKgH9A/8BiwQAAZED/wH8AUUGAAEnAfED/wG4hAABKQP/AfQBHAIAARcB/QP/ATYCAAGXA/8BZgoAARcD/wHgBQABdwb/AUoCAAGH'
  + 'A/8BywYUAZ4D/wG0AgABHgH2A/8B3AEuBAABEwHGA/8B9wETAQABFwP/AeYEAAGhA/8B+AEeAwABNwT/Ae0BIwQAAQ4B1wT/AV2EAAEB'
  + 'AfAD/wHcAXEBZQHUA/8B9wEFAgABlwP/AbkIdgEZAQABFwP/AeAFAAECAcMF/wFKAQABAQHhA/8BYgYAATYD/wH6ARQCAAGBBP8B9QGZ'
  + 'AWUBYQGUAeAE/wF6AgABFwP/AeYEAAEhAfoD/wGhBAABnwT/AfMBjwFaAV8BfwHoBP8BwwEChQABhwr/AawDAAGXDP8BUAEAARcD/wHg'
  + 'BgABIQHyBP8BSgEAAT4D/wH7ARMGAAEBAeED/wFqAgABCgHYDP8B1AEFAgABFwP/AeYFAAGVA/8B/QEvAwABDwHbDP8B7QEjhgABBgHM'
  + 'CP8BuwEJAwABlwz/AVABAAEXA/8B4AcAAWEE/wFKAQABmQP/AbsIAAGPA/8BxgMAAQwBmgr/AboBIQMAARcD/wHmBQABGQH1A/8BuAQA'
  + 'ARIBuwr/AdMBIogAAQcBfgH0BP8B2wGXAQgEAAGLDP8BRAEAAREB+gL/AdUIAAGvA/8BPgEAAc0D/wFnCAABOwP/AfQBBQQAAUwBvQHs'
  + 'BP8B+AHRAVoFAAERAfoC/wHbBgABiAP/Af0BFQQAAQMBWAHABv8B0QFoAQqLAAECASMBQAE6ARNDAAEaAT8BPQElAQMfAAEQAS4BRQE+'
  + 'ATMBFv8A/wD/AP8A/wD/AP8A/wD/AP8AUwA='

const letrasEuro85=
  '/wD/AP8A/wD/AP8A/wD/AJkAAQMBMwEKuAABCAGaC58BdjAAAYECqgGjAQUBAAEZAeEB/wHwAUERAAElA6oBWqEAARcM/wHQMAAB0wP/'
  + 'AQ0BAAF2A/8BqxEAAUgD/wGYoQABFwz/AdAwAAHTA/8BDQEAAWMD/wGZEQABSAP/AZihAAEXBP8I1gGjMAAB0wP/AQ0BAAEKAacB3wG+'
  + 'ASURAAFIA/8BmKEAARcD/wHmOQAB0wP/AQ0XAAFIA/8BmKEAARcD/wHmCwABQAOYAS4EAAElA5gBSgEAATYDmAE5AUwBpgHeAakDAAEE'
  + 'AVIBqAHKAd8BzQGuAV4BCQoAAdMD/wENAQABJwOYAUcCAAGCApgBhQECAVIBkwHQAdYBrAFkAQEDAAFIA/8BmAMAAQgBiwOYAVKYAAEX'
  + 'A/8B5gsAAX8D/wFhBAABUQP/AY8BAAFuA/8BwAP/Ac8CAAEIAb4H/wHSARIJAAHTA/8BDQEAAVUD/wGLAgAB7gL/AfMBlwb/AbkBBAIA'
  + 'AUgD/wGYAgABAgGtA/8B+AFBmAABFwP/AeYLAAF/A/8BYQQAAVED/wGPAQABbgf/Ac8BAAEFAbMJ/wHJAQ0IAAHTA/8BDQEAAVUD/wGL'
  + 'AgAB7gv/AW4CAAFIA/8BmAIAAZYD/wH8AVGZAAEXBP8IoQEpAgABfwP/AWEEAAFRA/8BjwEAAW4F/wHbAbUBkAEAAZgE/wHJAZIBwAH9'
  + 'A/8BtQgAAdMD/wENAQABVQP/AYsCAAHuBP8B5gGnAbAB/gP/AdoCAAFIA/8BmAEAAXwE/wFjmgABFwz/AVMCAAF/A/8BYQQAAVED/wGP'
  + 'AQABbgT/AWQDAAEOAfcD/wGcAwABfgT/ASMHAAHTA/8BDQEAAVUD/wGLAgAB7gP/AdABDwIAAXAD/wH8AQUBAAFIA/8BmAFkBP8BdpsA'
  + 'ARcM/wFTAgABfwP/AWEEAAFRA/8BjwEAAW4D/wG8BAABUAP/AeMBCAMAAQIBzAP/AW0HAAHTA/8BDQEAAVUD/wGLAgAB7gP/AT8DAAEX'
  + 'Af4D/wEeAQABSAP/AeYB/AP/AYqcAAEXBP8ItgEvAgABfwP/AWEEAAFRA/8BjwEAAW4D/wGHBAABbAP/Aa4FAAGRA/8BiQcAAdMD/wEN'
  + 'AQABVQP/AYsCAAHuAv8B/AELBAABzgP/ASEBAAFIB/8B1J0AARcD/wHmCwABfwP/AWEEAAFRA/8BjwEAAW4D/wFyBAABgQP/AYoFAAFt'
  + 'A/8BngcAAdMD/wENAQABVQP/AYsCAAHuAv8B8gUAAcAD/wEhAQABSAf/AeABDpwAARcD/wHmCwABfwP/AWIEAAFWA/8BjwEAAW4D/wFy'
  + 'BAABdgP/AZ0FAAF/A/8BkwcAAdMD/wENAQABVQP/AYsCAAHuAv8B8gUAAcAD/wEhAQABSAj/AaWcAAEXA/8B5gsAAX8D/wGXBAABeQP/'
  + 'AY8BAAFuA/8BcgQAAV0D/wHJBQABqwP/AXoHAAHTA/8BDQEAAVUD/wGLAgAB7gL/AfIFAAHAA/8BIQEAAUgE/wHBBP8BXpsAARcD/wHm'
  + 'CwABaAP/AeMDAAEGAdoD/wGPAQABbgP/AXIEAAEqBP8BTgMAATUB+QP/AUcHAAHTA/8BDQEAAVUD/wGLAgAB7gL/AfIFAAHAA/8BIQEA'
  + 'AUgD/wHcAQMBwwP/AfMBJZoAARcD/wH9CHYBVAIAATQE/wGbATYBRAHEBP8BjwEAAW4D/wFyBQABzwP/Ae8BYgEnAVgB3wP/AekBAwcA'
  + 'AdMD/wENAQABVQP/AYsCAAHuAv8B8gUAAcAD/wEhAQABSAP/AZgBAAEdAe0D/wHMAQaZAAEXDP8B0AIAAQcB9wv/AY8BAAFuA/8BcgUA'
  + 'AS0B7gn/AfcBQQgAAdMD/wENAQABVQP/AYsCAAHuAv8B8gUAAcAD/wEhAQABSAP/AZgCAAFPBP8BjJkAARcM/wHQAwABWAH+Cv8BjwEA'
  + 'AW4D/wFyBgABNwHzB/8B+wFNCQAB0wP/AQ0BAAFVA/8BiwIAAe4C/wHyBQABwAP/ASEBAAFIA/8BmAMAAZED/wH+AUeYAAERAfoL/wHE'
  + 'BAABYwHXA/8B+wGQAVMD/wGDAQABYgP/AWcHAAE5AboB/gT/AcYBSgoAAcgC/wH4AQkBAAFKA/8BgAIAAeIC/wHnBQABtAL/AfwBGQEA'
  + 'AT0D/wGMAwABBwHOA/8Bx6wAARUBLQEwAQkVAAESATEBLwE1ARb/AP8A/wD/AP8A/wD/AP8A/wD/AIwA'

function cartelesNovena85(b,T,mats,altura){
  for(const [clave,letras,x,y,z,ancho,alto,ovalo,reverso=false] of [
    ['accion85',letrasAccion85,801.0,3.60,879.73,4.62,.55,false],
    ['pastaio85',letrasPastaio85,785.0,2.88,879.99,3.12,.59,true],
    ['centroNegocios85',letrasCentroNegocios85,805.55,2.52,880.04,3.36,.40,false],
    ['retiro85',letrasRetiro85,759.9,2.82,849.79,3.39,.62,false,true],
    ['jenagro85',letrasJenagro85,770.5,3.08,850.46,3.48,.68,false,true],
    ['euro85',letrasEuro85,760.92,5.59,849.55,2.14,.47,false,true]
  ]){
    if(!mats[clave]){
      const rachas=atob(letras),datos=new Uint8Array(256*40*4)
      const frenteClaro=clave==='retiro85'||clave==='jenagro85'
      const fondo=ovalo?[60,112,74]:clave==='euro85'?[46,52,53]:[239,239,233]
      const tinta=ovalo||clave==='euro85'?[249,247,238]:frenteClaro?[155,51,52]:[40,43,42]
      let k=0
      for(let i=0;i<rachas.length;i+=2){
        const alfa=rachas.charCodeAt(i+1)/255
        for(let j=0;j<rachas.charCodeAt(i);j++){
          const u=(k/4%256-127.5)/126,v=(Math.floor(k/1024)-19.5)/19
          const radio=u*u+v*v
          for(let c=0;c<3;c++)
            datos[k++]=Math.round(ovalo&&radio>.79?tinta[c]:fondo[c]+alfa*(tinta[c]-fondo[c]))
          datos[k++]=!ovalo||radio<=1?255:0
        }
      }
      const mapa=new T.DataTexture(datos,256,40)
      mapa.colorSpace=T.SRGBColorSpace
      mapa.flipY=true
      mapa.magFilter=T.LinearFilter
      mapa.minFilter=T.LinearMipmapLinearFilter
      mapa.generateMipmaps=true
      mapa.needsUpdate=true
      mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.26})
    }
    const a=x-ancho/2,e=x+ancho/2
    const interior=reverso?841:clave==='pastaio85'?899:892
    const ajuste=altura(x,interior)-altura(x,z)
    const Y=y-alto/2+ajuste,H=y+alto/2+ajuste
    const v=[[a,Y,z],[a,H,z],[e,H,z],[e,Y,z]]
    b.face(clave,reverso?v.reverse():v,0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function casaDecima85(b,f,paso,n,inglesa){
  const {largo:l,paño,pieza,frenteZ}=f
  const pisos=inglesa?3:2
  paño(inglesa?'clay':'solid',inglesa?0xa9745d:0xe3e0d2,0,-.35,l,pisos*paso+.78)
  if(l<2.4)return
  const calle=inglesa?frenteZ<-.48:frenteZ>.48
  for(let j=0;j<pisos;j++){
    const y=j*paso+.79
    const M=Math.max(1,Math.round(l/3.70)),w=l/M
    for(let k=0;k<M;k++){
      const a=w*(k+.19),e=w*(k+.77)
      paño('solid',inglesa?0xe0d9c8:0x476253,a-.059,y-.04,e-a+.118,1.61,.033)
      paño('glass',0x56665d,a,y,e-a,1.51,.060)
      if(n===2)paño('solid',0x625a48,(a+e)/2-.030,y,.060,1.51,.071)
    }
  }
  if(inglesa&&calle&&l>4){
    const a=l*.31,e=l*.69,c=(a+e)*.50,h=1.68,d=.098
    paño('solid',0x4e4c3d,a,.18,e-a,h-.18,d)
    for(let i=0;i<10;i++){
      const t=i*Math.PI/10,u=(i+1)*Math.PI/10
      const Q=t=>f.punto(c+(e-a)*.50*Math.cos(t),h+.52*Math.sin(t),d)
      b.face('solid',[f.punto(c,h,d),Q(t),Q(u)],0x4e4c3d)
      if(n===2)b.rod('cement',0xb1a18b,Q(t),Q(u),.046,.044,6)
    }
    pieza('clay',0xaa7157,a-.20,2.37,e-a+.40,.14,.03,.76)
    pieza('solid',0x705440,a-.21,2.29,e-a+.42,.091,.16,.62)
  }
  if(inglesa&&calle){
    const cerca=(x,y)=>f.punto(x,y,1.28)
    b.rod('solid',0x343b35,cerca(.05,.97),cerca(l-.06,.97),.016,.016,6)
    for(let x=.11;x<l-.09;x+=n===2?.19:.38)
      b.rod('solid',0x333a34,cerca(x,.28),cerca(x,1.04),.013,.010,5)
  }
  if(!inglesa&&calle&&l>7){
    const a=l*.22,e=l*.80,y=paso+.36
    pieza('solid',0x425f50,a,y-.16,e-a,.35,-.02,.72)
    pieza('solid',0x4c6957,a,y+.19,e-a,1.68,-.014,.64)
    paño('glass',0x536a60,a+.17,y+.47,e-a-.34,1.13,.645)
    for(let x=a+.15;x<e-.10;x+=n===2?.51:1.02)
      paño('solid',0x3e594a,x,y+.41,.075,1.29,.674)
    pieza('solid',0x415747,a-.09,y+1.87,e-a+.18,.16,-.018,.82)
  }
}

function cubiertaDecima85(b,ring,alto,relieve,T,n,inglesa,id,mats){
  const calibrada=id===915158017||id===1972026121
  const centro=calibrada?(inglesa?656.1:726.53):ring.reduce((s,[x])=>s+x,0)/ring.length
  const fondo=calibrada?(inglesa?893.3:826):ring.reduce((s,[,z])=>s+z,0)/ring.length
  const teja=0xaa7157
  const alero=ring.map(([x,z])=>[centro+1.061*(x-centro),fondo+1.037*(z-fondo)])
  const capilla=id===159196723
  const cota=(x)=>alto+.35+Math.max(0,(capilla?4.41:inglesa?2.07:1.47)-(capilla?.67:inglesa?.36:.231)*Math.abs(x-centro))
  const P=([x,z],h=cota(x))=>[x,h+relieve(x,z),z]
  for(const s of [-1,1]){
    const lado=[]
    for(let i=0;i<alero.length;i++){
      const a=alero[i],e=alero[(i+1)%alero.length],A=s*(a[0]-centro)>=0,E=s*(e[0]-centro)>=0
      if(A)lado.push(a)
      if(A!==E)lado.push([centro,a[1]+(e[1]-a[1])*(centro-a[0])/(e[0]-a[0])])
    }
    const material=mats?texturaArcillaOeste85(T,mats,true):'clay'
    for(const tri of T.ShapeUtils.triangulateShape(lado.map(v=>new T.Vector2(...v)),[])){
      const puntos=tri.map(i=>P(lado[i])),[a,e,c]=puntos
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))puntos.reverse()
      b.face(material,puntos,mats?0xffffff:teja,puntos.flatMap(([x,,z])=>[x*1.1,z*.94]))
    }
  }
  for(let i=0;i<alero.length;i++){
    const a=alero[i],e=alero[(i+1)%alero.length]
    const corte=(a[0]-centro)*(e[0]-centro)<0
      ?[[centro,a[1]+(e[1]-a[1])*(centro-a[0])/(e[0]-a[0])]]:[]
    const borde=[a,...corte,e]
    for(let k=1;k<borde.length;k++){
      const A=borde[k-1],E=borde[k]
      b.face('solid',[P(A,alto-.05),P(A),P(E),P(E,alto-.05)],0xd8d4c5)
      const v=[P(A),P(E),P(E,cota(E[0])-.13),P(A,cota(A[0])-.13)]
      b.face('solid',v,0x735743)
      b.face('solid',[...v].reverse(),0x735743)
      if(n===2)b.rod('solid',teja,P(A),P(E),.056,.056,6)
    }
  }
  const x=calibrada?(inglesa?656.3:728.12):centro,z=calibrada?(inglesa?885.9:830.6):fondo,y=cota(x)+relieve(x,z)
  const antigua=id===1380046758,h=capilla?1.83:.98
  b.box(inglesa||capilla?'clay':'cement',antigua?0xe2dfd4:capilla?0xbb9983:inglesa?0xa9745d:0xc5ab92,x,y+h*.50,z,.66,h,.73)
  b.box('cement',antigua?0xddd9cc:0xb78e76,x,y+h,z,.80,.14,.87)
}

function balconesDecima85(b,f,pisos,paso,n,id){
  const {largo:l,paño,pieza,punto:p,sentido,frenteZ,frenteX}=f
  const norte=id===1375186979||id===474735141,frente=norte?frenteZ>.47:frenteZ<-.42
  const claro=0xbfbdb2,arcilla=0xc18b71,alto=.43+pisos*paso
  paño('clay',arcilla,0,-.35,l,alto+.35)
  if(l<2.0)return
  if(id===1849888958&&frente&&l>4)
    paño('cement',0xb6b5a9,.06,-.14,l-.12,3.21,.024)
  if(id===1375186979&&frente&&l>12){
    const a=l*.42,e=l*.63
    pieza('cement',0xaead9f,a-.97,3.08,e-a+1.94,.39,.014,1.90)
    for(const x of [a-.63,e+.28])
      pieza('cement',0xb7b6aa,x,.065,.35,3.10,1.55,.29)
    paño('glass',0x465c59,a+.18,.27,e-a-.36,2.38,.085)
    pieza('clay',arcilla,e+.48,.11,2.23,1.95,.04,.265)
    const glifos={
      '1':[[[.12,.77],[.49,1],[.49,0]],[[.17,0],[.79,0]]],
      '0':[[[.19,0],[.05,.18],[.05,.80],[.19,1],[.76,1],[.91,.83],[.91,.19],[.75,0],[.19,0]]],
      '-':[[[.14,.46],[.82,.46]]],
      '4':[[[.76,0],[.76,1],[.03,.32],[.91,.32]]],
      '6':[[[.83,1],[.34,.97],[.06,.63],[.06,.18],[.27,0],[.74,0],[.92,.19],[.89,.45],[.71,.57],[.07,.57]]]
    }
    for(const [i,c] of [...'10-46'].entries())for(const linea of glifos[c])
      for(let j=1;j<linea.length;j++){
        const P=([u,v])=>p(e+.82+.264*i+u*.185,1.18+v*.24,.326)
        b.rod('solid',0xd3cfc3,P(linea[j-1]),P(linea[j]),.010,.010,6)
      }
  }
  if(id===1375186979&&frente&&l>12)
    paño('cement',0xa5a69c,l*.43,3.51,l*.26,alto-4.08,.033)
  const M=Math.max(1,Math.round(l/(frente?3.8:5.3))),w=l/M
  const vano=frente&&l>4.5
  for(let k=0;k<pisos;k++){
    const y=.60+k*paso
    if(k&&vano)paño('cement',claro,.10,y-.30,l-.20,.20,.14)
    for(let j=0;j<M;j++){
      const a=w*(j+.13),e=w*(j+.85)
      if(vano&&k===0&&j===Math.floor(M*.54)){
        paño('solid',0x343e39,a,.18,e-a,2.30,.033)
        pieza('cement',claro,a-.075,2.52,e-a+.15,.17,.027,.32)
        paño('glass',0x4e605c,a+.081,.23,e-a-.162,2.16,.062)
        continue
      }
      paño('glass',0x526970,a,y,e-a,1.74,.050)
      if(n===2&&frente)paño('solid',0x777f78,(a+e)*.5-.024,y,.048,1.74,.069)
      if(vano&&k&&((j+1)%3!==0)){
        const prof=k>=pisos-2?.52:norte&&j>=M*.43&&j<=M*.69?.94:.72
        paño('cement',claro,a-.095,y-.22,e-a+.19,.19,prof+.04)
        if(n===2){
          const techo=[p(a-.095,y-.03,.018),p(e+.095,y-.03,.018),p(e+.095,y-.03,prof+.04),p(a-.095,y-.03,prof+.04)]
          b.face('cement',sentido>0?techo:techo.reverse(),claro)
        }
        const h=norte?.78:1.69
        paño('glass',norte?0x7b8d8b:0x698483,a-.044,y,e-a+.088,h,prof+.027)
        pieza('solid',0x68716c,a-.077,y,.052,h,.038,prof-.008)
        pieza('solid',0x68716c,e+.042,y,.052,h,.038,prof-.008)
        paño('solid',0x69726d,a-.062,y+h-.011,e-a+.124,.056,prof+.045)
        for(let x=a+.52;x<e-.32;x+=n===2?.81:1.64)
          paño('solid',0x65716d,x-.021,y,.042,h,prof+.047)
      }
    }
  }
  if(!norte&&Math.abs(frenteX)>.60&&l>5.6){
    const a=l*.09,e=l*.23
    paño('glass',0x698786,a,.41,e-a,alto-.65,.081)
    if(n===2)for(let y=1.00;y<alto-.31;y+=1.26)
      paño('solid',0x838b80,a,y,e-a,.029,.104)
  }
  pieza('clay',arcilla,.04,alto-.15,l-.08,.29,.019,.13)
}

function andenesDecima85(b,n){
  const poste=[718.10,868.14]
  const P=(x,z,y)=>[x,y,z+.047*(x-721.7)]
  const acera=(material,a,e,z,Z,y,color)=>
    b.face(material,[P(a,Z,y),P(e,Z,y),P(e,z,y),P(a,z,y)],color,[a*.51,Z*.51,e*.51,Z*.51,e*.51,z*.51,a*.51,z*.51])
  acera('grass',692.01,712.8,849.43,853.27,.234,0x7d8d61)
  acera('pavers',695.3,728.9,853.49,855.46,.238,0xb9927d)
  acera('grass',715.4,727.6,868.09,870.69,.232,0x77875b)
  for(const [a,e] of [[686.9,699.1],[700.97,712.3],[715.47,724.3]]){
    const z=849.18
    b.box('cement',0xa39c88,...P((a+e)/2,z,.32),e-a,.31,.24,.047)
    for(const y of [.53,1.47])
      b.rod('solid',0x383e36,P(a,z,y),P(e,z,y),.022,.020,6)
    for(let x=a+.14;x<e-.10;x+=n===2?.24:.48)
      b.rod('solid',0x383e36,P(x,z,.46),P(x,z,1.54),.013,.011,5)
    b.box('solid',0x596f4c,...P((a+e)/2,z-.51,.87),e-a,.93,.85,.047)
    if(n===2)for(let x=a+.28;x<e-.17;x+=.55)
      b.rod('solid',0x657855,P(x,z-.52,1.13),P(x+.035,z-.49,1.38),.31,.27,7)
  }
  const base=[688.9,852.2]
  b.rod('cement',0xa49a86,[base[0],.21,base[1]],[base[0],.34,base[1]],1.09,1.09,16)
  b.rod('solid',0x6d5f4b,[base[0],.34,base[1]],[base[0],.355,base[1]],.94,.94,16)
  b.rod('solid',0x69716a,[738.2,.24,850.3],[738.2,2.60,850.3],.027,.026,7)
  const disco=Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8
    return [738.2+Math.cos(a)*.24,2.41+Math.sin(a)*.24,850.34]
  })
  for(let i=1;i<disco.length-1;i++)b.face('solid',[disco[0],disco[i],disco[i+1]],0x466f9c)
  acera('pavers',670.9,690.5,872.1,877.1,.243,0xaf8b76)
  b.box('cement',0x9e9788,...P(680.7,872.10,.238),19.65,.092,.18,.047)
  for(const [a,e] of [[671.6,674.8],[686.1,690.5]]){
    b.box('clay',0xc18b71,...P((a+e)/2,875.2,.34),e-a,.36,1.22,.047)
    b.box('solid',0x667856,...P((a+e)/2,875.2,.55),e-a-.12,.14,1.06,.047)
  }
  const [x,z]=poste
  b.rod('cement',0xa2a093,[x,.18,z],[x+.42,6.54,z+.16],.135,.084,10)
  b.rod('solid',0x67736a,[x+.40,6.34,z+.16],[x+.60,6.81,z-.77],.061,.044,8)
  b.box('solid',0x677068,x+.64,6.80,z-.88,.25,.09,.31)
  if(n===2){
    for(const y of [4.78,5.08]){
      const cable=[[x+.33,y,z+.14],[x-4.1,y-.33,z+.22],[x-8.63,y-.54,z+.33],[x-12.1,y-.45,z+.53]]
      for(let k=1;k<cable.length;k++)b.rod('solid',0x55594f,cable[k-1],cable[k],.009,.009,5)
    }
    b.rod('solid',0x586e4b,[718.15,.36,z+.93],[718.19,.94,z+.98],.42,.36,10)
    b.rod('solid',0x687e56,[718.19,.93,z+.98],[718.24,1.20,z+1.02],.36,.19,10)
    b.rod('cement',0x9d9b8d,[718.99,.219,867.32],[718.99,.236,867.32],.285,.285,16)
    b.rod('solid',0x747a70,[718.99,.236,867.32],[718.99,.242,867.32],.254,.254,16)
  }
}

function placaNotaria85(b,f,T,mats,a,e){
  const material='notariaOnce85'
  if(!mats[material]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=768
    atlas.height=192
    const g=atlas.getContext('2d')
    g.fillStyle='#265782'
    g.fillRect(0,0,768,192)
    g.fillStyle='#f6f3e7'
    g.font='bold 95px Arial, sans-serif'
    g.textBaseline='middle'
    g.textAlign='center'
    g.fillText('NOTARÍA 11',384,92,698)
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[material]=new T.MeshBasicMaterial({map:mapa})
  }
  const signo=f.sentido
  f.pieza('solid',0x2b5a82,a,5.21,e-a,1.02,.022,.10)
  if(!mats[material])return
  const p=f.punto
  const pts=[p(a+.018,5.224,.132),p(a+.018,6.214,.132),p(e-.018,6.214,.132),p(e-.018,5.224,.132)]
  b.face(material,signo>0?pts:pts.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
}

function fachadasOccidentalesDecima85(b,f,id,n,T,mats,arista){
  const {largo:l,paño,pieza,punto:p,frenteZ}=f
  const notaria=id===1811332593,anexo=id===1973659130,mirador=id===1197992373,antigua=id===1380046758
  const claro=notaria||anexo||mirador||antigua,alto=anexo?3.51:6.37
  const material=claro?'solid':'clay',muro=claro?0xf1eee3:0xb5866b
  const calle=notaria||anexo||antigua?frenteZ>.52:frenteZ<-.47
  paño(material,muro,0,-.32,l,alto+.32)
  if(l<1.79)return
  paño('cement',claro?0xa8a498:0x8e887d,0,-.10,l,.48,.014)
  if(id===159196723){
    for(const a of [.02,l-.22]){
      paño('cement',0xa39f91,a,.15,.21,alto-.24,.046)
      if(n===2&&l>5)for(let y=.60;y<alto-.15;y+=.67)
        paño('solid',0x8f8d80,a,y,.21,.024,.051)
    }
    paño('cement',0x9f9c91,.09,.18,l-.18,.35,.044)
    if(n===2&&l>4)for(let x=.53;x<l-.31;x+=.55)
      paño('solid',0x88877c,x,.21,.019,.30,.049)
  }
  if(anexo){
    if(calle){
      pieza('solid',0x353b35,.19,.29,l-.38,2.31,.016,.091)
      for(let x=.24;x<l-.1;x+=n===2?.15:.30)
        paño('solid',0x3d443d,x,.31,.033,2.27,.112)
    }
    return
  }
  if(notaria&&calle&&l>6.1&&arista===9){
    const a=l*.24,e=l*.78
    paño('glass',0x495856,a,3.59,e-a,1.15,.044)
    for(let x=a+.16;x<e-.19;x+=n===2?.82:1.65)
      paño('solid',0x414c48,x,3.60,.059,1.12,.065)
    paño('glass',0x566360,l*.49,.43,l*.25,2.16,.041)
    placaNotaria85(b,f,T,mats,l*.34,l*.70)
    return
  }
  const M=Math.max(1,Math.round(l/3.31)),w=l/M
  for(const y of [.72,3.75]){
    for(let j=0;j<M;j++){
      const x=w*(j+.13),e=w*(j+.84)
      if(!notaria&&!mirador&&calle&&y>2&&j===0){
        const centro=(x+e)*.5,h=y+.80,z=.051
        for(let i=0;i<14;i++){
          const a=i*Math.PI/7,e=(i+1)*Math.PI/7
          b.face('solid',[p(centro,h,z),p(centro+.46*Math.cos(a),h+.46*Math.sin(a),z),
            p(centro+.46*Math.cos(e),h+.46*Math.sin(e),z)],0x4b5653)
        }
        continue
      }
      paño('solid',0x7c756a,x-.06,y-.076,e-x+.12,1.66,.071)
      paño('glass',antigua&&y>2?0x597d9a:0x566963,x,y,e-x,1.48,.083)
    }
  }
  if(mirador&&calle&&l>4.7){
    const a=l*.18,e=l*.81,y=3.21
    pieza('solid',0x5b4031,a,y,e-a,.48,-.023,.71)
    pieza('solid',0x554034,a,y+1.83,e-a,.24,-.021,.75)
    paño('glass',0x556761,a+.13,y+.47,e-a-.28,1.39,.683)
    for(let x=a+.12;x<e-.08;x+=n===2?.59:1.18)
      pieza('solid',0x533e32,x,y+.48,.077,1.35,.46,.29)
  }
}

function texturaArcillaOeste85(T,mats,tejado=false){
  const clave=tejado?'tejaDecimaOeste85':'adoquinDecimaOeste85'
  if(mats[clave])return clave
  const W=128,H=96,datos=new Uint8Array(W*H*4)
  const tonos=tejado?[[171,110,81],[183,124,91],[161,99,76],[176,115,81]]:
    [[170,120,100],[156,106,89],[188,141,117],[177,127,105],[169,124,104]]
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const fila=Math.floor(y/24),q=(x+(fila%2)*16)%W,juntaX=q%32,juntaY=y%24
    const col=Math.floor(q/32),tono=tonos[(col*3+fila*7)%tonos.length]
    const junta=tejado?juntaY<2:juntaX<2||juntaY<2
    const ruido=((x*17+y*13+x*y*3)%13)-6
    const relieve=tejado?Math.sin(juntaX/32*Math.PI)*25-12:0
    const k=(y*W+x)*4
    for(let c=0;c<3;c++)datos[k+c]=Math.max(0,Math.min(255,(junta?(tejado?102:149):tono[c])+ruido+relieve))
    datos[k+3]=255
  }
  const mapa=new T.DataTexture(datos,W,H)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping
  mapa.magFilter=T.LinearFilter
  mapa.minFilter=T.LinearMipmapLinearFilter
  mapa.generateMipmaps=true
  mapa.anisotropy=4
  mapa.needsUpdate=true
  mats[clave]=new T.MeshStandardMaterial({map:mapa,roughness:.86,vertexColors:true})
  return clave
}

function floraNotaria85(b,n){
  for(const [x,z,h,r] of [[621.1,827.7,9.3,1.72],[628.4,831.7,8.2,1.54],[635.2,825.41,10.3,1.83]]){
    b.rod('solid',0x75644c,[x,.20,z],[x+.11,h,z],.119,.037,8)
    for(let k=0;k<4;k++)
      b.rod('solid',0x516d52,[x,.9+k*h*.15,z],[x+.12,h*(.52+k*.14),z],r*(1-k*.17),.067,n===2?9:6)
  }
  for(const [x,z] of [[670.11,851.10],[676.38,851.62],[683.12,851.89],[690.44,852.30]]){
    b.rod('solid',0x736550,[x,.21,z],[x+.10,3.25,z],.056,.034,7)
    if(n===2)for(let k=0;k<7;k++){
      const a=k*2.39996,dx=Math.cos(a),dz=Math.sin(a)
      b.rod('solid',0x7c6d73,[x+.086,2.54,z],[x+dx*.53,3.12+.19*Math.sin(a),z+dz*.61],.027,.019,6)
      b.rod('solid',k%2?0xb19abb:0x9483a5,[x+dx*.48,3.05,z+dz*.55],[x+dx*.65,3.57,z+dz*.70],.20,.13,7)
    }
  }
  const x=669.71,z=872.65
  b.box('clay',ladrilloNovena85,x,.41,z,3.6,.38,.84)
  for(let dx=-1.4;dx<1.42;dx+=.42)
    b.rod('solid',0x688055,[x+dx,.62,z],[x+dx+.04,1.05,z],.23,.23,7)
}

function retirosDecimaOeste85(b,n,norte,T,mats){
  const adoquin=mats?texturaArcillaOeste85(T,mats):'pavers'
  const P=(x,z,y)=>[x,y,z+.047*(x-642.0)]
  if(norte){
    for(let x=618.21;x<637.76;x+=2.58){
      const e=Math.min(x+2.58,637.76),y=.314
      b.face(adoquin,[P(x,850.92,y),P(e,850.92,y),P(e,843.61,y),P(x,843.61,y)],0xffffff,
        [x*.96,0,e*.96,0,e*.96,7.31,x*.96,7.31])
    }
    b.face('grass',[P(638.41,848.88,.251),P(657.86,848.88,.251),P(657.86,844.82,.251),P(638.41,844.82,.251)],0x839463,
      [0,0,9.75,0,9.75,2.03,0,2.03])
    for(const [a,e] of [[618.20,620.32],[633.55,640.0],[641.7,648.89],[650.2,657.54]]){
      b.box('clay',0xa78169,...P((a+e)*.5,848.24,.31),e-a,.330,.24,-.047)
      for(const y of [.52,1.64])b.rod('solid',0x47514a,P(a,848.24,y),P(e,848.24,y),.022,.021,7)
      for(let x=a+.06;x<e-.02;x+=n===2?.21:.42)
        b.rod('solid',0x444e46,P(x,848.24,.48),P(x,848.24,1.67),.012,.012,6)
    }
    if(n!==2)return
    const x=626.38,z=850.32
    b.rod('solid',0x757e74,P(x,z,.22),P(x,z,2.99),.030,.026,7)
    b.box('solid',0x35698e,...P(x,z,2.62),.30,.60,.034,-.047)
    const Q=(a,y)=>P(x+a,z+.024,y)
    for(const a of [-.075,.066])for(let j=0;j<8;j++){
      const t=j*Math.PI/4,e=t+Math.PI/4
      b.rod('solid',0xe1e7dc,Q(a+.043*Math.cos(t),2.708+.043*Math.sin(t)),
        Q(a+.043*Math.cos(e),2.708+.043*Math.sin(e)),.007,.007,5)
    }
    for(const [a,e] of [[[-.07,2.71],[-.03,2.78]],[[-.03,2.78],[.018,2.71]],[[.018,2.71],[.07,2.71]],
      [[.07,2.71],[.034,2.798]]])
      b.rod('solid',0xe1e7dc,Q(...a),Q(...e),.009,.009,6)
    const lineas=[
      [[-.095,2.52],[-.130,2.52],[-.130,2.49],[-.095,2.49],[-.095,2.45],[-.130,2.45]],
      [[-.071,2.45],[-.071,2.52],[-.031,2.52],[-.031,2.45],[-.071,2.45]],
      [[.001,2.45],[.001,2.52],[.026,2.488],[.050,2.52],[.050,2.45]]
    ]
    for(const linea of lineas)for(let j=1;j<linea.length;j++)
      b.rod('solid',0xe1e7dc,Q(...linea[j-1]),Q(...linea[j]),.005,.005,5)
    return
  }
  for(let x=615.7;x<665.2;x+=2.62){
    const e=Math.min(x+2.62,665.2),y=.309
    b.face(adoquin,[P(x,871.69,y),P(e,871.69,y),P(e,864.12,y),P(x,864.12,y)],0xffffff,
      [x*.96,0,e*.96,0,e*.96,7.57,x*.96,7.57])
  }
  for(const [a,e] of [[617.1,623.38],[627.14,638.40],[642.12,650.1],[653.74,665.85]]){
    b.box('clay',0xb5866b,...P((a+e)*.5,872.47,.42),e-a,.42,.38,-.047)
    for(const y of [.64,1.85])b.rod('solid',0x404944,P(a,872.45,y),P(e,872.45,y),.026,.026,7)
    for(let x=a+.09;x<e-.02;x+=n===2?.21:.42)
      b.rod('solid',0x404944,P(x,872.45,.64),P(x,872.45,1.88),.013,.013,6)
    if(n===2)for(let x=a+.32;x<e-.14;x+=.56)
      b.rod('solid',0x698057,P(x,873.28,.35),P(x+.075,873.34,.91),.22,.26,7)
  }
  if(n!==2)return
  for(const [a,e] of [[623.42,626.92],[639.05,641.35],[650.38,653.56]]){
    const z=872.45
    for(const y of [.26,1.79])b.rod('solid',0x3e4940,P(a,z,y),P(e,z,y),.026,.026,7)
    for(let x=a;x<e;x+=.19)b.rod('solid',0x3e4940,P(x,z,.29),P(x,z,1.79),.016,.015,6)
  }
  for(const x of [622.04,624.12,642.78,643.78]){
    b.rod('solid',0x426782,P(x,873.24,.25),P(x,873.24,.67),.134,.221,9)
    b.rod('solid',0x668154,P(x,873.24,.66),P(x+.04,873.19,1.08),.174,.201,8)
  }
  b.box('cement',0xa09d91,...P(641.76,872.36,.90),.42,1.38,.41,-.047)
  b.box('solid',0x525d54,...P(641.76,872.13,1.24),.219,.29,.032,-.047)
}

function placasJoer85(b,f,T,mats,vertical){
  const material=vertical?'joerVertical85':'joerLateral85'
  if(!mats[material]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=vertical?128:320
    atlas.height=vertical?512:108
    const g=atlas.getContext('2d')
    g.font='bold 88px Georgia, serif'
    g.fillStyle='#333837'
    g.textAlign='center'
    g.textBaseline='middle'
    if(vertical)for(const [i,letra] of [...'JOER'].entries())g.fillText(letra,64,69+i*125,113)
    else g.fillText('JOER',160,55,300)
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[material]=new T.MeshBasicMaterial({map:mapa,alphaTest:.42})
  }
  if(!mats[material])return
  const {punto:p,largo:l,sentido}=f,a=vertical?l*.43:l*.28,e=a+(vertical?.86:2.88)
  const y=vertical?1.21:2.89,h=vertical?4.83:3.63,d=vertical?.515:.060
  const pts=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
  b.face(material,sentido>0?pts:pts.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
}

function fachadaJoer85(b,f,n,T,mats,i,paso){
  const {largo:l,paño,pieza,punto:p,sentido}=f
  const gris=0xe1e0d7
  if(i===6){
    for(let j=0;j<10;j++){
      const a=l*j*.1,e=l*(j+1)*.1
      const d=t=>.48*Math.sin(t*Math.PI/l)
      const picos=[p(a,-.28,d(a)),p(a,5.86,d(a)),p(e,5.86,d(e)),p(e,-.28,d(e))]
      b.face('solid',sentido>0?picos:picos.reverse(),gris)
      const tapa=[p(a,5.86,d(a)),p(a,5.86,-.16),p(e,5.86,-.16),p(e,5.86,d(e))]
      b.face('solid',sentido>0?tapa:tapa.reverse(),gris)
    }
    const A=l*.57,E=l*.972
    pieza('solid',0x393f3f,A,2.70,E-A,.27,.45,.23)
    paño('glass',0x4e5d59,A,.34,E-A,2.36,.561)
    for(let x=A+.16;x<E-.09;x+=.57)paño('solid',0x5c675e,x,.34,.041,2.35,.571)
    if(n===2)for(let x=A+.19;x<E-.14;x+=.38)
      paño('solid',Math.sin(x*4.7)>.13?0x938477:0x666e64,x,1.08+.14*Math.cos(x*3.2),.174,.56,.581)
    placasJoer85(b,f,T,mats,true)
    return
  }
  paño('solid',gris,0,-.28,l,2*paso+.68)
  if(i===3){
    paño('glass',0x576961,l*.44,.32,l*.28,2.54,.039)
    pieza('cement',0xc0bfb4,l*.41,2.89,l*.38,.12,-.01,.22)
    placasJoer85(b,f,T,mats,false)
  }
}

function capillaOccidente85(b,f,n,i){
  const {largo:l,paño,pieza,punto:p}=f
  const arcilla=0xbb9983,piedra=0xa79c88
  paño('cement',arcilla,0,-.34,l,6.68)
  paño('cement',piedra,0,-.12,l,.82,.02)
  if(l>2.03){
    const M=Math.max(1,Math.round(l/3.88)),w=l/M
    for(let j=0;j<M;j++){
      const a=w*(j+.26),e=w*(j+.72)
      pieza('cement',0xb8ac96,a-.11,1.02,e-a+.22,1.37,-.031,.14)
      paño('glass',0x59675c,a,1.18,e-a,1.04,.114)
      paño('solid',0x8b8471,(a+e)*.50-.025,1.19,.05,1.02,.121)
      if(i===1||i===16||i===17)paño('solid',0x5d675c,a+.12,3.87,e-a-.24,.64,.04)
    }
  }
  if((i===1||i===16)&&l>5.0){
    const a=l*.43
    paño('solid',0x5b5448,a-.49,.24,.98,1.64,.049)
    for(let j=0;j<10;j++){
      const t=j*Math.PI/10,e=(j+1)*Math.PI/10
      const q=(s,r)=>p(a+r*Math.cos(s),1.86+r*Math.sin(s),.061)
      const v=[p(a,1.86,.061),q(e,.49),q(t,.49)]
      b.face('solid',f.sentido>0?v.reverse():v,0x5b5448)
      if(n===2)b.rod('cement',0xc2b49d,q(t,.565),q(e,.565),.048,.045,6)
    }
  }
  if(n===2&&l>1.8)for(let fila=0;fila<6;fila++)for(let x=.19+.34*(fila%2);x<l-.54;x+=.91){
    const y=.56+fila*.21+.057*Math.cos(x*1.61)
    paño('cement',[0x928978,0xa59885,0xb4a38a][Math.floor(x+fila)%3],x,y,.46,.14,.034)
  }
}

function andenesCapillaOccidente85(b,n){
  const P=(x,z,y)=>[x,y,z+.045*(x-616)]
  const grama=[P(596.8,874.91,.252),P(624.87,874.91,.252),P(624.87,864.99,.252),P(596.8,864.99,.252)]
  b.face('grass',grama,0x83946d,[0,0,14.04,0,14.04,5.0,0,5.0])
  for(const [a,e,z,Z,c] of [[599.96,630.8,864.78,862.10,0xb2b0a5],[607.31,612.59,875.31,864.79,0xa9a597]]){
    b.face('pavers',[P(a,z,.277),P(e,z,.277),P(e,Z,.277),P(a,Z,.277)],c,
      [0,0,(e-a)*.59,0,(e-a)*.59,(z-Z)*.59,0,(z-Z)*.59])
  }
  for(const [a,e] of [[598.3,606.1],[612.61,627.34]]){
    b.box('clay',0xb0957e,...P((a+e)*.5,872.55,.415),e-a,.38,.38,-.045)
    b.box('cement',0xaba491,...P((a+e)*.5,872.55,.632),e-a+.07,.09,.41,-.045)
    for(let x=a+.20;x<e-.15;x+=n===2?.42:.81)
      b.rod('solid',0x718454,P(x,873.03,.27),P(x+.02,873.14,.60+.115*Math.sin(x)),.22,.21,7)
  }
  if(n!==2)return
  const z=865.61
  for(const x of [607.78,608.38]){
    b.rod('cement',0x747b70,P(x,z,.45),P(x,z,1.04),.176,.202,10)
    b.rod('solid',0x586358,P(x,z,1.04),P(x,z,1.075),.215,.204,10)
  }
  for(const x of [607.56,608.59])
    b.rod('solid',0x5c665e,P(x,z,.23),P(x,z,.69),.032,.032,7)
  b.rod('solid',0x5c665e,P(607.54,z,.58),P(608.59,z,.58),.031,.031,7)
  for(const [x,z] of [[605.82,865.76],[606.25,865.52],[606.74,865.81]])
    b.rod('solid',0x4e524a,P(x,z,.217),P(x+.044,z,.385),.155,.083,7)
}

function bahiaJoer85(b,n){
  const P=(x,z,y)=>[x,y,z+.047*(x-616)]
  b.face('pavers',[P(612.1,850.89,.303),P(633.44,850.89,.303),P(633.44,844.20,.303),P(612.1,844.20,.303)],
    0xaaa79b,[0,0,12.81,0,12.81,4.01,0,4.01])
  for(let j=0;j<7;j++){
    const x=613.62+j*2.759
    b.face('pavers',[P(x,849.92,.309),P(x+.083,849.92,.309),P(x+.083,845.67,.309),P(x,845.67,.309)],
      0xc8c3b4,[0,0,.1,0,.10,2.6,0,2.6])
  }
  const z=848.64,x=617.41
  b.rod('solid',0x696d63,P(x-.35,z,.31),P(x-.31,z-.08,1.20),.022,.022,7)
  b.rod('solid',0x696d63,P(x+.32,z,.31),P(x+.39,z-.08,1.20),.022,.022,7)
  b.rod('solid',0x696d63,P(x+.37,z-.58,.31),P(x+.36,z-.06,1.10),.022,.022,7)
  b.box('solid',0x34668d,...P(x,z,1.00),.73,.53,.061,-.047)
  if(n===2)
    for(const y of [.87,.94,1.02,1.11])b.rod('solid',0xd5d9c9,P(x-.20,z+.037,y),P(x+.20,z+.037,y),.010,.010,6)
}

function cierreCapilla85(b,n){
  const P=(x,z,y)=>[x,y,z+.045*(x-616)]
  const a=612.64,e=617.18,z=875.43
  for(const x of [a,e]){
    b.box('cement',0x989182,...P(x,z,1.01),.49,1.51,.52,-.045)
    b.box('cement',0xab9f8d,...P(x,z,1.79),.60,.114,.62,-.045)
  }
  for(const y of [.32,1.63])b.rod('solid',0x454e44,P(a+.24,z,y),P(e-.24,z,y),.028,.028,7)
  for(let x=a+.25;x<e-.22;x+=n===2?.183:.366)
    b.rod('solid',0x465048,P(x,z,.32),P(x,z,1.64),.018,.018,6)
  b.box('solid',0x545951,...P(e,z-.27,1.43),.235,.15,.032,-.045)
  for(const [a,e] of [[600.45,605.8],[618.13,625.64]]){
    b.box('grass',0x677a53,...P((a+e)*.5,875.98,.67),e-a,.85,.82,-.045)
    if(n===2)for(let x=a+.23;x<e-.13;x+=.51)
      b.rod('solid',0x728658,P(x,875.91,.89),P(x+.035,875.95,1.34),.213,.194,7)
  }
}

function esquinaOnce85(b,n,altura,T,mats){
  const marco=(x,z,u,v)=>(s,y,d)=>{
    const X=x+s*u+d*v,Z=z+s*v-d*u
    return [X,y+altura(x,z)-altura(X,Z),Z]
  }
  const placa=(p,m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
  // Las piezas siguen las aristas del modelo existente.
  const amadeus=marco(550.5,866.62,.9925,.1222)
  const lateral=marco(571.3425,869.1862,-.1222,.9925)
  for(const [p,a,e] of [[amadeus,.36,20.64],[lateral,.38,26.17]]){
    for(let i=0;i<9;i++){
      const y=5.95+3.31*i
      placa(p,'steel',0xb4bec1,a,e,y+2.72,y+2.84,.328)
      if(n===2)placa(p,'steel',0x829098,a,e,y+2.89,y+2.94,.337)
    }
  }
  for(const [a,e,c] of [[1.09,4.81,0xaa718a],[15.3,19.9,0x487795]]){
    placa(amadeus,'glass',c,a,e,1.29,3.22,.088)
    if(n===2)for(let x=a+.24;x<e-.17;x+=.58)
      placa(amadeus,'solid',0x5d6970,x-.021,x+.021,1.31,3.20,.099)
  }
  const clave='pantallaAmadeus85'
  if(!mats[clave])mats[clave]=new T.MeshLambertMaterial({color:0x526884,emissive:0x428db3,emissiveIntensity:1.05})
  placa(lateral,clave,0xffffff,5.06,8.11,1.12,2.52,3.37)
  for(let y=1.2;y<2.5;y+=n===2?.095:.19){
    const a=5.14+.24*Math.sin(y*7.4),e=7.80+.21*Math.sin(y*9.5)
    placa(lateral,'solid',0x82a59a,a,e,y,y+.033,3.381)
  }
  placa(lateral,'solid',0x465158,.18,.86,4.37,35.37,.347)
  placa(lateral,'steel',0xbbc2bf,13.06,16.98,4.05,4.13,3.35)
  for(const [a,e,y,d] of [[13.51,17.22,.32,3.43],[13.73,16.96,.44,3.22]]){
    b.face('cement',[lateral(e,y,d),lateral(a,y,d),lateral(a,y,d-.25),lateral(e,y,d-.25)],0xbcbdb4)
  }
  const torre=marco(576,835.3,-.99879,-.0491)
  for(const [a,e,y,d] of [[.54,17.46,41.88,.65],[1.07,16.93,45.49,.55],[1.48,16.52,49.10,.44]]){
    placa(torre,'steel',0x849399,a,e,y,y+.11,d)
    b.face('steel',[torre(e,y,d),torre(a,y,d),torre(a,y,.28),torre(e,y,.28)],0x798b91)
  }
}

function plazaCorredorOnce85(b,n){
  const P=(x,z,y)=>[x,y,z+.061*(x-590.0)]
  for(const [x,z] of [[573.44,865.12],[569.7,864.64],[567.45,866.16]])
    b.rod('solid',0x737a74,P(x,z,.24),P(x,z,.91),.068,.066,8)
  if(n!==2)return
  const x=603.31,z=864.72
  b.rod('cement',0xa1a195,P(x,z,.21),P(x+.16,z+.20,7.84),.133,.067,9)
  for(const y of [7.17,7.59]){
    b.rod('solid',0x6f7570,P(x-.75,z+.18,y),P(x+.96,z+.18,y),.042,.041,8)
    for(const d of [-.64,.68])
      b.rod('solid',0x777a69,P(x+d,z+.18,y),P(x+d,z+.18,y+.16),.044,.040,7)
  }
  for(const x of [573.25,574.01,574.77]){
    const Q=(s,y)=>P(x+s,864.02,y)
    for(const d of [-.235,.235])b.rod('solid',0x777f79,Q(d,.25),Q(d,.65),.024,.024,7)
    for(let j=0;j<6;j++){
      const a=j*Math.PI/6,e=a+Math.PI/6
      b.rod('solid',0x777f79,Q(.235*Math.cos(a),.65+.18*Math.sin(a)),Q(.235*Math.cos(e),.65+.18*Math.sin(e)),.023,.023,6)
    }
  }
}

function escalinataAmadeus85(b,n,altura){
  const x=550.5,z=866.62,u=.9925,v=.1222
  const P=(s,d,y)=>{
    const X=x+u*s+v*d,Z=z+v*s-u*d
    return [X,y+altura(x,z)-altura(X,Z),Z]
  }
  for(const [a,e] of [[.34,5.7],[8.4,13.06]]){
    b.face('pavers',[P(a,1.38,.299),P(e,1.38,.299),P(e,3.61,.299),P(a,3.61,.299)],0xb2b2a8,
      [0,0,(e-a)*.65,0,(e-a)*.65,1.45,0,1.45])
    for(let j=0;j<3;j++){
      const d=1.13-j*.31,y=.319+j*.106
      b.face('cement',[P(a,d,y),P(e,d,y),P(e,d-.30,y),P(a,d-.30,y)],0xbfbcb0)
      b.face('cement',[P(a,d-.30,y),P(e,d-.30,y),P(e,d-.30,y+.092),P(a,d-.30,y+.092)],0xa7a79d)
    }
  }
  if(n!==2)return
  for(const s of [5.51,8.56]){
    b.rod('solid',0x7e8883,P(s,1.25,.31),P(s,1.25,1.12),.033,.028,7)
    b.rod('solid',0x7e8883,P(s,.27,.63),P(s,.27,1.43),.033,.028,7)
    b.rod('solid',0x7e8883,P(s,1.25,1.12),P(s,.27,1.43),.030,.030,7)
  }
}

function remateAmadeus85(b,n,altura){
  const x=556.13,z=897.35,y=35.98
  const base=altura(550.50,866.62)-altura(x,z)
  b.box('solid',0x727b76,x,y+base+.51,z,8.48,1.17,5.89,-.122)
  b.box('cement',0xa5a9a0,x,y+base+1.14,z,8.67,.17,6.10,-.122)
  for(const d of [-2.11,2.11])for(const e of [-1.82,1.82])
    b.rod('steel',0x858e8a,[x+d,y+base+.03,z+e],[x+d,y+base+2.28,z+e],.041,.039,7)
  for(const d of [-2.11,2.11])
    b.rod('steel',0x8b948f,[x+d,y+base+2.24,z-1.82],[x+d,y+base+2.24,z+1.82],.038,.038,7)
  if(n===2)b.rod('steel',0x9aa59f,[x-2.11,y+base+2.24,z-1.82],[x+2.11,y+base+2.24,z+1.82],.022,.022,7)
}

function fachadaLocalOnce85(b,n,altura){
  const x=570.86,z=891.88, u=-.1222,v=.9925
  const p=(s,y,d)=>{
    const X=x+u*s+v*d,Z=z+v*s-u*d
    return [X,y+altura(x,z)-altura(X,Z),Z]
  }
  const a=.22,e=4.89
  b.face('solid',[p(a,.18,.12),p(a,2.94,.12),p(e,2.94,.12),p(e,.18,.12)],0x9b647e)
  b.face('glass',[p(a+.43,.33,.145),p(a+.43,2.19,.145),p(e-.39,2.19,.145),p(e-.39,.33,.145)],0x485b56)
  for(let s=a+.53;s<e-.46;s+=n===2?.72:1.44)
    b.face('solid',[p(s,.38,.159),p(s,2.15,.159),p(s+.047,2.15,.159),p(s+.047,.38,.159)],0x667066)
}

function detallesPaseoOnce85(b,n,altura){
  const x=571.3425,z=869.1862,u=-.1222,v=.9925
  const p=(s,y,d)=>{
    const X=x+s*u+d*v,Z=z+s*v-d*u
    return [X,y+altura(x,z)-altura(X,Z),Z]
  }
  const friso=(a,e,y,h,d,c)=>b.face('solid',[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
  friso(13.6,18.42,4.90,5.46,3.343,0x353937)
  const colores=[0x697e5c,0x986179,0x3c4340,0xb8a057]
  for(const [i,c] of colores.entries()){
    const a=13.69+i*1.17
    friso(a,a+1.10,4.98,5.36,3.354,c)
  }
  friso(12.06,12.43,1.37,1.66,3.12,0xb6b9af)

  const señal=(x,z)=>{
    const P=(u,y,d=.028)=>[x+d,y,z+u]
    b.rod('solid',0x747b73,P(0,.21,0),P(0,2.95,0),.026,.025,7)
    b.box('solid',0x4c7298,x,1.89,z,.057,.36,.48)
    const d=.041,y=2.62
    const N=n===2?20:12
    for(let k=0;k<N;k++){
      const a=k*Math.PI*2/N,e=(k+1)*Math.PI*2/N
      const q=(r,t)=>P(r*Math.cos(t),y+r*Math.sin(t),d)
      b.face('solid',[P(0,y,d),q(.243,a),q(.243,e)],0xe9e6db)
      b.face('solid',[q(.248,e),q(.248,a),q(.204,a),q(.204,e)],0xad493e)
    }
    for(const [a,y,e,h] of [[.089,2.53,.089,2.71],[.089,2.71,-.114,2.71],[-.114,2.71,-.033,2.765],
      [-.114,2.71,-.033,2.645]])b.rod('solid',0x404744,P(a,y,.049),P(e,h,.049),.013,.012,6)
    b.rod('solid',0xad493e,P(-.156,2.79,.057),P(.156,2.46,.057),.015,.014,6)
  }
  señal(573.44,864.91)
}

function localPaseoOnce85(b,f,pisos,paso,n,T,mats){
  const {largo:l,paño,pieza,frenteZ,frenteX,punto:p,sentido}=f
  const arcilla=0xc5967b,techo=pisos*paso+.43
  paño('clay',arcilla,0,-.30,l,techo+.30)
  if(l<2.2)return
  const avenida=frenteZ<-.43||frenteX>.77
  const nombre=frenteZ<-.70?'CarboneriaOnce85':frenteX<-.70?'BartendingOnce85':null
  if(nombre&&l>5){
    const clave=cartelLocalesOccidente85(T,mats,nombre)
    const a=l*.082,e=l*.918,y=techo-.99,h=techo+.11
    paño('solid',0x282d2c,a-.08,y-.07,e-a+.16,h-y+.13,.187)
    const v=[p(a,y,.201),p(a,h,.201),p(e,h,.201),p(e,y,.201)]
    if(clave)b.face(clave,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
  }
  const M=Math.max(1,Math.round(l/2.24)),w=l/M
  for(let k=1;k<pisos;k++){
    const y=1.47+k*paso
    for(let j=0;j<M;j++){
      const a=w*(j+.14),e=w*(j+.86)
      paño('solid',0x454e48,a-.041,y-.051,e-a+.082,1.49,.031)
      paño('glass',0x60726f,a,y,e-a,1.39,.048)
      pieza('clay',arcilla,a-.085,y-.15,e-a+.17,.16,.018,.12)
      pieza('clay',arcilla,a-.07,y+1.37,e-a+.14,.14,.018,.11)
    }
  }
  pieza('solid',0x626b66,.024,techo-.31,l-.045,.55,.009,.13)
  if(!avenida)return
  const hoja=l*.72
  paño('glass',0x485d5b,.14,.32,hoja,3.67,.057)
  pieza('steel',0x525d56,.09,3.86,l-.17,.25,.039,.31)
  for(let x=.80;x<hoja-.28;x+=n===2?.82:1.64)
    paño('solid',0x61706a,x,.35,.048,3.57,.069)
  if(l>5.0){
    const a=hoja+.26,ancho=l-a-.12
    paño('solid',0x3a4742,a,.46,ancho,3.23,.066)
    for(let j=0;j<8;j++){
      const alto=.35+(j%3)*.23,y=.62+(j%4)*.69,z=a+ancho*((j%4)*.225+.05)
      paño('solid',[0xad7763,0x759371,0x8d7080,0xb9a15f][j%4],z,y,ancho*.16,alto,.079)
    }
  }
}

function bancasYCanalOnce85(b,n){
  if(n!==2)return
  const p=(x,z,y)=>[x,y,z+.095*(x-535)]
  for(const [a,e] of [[531.96,536.81],[537.23,541.54]]){
    const z=865.59
    b.face('pavers',[p(a,z,.266),p(e,z,.266),p(e,z-.45,.266),p(a,z-.45,.266)],0xb89783,
      [a*.56,0,e*.56,0,e*.56,.3,a*.56,.3])
  }
  for(const x of [543.7,546.8]){
    const z=865.92
    b.box('solid',0x6a7069,...p(x,z,.248),.53,.033,.31,-.095)
    for(let j=0;j<6;j++)
      b.box('solid',0xa1a39b,...p(x-.21+j*.079,z,.274),.016,.030,.23,-.095)
  }
  for(const x of [554.67,555.62]){
    const z=835.85
    const P=(a,y)=>p(x+a,z,y)
    for(const a of [-.24,.24])b.rod('steel',0x868d88,P(a,.24),P(a,.76),.026,.025,7)
    b.rod('steel',0x868d88,P(-.24,.76),P(.24,.76),.025,.025,7)
  }
}

function cartelLocalesOccidente85(T,mats,clave){
  if(mats[clave])return clave
  if(typeof document==='undefined')return null
  const lienzo=document.createElement('canvas')
  lienzo.width=768
  lienzo.height=192
  const g=lienzo.getContext('2d')
  const fondo=clave==='HuellasOnce85'?'#214c91':clave==='EurotexOnce85'?'#bec2bf':clave==='PlacaDoceDiez85'?'#c7c3b5':'#282d2c'
  g.fillStyle=fondo
  g.fillRect(0,0,768,192)
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillStyle='#f3eee3'
  if(clave==='HuellasOnce85'){
    // Silueta clara de perro y gato observada en el panel.
    g.beginPath()
    g.moveTo(22,137);g.lineTo(46,89);g.lineTo(52,45);g.lineTo(76,20);g.lineTo(97,49)
    g.lineTo(126,68);g.lineTo(153,65);g.lineTo(150,86);g.lineTo(117,92)
    g.lineTo(110,142);g.closePath();g.fill()
    g.beginPath()
    g.moveTo(92,155);g.lineTo(125,121);g.lineTo(129,100);g.lineTo(139,113)
    g.lineTo(152,108);g.lineTo(165,122);g.lineTo(176,132);g.lineTo(172,157);g.closePath();g.fill()
    g.font='italic bold 73px Georgia, serif'
    g.textAlign='left'
    g.fillText('Sintiend',214,66,279)
    g.fillText('Huellas',493,66,241)
    for(const [x,y,r] of [[465,69,13],[450,53,5],[460,47,5],[472,47,5],[482,54,5]]){
      g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
    }
    g.textAlign='center'
    g.font='800 49px Arial, sans-serif'
    g.fillText('Veterinaria 24 horas',473,142,515)
  }else if(clave==='VallieOnce85'){
    g.font='600 104px Georgia, serif'
    g.fillText('V A L L I E',384,78,690)
    g.font='italic 53px Georgia, serif'
    g.fillText('handmade',384,151,478)
  }else if(clave==='VetOnce85'){
    g.font='800 69px Arial, sans-serif'
    g.fillText('VETERINARIA 24/7',384,64,704)
    g.font='700 57px Arial, sans-serif'
    g.fillText('GROOMING DAYCARE',384,138,704)
  }else if(clave==='EurotexOnce85'){
    g.font='bold 89px Arial, sans-serif'
    g.fillStyle='#a73833'
    g.fillText('Eurotex',185,100,320)
    g.fillStyle='#4a4d4e'
    g.fillText('Mattress',546,100,400)
  }else if(clave==='RockStopDoce85'){
    g.beginPath()
    g.moveTo(76,154);g.lineTo(126,104);g.lineTo(85,54);g.lineTo(233,52);g.lineTo(383,16)
    g.lineTo(540,52);g.lineTo(690,54);g.lineTo(646,104);g.lineTo(692,154);g.lineTo(383,182);g.closePath()
    g.fillStyle='#385884';g.fill()
    g.strokeStyle='#d596b2';g.lineWidth=13;g.stroke()
    g.strokeStyle='#f1c1d1';g.lineWidth=3;g.stroke()
    g.fillStyle='#f6eee5';g.font='italic 700 90px Arial, sans-serif'
    g.fillText("Rock'n Stop",384,103,536)
  }else if(clave==='BrandDoce85'){
    g.font='700 102px Arial, sans-serif'
    g.fillText('B R A N D',384,96,690)
  }else if(clave==='PupaTrece85'){
    g.fillStyle='#b78d2c';g.fillRect(0,0,768,192)
    g.fillStyle='#fff';g.font='800 160px Nunito, "Arial Rounded MT Bold", sans-serif'
    g.fillText('pupa',384,100,620)
  }else if(clave==='EmblemaNHDoce85'){
    g.fillStyle='#ad2634'
    g.beginPath();g.arc(384,96,88,0,Math.PI*2);g.fill()
    g.fillStyle='#fff'
    g.font='700 75px Georgia, serif'
    g.fillText('NH',384,79,139)
    g.font='600 21px Arial, sans-serif'
    g.fillText('COLLECTION',384,127,136)
  }else if(clave==='NHDoce85'){
    g.fillStyle='#b7b8b3'
    g.font='700 86px Georgia, serif'
    g.fillText('NH COLLECTION',384,96,710)
  }else if(clave==='PlacaDoceDiez85'){
    g.fillStyle='#414747'
    g.font='600 121px Arial, sans-serif'
    g.fillText('12-10',384,96,690)
  }else{
    const bar=clave==='BartendingOnce85'
    if(bar){
      g.lineWidth=6;g.strokeStyle='#e7e5d9';g.beginPath();g.arc(101,96,61,0,Math.PI*2);g.stroke()
      g.beginPath();g.moveTo(68,74);g.lineTo(134,74);g.lineTo(101,108)
      g.lineTo(101,133);g.moveTo(84,133);g.lineTo(118,133);g.stroke()
    }
    g.font='700 73px Georgia, serif'
    g.fillText(bar?'BARTENDING COLOMBIA':'LA CARBONERÍA',bar?463:384,96,bar?547:695)
  }
  const mapa=new T.CanvasTexture(lienzo)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:clave==='EmblemaNHDoce85'?.40:0})
  return clave
}

function obraBarrioOnce85(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,z],y)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+1)%ring.length]
    const f=fachada(b,a,e,(x,z)=>base-altura(x,z),sentido)
    f.pieza('solid',0xe1dfd4,.04,.05,f.largo-.08,2.18,.006,.074)
    for(let k=1;k<=4;k++){
      const y=3.13*k
      f.paño('cement',0xb1ada2,0,y-.19,f.largo,.25,.074)
      for(const t of [0,.50,1]){
        if(t===.50&&f.largo<16)continue
        const p=[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t]
        b.box('cement',0xa8a69f,...P(p,y-1.70),.31,3.20,.33)
      }
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const vs=ids.map(i=>ring[i])
    for(let k=1;k<=4;k++){
      const v=vs.map(p=>P(p,3.13*k)),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xbcb7ac)
    }
  }
  if(n!==2)return
  const x=533.51,z=819.84
  const Q=(a,y,d=0)=>P([x+a,z+d],y)
  const amarillo=0xb99d52
  for(const a of [-.31,.31])for(const d of [-.29,.29])
    b.rod('solid',amarillo,Q(a,1,d),Q(a,23.55,d),.034,.034,7)
  for(let y=2.7;y<23.45;y+=1.54)for(const d of [-.29,.29]){
    b.rod('solid',amarillo,Q(-.31,y,d),Q(.31,y,d),.025,.025,6)
    b.rod('solid',amarillo,Q(-.31,y-.88,d),Q(.31,y,d),.024,.022,6)
  }
  b.rod('solid',amarillo,Q(-6,23.07),Q(14.6,23.07),.050,.041,7)
  b.rod('solid',amarillo,Q(-6,23.07),Q(.0,25.39),.045,.040,7)
  b.rod('solid',amarillo,Q(.0,25.39),Q(14.6,23.07),.042,.028,7)
}

function materasAzulesOnce85(b,n){
  const P=(x,z,y)=>[x,y,z+.119*(x-510)]
  for(const [a,e] of [[503.07,507.21],[513.74,520.26]]){
    const z=864.60
    b.box('cement',0xa3a49a,...P((a+e)*.5,z,.44),e-a,.48,.64,-.119)
    b.box('grass',0x637950,...P((a+e)*.5,z,.80),e-a-.13,.44,.53,-.119)
    for(const y of [.63,1.14])b.rod('steel',0x858d88,P(a,z-.53,y),P(e,z-.53,y),.026,.025,7)
    for(let x=a;x<e+.04;x+=n===2?.89:1.64)
      b.rod('steel',0x858d88,P(x,z-.53,.23),P(x,z-.53,1.16),.024,.024,7)
  }
}

function cubiertasFrentesOccidente85(b,[id,pisos,,ring],n,altura,T,mats){
  const azul=id===1578034173,anexo=id===1152591483||id===1196884069
  const norte=id===2142357128||id===1150696574
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,h=4)=>Math.min(1,Math.max(0,h/3.70))*(base-altura(x,z))
  const techo=norte?4.39:azul?8.14:id===1196884069?8.58:pisos*3.02+.42
  const arcilla=0xba8b72
  for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length
    const f=fachada(b,ring[i],ring[j],relieve,sentido),{largo:l,paño,pieza,punto:p,frenteZ,frenteX}=f
    if(l<.065)continue
    const calle=norte?frenteZ>.48:frenteZ<-.48
    if(norte){
      paño('solid',0x4d5350,0,-.31,l,techo)
      pieza('solid',0x4d5350,.024,techo-.22,l-.05,.25,.015,.106)
      if(l>2.18){
        paño('glass',0x52645e,.14,.32,l-.28,2.27,.043)
        for(let x=.27;x<l-.13;x+=n===2?1.55:3.10){
          paño('solid',0x6f786f,x,.35,.048,2.21,.054)
        }
      }
      continue
    }
    const muro=azul?0x304759:anexo?0xd8d9d1:0xc7c0ad
    paño('solid',muro,0,-.31,l,azul?techo-2.33:techo)
    if(anexo){
      pieza('solid',0xe0e1d9,.04,techo-.20,l-.08,.22,.013,.102)
      if(id===1152591483&&calle&&l>3.1)paño('glass',0x536461,.84,.42,l-1.65,1.85,.047)
      continue
    }
    if(l<2.04)continue
    if(azul){
      const a=.038,e=l-.038,y=techo-2.39
      paño('glass',0x64807d,a,y,e-a,2.23,.034)
      pieza('steel',0x687773,a,y,e-a,.10,.026,.071)
      pieza('steel',0x687773,a,techo-.21,e-a,.19,.027,.075)
      for(const t of [a,e-.06])paño('steel',0x788581,t,y,.055,2.25,.069)
      for(let x=a+.15;x<e-.07;x+=n===2?1.16:2.08)
        paño('steel',0x788581,x,y+.09,.052,2.12,.066)
      if(calle&&l>3.8){
        pieza('solid',0x3f494e,0,3.05,l,.23,0,1.17)
        const s=l*.43
        paño('glass',0x53686a,s-.43,.39,.86,1.59,.053)
        for(let j=0;j<10;j++){
          const a=j*Math.PI/10,e=(j+1)*Math.PI/10
          const puntos=[p(s,1.97,.065),p(s+.43*Math.cos(e),1.97+.44*Math.sin(e),.065),
            p(s+.43*Math.cos(a),1.97+.44*Math.sin(a),.065)]
          b.face('glass',sentido>0?puntos.reverse():puntos,0x53686a)
        }
      }
    }else{
      paño('glass',0x52645e,.21,.35,l-.40,2.94,.057)
      for(let k=1;k<pisos;k++){
        const y=k*3.02+.66
        paño('glass',0x566765,.19,y,l-.38,1.82,.061)
        pieza('clay',arcilla,.09,y-.34,l-.18,.22,.031,.24)
        for(let x=.25;x<l-.18;x+=n===2?1.42:2.84)
          paño('solid',0x5d6862,x,y,.055,1.81,.071)
      }

    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face(azul?'glass':'cement',v,azul?0x718b87:0xa29b8c)
  }
}

function localesBarrioOnce85(b,n,T,mats){
  const Z=x=>836.32+.050*(x-499.4)
  const P=(x,y,d=0)=>[x,y,Z(x)+d]
  for(const [a,e,clave,c] of [[487.10,498.96,'EurotexOnce85',0x555b59],[500.07,505.63,'VallieOnce85',0x363d3a],
    [505.89,512.34,'HuellasOnce85',0x294e85],[512.61,519.23,'VetOnce85',0x363d3c]]){
    const material=cartelLocalesOccidente85(T,mats,clave)
    const frente=[P(e,2.61,.136),P(e,3.58,.136),P(a,3.58,.136),P(a,2.61,.136)]
    b.face(material??'solid',frente,material?0xffffff:c,[1,0,1,1,0,1,0,0])
    b.face('glass',[P(e-.09,.36,.125),P(e-.09,2.59,.125),P(a+.09,2.59,.125),P(a+.09,.36,.125)],0x546461)
    if(n===2)for(let x=a+.15;x<e-.10;x+=1.20)
      b.face('solid',[P(x+.056,.37,.142),P(x+.056,2.61,.142),P(x,2.61,.142),P(x,.37,.142)],0x656f69)
    b.box('solid',c,...P((a+e)*.5,3.62,.122),e-a,.13,.22,-.050)
    for(const x of [a+.06,e-.08])
      b.rod('solid',c,P(x,.29,.191),P(x,3.62,.191),.049,.045,8)
  }
  const z=834.13
  const Q=(s,h)=>[533.21+s,h,z+.04*s]
  for(const y of [.43,2.31])b.rod('steel',0xb9beb5,Q(.04,y),Q(2.18,y),.022,.022,7)
  for(let x=.07;x<2.20;x+=n===2?.16:.37)b.rod('steel',0xc5c9c0,Q(x,.37),Q(x,2.41),.016,.016,7)
  b.box('solid',0x3e658f,...Q(1.15,1.77),.335,.39,.046,-.04)
  const S=(x,y)=>[...Q(x,y).slice(0,2),Q(x,y)[2]+.035]
  for(const [A,E] of [[S(1.07,1.64),S(1.07,1.91)],[S(1.07,1.91),S(1.20,1.91)],
    [S(1.20,1.91),S(1.23,1.85)],[S(1.23,1.85),S(1.20,1.78)],[S(1.20,1.78),S(1.07,1.78)]])
    b.rod('solid',0xe6e5d9,A,E,.015,.015,5)
  if(n!==2)return
  const d=.159
  for(const [a,e,c] of [[516.75,517.48,0x927e79],[517.53,518.19,0x9b8d74],[518.24,518.90,0x888e85]]){
    b.face('solid',[P(e,1.65,d),P(e,2.49,d),P(a,2.49,d),P(a,1.65,d)],c)
    const x=(a+e)*.5
    b.box('solid',0xc3b4a4,...P(x,2.11,d+.015),.31,.28,.026,-.05)
    for(const a of [-.105,.105])b.box('solid',0x625a54,...P(x+a,2.19,d+.033),.046,.054,.011,-.05)
  }
  for(const x of [501.03,502.77,504.16]){
    b.box('solid',0xc38991,...P(x,1.36,.093),.38,1.09,.073,-.05)
    b.rod('solid',0xc4b2a6,P(x,1.93,.122),P(x,2.19,.126),.101,.09,8)
  }
  const x=501.58
  b.box('solid',0xd7d6cb,...P(x,2.13,.145),.92,.32,.071,-.05)
  b.rod('cement',0xb1aea0,P(503.74,.25,1.49),P(503.74,.71,1.49),.262,.288,10)
  b.rod('solid',0x718461,P(503.74,.63,1.49),P(503.78,1.07,1.49),.209,.229,8)
  for(const x of [523.0,526.1]){
    b.rod('solid',0x5c635a,P(x,.22,1.22),P(x,.87,1.22),.067,.064,8)
  }
}

function frenteComercialHotelDoce85(b,[id,pisos,,ring],n,altura,T,mats){
  const hotel=id===848846413,ladrillo=0xb98a6f,crema=0xe4dcc8
  const techo=pisos*3.12+.34
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.07)continue
    const calle=f.frenteZ>.45&&l>7
    const muro=hotel?ladrillo:crema
    const material=hotel?'clay':'cement'
    f.paño(material,muro,0,hotel&&calle?3.25:-.35,l,hotel&&calle?techo-3.25:techo)
    if(l<2.15)continue
    const M=Math.max(1,Math.round(l/4.00)),paso=l/M
    for(let k=hotel&&calle?1:0;k<pisos;k++){
      const h=k*3.12+.62
      if(!hotel&&calle&&k===pisos-1){
        f.paño('glass',0x586767,.09,h,l-.18,1.93,.041)
        for(let x=.38;x<l-.25;x+=n===2?1.12:2.24)f.paño('solid',0x7f8882,x,h,.030,1.93,.054)
        continue
      }
      for(let j=0;j<M;j++){
        const a=(j+.12)*paso,e=(j+.86)*paso
        const d=hotel&&calle?.125:.042
        f.paño('solid',0x636c66,a-.043,h-.061,e-a+.088,1.96,d-.011)
        f.paño('glass',0x546866,a,h,e-a,1.86,d)
        f.paño('solid',0x727a74,(a+e)*.5,h,.033,1.86,d+.026)
        if(!hotel&&calle&&(k===1||k===2))for(let s=a+.49;s<e-.18;s+=.97){
          const color=[0x9c776f,0x9f947e,0x798c89][Math.floor(s)%3]
          const p=f.punto
          b.rod('solid',color,p(s,h+.49,d+.10),p(s,h+1.18,d+.10),.095,.121,8)
          b.rod('solid',0xc0b5a2,p(s,h+1.20,d+.10),p(s,h+1.41,d+.10),.065,.057,8)
          for(const signo of [-1,1]){
            b.rod('solid',color,p(s+signo*.095,h+1.13,d+.10),p(s+signo*.154,h+.80,d+.15),.039,.027,7)
            b.rod('solid',0x736f68,p(s+signo*.055,h+.16,d+.105),p(s+signo*.052,h+.54,d+.10),.040,.048,6)
          }
        }
      }
    }
    if(!calle)continue
    if(hotel){
      const a=l*.12,e=l*.74
      f.paño('glass',0x4c5c5b,.12,.27,l-.24,2.89,-.63)
      f.pieza('cement',0xb3b0a8,.05,3.04,l-.10,.28,-.68,1.22)
      f.pieza('cement',0xbab7ad,.085,.25,.43,2.74,-.54,.54)
      f.pieza('cement',0xbab7ad,l-.53,.25,.44,2.74,-.54,.54)
      f.paño('solid',0x414747,a,.30,e-a,2.43,-.57)
      for(let x=a+.11;x<e-.09;x+=n===2?.165:.32)
        f.paño('solid',0x727a73,x,.33,.022,2.36,-.53)
      f.pieza('cement',0xbebbb0,e+.28,.54,1.10,1.78,-.55,.17)
      const p=f.punto(e+.84,1.46,-.34)
      b.rod('cement',0xa5a499,p,[p[0],p[1],p[2]+.043],.267,.267,20)
      const a0=l*.16,e0=l*.67,y=3.34,h=3.89
      const nombre=cartelLocalesOccidente85(T,mats,'NHDoce85')
      const rótulo=[f.punto(a0,y,.171),f.punto(a0,h,.171),f.punto(e0,h,.171),f.punto(e0,y,.171)]
      if(nombre)b.face(nombre,signo>0?rótulo:rótulo.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
      if(id===848846413&&l>7){
        const emblema=cartelLocalesOccidente85(T,mats,'EmblemaNHDoce85')
        const c=l*.83,y=techo-3.10,r=1.02,d=.145
        const v=[f.punto(c-r,y-r,d),f.punto(c-r,y+r,d),f.punto(c+r,y+r,d),f.punto(c+r,y-r,d)]
        if(emblema)b.face(emblema,signo>0?v:v.reverse(),0xffffff,[.625,0,.625,1,.375,1,.375,0])
      }
    }else{
      f.paño('glass',0x637473,.15,.28,l-.30,2.33,.075)
      for(let x=.23;x<l-.15;x+=n===2?1.204:2.402)
        f.paño('steel',0x676e67,x,.31,.044,2.29,.099)
      const punto=f.punto(l*.77,techo-.76,.073)
      b.rod('solid',0x646b65,punto,[punto[0],punto[1],punto[2]+.040],.218,.218,16)
      const a=l*.06,e=a+1.63,h=2.56
      const clave=cartelLocalesOccidente85(T,mats,'PlacaDoceDiez85')
      const v=[f.punto(a,h,.10),f.punto(a,h+.28,.10),f.punto(e,h+.28,.10),f.punto(e,h,.10)]
      if(clave)b.face(clave,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x91938b)
  }
}

function frenteBrandDoce85(b,ring,n,altura,T,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(426.8,865.0)
  const P=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  const techo=6.81
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],P,signo),l=f.largo
    if(l<.06)continue
    f.paño('solid',0x353b39,0,-.32,l,techo)
    if(f.frenteZ>=-.5||l<8)continue
    f.paño('glass',0x4b605e,.22,.43,l-.44,2.37,.052)
    f.paño('glass',0x586a69,.25,4.16,l-.50,1.86,.048)
    for(let a=.23;a<l-.20;a+=n===2?.67:1.34)
      f.paño('steel',0x343b38,a,.39,.063,2.43,.101)
    for(const h of [.48,1.21,2.06,2.77])f.paño('steel',0x3f4643,.22,h,l-.44,.043,.109)
    f.pieza('solid',0x282e2d,.04,2.96,l-.08,.79,.04,.14)
    const a=l*.34,e=l*.75,h=3.11
    const v=[f.punto(a,h,.193),f.punto(a,h+.46,.193),f.punto(e,h+.46,.193),f.punto(e,h,.193)]
    const clave=cartelLocalesOccidente85(T,mats,'BrandDoce85')
    if(clave)b.face(clave,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>[ring[i][0],techo+P(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x777c72)
  }
}

function panelesMetalCarreraDoce85(b,ring,n,altura,T,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,z,h)=>(base-altura(x,z))*Math.min(1,Math.max(0,h/3.1))
  const techo=10.83
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],P,signo),l=f.largo
    if(l<.05)continue
    f.paño('solid',0x444c4b,0,-.28,l,techo)
    const M=Math.max(2,Math.round(l/2.75)),w=l/M
    for(let k=0;k<3;k++)for(let j=0;j<M;j++){
      const a=j*w+.115,y=.77+k*3.24
      const naranja=f.frenteZ<-.5&&j===M-1&&k===1
      f.paño(naranja?'solid':'glass',naranja?0xb16b4c:0x536a70,a,y,w-.25,2.08,.049)
      if(n===2)f.paño('steel',0x6e7976,a+(w-.25)*.49,y,.046,2.09,.065)
    }
    f.pieza('solid',0x373f3e,.024,techo-.34,l-.048,.41,.018,.16)
    if(f.frenteZ<-.52&&l>8){
      f.paño('solid',0x989a96,.04,2.87,l-.08,2.74,.117)
      const w=n===2?.76:1.40
      for(let a=.4;a<l-.41;a+=w)for(const y of [3.28,4.10,4.92]){
        const d=Math.min(.35,(l-a)*.77)
        const p=f.punto,L=p(a-d,y,.129),H=p(a,y+.37,.129),R=p(a+d,y,.129),B=p(a,y-.37,.129)
        const C=p(a,y,.201)
        for(const [v,c] of [[[L,H,C],0xb6bbb9],[[H,R,C],0xd4d6d2],[[R,B,C],0x8e9593],[[B,L,C],0xaab0ad]])
          b.face('solid',signo>0?v:v.reverse(),c)
      }
      for(let a=.03;a<l-.20;a+=n===2?.31:.62){
        const c=Math.floor(a/(n===2?.31:.62))%2?0xe2e0d7:0x414646
        f.paño('solid',c,a,.25,Math.min(n===2?.31:.62,l-.04-a),.34,.133)
      }
      const a=l*.21,e=l*.80,y=3.73,h=4.80
      const v=[f.punto(a,y,.23),f.punto(a,h,.23),f.punto(e,h,.23),f.punto(e,y,.23)]
      const clave=cartelLocalesOccidente85(T,mats,'RockStopDoce85')
      if(clave)b.face(clave,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>[ring[i][0],techo+P(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8c8e84)
  }
}

function detalleDoceOeste85(b,n,altura){
  const carril=(x,d)=>[x,.123,853.84+(x-477.16)*.047+d]
  for(const [a,e,color] of [[472.3,478.36,0x967164],[478.38,488.85,0x6a816e]])
    b.face('paint',[carril(a,1.12),carril(e,1.12),carril(e,0),carril(a,0)],color)
  const x=480.2,z=837.31
  const Y=altura(x,z)
  const P=(a,h,d)=>[x+a,h+Y-altura(x+a,z+d),z+d]
  for(const [a,e,h,H] of [[-1.12,3.82,.20,.25],[-1.12,3.82,.25,.27]]){
    const d=h<.22?1.34:-.20,Z=h<.22?-.20:-3.57
    b.face('clay',[P(a,h,d),P(e,h,d),P(e,H,Z),P(a,H,Z)],0xb78e77,[0,0,3,0,3,2.9,0,2.9])
  }
  for(const x of [451.9,455.36]){
    b.box('cement',0xa59885,x,.52,863.14,2.88,.58,.67,-.051)
    b.box('grass',0x718359,x,.84,863.14,2.79,.335,.56,-.051)
  }
  b.box('cement',0x8c948d,489.97,.93,859.90,.72,1.47,.51,-.05)
  b.box('solid',0x767c76,489.97,1.70,859.90,.78,.085,.56,-.05)
  const S=(a,y,d=0)=>[493.4+a,y,859.83+d]
  b.rod('steel',0x737c75,S(0,.23),S(0,2.47),.028,.027,7)
  b.face('solid',[S(-.26,1.93,-.028),S(-.26,2.45,-.028),S(.26,2.45,-.028),S(.26,1.93,-.028)],0x4b715a)
  for(const a of [-1,1])for(const y of [-1,1])
    b.rod('solid',0xe4e2d2,S(.16*a,2.19+.17*y,-.035),S(.06*a,2.19+.064*y,-.035),.011,.011,5)
  b.rod('steel',0x89918b,P(4.87,.20,.99),P(4.87,4.71,.99),.048,.035,8)
  for(const d of [-.49,.49])
    b.rod('steel',0x89918b,P(4.87,4.67,.99),P(4.87,4.75,.99+d),.026,.022,7)
  b.box('solid',0x747f77,...P(4.87,1.21,1.01),.22,.37,.17)
  b.rod('solid',0xbe694a,P(4.37,.177,-.35),P(4.37,.49,-.35),.14,.048,8)
  if(n!==2)return
  const señal=(a,y,d)=>P(a,y,d)
  b.rod('steel',0x7e8781,señal(1.82,.22,1.62),señal(1.82,2.61,1.62),.030,.028,8)
  b.rod('solid',0xaf5148,señal(1.82,2.44,1.591),señal(1.82,2.44,1.642),.221,.221,17)
  b.rod('solid',0xf1e7d8,señal(1.82,2.44,1.643),señal(1.82,2.44,1.65),.181,.181,17)
  for(const [a,h,e,H,c] of [[1.78,2.33,1.78,2.56,0x424843],[1.78,2.56,1.91,2.500,0x424843],
    [1.91,2.500,1.78,2.436,0x424843],[1.79,2.44,1.92,2.345,0x424843],[1.69,2.59,1.95,2.30,0xb2524a]])
    b.rod('solid',c,señal(a,h,1.662),señal(e,H,1.662),.010,.010,5)
}

function muralesCarreraDoce85(b,n){
  const f=fachada(b,[498.24,871.7],[498.80,864.35],()=>0,1)
  f.pieza('solid',0xc6c8b9,.02,.08,f.largo-.04,2.68,.07,.10)
  for(const [a,e,c] of [[.14,1.59,0x847596],[1.64,3.08,0xaf886d],[3.13,4.58,0x6b8890],[4.63,6.00,0x8c798d],[6.02,7.13,0xaf9265]]){
    f.paño('solid',c,a,.34,e-a,2.12,.177)
    if(n===2){
      f.paño('solid',0xd1bba4,a+.19,.82,e-a-.39,1.04,.191)
      f.paño('solid',c,a+.33,1.35,e-a-.67,.30,.198)
    }
  }
  const rostro=(s,y,r,w,c)=>{
    for(let i=0;i<14;i++){
      const P=i=>f.punto(s+r*Math.cos(i*Math.PI/7),y+w*Math.sin(i*Math.PI/7),.204)
      b.face('solid',[f.punto(s,y,.204),P(i+1),P(i)],c)
    }
  }
  rostro(1.11,1.54,.558,.794,0x655671)
  rostro(1.19,1.43,.429,.536,0xb98d7e)
  rostro(1.07,1.48,.060,.042,0x514a4a)
  rostro(1.31,1.48,.060,.042,0x514a4a)
}

function costadosCarreraDoce85(b,id,ring,n,altura,T){
  const torre=id===876441722,arcilla=torre?0xb58b74:0xd0a67a
  const oscuro=0x363b3a
  const puntos=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(puntos))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,h=0)=>(base-altura(x,z))*Math.min(1,Math.max(0,h/3.1))
  const techo=torre?23.87:9.58
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,sentido)
    const {largo:l,paño,pieza,punto:p}=f
    if(l<.08)continue
    const calle=torre?f.frenteZ>.37:f.frenteZ<-.45||f.frenteX>.45
    paño('clay',arcilla,0,-.32,l,techo+.32)
    if(l<2.1)continue
    if(torre){
      paño('cement',0xd2d3cd,.02,-.20,l-.04,5.73,.023)
      for(let k=0;k<8;k++){
        const y=.85+k*2.82
        if(calle||k>=2)pieza('cement',0xc6c8c3,.05,y-.41,l-.10,.33,.015,calle?.24:.13)
        const módulos=Math.max(1,Math.round(l/4.62)),ancho=l/módulos
        for(let j=0;j<módulos;j++){
          const a=ancho*j+.14
          paño('solid',oscuro,a,y-.045,ancho-.28,1.67,.052)
          paño('glass',0x58676a,a+.06,y+.03,ancho-.40,1.52,.068)
          for(let x=a+.85;x<a+ancho-.28;x+=n===2?1.08:2.16)
            paño('steel',oscuro,x,y+.04,.048,1.50,.085)
        }
      }
      if(calle){
        pieza('cement',0xd0d2cc,.17,.18,.59,6.03,.09,.58)
        pieza('cement',0xd0d2cc,.05,techo-.33,l-.10,.33,.03,.24)
      }
      continue
    }
    paño('solid',oscuro,0,6.07,l,3.58,.027)
    const módulos=Math.max(1,Math.round(l/3.40)),ancho=l/módulos
    for(let j=0;j<módulos;j++){
      const a=ancho*j+.18,w=ancho-.36,c=a+w*.5,r=w*.5
      for(const y of [.58,3.73]) {
        paño('solid',oscuro,a-.05,y-.055,w+.1,2.09,.048)
        paño('glass',0x4b5959,a,y,w,1.98,.061)
        if(calle)for(const u of [.08,w*.76])
          paño('solid',0x874849,a+u,y+.09,w*.17,1.75,.071)
      }
      paño('glass',0x566564,a,6.38,w,1.31,.064)
      for(let k=0;k<12;k++){
        const t=Math.PI*k/12,u=Math.PI*(k+1)/12
        const centro=p(c,7.69,.064),A=p(c+r*Math.cos(t),7.69+r*Math.sin(t),.064)
        const E=p(c+r*Math.cos(u),7.69+r*Math.sin(u),.064)
        const g=[centro,E,A]
        b.face('glass',sentido>0?g:g.reverse(),0x566564)
        b.rod('steel',oscuro,A,E,.048,.048,6)
      }
      paño('solid',oscuro,c-.025,6.37,.05,2.56,.076)
    }
    if(calle)pieza('solid',oscuro,.08,2.82,l-.16,.26,.04,1.28)
  }
  if(!torre){
    const fondo=[447.1,454.8,867.4,871.5]
    const [x,X,z,Z]=fondo
    const q=(a,c,h)=>[a,h+relieve(a,c,h),c]
    const frente=[q(x,z,techo-.34),q(X,z,techo-.34),q(X,Z,techo+1.02),q(x,Z,techo+1.02)]
    b.face('glass',frente,0x586869)
    b.face('glass',[...frente].reverse(),0x586869)
    for(let a=x;a<=X+.01;a+=1.53)b.rod('steel',oscuro,q(a,z,techo-.32),q(a,Z,techo+1.03),.049,.049,7)
    b.rod('steel',oscuro,q(x,Z,techo+1.025),q(X,Z,techo+1.025),.066,.066,8)
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x85837b)
  }
}

function mobiliarioCarreraDoce85(b,n,T,mats){
  const x=481.43,z=839.20
  b.rod('steel',0x868982,[x,.18,z],[x,2.98,z],.036,.033,8)
  b.rod('solid',0xb43e3b,[x,2.64,z-.031],[x,2.64,z+.036],.246,.246,16)
  b.rod('solid',0xf3eee5,[x,2.64,z+.036],[x,2.64,z+.045],.210,.210,16)
  const clave='VelocidadDoce85',material=rotuloVelocidadDoce85(T,mats,clave)
  b.face(material,[[x+.177,2.463,z+.049],[x+.177,2.817,z+.049],
    [x-.177,2.817,z+.049],[x-.177,2.463,z+.049]],0xffffff,[1,0,1,1,0,1,0,0])
  const a=488.2,Z=858.54
  b.box('solid',0x515a57,a,.63,Z,1.68,.095,.51)
  b.box('solid',0x5c6662,a,.89,Z+.24,1.68,.30,.067)
  for(const dx of [-.61,.61])b.box('steel',0x474e4c,a+dx,.40,Z,.074,.38,.45)
}

function rotuloVelocidadDoce85(T,mats,clave){
  if(!mats||typeof document==='undefined')return 'solid'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=c.height=192
    const g=c.getContext('2d')
    g.fillStyle='#f3eee5'
    g.fillRect(0,0,192,192)
    g.fillStyle='#242523'
    g.font='700 122px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('30',96,103,183)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function retirosCarreraDoce85(b,n){
  for(const [x,z] of [[433.98,835.41],[430.44,835.23],[439.37,835.66]]){
    b.box('cement',0xb6b1a4,x,.39,z,1.58,.37,.66)
    if(n===2)for(const d of [-.49,0,.49])
      b.rod('solid',0x6f835b,[x+d,.56,z],[x+d+.074,.89,z],.177,.151,7)
  }
  for(const x of [417.2,418.01,418.82,419.63,420.44]){
    const z=833.66+.045*(x-417.2)
    b.rod('solid',0xe4e2da,[x,.26,z],[x,1.53,z],.026,.026,7)
  }
  for(const y of [.28,1.49])b.rod('solid',0xe4e2da,[417.2,y,833.66],[420.44,y,833.81],.028,.028,7)
  for(const x of [418.21,420.82,423.49,426.15,428.95,431.63,434.28,437.01]){
    b.box('solid',0xc4a451,x,.18,856.92+.043*(x-420),.96,.17,.21,-.043)
  }
}

function fachadasTrece85(b,[id,pisos,,ring],n,altura,T,mats){
  const residencial=id===548310358,amarillo=id===695350113,rojo=id===1349626577
  const sur=amarillo||rojo
  const azul=id===2112290056
  const muro=residencial?0xb3856c:amarillo?0xbd922f:rojo?0xc1372f:azul?0x334a65:0xc3bdb2
  const material=residencial?'clay':'cement'
  const techo=residencial?28.19:6.89
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,sentido),l=f.largo
    if(l<.073)continue
    const calle=(sur?f.frenteZ<-.48:f.frenteZ>.48)&&l>6.3
    f.paño(material,muro,0,-.29,l,techo+.25)
    if(l<2.2)continue
    for(let k=0;k<pisos;k++){
      const y=.63+k*3.04
      const ventana=sur&&k===0?0x566563:azul?0x547188:0x586665
      const ancho=l/Math.max(1,Math.round(l/(rojo?3.30:4.1)))
      if(residencial&&calle&&k>0){
        f.paño('solid',0x5b493b,.07,y-.51,l-.14,.29,.094)
        for(let j=0;j<=Math.round(l/ancho);j++){
          const a=Math.min(l-.32,j*ancho+.075)
          f.paño('solid',0x5b493b,a,y-.26,.25,2.82,.103)
        }
        const vuelo=k>6?.41:1.08
        f.pieza('cement',0x756457,.12,y-.45,l-.24,.27,.06,vuelo)
        for(const h of [y-.12,y+.57])f.paño('steel',0x544e49,.13,h,l-.26,.035,vuelo+.09)
        if(n===2)for(let s=.29;s<l-.16;s+=.25)
          f.paño('steel',0x544e49,s,y-.12,.017,.75,vuelo+.10)
      }
      for(let j=0;j<Math.round(l/ancho);j++){
        const a=ancho*j+.18,e=ancho*(j+1)-.14
        f.paño('solid',residencial?0x574335:rojo?0xe1ddd0:0x6b6e64,a-.05,y-.05,e-a+.10,1.84,.027)
        f.paño('glass',ventana,a,y,e-a,1.72,.056)
        f.paño('solid',rojo?0xe0dacd:0x8f948d,(a+e)*.5,y,.041,1.72,.074)
        if(rojo&&calle&&k===1){
          const c=(a+e)*.5,r=(e-a)*.5
          for(let j=0;j<12;j++){
            const a=Math.PI*j/12,e=Math.PI*(j+1)/12
            const p=t=>f.punto(c+r*Math.cos(t),y+1.72+r*.75*Math.sin(t),.081)
            const v=[f.punto(c,y+1.72,.081),p(a),p(e)]
            b.face('glass',sentido>0?v:v.reverse(),ventana)
            b.rod('solid',0xe1dbcd,p(a),p(e),.044,.044,7)
          }
        }
      }
    }
    if(!calle)continue
    if(amarillo){
      f.pieza('cement',0xbd922f,.046,2.25,l-.092,1.26,.019,.24)
      const a=l*.23,e=l*.78,y=2.57,h=3.31
      const material=cartelLocalesOccidente85(T,mats,'PupaTrece85')
      const v=[f.punto(a,y,.278),f.punto(a,h,.278),f.punto(e,h,.278),f.punto(e,y,.278)]
      if(material)b.face(material,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
    if(rojo){
      f.pieza('cement',0xc9c6b8,.07,3.04,l-.14,.21,-.01,.86)
      for(const y of [3.33,4.11])f.paño('steel',0xe0ddd1,.09,y,l-.18,.047,.88)
      for(let s=.15;s<l-.11;s+=n===2?.23:.46)f.paño('solid',0xe3dfd3,s,3.26,.022,.89,.891)
      for(let j=0;j<Math.ceil(l/.40);j++){
        const a=j*.40,e=Math.min(l,(j+1)*.40),p=f.punto
        const v=[p(a,2.86,.12),p(a,2.62,.90),p(e,2.62,.90),p(e,2.86,.12)]
        b.face('solid',sentido>0?v:v.reverse(),j%2?0xe4dfcc:0xad4f48)
      }
    }
    if(!sur&&!residencial&&!azul)
      for(let s=.22;s<l-.12;s+=n===2?.29:.58)f.pieza('steel',0x83483b,s,3.18,.055,2.73,.056,.095)
    if(azul){
      const p=f.punto
      const v=[p(.052,techo-.06,.084),p(l*.50,techo+1.88,.084),p(l-.046,techo-.06,.084)]
      b.face('glass',sentido>0?v:v.reverse(),0x426780)
      for(let a=.31;a<l-.27;a+=.22){
        const h=1.88*(1-Math.abs(2*a/l-1))
        b.rod('steel',0x304c68,p(a,techo-.06,.103),p(a,techo+h,.104),.033,.033,6)
      }
      for(const [a,e] of [[0,l*.5],[l*.5,l]]){
        const y1=a===0?techo:techo+1.88,y2=a===0?techo+1.88:techo
        const cubierta=[p(a,y1,.075),p(e,y2,.075),p(e,y2,-4.06),p(a,y1,-4.06)]
        b.face('clay',sentido>0?cubierta.slice().reverse():cubierta,0x995f4c,[0,0,4,0,4,4,0,4])
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8b8a80)
  }
}

function pielYEsculturasAc85(b,n,T,mats){
  const p=(s,y,d)=>[374.8-.99891*s-.0466*d,y,830.8-.0466*s+.99891*d]
  for(let k=0;k<11;k++){
    const y=9.95+3.22*k
    for(let j=0;j<9;j++){
      const s=j*3.08,e=Math.min(27.65,s+3.08)
      const perfil=u=>.63+.26*(1-Math.abs((u+.82*k)%6.16-3.08)/3.08)
      const a=perfil(s),d=perfil(e)
      b.face('steel',[p(s,y+2.12,a),p(s,y+3.14,a),p(e,y+3.14,d),p(e,y+2.12,d)],0xc1c8ca)
      for(const h of [.41,1.03,1.64])
        b.face('steel',[p(s,y+h,a),p(s,y+h+.18,a),p(e,y+h+.18,d),p(e,y+h,d)],0xb6bec2)
      b.face('steel',[p(s+.34,y+.11,a),p(s+.34,y+2.11,a),p(s+1.18,y+2.11,a),p(s+1.18,y+.11,a)],0xaeb7ba)
    }
  }
  const lateral=(s,y,d)=>p(27.7+d,y,-s)
  for(let k=0;k<11;k++){
    const y=9.95+3.22*k
    for(let s=.05;s<20.45;s+=2.56){
      const e=Math.min(20.56,s+2.56)
      const perfil=u=>.44+.21*(1-Math.abs((u+.57*k)%5.12-2.56)/2.56)
      const a=perfil(s),d=perfil(e)
      for(const [h,H,c] of [[.35,.51,0xb5bec1],[.98,1.13,0xb5bec1],[1.62,1.76,0xb5bec1],[2.10,3.11,0xc1c8ca]])
        b.face('steel',[lateral(s,y+h,a),lateral(s,y+H,a),lateral(e,y+H,d),lateral(e,y+h,d)],c)
    }
  }
  for(const [a,e] of [[.8,2.26],[7.23,27.53]])
    for(const y of [4.07,4.26,4.45,4.64,4.83,5.02])
      b.face('solid',[p(a,y,.362),p(a,y+.109,.362),p(e,y+.109,.362),p(e,y,.362)],0xa87752)
  b.face('glass',[p(7.23,5.12,.388),p(7.23,6.02,.388),p(27.51,6.02,.388),p(27.51,5.12,.388)],0x657b80)
  for(let u=7.25;u<27.5;u+=1.30)
    b.rod('steel',0x8e9897,p(u,5.13,.407),p(u,6.05,.407),.022,.022,7)
  b.rod('steel',0x929d9a,p(7.23,6.05,.407),p(27.51,6.05,.407),.024,.024,7)
  const v=(x1,x2,y1,y2,d)=>[p(x1,y1,d),p(x1,y2,d),p(x2,y2,d),p(x2,y1,d)]
  for(const [clave,letras,a,e,y,h,d] of [
    ['EmprenduPilar85','emprendu',2.55,6.92,6.92,7.74,.685],
    ['EmprenduFrente85','emprendu',19.48,24.41,3.13,3.90,.374],
    ['BrotPilar85','brot',3.13,6.19,5.85,6.53,.684],
    ['ParqueoAc85','P',24.91,25.49,1.98,2.55,2.89]
  ]){
    const m=materialLocalPunto85(T,mats,clave,letras)
    if(m)b.face(m,v(a,e,y,h,d),0xffffff,[1,0,1,1,0,1,0,0])
  }
  b.rod('steel',0x646b66,p(25.20,.17,2.86),p(25.20,2.60,2.86),.039,.039,7)
  b.rod('steel',0x92948b,p(10.13,.17,1.89),p(10.13,4.34,1.89),.045,.037,8)
  for(const [y,h,c] of [[3.50,3.68,0xb83832],[3.68,3.87,0x345ca2],[3.87,4.26,0xe1b338]])
    b.face('solid',v(10.14,11.48,y,h,1.91),c)
  if(n!==2)return
  for(const [s,t] of [[8.01,-1],[18.71,1]]){
    const c=0x60676a
    b.box('cement',0x8d8d85,...p(s,.25,2.68),.91,.28,.76,.046)
    b.rod('steel',c,p(s,.35,2.66),p(s+t*.14,1.38,2.62),.119,.157,10)
    b.rod('steel',c,p(s+t*.13,1.23,2.62),p(s+t*.24,1.91,2.60),.236,.192,10)
    for(const [d,h,g] of [[-.21,2.28,.17],[-.07,2.47,.067],[.07,2.53,.02],[.18,2.34,.12]]){
      const x=s+t*(.25+d)
      b.rod('steel',c,p(x,1.81,2.62),p(x+t*d*.31,h-.17,2.57-g),.055,.044,8)
      b.rod('steel',c,p(x+t*d*.31,h-.17,2.57-g),p(x+t*(d*.51+.023),h,2.51-g),.044,.034,8)
    }
    b.rod('steel',c,p(s-t*.01,1.47,2.61),p(s-t*.24,1.78,2.52),.071,.045,8)
  }
}

function materialLocalPunto85(T,mats,clave,alto){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024
  c.height=512
  const g=c.getContext('2d')
  g.fillStyle=clave==='LibanesPunto85'?'#365678':clave==='LaFama85'?'#ad242a':clave==='ParqueoAc85'||clave==='ParqueoTrece85'?'#2861ab':clave==='GordoTrece85'?'#963f3c':clave==='MariaDoloresTrece85'?'#745744':clave==='BrotPilar85'?'#ece9df':clave==='CentralPunto85'?'#513630':'#181a19'
  if(clave!=='RomeoPunto85'){
    g.beginPath();g.roundRect(17,24,990,462,clave==='LaFama85'?82:14);g.fill()
  }
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillStyle=clave==='Numero41Punto85'?'#3c6ca8':clave==='BeccassaPunto85'?'#79985b':clave==='BrotPilar85'?'#41403d':clave==='CentralPunto85'?'#ebce72':'#fff'
  g.font=clave==='LaFama85'?'900 203px Arial, sans-serif':'800 189px Arial, sans-serif'
  if(clave.includes('Emprendu')||clave==='BeccassaPunto85')g.font='italic 600 185px Georgia, serif'
  if(clave==='JuliaPunto85'||clave==='RomeoPunto85'||clave==='MariaDoloresTrece85')g.font='600 167px Georgia, serif'
  if(clave==='GefBanderaTrece85')g.font='900 240px Arial, sans-serif'
  if(clave==='MariaDoloresTrece85')g.font='700 168px Georgia, serif'
  g.fillText(alto,512,clave==='CygloFitness85'||clave==='RomeoPunto85'?171:256,clave==='CygloFitness85'?708:902)
  if(clave==='RomeoPunto85'){
    g.font='italic 600 104px Georgia, serif'
    g.fillText('Oficial',512,332,648)
  }
  if(clave==='CygloFitness85'){
    g.strokeStyle='#f3eee7';g.lineWidth=15
    for(const x of [820,961]){
      g.beginPath();g.arc(x,279,39,0,Math.PI*2);g.stroke()
    }
    g.beginPath();g.moveTo(820,279);g.lineTo(860,214);g.lineTo(901,279);g.lineTo(820,279)
    g.moveTo(901,279);g.lineTo(938,211);g.lineTo(961,279);g.stroke()
    g.font='700 85px Arial, sans-serif'
    g.fillText('FITNESS STUDIO',512,337,857)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  return clave
}

function contenedorFama85(b,ring,n,altura,T,mats){
  const plano=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(plano))
  const base=altura(366.0,859.5),h=3.76
  const relieve=(x,z)=>base-altura(x,z)
  for(let j=0;j<ring.length;j++){
    const f=fachada(b,ring[j],ring[(j+1)%ring.length],relieve,signo),l=f.largo
    f.paño('steel',0x6e7472,0,-.13,l,h)
    for(let a=.08;a<l-.06;a+=n===2?.16:.30)
      f.pieza('steel',0x878e8c,a,.19,.057,h-.29,.051,.018)
    if(f.frenteZ>-.65)continue
    f.paño('glass',0x475653,l*.06,.27,l*.86,2.39,.055)
    for(let u=l*.08;u<l*.92;u+=1.36)f.paño('steel',0x59615d,u,.28,.045,2.40,.081)
    const m=materialLocalPunto85(T,mats,'LaFama85','LA FAMA')
    if(m){
      const a=l*.25,e=l*.75,p=f.punto
      const v=[p(a,2.78,.082),p(a,3.62,.082),p(e,3.62,.082),p(e,2.78,.082)]
      b.face(m,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
    for(const u of [l*.11,l*.78]){
      f.pieza('steel',0x535750,u,.22,1.92,.43,.16,.69)
      const p=f.punto
      for(let j=0;j<7;j++){
        const a=u+.16+j*.23
        b.rod('solid',0x737d49,p(a,.61,.45),p(a+.11,1.68+(j%3)*.21,.46),.019,.012,7)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>{const [x,z]=ring[i];return [x,relieve(x,z)+h,z]})
    const [a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('steel',v,0x797f7c)
  }
}

function costadoComercialPunto85(b,ring,n,altura,T,mats,cyglo){
  const plano=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(plano))
  const base=altura(...ring[0]),h=cyglo?18.24:9.17
  const relieve=(x,z)=>base-altura(x,z)
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.055)continue
    const calle=f.frenteZ<-.45
    const paño=(m,c,a,e,y,alto,d=0)=>f.paño(m,c,a,y,e-a,alto-y,d)
    const p=f.punto
    paño('steel',0x8e9699,0,l,-.22,h)
    if(l<2.15)continue
    if(cyglo){
      for(let k=0;k<6;k++){
        const y=.25+k*3.02
        paño('glass',0x526d79,.09,l-.09,y,y+2.72,.056)
        for(let a=.35;a<l-.21;a+=n===2?.94:1.88)
          paño('steel',0x778687,a,a+.041,y,y+2.72,.077)
      }
      paño('solid',0x2b302f,.08,l-.08,2.63,3.55,.089)
    }else{
      for(let a=.13;a<l-.09;a+=n===2?.21:.40)
        f.pieza('steel',0x9ca3a2,a,.18,.055,h-.25,.039,.08)
      for(const y of [3.72,6.73])paño('glass',0x55646b,.23,l-.22,y,y+1.18,.095)
      if(calle){
        paño('glass',0x515f5a,.15,l-.16,.35,2.83,.089)
        f.pieza('steel',0x737b76,.14,2.86,l-.28,.19,.04,.77)
        for(let a=.20;a<l-.13;a+=n===2?.20:.40)
          b.rod('steel',0xc0c4c0,p(a,.26,1.12),p(a,1.47,1.12),.013,.013,6)
        b.rod('steel',0xc2c4be,p(.13,1.47,1.12),p(l-.13,1.47,1.12),.023,.023,7)
      }
    }
    if(!calle)continue
    const rótulo=(clave,txt,a,e,y,h,d)=>{
      const m=materialLocalPunto85(T,mats,clave,txt)
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      if(m)b.face(m,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
    if(cyglo){
      rótulo('CygloFitness85','CYGLO',l*.53,l*.96,2.65,3.58,.10)
      rótulo('LibanesPunto85','EL LIBANÉS',l*.08,l*.44,2.38,3.14,.24)
      f.pieza('steel',0x47677d,l*.06,2.25,l*.40,.17,.06,.71)
      paño('solid',0xb36f3f,l*.45,l*.52,2.75,3.41,.102)
    }else{
      rótulo('Numero41Punto85','41',l*.68,l*.90,5.17,6.47,.112)
      rótulo('BeccassaPunto85','Beccassa',l*.19,l*.71,2.99,3.49,.786)
    }
  }
  const P=(x,z,y)=>[x,relieve(x,z)+y,z]
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(...ring[i],h)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('steel',v,0x8a9190)
  }
  if(cyglo)for(const x of [345,348.4,351.8,355.2])
    b.rod('steel',0x444c4c,P(x,862.9,h),P(x,862.9,h+1.73),.027,.020,7)
  else b.box('clay',0xa0715c,...P(386.1,864.4,h+.54),.82,1.08,1.04)
}

function frentesRestaurantesPunto85(b,[id,,,ring],n,altura,T,mats){
  const julia=id===1987841262,ladrillo=0xbd9780
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(...ring[0]),h=julia?8.90:9.64
  const relieve=(x,z)=>base-altura(x,z)
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,sentido),l=f.largo,p=f.punto
    if(l<.15)continue
    const calle=julia?f.frenteZ<-.65:f.frenteZ>.65
    f.paño(julia?'cement':'clay',julia?0xcdc1a8:ladrillo,0,-.22,l,h)
    if(l<3)continue
    for(let k=0;k<3;k++){
      const y=.34+k*2.97
      const N=Math.max(1,Math.round(l/(julia?3.5:2.80))),w=l/N
      for(let j=0;j<N;j++){
        const a=j*w+.19,e=(j+1)*w-.17
        f.paño('solid',0x53524c,a,y,e-a,2.17,.038)
        f.paño('glass',0x566b6b,a+.071,y+.071,e-a-.141,2.01,.063)
        if(!julia&&calle&&k){
          for(let q=.15;q<e-a-.17;q+=n===2?.31:.62)
            b.rod('steel',0x666d65,p(a+q,y+.28,.145),p(a+q+.075,y+2.04,.22),.024,.024,6)
        }
        if(k===0||n===2)f.paño('steel',0x656962,(a+e)*.5,y+.076,.029,1.99,.088)
      }
    }
    if(!calle)continue
    const rótulo=(clave,txt,a,e,y,H,d)=>{
      const m=materialLocalPunto85(T,mats,clave,txt)
      const v=[p(a,y,d),p(a,H,d),p(e,H,d),p(e,y,d)]
      if(m)b.face(m,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
    if(julia){
      for(const y of [5.62,8.57])f.pieza('solid',0x66675e,.10,y,l-.20,.24,.032,.15)
      f.pieza('solid',0x333530,.10,2.48,l-.20,.16,.024,.81)
      rótulo('JuliaPunto85','JULIA',l*.23,l*.80,2.58,3.34,.89)
    }else{
      f.pieza('steel',0x3c433e,.05,2.87,l-.10,.112,.09,.73)
      for(let a=.18;a<l-.09;a+=n===2?.59:1.18)
        f.pieza('steel',0x3e4640,a,2.96,.055,.095,.091,.83)
      rótulo('RomeoPunto85','R O M E O',l*.065,l*.50,5.51,8.22,.238)
    }
  }
  const P=(x,z,y)=>[x,y+relieve(x,z),z]
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],h)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8d8b80)
  }
  if(!julia){
    b.box('solid',0x5c5d56,...P(334.6,824.01,h+1.36),8.64,2.72,5.90)
    for(const x of [331.3,333.0,334.8,336.4])b.box('grass',0x647b55,...P(x,827.55,h+.23),1.12,.47,.61)
    for(const x of [333.01,334.71,336.0]){
      b.box('cement',0xaea99a,x,.41,830.21,1.15,.44,.62)
      b.rod('solid',0x778058,[x,.56,830.19],[x+.06,.96,830.21],.24,.20,8)
    }
  }
}

function casaCentralPunto85(b,n,altura,T,mats){
  const y0=altura(321.7,825.14),h=6.31
  const P=(x,y,z)=>[x,y+y0-altura(x,z),z]
  const a=314.91,e=325.44,z=829.05
  const f=(x,y,d=0)=>P(x,y,z+.047*(x-a)+d)
  b.box('cement',0x8d7e6b,...P((a+e)*.5,2.97,825.55),e-a,6.16,6.22,-.047)
  b.box('cement',0x8d7e6b,...P(327.03,2.97,812.22),25.42,6.16,8.22,-.060)
  for(const [bajo,alto] of [[.28,2.37],[3.64,5.72]]){
    b.face('glass',[f(e-.12,bajo,.16),f(e-.12,alto,.16),f(a+.12,alto,.16),f(a+.12,bajo,.16)],0x566762)
    for(let x=a+.22;x<e-.06;x+=n===2?.76:1.52)
      b.rod('solid',0x7b5641,f(x,bajo,.19),f(x,alto,.19),.056,.056,7)
  }
  b.face('steel',[f(e,5.92,.266),f(e,h,.266),f(a,h,.266),f(a,5.92,.266)],0x5c6460)
  const material=materialLocalPunto85(T,mats,'CentralPunto85','CENTRAL CEVICHERIA.COM')
  if(material)b.face(material,[f(e-.17,2.54,.206),f(e-.17,3.49,.206),f(a+.17,3.49,.206),f(a+.17,2.54,.206)],0xffffff,
    [1,0,1,1,0,1,0,0])
  for(const [x,X] of [[a+.28,a+2.71],[e-2.78,e-.18]]){
    b.box('cement',0xa9a394,...f((x+X)*.5,.32,.82),X-x,.29,.48,-.047)
    for(let s=x+.16;s<X-.12;s+=.49)
      b.rod('solid',0x647c53,f(s,.48,.82),f(s+.047,.76,.82),.20,.179,8)
  }
}

function parqueoAcHorario85(b,T,mats){
  const p=(s,y,d)=>[374.8-.99891*s-.0466*d,y,830.8-.0466*s+.99891*d]
  b.box('solid',0x363b39,...p(24.32,1.18,2.90),.71,2.20,.23,.0466)
  const m=materialLocalPunto85(T,mats,'HorarioAc85','24 HORAS')
  if(m)b.face(m,[p(23.98,1.30,3.035),p(23.98,1.80,3.035),p(24.66,1.80,3.035),p(24.66,1.30,3.035)],0xffffff,[1,0,1,1,0,1,0,0])
}

function rótuloCruceTrece85(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=352
    const g=c.getContext('2d'),lucha=clave==='LaLuchaTrece85'
    if(lucha){
      g.fillStyle='#252726';g.fillRect(0,0,1024,352)
      g.strokeStyle='#ebe6db';g.lineWidth=8
      g.beginPath();g.arc(161,174,106,0,Math.PI*2);g.stroke()
    }
    g.fillStyle=clave==='BbcLateralTrece85'?'#a7a9a4':'#f0eee7'
    g.textAlign='center';g.textBaseline='middle'
    g.font=lucha?'800 135px Georgia, serif':'900 290px Archivo Black, Arial, sans-serif'
    g.fillText(lucha?'LA LUCHA':'BBC',lucha?655:512,lucha?136:183,lucha?632:936)
    if(lucha){
      g.font='800 53px Arial, sans-serif'
      g.fillText('SANGUCHERÍA CRIOLLA',649,239,658)
      g.font='700 111px Georgia, serif'
      g.fillText('L',160,177,120)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  }
  return clave
}

function volúmenesCruceTrece85(b,[id,,,ring],n,altura,T,mats){
  const bbc=id===1888045639,lucha=id===808998858
  const tono=bbc?0x3c5870:lucha?0xad8a75:0xa87961,techo=bbc?6.67:lucha?6.99:6.54
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo,p=f.punto
    if(l<.065)continue
    const calle=(lucha?f.frenteZ<-.54:f.frenteZ>.54)&&l>6
    f.paño(bbc?'solid':'clay',tono,0,-.28,l,techo+.28)
    if(l<2.72)continue
    const vent=bbc?0x586f73:0x52605c
    for(const y of [3.89,6.56]){
      if(y+1.04>=techo)continue
      f.paño('glass',vent,.20,y,l-.40,1.08,.053)
      for(let s=.25;s<l-.13;s+=n===2?1.02:2.04)
        f.paño('steel',0x485652,s,y,.047,1.09,.073)
    }
    if(!calle)continue
    f.paño('glass',vent,.12,.28,l-.25,2.36,.081)
    for(let s=.16;s<l-.13;s+=n===2?1.09:2.18)
      f.paño('steel',0x394442,s,.31,.054,2.31,.099)
    const rótulo=(clave,a,e,y,h,d)=>{
      const material=rótuloCruceTrece85(T,mats,clave)
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      if(material)b.face(material,signo>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
    }
    if(bbc){
      f.pieza('solid',0x3d5d79,.025,techo-.67,l-.05,.65,.014,1.51)
      for(const d of n===2?[1.43,1.458,1.486,1.514,1.542]:[1.44,1.49,1.53])
        rótulo('BbcLateralTrece85',l*.23,l*.82,techo-.015,techo+1.64,d)
      rótulo('BbcTechoTrece85',l*.23,l*.82,techo-.015,techo+1.64,1.56)
      f.pieza('solid',0x344b62,.03,2.68,l-.06,.69,.021,.45)
      rótulo('BbcEntradaTrece85',l*.21,l*.52,2.76,3.29,.49)
      for(const s of [.83,l-.88]){
        f.pieza('cement',0x9e9e93,s-.53,.19,1.14,.37,.98,.61)
        for(const dx of [-.37,0,.37])b.rod('solid',0x697c55,p(s+dx,.51,1.26),p(s+dx+.03,.87,1.26),.205,.186,8)
      }
    }else if(lucha){
      f.pieza('solid',0x272d2b,.025,2.65,l-.05,.78,.056,1.15)
      f.paño('glass',0x66716a,.19,.27,l-.38,2.23,1.185)
      for(const y of [.27,1.33,2.48])
        f.paño('steel',0x3b423d,.19,y,l-.38,.048,1.207)
      for(let s=.21;s<l-.17;s+=n===2?1.14:2.28)
        b.rod('steel',0x39403c,p(s,.27,1.209),p(s,2.53,1.209),.034,.034,7)
      for(const s of [.21,l-.19]){
        const u=s<.30?.16:l-.24
        b.face('glass',[p(u,.27,1.18),p(u,2.51,1.18),p(u,2.51,.15),p(u,.27,.15)],0x647169)
        b.face('glass',[p(u,.27,.15),p(u,2.51,.15),p(u,2.51,1.18),p(u,.27,1.18)],0x647169)
      }
      rótulo('LaLuchaTrece85',l*.105,l*.88,2.75,3.32,1.244)
      for(const s of [.21,l-.19]){
        b.rod('steel',0x454c49,p(s,.18,1.19),p(s,2.72,1.19),.038,.033,8)
      }
      for(let s=.66;s<l-.50;s+=n===2?1.23:2.46){
        b.rod('steel',0x5e6257,p(s,2.43,.98),p(s,2.68,.98),.013,.013,6)
        b.rod('solid',0xdcc69c,p(s,2.38,.98),p(s,2.45,.98),.083,.052,8)
      }
    }else{
      for(const s of [l*.15,l*.59])
        f.pieza('solid',0x366389,s,2.63,l*.19,.69,.047,.21)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8d9086)
  }
  if(!bbc&&!lucha){
    const x1=277.08,x2=286.54,z1=813.92,z2=826.00,medio=(x1+x2)*.5
    const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
    const V=[P(x1,techo,z1),P(x1,techo,z2),P(medio,techo+1.56,z2),P(medio,techo+1.56,z1)]
    const W=[P(medio,techo+1.56,z1),P(medio,techo+1.56,z2),P(x2,techo,z2),P(x2,techo,z1)]
    for(const v of [V,W])b.face('steel',v,0x586e59,[0,0,0,6,4,6,4,0])
    for(const z of [z1,z2]){
      const v=[P(x1,techo,z),P(medio,techo+1.56,z),P(x2,techo,z)]
      b.face('clay',z===z2?v:[...v].reverse(),tono,[0,0,2,.8,4,0])
    }
    for(const z of [817.4,822.2]){
      b.box('glass',0x576f6a,...P(284.64,techo+.77,z),.10,.48,.70)
      b.box('solid',0x6d6759,...P(284.48,techo+.57,z),.39,.68,.86)
      const A=P(284.38,techo+1.17,z-.56),B=P(285.12,techo+1.04,z-.56),C=P(285.12,techo+1.04,z+.56),D=P(284.38,techo+1.17,z+.56)
      b.face('steel',[A,D,C,B],0x586e59)
    }
  }
}

function ladrilloAlNorteBBC(b,[,,,ring],n,altura,T){
  const tono=0xb37a61,techo=19.08
  const planta=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(planta))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.10))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.065)continue
    f.paño('clay',tono,0,-.29,l,techo+.29)
    if(l<3.01)continue
    const N=Math.max(1,Math.round(l/3.05)),w=l/N
    for(let k=0;k<6;k++){
      const y=.70+k*3.14
      for(let j=0;j<N;j++){
        const a=j*w+.31
        f.paño('cement',0xcac2b2,a,y-.052,w-.62,1.74,.035)
        f.paño('glass',0x61726e,a+.075,y,w-.77,1.60,.051)
        if(n===2)f.paño('steel',0xc2beb3,a+(w-.62)*.51,y,.037,1.60,.069)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(planta,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x949083)
  }
}

function parqueTreceAvenida85(b,n){
  const p=(x,y,d=0)=>[x,y,851.71+.044*(x-292)+d]
  for(const x of [281.02,283.84,287.89,291.16,295.44]){
    b.rod('solid',0x454b47,p(x,.20),p(x,.94),.057,.057,8)
  }
  b.box('cement',0xb3b1a2,...p(289.39,.58,2.85),1.72,.13,.53,-.044)
  b.box('cement',0x9ea094,...p(289.39,.42,2.85),.35,.31,.39,-.044)
  const x=293.9
  b.rod('cement',0xadaba1,p(x,.126,-.68),p(x,.142,-.68),.326,.326,18)
  b.rod('solid',0x747a72,p(x,.142,-.68),p(x,.154,-.68),.279,.279,18)
  for(const x of [284.1,293.9]){
    b.rod('steel',0x4a6451,p(x,.23,3.15),p(x,3.28,3.15),.051,.036,9)
    b.rod('solid',0xcac5a5,p(x,3.28,3.15),p(x,3.49,3.15),.104,.082,9)
    b.rod('steel',0x4a6451,p(x,3.49,3.15),p(x,3.52,3.15),.129,.092,9)
  }
  const xV=291.9
  b.rod('steel',0x5e5e50,p(xV,.19,4.65),p(xV,2.13,4.65),.026,.024,7)
  for(let j=0;j<9;j++){
    const a=j*Math.PI*2/9,e=(j+1)*Math.PI*2/9
    const Q=t=>[xV+1.02*Math.cos(t),1.97,p(xV,0,4.65)[2]+1.02*Math.sin(t)]
    const v=[p(xV,2.27,4.65),Q(e),Q(a)]
    b.face('solid',v,j%2?0xa45255:0xb56b69)
    b.face('solid',[...v].reverse(),j%2?0xa45255:0xb56b69)
  }

}

function cruceAdoquinTrece85(b,n,T,mats){
  const Z=(x,d)=>839+.045*(x-308.5)+d
  for(const [a,e] of [[283.0,299.4],[314.8,332.1]]){
    for(const [h,H] of [[-4.73,-.71],[.73,4.38]]){
      const v=[[a,.192,Z(a,h)],[a,.192,Z(a,H)],[e,.192,Z(e,H)],[e,.192,Z(e,h)]]
      b.face('paving',v,0x9c9d97,[0,0,0,2.1,(e-a)/2.9,2.1,(e-a)/2.9,0])
    }
    const v=[[a,.207,Z(a,5.42)],[a,.207,Z(a,6.72)],[e,.207,Z(e,6.72)],[e,.207,Z(e,5.42)]]
    b.face('paint',v,0x5e8267)
  }
  const cruz=[[306.41,.195,846.19],[305.99,.195,852.01],[310.13,.195,852.21],[310.38,.195,846.34]]
  b.face('paving',cruz,0xad8275,[0,0,0,2,1.8,2,1.8,0])
  if(!mats||typeof document==='undefined')return
  const texto=(clave,nombre,v)=>{
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=512;c.height=256
      const g=c.getContext('2d')
      g.fillStyle='#f0eee5';g.font='700 129px Arial';g.textAlign='center';g.textBaseline='middle'
      g.fillText(nombre,256,132,486)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.48})
    }
    b.face(clave,v,0xffffff,[0,0,0,1,1,1,1,0])
  }
  texto('EstenAc85Trece','Ac 85',[[319.5,.219,Z(319.5,5.52)],[319.5,.219,Z(319.5,6.62)],[322.18,.219,Z(322.18,6.62)],[322.18,.219,Z(322.18,5.52)]])
  texto('EstenKr13Trece','Kr 13',[[306.42,.221,851.12],[307.79,.221,851.17],[308.03,.221,848.12],[306.65,.221,848.09]])
}

function entornoCruceTrece85(b,d,n,altura){
  const y=altura(283.9,803.0),P=(x,h,z)=>[x,h+y-altura(x,z),z]
  if(d[1].some(([id])=>id===1510414530)){
    b.box('cement',0xb2b2a8,...P(287.2,9.18,803.8),16.95,3.21,8.24,.04)
    b.box('cement',0xa19f95,...P(287.2,10.87,803.8),17.05,.16,8.37,.04)
    b.rod('steel',0x616a66,P(284.95,10.91,802.93),P(284.95,13.30,802.93),.028,.018,7)
    b.rod('steel',0x767b71,P(284.07,13,802.84),P(285.80,13,803.08),.017,.017,6)
  }
  const x=284.97,z=829.57
  b.rod('solid',0x6d6250,[x,.21,z],[x,13.30,z],.17,.035,9)
  for(const [k,y] of [5.7,7.35,9.0,10.63,12.0].entries()){
    for(let j=0;j<6;j++){
      const a=(j+k*.33)*Math.PI/3,r=1.60-k*.23
      const X=x+r*Math.cos(a),Z=z+r*Math.sin(a)
      b.rod('solid',0x5b604a,[x,y,z],[X,y-.24,Z],.069,.021,7)
      b.rod('solid',0x5f7356,[X-r*.59*Math.cos(a),y-.11,Z-r*.59*Math.sin(a)],[X,y+.22,Z],.17,.045,7)
    }
  }
  for(const [x,z] of [[319.03,854.7],[322.10,855.07]]){
    b.rod('steel',0x252c29,[x,.22,z],[x,.93,z],.065,.058,8)
    b.rod('solid',0xc39d47,[x,.59,z],[x,.73,z],.064,.062,8)
  }
  b.rod('steel',0x6c736a,[317.25,.21,856.31],[317.25,.81,856.31],.18,.17,9)
  for(const z of [855.43,855.86,856.30]){
    const a=[323.45,.22,z],c=[323.50,.68,z],e=[323.91,.68,z],g=[323.96,.22,z]
    for(const [A,B] of [[a,c],[c,e],[e,g]])b.rod('steel',0x737b72,A,B,.026,.026,7)
  }
}

function frentesOesteTrece85(b,[id,,,ring],n,altura,T,mats){
  const gef=id===1411714277,ladrillo=0xb98266,paso=3.14,techo=gef?10.34:8.42
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.12))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo,p=f.punto
    if(l<.08)continue
    const calle=gef?f.frenteZ<-.82&&l>8:f.frenteZ>.84&&l>8
    const banda=(m,a,e,y,h,d)=>{
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      if(m)b.face(m,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
    }
    const tono=gef?0x454849:f.frenteZ<-.45?0xc7c6bc:0x505452
    f.paño('solid',tono,0,-.31,l,techo+.31)
    if(l<2.42)continue
    const w=l/Math.max(1,Math.round(l/2.97))
    for(let k=0;k<(gef?3:2);k++){
      const y=k*paso+.64
      for(let a=.19;a+w-.25<l;a+=w){
        f.paño('steel',0x414745,a,y-.044,w-.30,gef?1.88:2.06,.036)
        f.paño('glass',gef?0x5a7069:0x526768,a+.057,y,w-.414,gef?1.79:1.97,.053)
      }
    }
    f.pieza('steel',tono,.028,techo-.13,l-.056,.20,.010,gef?.14:.45)
    if(!gef&&f.frenteX>.80){
      f.paño('solid',0xe2dfd5,.035,l-.035,.20,techo-.20,.081)
      for(let q=.21;q<l-.16;q+=n===2?.28:.52)
        f.pieza('cement',0xc8c7bd,q,.30,.091,techo-.66,.072,.074)
    }
    if(!calle)continue
    if(gef){
      const a=l*.11,e=l*.37
      f.pieza('solid',ladrillo,a,.26,e-a,techo+1.07,.018,.218)
      if(n===2)for(let y=.49;y<techo+1.24;y+=.19)
        f.paño('solid',0xbf9780,a+.023,y,e-a-.046,.012,.239)
      const m=cartelComercioPunto33Calle85(T,mats,'GefVerticalP33Calle85'),c=(a+e)*.5
      f.pieza('solid',0x212423,c-.44,4.09,.88,3.51,.239,.15)
      banda(m,c-.399,c+.399,4.14,7.57,.408)
      for(const c of [l*.47,l*.74])
        f.pieza('solid',0x943e44,c,3.88,l*.17,1.43,.09,.026)
      for(const a of [l*.44,l*.73]){
        f.paño('solid',0x687e5e,a,.65,l*.19,1.55,.102)
        for(let k=0;k<4;k++)
          f.paño('solid',k%2?0x829371:0x708867,a+.20+k*.29,.71+k*.052,.11,1.21,.114)
      }
      for(let a=.51;a<l-.73;a+=1.14){
        const x=Math.min(1.04,l-a-.03)
        f.paño('solid',0x53704b,a,techo-.09,x,.32,.046)
        b.rod('solid',0x657a52,p(a+.31,techo-.03,.083),p(a+.34,techo+.39,.086),.19,.11,7)
      }
    }else{
      f.pieza('solid',0x745744,l*.052,5.75,l*.896,1.00,.046,.43)
      banda(materialLocalPunto85(T,mats,'MariaDoloresTrece85','MARÍA DOLORES'),l*.062,l*.938,5.82,6.68,.498)
      f.pieza('solid',0x963f3c,l*.08,2.80,l*.84,.56,.056,1.06)
      banda(materialLocalPunto85(T,mats,'GordoTrece85','LA BIRRIA DEL GORDO'),l*.15,l*.85,2.85,3.30,1.13)
      for(let a=.67;a<l-.38;a+=n===2?1.27:2.54)
        b.rod('steel',0x54463d,p(a,.24,.87),p(a,2.93,.87),.033,.033,7)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+relieve(...ring[i],techo),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8e8c81)
  }
  if(!gef){
    const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
    b.box('steel',0x4c504d,...P(248.4,11.29,816.2),10.2,.24,11.79,-.047)
    for(let x=243.96;x<253.4;x+=1.19)
      b.rod('steel',0x474d49,P(x,8.43,821.71),P(x,11.16,821.71),.052,.049,7)
    b.face('glass',[P(253.42,8.44,821.67),P(253.42,11.14,821.67),
      P(243.39,11.14,821.67),P(243.39,8.44,821.67)],0x546a6c)
  }
}

function parqueoOesteTrece85(b,n,T,mats){
  const z=x=>826.23+.044*(x-264.0)
  for(const [a,e] of [[254.54,259.20],[264.48,273.72]]){
    for(const y of [.34,1.34])b.rod('steel',0xb99a52,[a,y,z(a)],[e,y,z(e)],.027,.027,7)
    for(let x=a;x<=e+.03;x+=n===2?.29:.58)
      b.rod('steel',0xb79a51,[x,.25,z(x)],[x,1.40,z(x)],.024,.023,6)
  }
  const m=materialLocalPunto85(T,mats,'ParqueoTrece85','PARQUEADERO PÚBLICO')
  if(m)b.face(m,[[272.82,1.27,z(272.82)+.06],[272.82,1.90,z(272.82)+.06],
    [269.35,1.90,z(269.35)+.06],[269.35,1.27,z(269.35)+.06]],0xffffff,[1,0,1,1,0,1,0,0])
  const s=266.48
  b.rod('steel',0x585f60,[s,.16,z(s)],[s,2.55,z(s)],.036,.031,7)
  b.rod('solid',0xcd692f,[258.96,.16,827.60],[258.96,.60,827.60],.14,.033,9)
  for(const x of [262.92,272.17]){
    const Z=850.25+.043*(x-267)
    b.rod('steel',0x4e6754,[x,.22,Z],[x,3.38,Z],.055,.039,9)
    b.rod('solid',0xe3d2a7,[x,3.38,Z],[x,3.59,Z],.117,.083,9)
  }
}

function graficaVecinaGef85(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma)),h=8.33
  const base=altura(...ring[1]),P=(x,z,y)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],(x,z)=>base-altura(x,z),sentido),l=f.largo
    f.paño('solid',0x4b4e4d,0,-.25,l,h+.25)
    if(l<3.0||f.frenteZ>-.66)continue
    f.paño('glass',0x516260,.17,.26,l-.34,2.26,.071)
    for(const a of [l*.15,l*.40,l*.66]){
      f.pieza('solid',0x783f3e,a,3.11,l*.165,4.31,.024,.093)
      f.paño('solid',0xa55a50,a+.087,4.05,l*.151,.87,.125)
      if(n===2)f.paño('solid',0x9d5351,a+.176,5.16,l*.087,1.86,.127)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],h)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x84847a)
  }
}

function andenesOesteTrece85P32(b,n,mats){
  const Z=(x,d)=>837.125+.045*(x-267.38)+d
  const suelo=(m,c,a,e,o,O,y,uv)=>b.face(m,[[a,y,Z(a,o)],[a,y,Z(a,O)],[e,y,Z(e,O)],[e,y,Z(e,o)]],c,uv)
  for(const [a,e] of [[250.2,263.8],[263.8,279.0]]){
    for(const [d,D] of [[-4.21,-.45],[.45,4.27]])
      suelo('paving',0xa5a49d,a,e,d,D,.194,[a/2.9,0,a/2.9,1.27,e/2.9,1.27,e/2.9,0])
    suelo('paving',0xa6a49d,a,e,-.44,.44,.207,[a/2.9,0,a/2.9,.30,e/2.9,.30,e/2.9,0])
    for(const x of [-.16,.07])suelo('paint',0xc7ab64,a,e,x,x+.093,.212)
  }
  if(mats?.EstenAc85Trece){
    const a=253.31,e=256.47,o=-2.29,O=-.92,y=.219
    b.face('EstenAc85Trece',[[a,y,Z(a,o)],[a,y,Z(a,O)],[e,y,Z(e,O)],[e,y,Z(e,o)]],0xffffff,[0,0,0,1,1,1,1,0])
  }
  suelo('paint',0x537ea0,263.82,267.45,5.27,6.55,.211)
  for(const x of [251.45,273.12])suelo('paint',0xd3a749,x,x+3.28,6.60,6.66,.217)
  for(let x=265.12;x<266.71;x+=n===2?.20:.32)suelo('paving',0xc39e69,x,x+.045,6.72,7.01,.296)
  const p=(x,z)=>[x,.221,Z(x,z)]
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,e=(i+1)*Math.PI/6
    const Q=(t,r)=>p(265.48+Math.cos(t)*r,5.85+Math.sin(t)*r)
    b.face('paint',[Q(a,.29),Q(e,.29),Q(e,.245),Q(a,.245)].reverse(),0xe4e3d6)
  }
  b.face('paint',[p(265.35,5.90),p(265.35,5.97),p(265.76,5.97),p(265.76,5.90)],0xe4e3d6)
  b.face('paint',[p(265.65,5.95),p(265.65,6.24),p(265.71,6.24),p(265.71,5.95)],0xe4e3d6)
  b.rod('solid',0xe4e3d6,[265.37,.216,Z(265.37,6.15)],[265.37,.224,Z(265.37,6.15)],.074,.074,12)
  const x=263.63,z=845.19
  b.box('steel',0x5a5f58,x,1.23,z,.11,1.91,.71)
  b.box('solid',0x363942,x+.064,1.24,z,.018,1.69,.61)
  b.box('solid',0x806b57,x+.075,1.42,z+.014,.014,.51,.37)
}

function cartelComercioPunto33Calle85(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  const gef=clave==='GefVerticalP33Calle85'
  c.width=gef?256:1024
  c.height=gef?1024:320
  const g=c.getContext('2d')
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillStyle='#fff'
  if(gef){
    g.fillStyle='#212423';g.fillRect(0,0,256,1024)
    g.translate(116,512);g.rotate(-Math.PI/2)
    g.fillStyle='#f1f1ec';g.font='900 238px Century Gothic, Arial, sans-serif'
    g.fillText('gef',0,0,874)
  }else if(clave==='BancoBBVAP33Calle85'){
    g.fillStyle='#edf5fb'
    g.font='800 202px Arial, sans-serif'
    g.fillText('BBVA',512,163,936)
  }else if(clave==='CorralP33Calle85'){
    g.fillStyle='#b3322d'
    g.strokeStyle='#dbad58'
    g.lineWidth=19
    g.beginPath();g.ellipse(512,160,477,137,0,0,2*Math.PI);g.fill();g.stroke()
    g.fillStyle='#f2d094'
    g.font='900 119px Georgia, serif'
    g.fillText('EL CORRAL',512,162,855)
  }else if(clave==='OfertaP33Calle85'){
    g.fillStyle='#b32c36'
    g.fillRect(0,0,1024,320)
    g.fillStyle='#fff4ec'
    g.font='800 193px Arial, sans-serif'
    g.fillText('SALE',512,164,914)
  }else{
    g.font='500 132px Arial, sans-serif'
    g.letterSpacing='12px'
    g.fillText('FREE SPIRIT',512,164,926)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  return clave
}

function comerciosPunto33Calle85(b,id,ring,n,altura,T,mats){
  const banco=id===287357529,corral=id===725114485
  const ladrillo=0xb88462,h=banco?9.62:corral?6.87:5.48
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(...ring[0]),relieve=(x,z)=>base-altura(x,z)
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo,p=f.punto
    if(l<.075)continue
    const calle=banco?f.frenteZ>.62:f.frenteZ<-.65
    const panel=(m,c,a,e,y,H,d=0)=>f.paño(m,c,a,y,e-a,H-y,d)
    const rótulo=(clave,a,e,y,H,d)=>{
      const m=cartelComercioPunto33Calle85(T,mats,clave)
      const v=[p(a,y,d),p(a,H,d),p(e,H,d),p(e,y,d)]
      if(m)b.face(m,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
    }
    panel(banco?'clay':'solid',banco?ladrillo:corral?0xe4e2d8:0x343637,0,l,-.23,h)
    if(l<2.15)continue
    if(banco){
      if(f.frenteX<-.65&&l>5){
        panel('solid',0x145b92,.10,l-.12,2.63,3.28,.163)
        rótulo('BancoBBVAP33Calle85',l*.5-1.28,l*.5+1.28,2.70,3.22,.203)
      }
      for(const y of [.34,3.41,6.44]){
        const N=Math.max(1,Math.round(l/3.14)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.15,e=(j+1)*w-.12
          panel('solid',0x475051,a,e,y,y+2.28,.059)
          panel('glass',0x526669,a+.073,e-.066,y+.069,y+2.21,.085)
        }
      }
      if(calle){
        for(const [a,e] of [[.06,l*.26],[l*.74,l-.06]]){
          panel('steel',0x818985,a,e,.27,2.50,.138)
          for(let y=.35;y<2.47;y+=n===2?.088:.176)
            panel('solid',0x676f6b,a+.026,e-.026,y,y+.018,.153)
        }
        panel('solid',0x145b92,.04,l-.04,2.64,3.28,.16)
        panel('solid',0x215c8e,l*.78,l-.16,3.31,h-.18,.105)
        const c=l*.46,r=Math.min(3.04,l*.29)
        for(let j=0;j<10;j++){
          const a=Math.PI*(j/10-.5),e=Math.PI*((j+1)/10-.5)
          const Q=(t,y)=>p(c+r*Math.sin(t),y,.18+1.07*Math.cos(t))
          const v=[Q(a,3.31),Q(a,h+.04),Q(e,h+.04),Q(e,3.31)]
          b.face('glass',signo>0?v:v.reverse(),0x537d8a)
          b.rod('steel',0x536d70,Q(a,3.31),Q(a,h+.11),.032,.032,7)
          b.rod('steel',0x607b7d,Q(a,h+.10),Q(e,h+.10),.047,.047,8)
        }
        for(const u of [.17,.47,.82])
          rótulo('BancoBBVAP33Calle85',l*u-1.13,l*u+1.13,2.72,3.21,.190)
      }
    }else{
      panel('glass',0x465654,.13,l-.15,.29,2.95,.086)
      for(let x=.28;x<l-.19;x+=n===2?1.21:2.42)panel('steel',0x454b48,x,x+.048,.29,2.96,.105)
      if(!calle)continue
      if(corral){
        for(let y=3.18;y<5.99;y+=.157)panel('solid',0xa9825d,l*.23,l-.21,y,y+.099,.13)
        rótulo('CorralP33Calle85',l*.33,l*.83,4.03,5.48,.158)
      }else{
        panel('solid',0x222625,.14,l-.14,2.97,4.08,.118)
        rótulo('FreeP33Calle85',l*.06,l*.93,3.14,3.90,.139)
        rótulo('OfertaP33Calle85',l*.58,l*.78,1.10,1.59,.115)
        panel('glass',0x667979,.25,l-.26,4.37,5.34,.093)
      }
    }
    panel('cement',0xbab7a9,.018,l-.018,h-.23,h+.104,.111)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],h+relieve(...ring[i]),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x928f84)
  }
}

function bordeComerciosPunto33Calle85(b,n){
  for(const x of [225.36,228.42,231.59,234.53,237.77,240.86]){
    const z=829.42+.041*(x-231.5)
    b.rod('solid',0xc2a34e,[x,.17,z],[x,.71,z],.051,.047,8)
    b.rod('solid',0xe4d5ac,[x,.56,z],[x,.63,z],.051,.050,8)
  }
  for(const x of [214.32,217.23,220.80,223.94,227.40]){
    const z=851.97+.043*(x-221.5)
    b.rod('cement',0x8b928a,[x,.20,z],[x,.61,z],.064,.057,8)
  }
  const Z=(x,d)=>835.54+.045*(x-232.42)+d
  const paño=(m,c,a,e,d,D,h)=>b.face(m,[[a,h,Z(a,d)],[a,h,Z(a,D)],[e,h,Z(e,D)],[e,h,Z(e,d)]],c,
    [a*.38,d*.38,a*.38,D*.38,e*.38,D*.38,e*.38,d*.38])
  for(const [a,e] of [[215.25,228.50],[229.0,249.40]]){
    paño('paving',0xa1a19b,a,e,-4.51,4.49,.192)
    paño('paint',0x618570,a,e,5.79,7.21,.216)
    for(const d of [-.20,.10,5.82,7.14])paño('paint',0xc1aa65,a,e,d,d+.045,.221)
  }
  const X=214.31,z=853.32
  b.rod('steel',0x525852,[X-.18,.21,z-.25],[X,.97,z],.025,.025,7)
  b.rod('steel',0x525852,[X+.18,.21,z+.25],[X,.97,z],.025,.025,7)
  b.box('solid',0x373c39,X,.68,z,.059,.57,.48,.29)

}

function lecturaSmartFitPunto34Calle85(b,n,T,mats){
  const x=174.3,z=854.7
  const p=(s,y,d)=>[x+.999946*s+.01031*d,y,z-.01031*s+.999946*d]
  // La normal del frente mira a la calzada, hacia z decreciente.
  const P=(s,y,d)=>p(s,y,-d)
  const clave='D1BanderaPunto34Calle85'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const c=document.createElement('canvas')
    c.width=320
    c.height=512
    const g=c.getContext('2d')
    g.fillStyle='#f6f5ed';g.fillRect(0,0,320,512)
    g.fillStyle='#db272c';g.font='900 245px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText('D',156,212,270)
    g.fillRect(167,144,62,147)
    g.fillStyle='#f6f5ed';g.font='900 142px Arial, sans-serif';g.fillText('1',194,224,70)
    g.fillStyle='#db272c';g.font='700 44px Arial, sans-serif';g.fillText('D1',160,381,232)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  const bloque=[P(9.82,2.53,.472),P(9.82,3.61,.472),P(14.18,3.61,.472),P(14.18,2.53,.472)]
  b.face('solid',bloque,0x30373a)
  const v=[P(11.49,2.19,.518),P(11.49,3.78,.518),P(12.49,3.78,.518),P(12.49,2.19,.518)]
  if(mats?.[clave])b.face(clave,v,0xffffff,[1,0,1,1,0,1,0,0])
  const cartel=[P(10.18,4.83,.691),P(10.18,5.81,.691),P(12.66,5.81,.691),P(12.66,4.83,.691)]
  b.face('solid',cartel,0xd8ad43)
  const smart=materialFrenteP35Calle85(T,mats,'SmartFitCabreraP35Calle85')
  if(smart)b.face(smart,[P(10.20,4.85,.712),P(10.20,5.79,.712),P(12.64,5.79,.712),P(12.64,4.85,.712)],0xffffff,[1,0,1,1,0,1,0,0])
  if(n===2){
    for(const a of [180.40,195.42,201.19]){
      const z=852.04-.01031*(a-181.6)
      b.rod('solid',0xc9a24b,[a,.18,z],[a,.55,z],.052,.044,8)
      b.rod('solid',0xe0c76e,[a,.43,z],[a,.50,z],.048,.046,8)
    }
  }
}

function panelesCulturalesPunto34Calle85(b,T,mats){
  const dichos=['Aquí podrás vivir la cultura','Descubrir','Compartir','Disfrutar']
  const z=x=>825.38+.036*(x-189.0)
  for(let i=0;i<dichos.length;i++){
    const a=179.44+i*7.72,e=a+7.36,c=i%2?0x705583:0x487c7b,clave='VallaCulturalPunto34Calle85'+i
    const p=(x,y)=>[x,y,z(x)]
    const v=[p(e,.36),p(e,1.96),p(a,1.96),p(a,.36)]
    b.face('solid',v,c)
    b.rod('steel',0x65756e,p(a,.20),p(a,2.16),.034,.034,7)
    if(!mats||typeof document==='undefined')continue
    if(!mats[clave]){
      const c=document.createElement('canvas')
      c.width=1024
      c.height=256
      const g=c.getContext('2d')
      g.fillStyle=i%2?'#705583':'#487c7b'
      g.fillRect(0,0,c.width,c.height)
      g.fillStyle='#efeddf'
      g.textAlign='center'
      g.textBaseline='middle'
      g.font='700 102px Arial, sans-serif'
      g.fillText(dichos[i],512,138,815)
      const map=new T.CanvasTexture(c)
      map.anisotropy=4
      map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    b.face(clave,v.map(([x,y,z])=>[x,y,z+.071]),0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function alcorquesYLocalPunto34Calle85(b,n){
  for(const [x,z,H] of [[176.87,852.49,3.96],[191.33,852.22,4.43],[201.80,852.69,3.76]]){
    b.box('cement',0xa6a397,x,.251,z,.89,.106,.86)
    b.box('solid',0x78765a,x,.309,z,.74,.032,.74)
    b.rod('solid',0x7e705e,[x,.32,z],[x+.073,H,z-.066],.063,.033,7)
    for(let j=0;j<(n===2?7:5);j++){
      const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),Y=H+.10*(j%3)
      const inicio=[x+.061,H-.71,z-.033],punta=[x+.79*u,Y+.14,z+.73*v]
      b.rod('solid',0x786951,inicio,punta,.034,.023,7)
      b.rod('solid',j%3?0x718457:0x98644e,[punta[0],Y-.05,punta[2]],punta,.229,.182,8)
    }
  }
  const p=(x,y,d=0)=>[x,y,855.13+.041*(x-205.1)-d]
  const v=[p(203.80,3.13,.065),p(203.80,4.45,.065),p(212.72,4.45,.065),p(212.72,3.13,.065)]
  b.face('solid',v,0xa9bdc8)
  b.face('solid',[p(203.87,4.18,.105),p(203.87,4.48,.105),p(212.65,4.48,.105),p(212.65,4.18,.105)],0xc3cdd0)
}

function materialFrenteP35Calle85(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const mural=clave==='ArtePreseaP35Calle85'
  const c=document.createElement('canvas');c.width=1024;c.height=mural?1024:240
  const g=c.getContext('2d')
  if(mural){
    g.fillStyle='#275868';g.fillRect(0,0,1024,1024)
    function mancha(color,puntos){
      g.fillStyle=color;g.beginPath();g.moveTo(...puntos[0])
      for(const p of puntos.slice(1))g.lineTo(...p)
      g.closePath();g.fill()
    }
    mancha('#dedfd1',[[0,119],[161,251],[114,404],[273,545],[161,670],[282,804],[200,1024],[0,1024],[89,810],[0,690],[99,553],[0,458]])
    mancha('#23252b',[[0,195],[122,287],[68,410],[211,550],[119,672],[237,805],[159,1024],[106,1024],[175,835],[54,678],[156,550],[0,471],[16,421]])
    mancha('#253035',[[237,192],[477,72],[700,124],[853,302],[805,571],[719,818],[558,937],[376,891],[217,708],[168,446]])
    mancha('#996b55',[[294,316],[550,197],[752,320],[799,498],[694,730],[515,819],[362,771],[278,601],[229,488]])
    mancha('#b68267',[[501,265],[717,344],[740,506],[680,704],[529,770],[413,726],[471,603],[417,549]])
    mancha('#29242b',[[273,423],[378,367],[462,405],[412,430],[344,422],[289,459]])
    mancha('#29242b',[[523,401],[632,361],[707,402],[653,426],[592,416],[544,441]])
    mancha('#355c8d',[[419,612],[514,583],[575,599],[639,584],[684,621],[582,662],[502,680],[437,649]])
    mancha('#8caec5',[[475,629],[556,634],[630,620],[563,650],[506,657]])
    mancha('#57795b',[[808,568],[874,542],[905,611],[874,671],[922,814],[904,913],[812,951],[763,904],[766,820],[812,683]])
    g.strokeStyle='#25282d';g.lineWidth=26;g.beginPath();g.arc(530,397,293,Math.PI,2*Math.PI);g.stroke()
    g.fillStyle='#25282d';g.fillRect(222,422,69,230);g.fillRect(752,407,63,217)
    g.fillStyle='#d8cbb2';g.fillRect(236,455,16,156);g.fillRect(785,437,12,142)
    g.strokeStyle='#5e4239';g.lineWidth=11
    for(const [x,y] of [[309,435],[336,424],[367,417],[598,412],[630,411],[663,421]]){
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-22,y-17,x-36,y-21);g.stroke()
    }
    g.fillStyle='#deded1';g.fillRect(0,0,1024,28);g.fillRect(0,0,24,1024);g.fillRect(1001,0,23,1024)
    for(const [x,y,w,h] of [[11,307,26,11],[21,801,28,19],[991,451,22,16],[998,622,27,26],[746,6,43,29]]){
      g.fillStyle='#a9afa5';g.fillRect(x,y,w,h)
    }
  }else if(clave==='KfcCoronelP35Calle85'){
    g.fillStyle='#bc2c36';g.fillRect(0,0,1024,240)
    g.fillStyle='#f2eeea';g.fillRect(28,14,274,212)
    g.strokeStyle='#303033';g.lineWidth=11;g.lineCap='round';g.lineJoin='round'
    g.beginPath()
    g.moveTo(102,133);g.bezierCurveTo(74,94,91,54,116,45)
    g.bezierCurveTo(171,10,219,38,227,81);g.lineTo(213,137)
    g.quadraticCurveTo(169,183,126,151);g.stroke()
    g.beginPath();g.moveTo(97,62);g.quadraticCurveTo(166,23,210,46)
    g.moveTo(104,96);g.lineTo(143,94);g.lineTo(144,111);g.lineTo(112,110);g.closePath()
    g.moveTo(147,96);g.lineTo(184,94);g.lineTo(180,110);g.lineTo(151,110);g.closePath()
    g.moveTo(149,114);g.lineTo(140,127);g.lineTo(155,128)
    g.moveTo(128,141);g.quadraticCurveTo(149,133,178,140)
    g.moveTo(118,154);g.quadraticCurveTo(159,190,187,160)
    g.moveTo(145,180);g.lineTo(112,200);g.lineTo(149,206);g.lineTo(180,189);g.lineTo(211,206);g.lineTo(208,180);g.lineTo(176,188);g.lineTo(145,180);g.stroke()
    g.fillStyle='#fff';g.font='italic 900 180px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText('KFC',658,122,569)
  }else{
    const smart=clave==='SmartFitCabreraP35Calle85',parking=clave==='ParqueoKfcP35Calle85'
    const precios=clave==='PreciosKfcP35Calle85',notaría=clave==='Notaria42P35Calle85'
    g.fillStyle=smart?'#e4b43f':parking?'#eeeae0':precios?'#a93439':notaría?'#42645c':'#202425'
    g.fillRect(0,0,1024,240)
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle=smart||parking?'#222625':'#eceae3'
    g.font=smart?'italic 750 140px Arial, sans-serif':parking?'700 67px Arial, sans-serif':precios?'700 123px Arial, sans-serif':'600 111px Arial, sans-serif'
    g.fillText(smart?'smart fit':parking?'PARQUEADERO EXCLUSIVO CLIENTES':precios?'14.900      32.900':notaría?'Notaría':'PRESEA',smart?605:512,122,smart?743:928)
    if(smart){
      g.beginPath();g.moveTo(580,183);g.quadraticCurveTo(666,223,779,171)
      g.strokeStyle='#292927';g.lineWidth=9;g.stroke()
      const X=142
      g.beginPath();g.arc(X+45,54,17,0,2*Math.PI);g.fill()
      g.lineWidth=12;g.lineCap='round';g.beginPath()
      g.moveTo(X+32,82);g.lineTo(X+6,131);g.lineTo(X+102,148)
      g.moveTo(X+32,82);g.lineTo(X-17,104);g.lineTo(X-65,77)
      g.moveTo(X+32,82);g.lineTo(X+89,93);g.stroke()
    }
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function comerciosOccidenteP35Calle85(b,[id,,,ring],n,altura,T,mats){
  const presea=id===1855265906,alto=presea?14.67:9.35
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02))
  const mural=presea?materialFrenteP35Calle85(T,mats,'ArtePreseaP35Calle85'):null
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),p=f.punto,l=f.largo
    if(l<.08)continue
    const calle=f.frenteZ<-.78
    const panel=(m,a,e,y,h,d)=>{
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      if(m)b.face(m,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
    }
    f.paño('solid',presea?0x375b65:0xd5d3c9,0,-.26,l,alto+.26)
    if(presea){
      if(calle||f.frenteX>.70)panel(mural,.02,l-.02,3.50,alto-.12,.052)
      if(calle){
        f.paño('glass',0x5c6763,.13,.39,l-.26,2.09,.093)
        f.pieza('solid',0x222829,.18,2.48,l-.36,.72,.011,.13)
        panel(materialFrenteP35Calle85(T,mats,'PreseaP35Calle85'),l*.12,l*.55,2.57,3.14,.159)
      }
    }else if(calle){
      f.pieza('solid',0xa5433f,.06,7.29,l-.12,1.93,.014,.15)
      f.paño('glass',0x63747c,.31,3.64,l-.62,2.85,.099)
      panel(materialFrenteP35Calle85(T,mats,'ParqueoKfcP35Calle85'),l*.14,l*.86,2.76,3.36,.175)
      f.paño('solid',0x434c48,.09,.20,l-.18,2.47,.017)
      for(let a=.52;a<l-.46;a+=n===2?.94:1.88)f.paño('steel',0x586360,a,3.64,.058,2.85,.114)
      f.pieza('solid',0xaa403d,l*.57,6.67,l*.36,.61,.027,.142)
      panel(materialFrenteP35Calle85(T,mats,'KfcCoronelP35Calle85'),l*.12,l*.60,7.76,8.80,.204)
      panel(materialFrenteP35Calle85(T,mats,'PreciosKfcP35Calle85'),l*.17,l*.79,5.13,5.71,.174)
      f.pieza('solid',0x9e4740,l*.86,.25,l*.12,6.77,.018,.157)
      for(let a=l*.866;a<l*.98;a+=.16)f.pieza('solid',0xb47350,a,.28,.060,6.71,.145,.091)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],alto+relieve(...ring[i],alto),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x858c87)
  }
  if(presea)b.box('solid',0x43606a,158.4,alto+.69,861.53,4.54,1.41,3.23,.04)
}

function calleYCerramientoP35Calle85(b,n,T,mats){
  const z=x=>x<=212?832.10+(x-128)*2.5/84:834.6+(x-212)*4.4/96.5
  const ciclo=x=>839.4+(x-128)*4.0/84.6
  const pinta=(eje,m,c,a,e,d,D,h)=>b.face(m,[[a,h,eje(a)+d],[a,h,eje(a)+D],
    [e,h,eje(e)+D],[e,h,eje(e)+d]],c,[a*.36,d*.36,a*.36,D*.36,e*.36,D*.36,e*.36,d*.36])
  for(const [a,e] of [[141.42,157.56],[157.56,178.86],[178.86,199.98],[199.98,211.56]]){
    pinta(z,'paving',0x949b9e,a,e,-6.28,6.31,.197)
    pinta(ciclo,'paint',0x5e8267,a,e,-.67,.67,.218)
    for(const d of [-.20,.10])pinta(z,'paint',0xc4ae62,a,e,d,d+.067,.226)
    for(let x=a+.34;x<e-.32;x+=1.89)
      pinta(ciclo,'paint',0xc5a961,x,x+.87,.57,.64,.227)
  }
  for(let x=166.19;x<173.43;x+=.57)
    pinta(ciclo,'paint',0xe6e2d7,x,x+.34,-.66,.65,.230)
  const titulares=['AQUÍ PODRÁS VIVIR LA MODA','AQUÍ PODRÁS TRABAJAR','AQUÍ PODRÁS CELEBRAR','AQUÍ PODRÁS VIVIR']
  for(let i=0;i<titulares.length;i++){
    const a=148.02+i*7.83,e=a+7.55,c=i%2?0x78637b:0x506781,clave='LonaOccidenteP35Calle85'+i
    const Z=x=>825.38+.036*(x-189.0)
    const v=[[e,.35,Z(e)],[e,2.03,Z(e)],[a,2.03,Z(a)],[a,.35,Z(a)]]
    b.face('solid',v,c)
    if(mats&&!mats[clave]&&typeof document!=='undefined'){
      const c=document.createElement('canvas');c.width=1024;c.height=258
      const g=c.getContext('2d')
      g.fillStyle=i%2?'#78637b':'#506781';g.fillRect(0,0,1024,258)
      g.fillStyle=i%2?'#998298':'#637c97';g.fillRect(750,0,274,258)
      g.fillStyle=i%2?'#c2a69e':'#b2b9c2'
      for(let j=0;j<2;j++){
        const x=820+j*117,y=76+j*13
        g.beginPath();g.arc(x,y,26,0,2*Math.PI);g.fill()
        g.beginPath();g.ellipse(x,y+113,39,79,j*.27-.16,0,2*Math.PI);g.fill()
      }
      g.fillStyle='#eee8df';g.textAlign='left';g.textBaseline='middle';g.font='650 63px Arial, sans-serif'
      g.fillText(titulares[i],49,131,663)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    if(mats?.[clave])b.face(clave,v.map(([x,y,z])=>[x,y,z+.069]),0xffffff,[1,0,1,1,0,1,0,0])
  }
  const x=149.91,Z=847.82
  b.rod('solid',0x786b57,[x,.21,Z],[x+.22,5.91,Z],.168,.091,9)
  for(let i=0;i<(n===2?9:6);i++){
    const a=i*2.39996,u=Math.cos(a),v=Math.sin(a),M=[x+.22+u*1.16,6.37,Z+v*1.16]
    b.rod('solid',0x6f7b52,[x+.22,5.91,Z],M,.144,.091,7)
    b.rod('solid',0x68784f,M,[x+.22+u*1.86,5.34,Z+v*1.86],.092,.017,7)
  }
  const m=materialFrenteP35Calle85(T,mats,'Notaria42P35Calle85')
  if(m)b.face(m,[[128.08,2.61,849.71],[128.08,3.21,849.71],[134.82,3.21,849.97],[134.82,2.61,849.97]],
    0xffffff,[1,0,1,1,0,1,0,0])
}

function frenteMilhojaP36Calle85(b,n,altura,T,mats){
  const base=altura(131.81,850.0)
  const P=(x,y,d=0)=>{
    const z=849.6+.0396*(x-122.2)+d
    return [x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.15)),z]
  }
  const paño=(m,c,a,e,y,h,d)=>b.face(m,[P(a,y,d),P(a,h,d),P(e,h,d),P(e,y,d)],c,
    [1,0,1,1,0,1,0,0])
  for(const x of [122.68,126.33,130.06,134.19,138.02,141.38]){
    const base=[P(x-.15,3.36,-.01),P(x+.15,3.36,-.01),P(x+.15,3.36,-.37),P(x-.15,3.36,-.37)]
    const cima=[P(x+.23,22.11,.02),P(x+.61,22.11,.02),P(x+.61,22.11,-.45),P(x+.23,22.11,-.45)]
    for(let j=0;j<4;j++)
      b.face('cement',[base[(j+1)%4],cima[(j+1)%4],cima[j],base[j]],0xb1ad9f)
    b.face('cement',cima,0xa6a397)
  }
  paño('solid',0x3c6685,130.74,132.11,3.28,3.66,-.305)
  paño('solid',0x353934,134.15,134.86,2.72,4.16,-.37)
  paño('solid',0xe9e8df,134.25,134.76,3.11,3.35,-.386)
  paño('solid',0x343833,135.12,141.62,2.38,3.16,-.33)
  if(mats&&typeof document!=='undefined'){
    const clave='LaMejorMilhojaP36Calle85'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=1024;c.height=208
      const g=c.getContext('2d')
      g.fillStyle='#272e29';g.fillRect(0,0,1024,208)
      g.textAlign='center';g.textBaseline='middle'
      g.font='900 112px Arial, sans-serif'
      g.strokeStyle='#f1e4c9';g.lineWidth=6;g.strokeText('LA MEJOR MILHOJA',512,107,945)
      g.fillStyle='#c95d39';g.fillText('LA MEJOR MILHOJA',512,107,945)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    paño(clave,0xffffff,135.24,141.52,2.48,3.08,-.351)
  }
  for(const [x,c] of [[124.25,0xdfded3],[125.45,0x414540],[136.82,0xe8e3d6],[138.28,0x4a4942]]){
    const v=[P(x-.21,4.04,-.09),P(x-.109,4.72,-.09),P(x-.15,5.11,-.09),P(x+.15,5.11,-.09),
      P(x+.109,4.72,-.09),P(x+.21,4.04,-.09)]
    b.face('solid',[v[0],v[1],v[4],v[5]],c)
    b.face('solid',[v[1],v[2],v[3],v[4]],c)
    b.rod('solid',0xc1bdaf,P(x,5.14,-.092),P(x,5.33,-.092),.086,.074,8)
  }
  for(let k=0;k<4;k++)
    b.box('cement',0xafac9f,140.28,.303+k*.133,848.47+k*.29,2.24,.151,.33,.041)
  for(const x of [139.05,141.54]){
    b.rod('steel',0x767d72,[x,.23,848.48],[x,1.15,848.48],.033,.030,8)
    b.rod('steel',0x767d72,[x,.67,849.55],[x,1.51,849.55],.033,.030,8)
    b.rod('steel',0x8a8d82,[x,1.15,848.48],[x,1.51,849.55],.032,.030,8)
  }
  b.box('cement',0xa69680,141.95,.65,848.91,.83,.87,.23,.04)
  for(let j=0;j<16;j++){
    const x=141.59+(j%5)*.142,y=.26+Math.floor(j/5)*.19
    b.rod('cement',j%2?0x897b6a:0xb4a99a,[x,y,848.782],[x,y+.078,848.782],.047,.034,6)
  }
  for(const [a,e] of [[123.12,125.56],[126.67,128.17]]){
    const v=[P(a,2.74,-.035),P(a,2.48,-.68),P(e,2.48,-.68),P(e,2.74,-.035)]
    b.face('solid',v,0x4b6684)
    b.face('solid',[...v].reverse(),0x455e76)
  }
  for(const x of [129.16,129.67]){
    b.rod('steel',0x787f79,[x,.43,844.16],[x,.87,844.16],.173,.17,14)
    b.rod('solid',0x676e67,[x,.86,844.16],[x,.91,844.16],.189,.187,14)
  }
  b.rod('steel',0x686e67,[129.41,.19,844.16],[129.41,.68,844.16],.039,.037,8)
}

function cruceMilhojaP36Calle85(b,n,T,mats){
  const z=x=>832.09+.028*(x-127.47)
  const clavePiso='AdoquinGrisMilhoja85'
  if(mats&&!mats[clavePiso]&&typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=512;c.height=512
    const g=c.getContext('2d'),tonos=['#a2a3a2','#a8a9a7','#989b99','#aeafad']
    g.fillStyle='#777a79';g.fillRect(0,0,512,512)
    for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
      g.fillStyle=tonos[((i+1)*7+j*13)%tonos.length]
      g.fillRect(i*64+(j%2)*32+1,j*32+1,62,30)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.wrapT=T.RepeatWrapping;map.anisotropy=4
    mats[clavePiso]=new T.MeshStandardMaterial({map,roughness:.94})
  }
  for(const [a,e] of [[113.65,125.24],[125.24,141.40]]){
    const p=(x,y,d)=>[x,y,z(x)+d]
    for(const [d,D] of [[-5.48,-.41],[.41,5.48]])
      b.face(mats?.[clavePiso]?clavePiso:'paving',[p(a,.195,d),p(a,.195,D),p(e,.195,D),p(e,.195,d)],0xffffff,
        [a/2.9,d/2.9,a/2.9,D/2.9,e/2.9,D/2.9,e/2.9,d/2.9])
    for(const d of [-.17,.13])
      b.face('paint',[p(a,.217,d),p(a,.217,d+.073),p(e,.217,d+.073),p(e,.217,d)],0xc8ad60)
    b.face('paint',[p(a,.215,5.58),p(a,.215,5.64),p(e,.215,5.64),p(e,.215,5.58)],0xc5ac5d)
    for(let x=a+.96;x<e-.44;x+=2.54){
      b.box('solid',0x4e5047,...p(x,.251,5.68),.64,.087,.23,.027)
      for(const d of [-.20,.20])b.box('solid',0xc6a952,...p(x+d,.302,5.68),.092,.03,.235,.027)
    }
  }
  for(let k=0;k<4;k++)
    b.box('clay',0xac7d65,118.8,.25+k*.11,843.32+k*.32,6.66,.133,.38,.031)
  for(const [x,Z] of [[117.00,845.85],[122.18,846.37]]){
    b.rod('steel',0x676a5f,[x,.23,Z],[x,1.98,Z],.028,.027,7)
    const cima=[x,2.27,Z]
    for(let j=0;j<8;j++){
      const Q=k=>[x+.88*Math.cos(k*.785398),1.98,Z+.88*Math.sin(k*.785398)]
      b.face('solid',[cima,Q(j),Q(j+1)],j%2?0xa74c4f:0xb46062)
      b.face('solid',[cima,Q(j+1),Q(j)],j%2?0xa74c4f:0xb46062)
    }
  }
  b.rod('cement',0xa4a59b,[132.27,.21,842.14],[132.27,5.32,842.14],.078,.052,8)
  for(const [y,c] of [[1.59,0xa99480],[1.83,0x7e9384]])
    b.box('solid',c,132.27,y,842.08,.13,.20,.016)
  const x=114.94,Z=841.93
  b.rod('steel',0xc3c6b9,[x,.22,Z],[x,2.36,Z],.031,.028,8)
  const h=2.12,r=.217,v=Array.from({length:8},(_,j)=>{
    const a=(j+.5)*Math.PI/4
    return [x+r*Math.cos(a),h+r*Math.sin(a),Z-.036]
  })
  for(let j=1;j<7;j++){
    const tri=[v[0],v[j],v[j+1]]
    b.face('solid',tri,0xae4940)
    b.face('solid',[...tri].reverse(),0xae4940)
  }
  if(mats&&typeof document!=='undefined'){
    const clave='PareMilhojaP36Calle85'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=256;c.height=160
      const g=c.getContext('2d')
      g.fillStyle='#f2eee1';g.textAlign='center';g.textBaseline='middle';g.font='800 102px Arial'
      g.fillText('PARE',128,82,246)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
    }
    b.face(clave,[[x-.15,h-.10,Z-.040],[x-.15,h+.10,Z-.040],[x+.15,h+.10,Z-.040],[x+.15,h-.10,Z-.040]],
      0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function láminaObraP36Calle85(b,n){
  const Z=x=>825.78+.036*(x-146.6)
  for(let a=111.17;a<147.8;a+=4.11){
    const e=Math.min(a+4.08,147.8)
    b.face('paving',[[a,.249,Z(a)+.08],[a,.249,Z(a)+.98],[e,.249,Z(e)+.98],[e,.249,Z(e)+.08]],
      0xb8b8b1,[a*.36,0,a*.36,.36,e*.36,.36,e*.36,0])
    b.box('cement',0xa7aba1,(a+e)*.5,.145,Z((a+e)*.5)+.99,e-a,.17,.095,-.036)
    for(const [y,h,c] of [[.24,.55,0xc9a14d],[.55,2.28,0xe7e7dd]]){
      const v=[[e,y,Z(e)],[e,h,Z(e)],[a,h,Z(a)],[a,y,Z(a)]]
      b.face('solid',v,c)
      b.face('solid',[...v].reverse(),c)
    }
    if(n===2)b.rod('steel',0xc0c4b6,[a,.20,Z(a)+.012],[a,2.29,Z(a)+.012],.019,.019,7)
  }
  for(const x of [116.82,141.64]){
    const z=Z(x)+.32
    b.rod('cement',0xa1a399,[x,.23,z],[x,7.03,z],.097,.061,9)
    b.rod('steel',0x727972,[x,6.98,z],[x-.19,7.10,z+1.32],.043,.028,7)
    b.box('solid',0xa4a9a2,x-.18,7.07,z+1.31,.25,.11,.37)
  }
  for(const y of [6.13,6.58]){
    const mitad=(116.82+141.64)*.5
    b.rod('steel',0x575f58,[116.82,y,Z(116.82)+.32],[mitad,y-.23,Z(mitad)+.32],.012,.012,6)
    b.rod('steel',0x575f58,[mitad,y-.23,Z(mitad)+.32],[141.64,y,Z(141.64)+.32],.012,.012,6)
  }
  b.rod('steel',0x646b65,[128.52,.24,Z(128.52)+.72],[128.52,.79,Z(128.52)+.72],.188,.174,13)

}

function comercioMacPolloP39Calle85(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='MacPolloCountryP39Calle85'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#2d3130';g.fillRect(0,0,1024,256)
    g.fillStyle='#f7f2e6';g.textAlign='center';g.textBaseline='middle'
    g.font='800 158px Arial, sans-serif';g.fillText('Mac Pollo',512,137,952)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function placasDieciséisP40Calle85(T,mats,portería){
  if(!mats||typeof document==='undefined')return null
  const clave=portería?'PortalDieciseisP40Calle85':'ElectromeroP40Calle85'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=768;c.height=168
  const g=c.getContext('2d')
  g.fillStyle=portería?'#686c68':'#284440';g.fillRect(0,0,768,168)
  g.fillStyle='#f4f5ee';g.textBaseline='middle';g.textAlign='center'
  g.font=portería?'600 119px Arial, sans-serif':'600 99px Arial, sans-serif'
  g.fillText(portería?'16-28':'Electromero',384,85,portería?598:711)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function plantaBajaDieciséisP40Calle85(b,f,signo,n,T,mats){
  const l=f.largo,corto=l<6
  f.pieza('solid',0xa3a7a4,.04,2.92,l-.08,.34,.026,.51)
  for(const a of [.09,l-.39])
    f.pieza('solid',0xa3a7a4,a,.19,.30,2.78,.047,.34)
  f.paño('steel',0x444945,.09,.29,l-.18,2.57,.049)
  if(corto){
    f.paño('glass',0x5c7474,.19,.36,l-.38,2.38,.086)
  }else{
    const a=l*.39,e=l*.65
    f.paño('glass',0x4e5b58,a,.33,e-a,2.34,.087)
    for(const [u,v] of [[.16,a-.14],[e+.14,l-.18]]){
      f.paño('solid',0x665347,u,.36,v-u,2.27,.109)
      for(let y=.45;y<2.61;y+=n===2?.095:.16)
        f.paño('steel',0x756253,u,y,v-u,.021,.124)
    }
    for(const u of [a-.16,e])f.pieza('cement',0xaeb0a6,u,.24,.145,2.54,.057,.18)
  }
  const mat=placasDieciséisP40Calle85(T,mats,!corto)
  if(!mat)return
  const a=l*(corto?.082:.43),e=l*(corto?.93:.61)
  const y=corto?2.42:2.77,h=corto?2.99:3.23,d=.577
  const v=[f.punto(a,y,d),f.punto(a,h,d),f.punto(e,h,d),f.punto(e,y,d)]
  b.face(mat,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
}

function frenteDieciséisP39Calle85(b,[id,,,ring],n,altura,T,mats){
  const torre=id===959728085,casa=id===1959317113,pisos=torre?9:casa?2:4,paso=torre?3.06:3.04,H=pisos*paso+.23
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/paso))
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const tono=torre?0xb27758:casa?0xecebe3:0xe8e5d9,m='solid'
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.09)continue
    f.paño(m,tono,0,-.27,l,H+.27)
    if(torre)for(let y=.14;y<H;y+=n===2?.226:.452)
      f.paño('solid',0xb8957d,.016,y,l-.032,.014,.013)
    if(l<2.17)continue
    for(let k=0;k<pisos;k++){
      const y=.48+k*paso
      if(torre&&k===0&&f.frenteZ>.83){
        plantaBajaDieciséisP40Calle85(b,f,signo,n,T,mats)
      }else if(torre&&k>0&&(f.frenteZ>.58||f.frenteX>.58)){
        const a=l*(k>=7?.35:.23),e=l*(k>=7?.83:.94)
        f.paño('glass',0x52656f,a,y,e-a,2.34,.063)
        f.pieza('solid',0xa4a8a6,a-.039,y+2.31,e-a+.057,.31,.025,.294)
        for(let u=a+.21;u<e-.06;u+=n===2?.81:1.43)
          f.paño('steel',0x5b5d5a,u,y,.027,2.34,.105)
        for(let u=.28;u<a-.90;u+=2.08){
          f.pieza('steel',0x545853,u-.067,y+.195,1.01,1.64,.022,.115)
          f.paño('solid',0x38474f,u,y+.26,.88,1.50,.144)
          f.paño('steel',0x62707a,u,y+1.68,.88,.045,.151)
        }
      }else if(!torre&&k===0&&(f.frenteZ>.68||f.frenteX>.72)){
        f.paño('steel',0x49514e,.07,.31,l-.14,2.58,.061)
        f.paño('glass',0x546a69,.12,.40,l-.24,2.39,.092)
        if(casa&&f.frenteZ>.72&&l>7){
          f.pieza('solid',0xbe784e,.09,2.86,l-.18,.23,.017,.49)
          const a=l*.28
          b.rod('solid',0xd5ad48,f.punto(a,2.92,.535),f.punto(a,2.92,.593),.35,.35,22)
        }else if(!casa){
          f.pieza('solid',0x626d4f,.09,2.86,l-.18,.23,.017,.61)
          f.paño('solid',0x879274,.10,2.87,l-.20,.055,.638)
        }
        for(let u=.69;u<l-.16;u+=n===2?1.07:1.73)
          f.paño('steel',0x777973,u,.39,.032,2.41,.114)
      }else{
        const N=Math.max(1,Math.round(l/3.12)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.33,e=(j+1)*w-.31
          if(e-a<.37)continue
          f.paño('steel',0x555c56,a-.035,y-.039,e-a+.07,1.69,.039)
          f.paño('solid',torre?0x38474f:0x475653,a,y,e-a,1.59,.066)
          f.paño('steel',0x6e7a79,a,y+1.49,e-a,.052,.081)
        }
      }
    }
    f.paño(m,tono,.02,H-.21,l-.04,.28,.081)
    if(torre)f.pieza('cement',0xbfc0b9,l*.10,H-.05,l*.80,.29,.034,.19)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],H+relieve(...ring[i],H),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9a9a8e)
  }
  if(torre){
    const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
    b.box('solid',tono,...P(-2.46,H+.76,798.94),7.08,1.49,5.67,.023)
    b.box('solid',tono,...P(-2.46,H+1.81,798.94),4.18,.66,4.07,.023)
    for(const x of [-5.14,.18]){
      b.rod('steel',0x747973,P(x,H,800.63),P(x,H+3.69,800.63),.049,.028,8)
      b.rod('steel',0x747973,P(x-.76,H+2.86,800.63),P(x+.69,H+2.86,800.63),.025,.025,7)
    }
  }
}

function edificiosCarreraQuinceP37Calle85(b,[id,pisos,,ring],n,altura,T,mats){
  const azul=id===27779405,esquina=id===1108869473,ladrillo=id===1246535126,bajo=id===103405909
  const niveles=azul?3:ladrillo?5:pisos,paso=azul?3.42:3.02,H=niveles*paso+.17
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.16))
  const tono=azul?0xf5f1e8:ladrillo?0xd09a7d:esquina?0xddd4bf:0xd0c8bb
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.08)continue
    f.paño(ladrillo?'clay':'cement',tono,0,-.30,l,H+.30)
    if(l<2.83)continue
    const calle=f.frenteZ>.60
    if(azul&&calle){
      const azulMarco=0x426c9a
      f.pieza('solid',azulMarco,.075,.21,.61,H-.16,.03,.19)
      f.pieza('solid',azulMarco,l-.69,.21,.61,H-.16,.03,.19)
      f.pieza('solid',azulMarco,.075,H-.64,l-.15,.76,.03,.20)
      f.paño('solid',0x373f43,l*.14,.13,l*.48,3.43,.113)
      f.pieza('cement',0xdfded6,l*.10,.12,.30,3.49,.061,.116)
      f.pieza('cement',0xdfded6,l*.64,.12,.30,3.49,.061,.116)
      f.paño('steel',0x777e79,l*.67,.33,l*.22,2.36,.097)
      f.paño('solid',0xadaca1,l*.68,.40,l*.20,2.14,.116)
      for(const y of [4.03,7.34]){
        f.paño('steel',0x52646c,.82,y,l-1.64,1.77,.086)
        f.paño('glass',0x879297,.88,y+.066,l-1.76,1.58,.114)
        for(let a=1.4;a<l-1;a+=n===2?.84:1.68)
          f.paño('steel',0x7c888b,a,y+.07,.045,1.60,.133)
      }
      f.paño('solid',0xf0ede0,l*.72,5.69,l*.17,.57,.145)
      f.paño('solid',0x9b4d43,l*.731,6.02,l*.145,.08,.151)
      f.paño('solid',0x585752,l*.739,5.83,l*.117,.039,.151)
      continue
    }
    const N=Math.max(1,Math.round(l/3.28)),w=l/N
    for(let k=0;k<niveles;k++){
      const y=.49+k*paso
      if(ladrillo){
        if(k===0&&calle){
          f.paño('steel',0x373e3b,l*.13,.16,l*.66,2.51,.109)
          if(n===2)for(let h=.27;h<2.59;h+=.105)
            f.paño('steel',0x5a615d,l*.144,h,l*.635,.018,.132)
          f.paño('glass',0x5c6d6d,l*.785,.29,l*.134,2.35,.109)
        }else{
          for(let j=0;j<N;j++){
            const a=j*w+w*.22
            f.paño('cement',0xbdb9ae,a,y,w*.56,1.63,.061)
            f.paño('glass',0x526769,a+.108,y+.10,w*.56-.216,1.40,.098)
          }
        }
        f.paño('cement',0xc1c3bc,.047,y-.35,l-.094,.28,.092)
        continue
      }
      if(bajo&&k===0&&calle){
        f.paño('glass',0x51635b,.22,.34,l-.44,2.07,.053)
        f.pieza('solid',0x546e4a,.15,2.48,l-.30,.22,.034,.58)
        f.paño('solid',0x42553e,.15,2.38,l-.30,.16,.616)
        continue
      }
      for(let j=0;j<N;j++){
        const jambas=k===0?.19:esquina?.38:.56
        const a=j*w+jambas,e=(j+1)*w-jambas
        if(e-a<.35)continue
        f.paño('steel',0x515b59,a,y,e-a,1.91,.047)
        f.paño('glass',k===0?0x5a6667:0x6b7b7c,a+.054,y+.058,e-a-.108,1.73,.066)
        if(n===2)f.paño('steel',0x737d78,(a+e)*.5-.023,y+.061,.046,1.78,.088)
      }
      if(k>0&&esquina&&(calle||f.frenteX>.72)){
        f.paño('cement',0xe4ddcd,.035,y-.28,l-.07,.29,.055)
        for(let j=0;j<N;j++){
          const a=j*w+.25,borde=w-.50
          if(borde<.80)continue
          f.pieza('cement',tono,a,y-.28,borde,.195,.012,.69)
          f.paño('steel',0x606965,a+.027,y+.53,borde-.054,.047,.717)
          for(let d=a+.10;d<a+borde-.07;d+=n===2?.14:.27)
            f.paño('steel',0x606965,d,y-.06,.023,.60,.717)
        }
      }else if(k===0&&esquina&&f.frenteZ>.60){
        f.pieza('solid',0x924e4b,.07,2.67,l-.14,.18,.017,.48)
        f.paño('solid',0xd6b3a3,.07,2.69,l-.14,.025,.503)
      }
    }
    if(azul&&f.frenteX<-.88&&l>13){
      f.pieza('steel',0x3c413e,l*.36,2.57,l*.49,.65,.028,.32)
      f.paño('glass',0x4e6563,l*.38,.29,l*.44,2.21,.137)
      const mat=comercioMacPolloP39Calle85(T,mats),a=l*.38,e=l*.83
      if(mat){
        const v=[f.punto(a,2.63,.372),f.punto(a,3.16,.372),f.punto(e,3.16,.372),f.punto(e,2.63,.372)]
        b.face(mat,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
      }
    }
    if(azul&&(f.frenteX<-.85||f.frenteZ>.75))
      f.pieza('steel',0x626b65,.04,H-.18,l-.08,.24,.022,.47)
    f.paño(azul?'solid':ladrillo?'clay':'cement',azul?0x446b8f:tono,.016,H-.26,l-.032,.33,.09)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],H+relieve(...ring[i],H),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x94978f)
  }
  if(azul){
    const P=(x,y,z)=>[x,y+relieve(x,z,y),z],x=47.77,z=797.73
    b.box('cement',0xd5cdbb,...P(x,H+1.23,z),8.65,2.45,11.94,-.034)
    b.box('steel',0x494f4b,...P(x,H+2.53,z),10.02,.20,13.38,-.034)
    b.box('glass',0x526465,...P(x-4.36,H+1.12,z),.17,1.87,11.37,-.034)
    b.box('glass',0x7f938b,...P(x-.61,H+.49,z+8.47),10.80,.83,.098,-.034)
    for(const a of [-3.59,0,3.63])
      b.box('steel',0x66716b,...P(x+a,H+.48,z+8.48),.036,.98,.046,-.034)
    for(const a of [43.43,45.36])
      b.box('cement',0xa9a393,a,.42,810.81,1.18,.45,.43,-.021)
  }
  if(esquina){
    for(const x of [82.91,86.12,89.52])
      b.rod('steel',0x676d66,[x,H+relieve(x,805.36,H),805.36],[x,H+.92+relieve(x,805.36,H),805.36],.024,.024,7)
    b.rod('steel',0x686f6a,[82.91,H+.88+relieve(82.91,805.36,H),805.36],
      [89.52,H+.88+relieve(89.52,805.36,H),805.36],.030,.030,7)
    b.rod('steel',0x666e69,[85.92,H+relieve(85.92,799,H),799],[85.92,H+2.24+relieve(85.92,799,H),799],.041,.026,8)
  }
}

function refugioQuinceP37Calle85(b,n){
  const p=(x,y,z)=>[x,y,z]
  const tri=[p(95.59,.207,817.88),p(99.48,.207,815.06),p(98.96,.207,818.82)]
  b.face('paving',tri,0xa9aaa3,[0,0,.8,0,.8,1.3])
  const par=[tri[0],tri[1],tri[2],tri[0]]
  for(let i=0;i<3;i++){
    const [x,y,z]=par[i],[X,Y,Z]=par[i+1]
    b.rod('cement',0xa4a59f,[x,.125,z],[X,.125,Z],.077,.077,7)
  }
  for(const x of [99.73,101.16]){
    const z=815.34-.12*(x-99.73)
    b.rod('steel',0x736f60,p(x,.20,z),p(x,.78,z),.055,.052,8)
    b.rod('solid',0xb79e5c,p(x,.56,z),p(x,.65,z),.057,.055,8)
  }
  for(const [x,z] of [[98.12,817.12],[108.92,839.12]]){
    b.rod('steel',0x787f7a,p(x,.20,z),p(x,7.72,z),.076,.052,9)
    b.rod('solid',0x313833,p(x,.25,z),p(x,.54,z),.082,.080,8)
    for(const d of [-1,1]){
      b.rod('steel',0x767e78,p(x,7.66,z),p(x+d*1.26,7.79,z+.16),.043,.034,8)
      b.box('steel',0x979d98,x+d*1.26,7.76,z+.16,.39,.10,.22)
    }
  }
  const F=(a,y,d)=>p(30.1+.99927*a+.03831*d,y,855.9-.03831*a+.99927*d)
  for(const a of [7.4,22.1,36.8]){
    const e=a+12.10,d=4.90,h=8.78,base=7.94,grosor=.08
    for(const [A,B] of [[F(a,base,d),F(a,h,d+2.48)],[F(a,h,d+2.48),F(a,base,d+4.96)]]){
      const C=[B[0]+.99927*(e-a),B[1],B[2]-.03831*(e-a)]
      const D=[A[0]+.99927*(e-a),A[1],A[2]-.03831*(e-a)]
      b.face('steel',[A,B,C,D],0x54734a)
      b.face('steel',[D,C,B,A],0x54734a)
      b.rod('steel',0x3b5638,[A[0],A[1]-grosor,A[2]],[D[0],D[1]-grosor,D[2]],.065,.065,7)
    }
  }
  for(const a of [15.02,17.14,19.26,21.38]){
    const q=(x,y)=>F(a+x,y,-2.61)
    const A=q(-.36,.25),B=q(-.31,.91),C=q(.31,.91),D=q(.36,.25)
    for(const [P,Q] of [[A,B],[B,C],[C,D]])b.rod('steel',0x656f66,P,Q,.035,.034,8)
  }
  for(let j=0;j<4;j++){
    const x=108.95+j*4.83,z=808.83+.052*j
    b.box('cement',0xab9a81,x,.385,z,1.92,.59,.56,-.018)
    b.box('clay',0xaa775b,x,.718,z,1.84,.08,.54,-.018)
  }
  for(const [z,Z,c] of [[802.74,806.58,0x778298],[806.68,810.51,0x85687e],[810.61,814.44,0x76908b]]){
    const x=t=>111.57+.041*(t-809)
    b.face('solid',[p(x(z),.38,z),p(x(z),2.12,z),p(x(Z),2.12,Z),p(x(Z),.38,Z)],c)
    b.rod('steel',0x707c74,p(x(z),.22,z),p(x(z),2.28,z),.026,.025,8)
  }
  for(const [a,e,d,D] of [[89.87,98.07,824.85,828.38],[107.71,114.65,834.13,837.09]]){
    b.face('paint',[p(a,.106,d),p(a,.106,D),p(e,.106,D),p(e,.106,d)],0x895b56)
  }
}

function marcaAlmiranteColon85(T,mats){
  if(!mats||typeof document==='undefined')return
  const clave='CentroMedicoAlmiranteColon85'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=768;c.height=320
  const g=c.getContext('2d')
  g.strokeStyle='#312c29'
  g.lineWidth=13
  g.lineJoin='round'
  g.lineCap='round'
  g.beginPath()
  g.moveTo(111,260);g.lineTo(281,51);g.lineTo(420,260)
  g.moveTo(167,196);g.lineTo(363,196)
  g.moveTo(651,93);g.bezierCurveTo(562,14,408,51,404,152)
  g.bezierCurveTo(398,251,551,289,643,222)
  g.stroke()
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.40})
  return clave
}

function almiranteColonCountry85(b,[,,,ring],n,altura,T,mats){
  const color=0xb67c5d,paso=3.34,pisos=7,H=pisos*paso+.34
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/paso))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,signo),l=f.largo
    if(l<.08)continue
    const principal=f.frenteZ<-.83&&l>32
    f.paño('solid',color,0,principal?3.12:-.31,l,principal?H-3.09:H+.34)
    if(principal)f.paño('solid',color,0,-.27,l,3.41,-.94)
    if(l<3.2)continue
    for(let y=principal?3.21:.21;y<H-.12;y+=n===2?.25:.51)f.paño('solid',0xc4a18e,.018,y,l-.036,.018,.017)
    const bahías=Math.max(1,Math.round(l/3.21)),w=l/bahías
    for(let j=0;j<bahías;j++){
      const a=j*w+.34,e=(j+1)*w-.41
      f.pieza('solid',color,j*w+.083,0,.40,H,.018,.32)
      for(let k=0;k<pisos;k++){
        const y=k*paso+.38
        if(principal&&k===pisos-1&&j>=Math.floor(bahías*.63)&&j<Math.floor(bahías*.83))continue
        const d=principal&&k===0?-.90:0
        f.paño('steel',0x777b75,a,y,e-a,2.49,d+.045)
        f.paño('glass',0x4a5a5c,a+.077,y+.076,e-a-.154,2.31,d+.071)
        if(n===2)f.paño('steel',0x696c65,(a+e)*.5-.021,y+.08,.042,2.29,d+.095)
      }
    }
    f.pieza('solid',color,.028,H-.34,l-.056,.39,.01,.24)
    if(principal){
      const a=l*.621,e=l*.841,Y=H-2.47,J=H+.50,m=marcaAlmiranteColon85(T,mats)
      if(m){
        const v=[f.punto(a,Y,.282),f.punto(a,J,.282),f.punto(e,J,.282),f.punto(e,Y,.282)]
        b.face(m,signo>0?v:v.reverse(),0xffffff,signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],H+relieve(...ring[i],H),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xaaab9d)
  }
}

function mobiliarioCountryP38Calle85(b){
  for(const x of [49.47,51.74]){
    const z=810.03-.044*(x-50.6)
    b.rod('steel',0x3b423c,[x,.15,z],[x,.87,z],.073,.068,9)
    b.rod('solid',0xa49d76,[x,.73,z],[x,.79,z],.076,.076,9)
  }
  const x=61.61,z=830.82
  b.rod('steel',0x777c77,[x,.19,z],[x,7.16,z],.077,.048,9)
  for(const d of [-1,1]){
    b.rod('steel',0x777e77,[x,7.10,z],[x,7.31,z+d*1.13],.037,.027,8)
    b.box('steel',0xa4a69d,x,7.275,z+d*1.12,.23,.075,.42,0)
  }
  for(const x of [55.83,65.06]){
    // Las bancas quedan en el atrio, fuera del vado y la calzada.
    const z=851.61-.038*(x-55.83)
    b.box('cement',0xaaa89b,x,.32,z,1.81,.33,.49,-.038)
    b.box('steel',0x626960,x,.524,z,1.84,.088,.52,-.038)
  }
}

function patioAlmiranteColonP39Calle85(b){
  const p=(x,y,z)=>[x,y,z]
  for(const [z,y] of [[877.35,.191],[878.40,.328],[879.45,.464]]){
    b.face('paving',[p(-20.4,y,z),p(-20.4,y,z+1.12),p(12.8,y,z+1.12),p(12.8,y,z)],0x9d715a,
      [0,0,0,1,9,1,9,0])
    if(y>.2)b.box('clay',0xb97d5e,-3.80,y-.068,z,33.2,.136,.14,-.008)
  }
  for(const [x,z] of [[-12.8,881.28],[4.0,880.92]]){
    for(const a of [-1.35,1.35])for(const d of [-1.03,1.03])
      b.rod('steel',0x777d75,p(x+a,.43,z+d),p(x+a,2.63,z+d),.032,.031,7)
    const techo=[p(x-1.48,2.59,z-1.16),p(x+1.48,2.59,z-1.16),p(x+1.48,2.59,z+1.16),p(x-1.48,2.59,z+1.16)]
    const ápice=p(x,3.28,z)
    for(let j=0;j<4;j++){
      const panel=[techo[j],ápice,techo[(j+1)%4]]
      b.face('solid',panel,0xebebe3)
      b.face('solid',panel.slice().reverse(),0xebebe3)
    }
  }
}

function ambosBordesDieciséisP40Calle85(b,n){
  for(const x of [-18.65,-15.73,-12.81,-8.29,-4.48,1.34]){
    const z=817.38-.028*x
    b.rod('steel',0x565b57,[x,.22,z],[x,.79,z],.056,.051,n===2?10:7)
  }
  for(const [a,e] of [[-18.44,-15.16],[-7.77,-4.10],[.67,3.32]]){
    const z=817.57,x=(a+e)*.5
    b.box('solid',0xc3a04c,x,.111,z,e-a,.074,.093,-.03)
  }
  b.box('solid',0x454945,-19.10,.60,814.97,.82,.74,.63,.026)
  b.box('solid',0x555953,-19.10,.98,814.97,.87,.11,.68,.026)
  for(const x of [-19.2,-16.85,-14.50,-12.15]){
    const z=850.65-.036*x
    b.rod('solid',0xa78d4a,[x,.27,z],[x,.85,z],.063,.053,8)
  }
}

function rótuloPanturismoP41Calle85(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='PanturismoFcmP41Calle85'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=250
  const g=c.getContext('2d')
  g.fillStyle='#eceee9';g.fillRect(0,0,1024,250)
  g.fillStyle='#234c74';g.textAlign='center';g.textBaseline='middle'
  g.font='italic 800 194px Arial, sans-serif';g.fillText('FCM',512,127,903)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function arquitecturaDieciséisAP41Calle85(b,[id,,,ring],n,altura,T,mats){
  const fcm=id===1456521900,sur=id===87372613,crema=id===823029211,ladrillo=id===1024388269
  const esquinero=id===1602854379,arcilla=fcm||ladrillo,paso=3.14,pisos=fcm?5:sur||ladrillo?7:4
  const blanco=crema?0xd9cbb4:0xe5e2d7,terracota=0xb77e63,destello=0x677a7a,alto=pisos*paso+.23
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  const centro=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const insets=sur?[[1,1,0,3],[.85,.78,3,5],[.77,.64,5,pisos]]:fcm?[[1,1,0,4],[.78,.76,4,pisos]]:[[1,1,0,pisos]]
  for(const [u,v,primero,último] of insets){
    const planta=ring.map(([x,z])=>[centro[0]+(x-centro[0])*u,centro[1]+(z-centro[1])*v])
    const h=último*paso+.23
    for(let i=0;i<planta.length;i++){
      const f=fachada(b,planta[i],planta[(i+1)%planta.length],relieve,sentido),l=f.largo
      if(l<.084)continue
      const y0=primero?primero*paso:-.28,calle=sur||crema||ladrillo?f.frenteZ<-.78:f.frenteZ>.78
      f.paño('solid',arcilla?terracota:sur&&primero?0x858d87:blanco,0,y0,l,h-y0)
      if(arcilla)for(let y=y0+.245;y<h-.19;y+=n===2?.23:.46)
        f.paño('solid',0xbda087,.016,y,l-.032,.013,.013)
      if(l<2.14)continue
      for(let k=primero;k<último;k++){
        const y=.49+k*paso
        if(calle&&k===0){
          f.paño('steel',0x545e57,.084,.22,l-.17,2.61,.047)
          f.paño(esquinero?'solid':'glass',esquinero?0x4f6465:0x536864,.154,.33,l-.31,2.40,.080)
          for(let a=.62;a<l-.17;a+=n===2?.74:1.53)
            f.paño('steel',0x676e66,a,.33,.037,2.42,.105)
          if(sur)f.pieza('solid',0x984e49,.10,2.57,l-.20,.23,.028,.51)
        }else{
          const N=Math.max(1,Math.round(l/3.53)),w=l/N
          if(sur){
            f.paño('glass',destello,.103,y,l-.209,1.87,.059)
            for(let a=.58;a<l-.22;a+=n===2?1.12:2.24)
              f.paño('steel',0x727e76,a,y,.049,1.88,.088)
          }else for(let j=0;j<N;j++){
            const a=j*w+(esquinero?.46:.19),e=(j+1)*w-(esquinero?.46:.20)
            if(e-a<.32)continue
            f.paño('steel',0x4c5550,a-.041,y-.033,e-a+.082,1.75,.042)
            f.paño('glass',destello,a,y,e-a,1.67,.071)
          }
          if(calle)f.pieza(fcm?'solid':'cement',fcm?terracota:blanco,.07,y-.35,l-.14,.29,.021,k<3?.57:.33)
          if(calle&&!fcm&&k===1)
            for(let a=.12;a<l-.11;a+=n===2?.17:.29)f.paño('steel',0xd2d5cc,a,y-.061,.026,.61,.604)
        }
      }
      if(fcm&&calle&&primero===0&&l>6&&planta[i][0]<-58&&planta[i][1]>810.5){
        const mat=rótuloPanturismoP41Calle85(T,mats),a=l*.16,e=l*.82
        if(mat){
          const panel=[f.punto(a,2.83,.638),f.punto(a,3.62,.638),f.punto(e,3.62,.638),f.punto(e,2.83,.638)]
          b.face(mat,sentido>0?panel:panel.reverse(),0xffffff,sentido>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const w=tri.map(i=>[planta[i][0],h+relieve(...planta[i],h),planta[i][1]]),[a,c,e]=w
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))w.reverse()
      b.face('cement',w,0xa5a59d)
    }
  }
  const [x,z]=centro
  if(sur){
    for(const a of [-2.81,2.81])
      b.rod('steel',0x6b7670,[x+a,alto,z],[x+a,alto+1.92,z],.068,.061,8)
    b.rod('steel',0x6b7670,[x-2.88,alto+1.90,z],[x+2.88,alto+1.90,z],.077,.077,8)
    b.box('steel',0x8d9690,x,alto+.14+relieve(x,z,alto),z,7.08,.41,3.27,-.011)
  }else if(esquinero){
    b.box('solid',0x383b3d,x,alto+1.42+relieve(x,z,alto),z-.98,10.91,2.79,6.40,-.023)
    b.box('solid',0x34393a,x,alto+4.23+relieve(x,z,alto),z-1.38,9.50,2.79,5.57,-.023)
    for(const y of [alto+1.18,alto+3.99]){
      b.box('glass',0x526368,x,y+relieve(x,z,y),z+1.43,7.83,.70,.093,-.023)
    }
  }
}

function aceraDieciséisAP41Calle85(b,n,T,mats){
  for(const [x,z] of [[-58.77,816.3],[-50.09,815.9],[-42.40,815.81]]){
    b.rod('solid',0x434944,[x,.21,z],[x,.80,z],.065,.059,8)
    b.rod('steel',0x737970,[x,.65,z],[x,.718,z],.067,.067,8)
  }
  for(const x of [-50.88,-49.35])
    b.rod('steel',0x646d64,[x,.24,815.10],[x,.50,815.10],.039,.038,8)
  b.box('solid',0x957056,-50.11,.54,815.10,1.91,.074,.45,-.023)
  b.box('solid',0x957056,-50.11,.82,814.91,1.91,.148,.075,-.023)
  b.rod('steel',0x858d86,[-52.43,.22,815.73],[-52.43,.87,815.73],.189,.18,11)
  for(const [x,z] of [[-55.19,815.11],[-42.12,815.61]]){
    b.box('cement',0xa7a69b,x,.305,z,1.32,.16,.47,-.019)
    for(let a=-.52;a<.53;a+=n===2?.22:.41)
      b.rod('solid',0x969551,[x+a,.39,z],[x+a,.65,z],.132,.103,8)
  }
  b.box('steel',0x515b56,-47.31,1.39,815.30,.87,2.32,.17,-.011)
  b.box('solid',0xb27d72,-47.31,1.60,815.41,.69,1.43,.061,-.011)
  const q=(x,z)=>[x,.269,z+.021*(x+50)]
  b.face('paving',[q(-62.4,833.12),q(-62.4,835.72),q(-44.4,835.72),q(-44.4,833.12)],
    0xb2b3a6,[0,0,0,1.3,9,1.3,9,0])
  for(const [x,z] of [[-51.74,834.93],[-60.01,835.19]]){
    b.rod('steel',0x838982,[x,.22,z],[x,6.65,z],.069,.052,8)
    for(const d of [-1,1]){
      b.rod('steel',0x838982,[x,6.57,z],[x,6.70,z+1.09*d],.030,.028,7)
      b.box('steel',0x929890,x,6.66,z+1.15*d,.22,.091,.37,-.011)
    }
  }
  for(const [x,z] of [[-23.82,863.01],[-13.39,862.88]]){
    b.rod('steel',0x796f60,[x,.22,z],[x,2.34,z],.039,.037,8)
    for(let j=0;j<8;j++){
      const p=t=>[x+1.33*Math.cos(t),2.14,z+1.33*Math.sin(t)]
      const v=[[x,2.49,z],p((j+1)*Math.PI/4),p(j*Math.PI/4)]
      b.face('solid',v,0xb35452);b.face('solid',v.slice().reverse(),0xb35452)
    }
  }
  if(!mats||typeof document==='undefined')return
  const clave='BusZonaDieciseisAP41'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#eeeae2';g.textAlign='center';g.textBaseline='middle'
    g.font='800 142px Arial, sans-serif';g.fillText('BUS ZONA',256,128,490)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  }
  b.face(clave,[[-56.68,.134,822.31],[-56.68,.134,823.87],[-50.96,.134,823.87],[-50.96,.134,822.31]],
    0xffffff,[0,0,0,1,1,1,1,0])
}

function textoParcialP42Calle85(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='LetreroParcialP42Calle85'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=768;c.height=160
  const g=c.getContext('2d')
  g.fillStyle='#323937';g.fillRect(0,0,768,160)
  g.fillStyle='#f2f2eb';g.textAlign='right';g.textBaseline='middle';g.font='600 118px Arial, sans-serif'
  g.fillText('e-chicken',742,83,666)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function costadosP42Calle85(b,[id,,,ring],n,altura,T,mats){
  const sur=id===1024388269,blanco=id===1143755213,norte=!sur&&!blanco,baseNiveles=sur?9:4,paso=sur?3.16:3.13,H=baseNiveles*paso+.22
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1))
  const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,sentido),l=f.largo
    if(l<.087)continue
    const calle=sur||blanco?f.frenteZ<-.72:f.frenteZ>.72
    f.paño('solid',sur?0x58696a:blanco?0xf0efe6:0xe0d9ca,0,-.27,l,H+.27)
    if(l<2.05)continue
    for(let k=0;k<baseNiveles;k++){
      const y=.50+k*paso
      if(calle&&k===0){
        f.paño('steel',0x49504b,.088,.23,l-.18,2.81,.055)
        f.paño('glass',0x556c66,.14,.34,l-.28,2.53,.082)
        f.pieza('solid',0x3f4743,.11,2.90,l-.22,.36,.024,.51)
        for(let a=.37;a<l-.18;a+=n===2?.88:1.54)
          f.paño('steel',0x66736b,a,.34,.034,2.56,.113)
        if(norte&&l>8&&ring[i][0]<-80){
          const aviso=textoParcialP42Calle85(T,mats),a=l*.27,e=l*.91
          if(aviso){
            const v=[f.punto(a,2.93,.561),f.punto(a,3.26,.561),f.punto(e,3.26,.561),f.punto(e,2.93,.561)]
            b.face(aviso,sentido>0?v:v.reverse(),0xffffff,sentido>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
          }
        }
        if(norte&&l>8&&ring[i][0]<-80){
          for(const [a,e,c] of [[l*.085,l*.34,0x456a8c],[l*.62,l*.91,0xd5a057]]){
            const p=(s,y,d)=>f.punto(s,y,d)
            b.face('solid',[p(a,2.87,.18),p(a,2.51,1.10),p(e,2.51,1.10),p(e,2.87,.18)],c)
            f.paño('solid',c,a,2.41,e-a,.13,1.12)
            const m=(a+e)*.5
            b.rod('steel',0x57655e,p(m,.22,1.47),p(m,.86,1.47),.034,.032,8)
            b.rod('steel',0x768075,p(m,.83,1.47),p(m,.88,1.47),.32,.32,10)
          }
        }
        if(norte&&l>7){
          f.pieza('solid',0x507050,l*.08,.32,l*.21,2.43,.085,.099)
          f.paño('glass',0x4a5b51,l*.11,.49,l*.15,1.94,.207)
          for(const a of [l*.28,l*.67]){
            const [x,y,z]=f.punto(a,.372,1.36)
            b.box('cement',0xe0dfd6,x,y,z,1.44,.39,.46,-.028)
            for(const u of [-.44,0,.44])
              b.rod('solid',0x75874d,[x+u,y+.19,z],[x+u+.023,y+.49,z],.123,.089,7)
          }
        }
      }else{
        f.paño('solid',sur?0x52646d:0x495656,.10,y,l-.20,sur?2.43:1.79,.060)
        for(let a=.46;a<l-.13;a+=n===2?.91:1.71)
          f.paño('steel',sur?0x6e8084:0x676f67,a,y,.036,sur?2.43:1.78,.093)
        f.pieza('solid',sur?0x3b474b:0xe7e1d5,.045,y-.26,l-.091,.28,.027,calle?.31:.15)
        if(blanco&&(calle||f.frenteX>.76)&&k>0){
          const a=l*.14,e=l*.84,d=.77
          f.pieza('solid',0xe9e7dc,a,y-.32,e-a,.22,.04,d)
          f.paño('solid',0xe9e7dc,a+.045,y-.11,e-a-.09,.45,d+.044)
          f.paño('steel',0xa9aca2,a+.05,y+.34,e-a-.10,.042,d+.055)
        }
        if(sur&&calle&&k>0&&k<6){
          f.pieza('solid',0x767e7a,l*.66,y-.25,l*.26,.18,.034,.81)
          f.paño('solid',0x4e6167,l*.669,y-.064,l*.24,.70,.866)
          f.paño('steel',0x556365,l*.662,y+.634,l*.257,.041,.884)
        }
      }
    }
    f.pieza('solid',sur?0x515c5a:0xaaa99f,.022,H-.19,l-.044,.25,.017,.19)
    if(sur)f.paño('glass',0x879891,.052,H+.084,l-.102,.76,.20)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa3a49a)
  }
  if(blanco){
    const a=-119.62,e=-109.64,z=871.69
    for(const [d,h] of [[-6.29,.08],[6.29,.08]]){
      const A=P(a,H+h,z+d),B=P(e,H+h,z+d),C=P(e,H+2.04,z),D=P(a,H+2.04,z)
      b.face('clay',d<0?[A,D,C,B]:[B,C,D,A],0xb16648)
    }
    for(const k of [-1,1]){
      const v=[P(k<0?a:e,H,z-6.29),P(k<0?a:e,H+2.04,z),P(k<0?a:e,H,z+6.29)]
      b.face('clay',k<0?v:v.reverse(),0xb16648)
    }
  }
  if(norte){
    b.box('solid',0x3c4340,...P(-80.69,H+1.25,799.2),10.98,2.42,14.04,-.023)
    b.box('solid',0x3b413f,...P(-80.69,H+2.58,799.2),11.28,.24,14.36,-.023)
    b.rod('steel',0x616a64,P(-83.1,H+2.58,796.72),P(-83.1,H+3.47,796.72),.167,.165,10)
    for(const x of [-85.75,-83.18,-80.61,-78.04,-75.47])
      b.rod('steel',0x6f7972,P(x,H,807.89),P(x,H+1.02,807.89),.039,.039,8)
    b.rod('steel',0x6f7972,P(-86.14,H+1.0,807.89),P(-75.08,H+1.0,807.89),.036,.036,8)
  }
}

function paraderoNorteP42Calle85(b,n){
  const p=(x,y,z)=>[x+10.4,y,z-.024*(x+95.2)]
  const a=-97.55,e=-91.95,Z=818.14
  for(const x of [a,(a+e)*.5,e]){
    b.rod('steel',0x656e67,p(x,.22,Z),p(x,2.70,Z),.050,.043,9)
    b.rod('steel',0x757d76,p(x,2.66,Z),p(x+.024,2.77,Z+1.29),.043,.037,7)
  }
  const techo=[p(a-.23,2.69,Z-.19),p(a-.23,2.76,Z+1.44),p(e+.24,2.76,Z+1.44),p(e+.24,2.69,Z-.19)]
  b.face('steel',techo,0x858b83)
  b.face('steel',techo.slice().reverse(),0x858b83)
  for(const [inicio,fin] of [[a+.09,-95.62],[-94.86,e-.08]]){
    const v=[p(inicio,.56,Z+.046),p(inicio,2.41,Z+.046),p(fin,2.41,Z+.046),p(fin,.56,Z+.046)]
    b.face('glass',v,0x72877f);b.face('glass',v.slice().reverse(),0x72877f)
  }
  b.box('steel',0x7b8179,...p(-94.58,.51,Z+.27),2.67,.086,.327,-.024)
  const x=-91.53
  b.rod('steel',0x707973,p(x,.17,Z+.44),p(x,3.22,Z+.44),.041,.037,8)
  b.box('solid',0x4680a4,...p(x,2.95,Z+.48),.30,.49,.075,-.024)
  b.box('solid',0xe1e2d8,...p(x,3.04,Z+.52),.215,.22,.020,-.024)
  for(let x=-97.8;x<-92.1;x+=1.14)
    b.box('solid',0xc8a24b,...p(x,.143,Z+2.2),.69,.071,.111,-.024)
  for(let x=-97.68;x<-92.2;x+=1.21){
    const A=p(x,.147,Z+2.57),B=p(x+.60,.151,Z+3.12),C=p(x+1.19,.147,Z+2.57)
    b.rod('paint',0xe6e7dd,A,B,.025,.025,6)
    b.rod('paint',0xe6e7dd,B,C,.025,.025,6)
  }
}

function farándulaP46Calle85(T,mats){
  const nombre='FarándulaParrillaP46Calle85'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const c=document.createElement('canvas')
    c.width=768;c.height=320
    const g=c.getContext('2d')
    g.beginPath();g.ellipse(384,160,367,138,0,0,Math.PI*2)
    g.fillStyle='#822f29';g.fill()
    g.lineWidth=11;g.strokeStyle='#e7c9a0';g.stroke()
    g.fillStyle='#f0d9ad';g.textAlign='center';g.textBaseline='middle'
    g.font='700 114px Georgia, serif';g.fillText('Farándula',384,134,672)
    g.font='600 54px Arial, sans-serif';g.fillText('PARRILLA',384,227)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[nombre]=new T.MeshBasicMaterial({map,alphaTest:.45})
  }
  return nombre
}

function rótulosP47Calle85(T,mats,nombre){
  if(!mats||typeof document==='undefined')return null
  if(mats[nombre])return nombre
  const c=document.createElement('canvas')
  const mural=nombre==='MuralGaneshaP47Calle85'
  c.width=mural?512:1024;c.height=mural?768:210
  const g=c.getContext('2d')
  if(mural){
    g.fillStyle='#293133';g.fillRect(0,0,512,768)
    g.fillStyle='#b2976a';g.beginPath();g.arc(259,245,117,0,2*Math.PI);g.fill()
    g.fillStyle='#6c655a'
    g.beginPath();g.ellipse(146,373,73,123,-.35,0,2*Math.PI);g.ellipse(364,373,73,123,.35,0,2*Math.PI);g.fill()
    g.fillStyle='#a4a49a';g.beginPath();g.ellipse(257,349,109,136,0,0,2*Math.PI);g.fill()
    g.strokeStyle='#a9a99b';g.lineWidth=58;g.lineCap='round'
    g.beginPath();g.moveTo(248,397);g.bezierCurveTo(202,536,324,547,347,490);g.stroke()
    g.fillStyle='#353f3f'
    for(const x of [212,300]){g.beginPath();g.ellipse(x,336,13,8,0,0,2*Math.PI);g.fill()}
    g.fillStyle='#bd875b';g.fillRect(246,281,19,34)
    g.fillStyle='#7e6455';g.beginPath();g.ellipse(267,627,176,80,0,0,2*Math.PI);g.fill()
    g.strokeStyle='#d4b78b';g.lineWidth=15
    for(const x of [140,363]){
      g.beginPath();g.moveTo(x-18,425);g.bezierCurveTo(x+49,536,x-54,588,x+18,623);g.stroke()
      for(let j=0;j<5;j++){g.beginPath();g.arc(x+j*.94,468+j*26,8,0,2*Math.PI);g.stroke()}
    }
    g.strokeStyle='#eae1d4';g.lineWidth=9;g.lineCap='round'
    g.beginPath();g.moveTo(83,132);g.bezierCurveTo(116,103,155,59,140,52)
    g.bezierCurveTo(108,43,94,148,158,120);g.bezierCurveTo(193,111,193,83,183,104)
    g.bezierCurveTo(169,133,202,120,222,109);g.bezierCurveTo(257,78,252,58,237,91)
    g.bezierCurveTo(215,142,256,118,279,106);g.bezierCurveTo(317,94,324,62,309,82)
    g.bezierCurveTo(285,137,328,122,348,108);g.bezierCurveTo(389,69,421,101,391,116);g.stroke()
  }else{
    g.textAlign='center';g.textBaseline='middle'
    if(nombre==='SpidP47Calle85'){
      g.fillStyle='#b24184';g.fillRect(0,0,601,210)
      g.fillStyle='#493376';g.fillRect(601,0,423,210)
      g.fillStyle='#f9f7f2';g.font='italic 700 86px Arial, sans-serif'
      g.fillText('Súper Rápido',301,110,551)
      g.font='italic 900 132px Arial, sans-serif';g.fillText('SPID',805,112,361)
      }else if(nombre==='PanYP48Calle85'){
      g.fillStyle='#9c3e38';g.fillRect(0,0,1024,210)
      g.fillStyle='#f2eee5';g.font='700 120px Arial, sans-serif'
      g.textAlign='left';g.fillText('PAN Y',52,107,900)
    }else{
      g.fillStyle='#efebe1';g.fillRect(0,0,1024,210)
      g.fillStyle='#ad3e37';g.fillRect(0,0,1024,16);g.fillRect(0,195,1024,15)
      g.font='700 119px Arial, sans-serif';g.fillText('Eurosemillas',512,107,928)
    }
  }
  const mapa=new T.CanvasTexture(c)
  mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
  mats[nombre]=new T.MeshBasicMaterial({map:mapa})
  return nombre
}

function frentesCarreraDiecinueveP46Calle85(b,[id,pisos,,ring],n,altura,T,mats){
  const oficinas=id===603961945,terraza=id===2133219365
  const ocre=id===1637734028,locales=id===554358899,poniente=id===10344542,crema=id===498598962
  const norte=oficinas||terraza||locales||poniente
  const tono=oficinas?0x995f4c:poniente?0xa26e54:locales?0x4b4e4b:terraza?0xcfcaac:ocre?0xd4c4a9:0xd6c8ac
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.13))
  const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
  const [cx,cz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const ático=ring.map(([x,z])=>[x*.76+cx*.24,z*.82+cz*.18])
  const grupos=oficinas||terraza?[[ring,0,pisos-1],[ático,pisos-1,pisos]]:[[ring,0,pisos]]
  for(const [planta,desde,hasta] of grupos){
    const H=hasta*3.13+.19
    for(let i=0;i<planta.length;i++){
      const f=fachada(b,planta[i],planta[(i+1)%planta.length],relieve,sentido),l=f.largo
      if(l<.12)continue
      const calle=norte?f.frenteZ>.72:f.frenteZ<-.72
      const Y=desde?desde*3.13:-.22
      f.paño('solid',tono,0,Y,l,H-Y)
      if(oficinas||poniente)for(let y=Y+.20;y<H-.16;y+=n===2?.246:.492)
        f.paño('solid',ocre?0xbb9b80:0xac7a67,.015,y,l-.03,.011,.014)
      if(l<2.5)continue
      for(let k=desde;k<hasta;k++){
        const y=k*3.13+.62
        if(!k&&calle&&crema){
          for(const [a,e,c] of [[.07,.31,0x586759],[.35,.63,0x594858],[.68,.94,0x64728a]]){
            f.paño('glass',0x5e6a64,l*a,.22,l*(e-a),2.22,.086)
            f.pieza('solid',c,l*a,2.43,l*(e-a),.33,.13,.64)
          }
        }else if(!k&&calle&&norte){
          f.paño('glass',0x46544f,.15,.28,l-.30,2.35,.072)
          for(let a=.26;a<l-.21;a+=n===2?.97:1.57)
            f.paño('steel',0x484b42,a,.30,.038,2.31,.090)
          if(locales&&l>9){
            for(const [A,E,c] of [[.025,.258,0xa46a60],[.264,.592,0xc5ac51],[.600,.757,0x4f6152],[.765,.975,0x474e48]]){
              f.paño('solid',c,l*A,.16,l*(E-A),.20,.116)
              f.paño('solid',0x3d4542,l*A,2.48,l*(E-A),.66,.123)
            }
            f.paño('solid',0x718555,l*.264,.36,l*.328,.23,.124)
            for(const [clave,A,E,Y,H] of [['EurosemillasP47Calle85',.031,.250,2.46,3.12],
              ['SpidP47Calle85',.269,.590,2.41,3.11],['MuralGaneshaP47Calle85',.774,.968,.29,5.48]]){
              const m=rótulosP47Calle85(T,mats,clave)
              if(!m)continue
              const p=(x,y)=>f.punto(x,y,.157)
              const v=[p(l*A,Y),p(l*A,H),p(l*E,H),p(l*E,Y)]
              b.face(m,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
            }
          }else if(poniente){
            f.pieza('solid',0x8d694e,.15,2.49,l-.30,.30,.12,.71)
            if(l>10){
              const clave=rótulosP47Calle85(T,mats,'PanYP48Calle85')
              if(clave){
                const p=(x,y)=>f.punto(x,y,.842)
                const v=[p(l*.22,2.73),p(l*.22,3.26),p(l*.63,3.26),p(l*.63,2.73)]
                b.face(clave,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
              }
            }
          }else if(oficinas){
            f.paño('solid',0xb1a288,l*.26,.68,.70,1.57,.126)
            f.paño('solid',0x5e5d58,l*.26+.11,1.03,.48,.61,.132)
            f.paño('solid',0xa28374,l*.26+.26,1.64,.18,.24,.134)
          }else{
            for(const [a,e,c] of [[.06,.54,0x353831],[.59,.77,0x89453e],[.80,.96,0x893d36]])
              f.pieza('solid',c,l*a,2.43,l*(e-a),.26,.054,.76)
            const a=l*.30,m=farándulaP46Calle85(T,mats)
            if(m){
              const p=(x,y)=>f.punto(x,y,.144)
              const v=[p(a-.88,2.73),p(a-.88,3.46),p(a+.97,3.46),p(a+.97,2.73)]
              b.face(m,sentido>0?v:v.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
            }
            for(const [a,e] of [[.07,.18],[.44,.53]]){
              f.pieza('cement',0x989789,l*a,.20,l*(e-a),.41,.96,1.57)
              for(let u=l*a+.12;u<l*e-.09;u+=.27)
                b.rod('solid',0x6e7e4d,f.punto(u,.60,1.26),f.punto(u+.034,.97,1.24),.139,.086,8)
            }
          }
          continue
        }
        const N=Math.max(1,Math.round(l/(oficinas||id===2109849003?1.68:3.02))),w=l/N
        for(let j=0;j<N;j++){
          const margen=oficinas?.054:ocre?.41:.185,a=j*w+margen,e=(j+1)*w-margen
          if(e-a<.18)continue
          f.paño('steel',oficinas?0x303634:ocre?0x63594e:0x535a55,a-.03,y-.039,e-a+.06,1.65,.046)
          f.paño('glass',oficinas?0x354443:ocre?0x536360:0x65736f,a,y,e-a,1.54,.072)
          if(terraza)f.paño('solid',0xa39d84,e+.047,y-.62,.058,2.53,.097)
          if(ocre&&calle&&k&&j===Math.floor(N*.68)){
            f.pieza('solid',tono,a-.11,y-.307,e-a+.22,.27,.047,.60)
            f.paño('steel',0x605b50,a-.065,y+.33,e-a+.13,.046,.65)
            for(let u=a;u<e;u+=n===2?.155:.264)f.paño('steel',0x605b50,u,y-.02,.024,.36,.652)
          }
        }
        if(k&&calle)
          f.pieza('solid',oficinas||ocre?tono:terraza?0xe0d9bc:0xb9b4a0,.033,y-.38,l-.066,.29,.026,oficinas?(k<3?.57:.32):.22)
      }
      f.pieza('solid',terraza&&calle?0x98524a:tono,.028,H-.183,l-.056,.19,.022,.183)
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(planta[i][0],H,planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa6a397)
    }
  }
  if(poniente){
    const y=pisos*3.13+.19
    for(const [x,z] of [[-277.10,804.82],[-281.48,808.47]]){
      b.box('clay',tono,...P(x,y+.71,z),.87,1.42,.91,.017)
      b.box('cement',0x9b8b77,...P(x,y+1.48,z),.99,.11,.99,.017)
    }
  }
  if(oficinas){
    const y=pisos*3.13+.19
    for(const [a,e] of [[-250.92,-245.78],[-245.78,-240.49]]){
      const h=x=>y+.13+1.26*(1-Math.abs(x+245.78)/5.31)
      b.face('solid',[P(a,h(a),802.88),P(a,h(a),812.48),P(e,h(e),812.48),P(e,h(e),802.88)],0x796055)
    }
  }
  if(locales){
    const p=(x,y,z)=>P(x,y,z),y=pisos*3.13+.19
    {
      const a=-265.88,e=-257.22,z=812.44
      b.face('glass',[p(a,y+.58,z),p(a,y+1.44,z-3.42),p(e,y+1.44,z-3.42),p(e,y+.58,z)],0x6e8381)
      for(let x=a;x<=e+.011;x+=1.48)
        b.rod('steel',0x6d7c75,p(x,y+.60,z),p(x,y+1.46,z-3.42),.035,.031,8)
      for(const [Y,Z] of [[y+.58,z],[y+.99,z-1.71],[y+1.44,z-3.42]])
        b.rod('steel',0x667770,p(a,Y,Z),p(e,Y,Z),.054,.049,8)
    }
  }
  if(crema){
    const y=pisos*3.13+.19
    b.box('cement',0xa09e91,...P(-277.03,y+.71,875.71),2.8,1.42,2.78,.017)
    b.rod('steel',0x79827a,P(-276.63,y+1.38,875.73),P(-276.63,y+3.39,875.73),.030,.018,8)
  }
}


function esquinasDiecinueveP46Calle85(b,n){
  const puestos=[
    [-218.8,861.71,0x983f37,1.20],[-210.43,861.98,0xb04b47,1.13],
    [-208.74,820.70,0xa38b50,1.12]
  ]
  for(const [x,z,c,r] of puestos){
    b.box('solid',0x736657,x,.69,z,1.04,.82,.56,.008)
    b.box('steel',0xa7a18e,x,1.12,z,1.14,.08,.65,.009)
    b.rod('steel',0x77756c,[x,.55,z],[x,2.29,z],.03,.028,7)
    const N=n===2?10:6
    for(let i=0;i<N;i++){
      const p=a=>[x+r*Math.cos(a),2.04,z+r*Math.sin(a)]
      const v=[[x,2.31,z],p((i+1)*2*Math.PI/N),p(i*2*Math.PI/N)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
  const x=-204.2,z=862.28
  b.box('solid',0x725471,x,2.48,z,2.14,.21,1.58,.018)
  b.box('solid',0x796858,x,.74,z,1.77,.85,.76,.018)
  for(const a of [-.94,.94])for(const d of [-.71,.71])
    b.rod('steel',0x6e6c66,[x+a,.23,z+d],[x+a,2.43,z+d],.034,.034,7)
  const X=-226.01,Z=837.57
  b.rod('cement',0x9b9b8a,[X,.23,Z],[X,7.40,Z],.118,.066,9)
  for(const d of [-1,1]){
    b.rod('steel',0x8d9188,[X,7.35,Z],[X,7.48,Z+d*1.05],.044,.035,8)
    b.box('steel',0x8d9188,X,7.46,Z+d*1.15,.23,.11,.34,0)
  }
  b.box('solid',0xddd9ca,X,2.15,Z-.13,.56,.35,.048,0)
  b.box('solid',0x8d4a44,X,2.21,Z-.157,.39,.045,.009,0)
  b.box('solid',0x5d5950,X,2.13,Z-.157,.32,.037,.009,0)
}

function frentesCarreraDieciochoP43Calle85(b,[id,,,ring],n,altura,T){
  const torre=id===488565019,remate=id===1244695220,petróleo=id===1494151763
  const torreLadrillo=id===888027265,interiorSur=id===1636526641
  const blanco=id===1458697873,tira=id===1560917300,arena=id===932731439
  const volumenArena=id===1295022818,terracota=interiorSur,crema=id===1125530120
  const sur=remate||terracota||crema||arena||volumenArena
  const paso=3.13,pisos=torre?7:torreLadrillo?14:interiorSur?7:remate?6:terracota?5:4,H=(sur&&!remate&&!crema?pisos:pisos+1)*paso+.18
  const tono=torre?0xe0e3e1:remate?0x68767a:torreLadrillo?0x99684e:terracota?0xae7555:blanco||tira?0xebece5:volumenArena?0xc0ac90:crema?0xd6c5ab:arena?0xd9cbb6:0xe6ddcc,ladrillo=0xb8795d
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/paso))
  const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
  const centro=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const ático=ring.map(([x,z])=>[x*.79+centro[0]*.21,z*.78+centro[1]*.22])
  const niveles=sur&&!remate&&!crema?[[ring,0,pisos]]:[[ring,0,pisos],[ático,pisos,pisos+1]]
  for(const [planta,k0,k1] of niveles){
    for(let i=0;i<planta.length;i++){
      const f=fachada(b,planta[i],planta[(i+1)%planta.length],relieve,sentido),l=f.largo
      if(l<.08)continue
      const calle=sur?f.frenteZ<-.66:f.frenteZ>.66
      f.paño('solid',petróleo&&k0?ladrillo:tono,0,k0?k0*paso:-.30,l,k1*paso+.16-(k0?k0*paso:-.30))
      if(terracota||torreLadrillo||(petróleo&&k0))for(let y=k0*paso+.16;y<k1*paso;y+=n===2?.227:.454)f.paño('solid',0xc49d87,.019,y,l-.038,.016,.016)
      if(l<1.90)continue
      for(let k=k0;k<k1;k++){
        const y=k*paso+.58
        if(calle&&k===0&&(blanco||tira)){
          f.paño('clay',ladrillo,.024,.13,l-.048,2.69,.043)
          for(let h=.26;h<2.68;h+=.244)f.paño('solid',0xb99581,.026,h,l-.055,.015,.051)
          for(const [a,e] of [[.075,.402],[.433,.575],[.614,.808]]){
            f.paño('solid',0x414b48,l*a,.24,l*(e-a),2.25,.094)
            f.paño('solid',0x62716c,l*a+.055,.31,l*(e-a)-.11,2.13,.113)
            for(let u=l*a+.14;u<l*e-.09;u+=n===2?.17:.27)
              f.paño('steel',0x414743,u,.32,.022,2.13,.142)
          }
          f.paño('solid',0x484d4c,l*.833,.22,l*.137,2.36,.121)
          for(let h=.39;h<2.48;h+=.135)
            f.paño('steel',0x616664,l*.842,h,l*.122,.020,.151)
          if(l>10)f.paño('solid',0xd7d6c9,l*.462,2.52,l*.101,.21,.112)
        }else if(calle&&k===0&&(volumenArena||crema)){
          for(const [a,e,c] of [[.043,.305,0x363a37],[.35,.631,0x3b5946],[.676,.95,0x323834]]){
            f.paño('glass',0x596968,l*a,.26,l*(e-a),2.09,.075)
            f.pieza('solid',c,l*a,2.35,l*(e-a),.33,.19,.64)
          }
        }else if(calle&&k===0){
          f.paño('steel',0x434c48,blanco?l*.13:.09,.17,l*(blanco?.74:.98)-.12,2.44,.065)
          f.paño('glass',0x4c605d,blanco?l*.145:.175,.26,l*(blanco?.69:.98)-.24,2.26,.097)
          for(let a=.59;a<l-.22;a+=n===2?.94:1.68)
            f.paño('steel',0x596661,a,.26,.043,2.28,.115)
          if(torre){
            f.pieza('cement',0xbac3bf,.08,2.68,l-.16,.39,.028,.49)
            for(const a of [.28,l-.54])
              f.pieza('cement',0xc2c9c6,a,.18,.25,2.55,.087,.29)
          }else{
            f.pieza('steel',petróleo?0x496443:crema?0x817b67:remate?0x455752:terracota?0xa15d54:0x505752,.15,2.61,l-.31,.21,.05,.52)
            if(!sur&&!petróleo&&!blanco&&!tira){
              for(let q=l*.09;q<l*.28;q+=.19)
                f.paño('solid',0x232825,q,.52,.088,1.14,.153)
            }
            if(!sur&&!petróleo&&!blanco&&!tira)
              for(const [a,e,c] of [[.18,.25,0xb9859a],[.27,.37,0xc4ae8b],[.41,.47,0xe6dfd1]])
                f.paño('solid',c,l*a,.63,l*(e-a),.79,.135)
          }
        }else if(remate){
          f.paño('solid',0x4c626a,.11,y,l-.22,1.96,.059)
          for(let a=.56;a<l-.13;a+=n===2?.84:1.44)
            f.paño('steel',0x768181,a,y,.040,1.96,.083)
          f.pieza('solid',0x83908f,.051,y-.28,l-.10,.26,.024,.218)
        }else if(blanco||tira){
          const N=Math.max(1,Math.round(l/(tira?2.08:2.84))),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+.17,e=(j+1)*w-.20
            if(e-a<.19)continue
            f.paño('steel',0x626b67,a,y,e-a,1.52,.058)
            f.paño('solid',tira?0x738181:0x6d7b77,a+.038,y+.068,e-a-.076,1.39,.089)
            if(blanco&&j===Math.floor(N*.68)&&k===2&&calle&&l>9)
              f.paño('solid',0xdbdacf,a+.19,y+.36,.29,.19,.101)
          }
          f.pieza('solid',tono,.03,y-.42,l-.06,.46,.026,.31)
          if(calle)f.pieza('solid',tono,.05,y+1.53,l-.10,.29,.027,.37)
        }else if(torre){
          f.paño('steel',0x5d6a70,.11,y-.056,l-.22,2.00,.059)
          f.paño('glass',0x586e7b,.16,y,l-.32,1.87,.087)
          f.pieza('solid',tono,.09,y-.34,l-.18,.34,.026,.32)
          for(let a=.34;a<l-.15;a+=n===2?1.09:1.82)
            f.paño('steel',0x758992,a,y,.052,1.85,.106)
          if(calle){
            f.pieza('solid',0xe1e2dc,l*.81,y-.32,l*.18,paso,.08,.16)
            if(k>0)f.pieza('solid',0xd4dbd7,l*.035,y-.34,l*.77,.33,.053,k<4?.73:.36)
          }
        }else{
          const N=Math.max(1,Math.round(l/2.82)),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+w*.19,e=(j+1)*w-w*.14
            f.paño('steel',0x575e5a,a-.057,y-.052,e-a+.113,1.85,.061)
            f.paño('glass',0x617677,a,y+.043,e-a,1.69,.092)
            if(n===2)f.paño('steel',0x646e65,(a+e)*.5-.024,y+.045,.046,1.64,.112)
            if(calle&&k>0){
              const d=k0?.46:.72
              if(k===1&&!sur&&!petróleo)
                for(let q=a+.036;q<e-.074;q+=n===2?.134:.235)
                  f.paño('solid',0xdddcd5,q,y+.40,.025,1.17,.105)
              if(remate)
                f.pieza('steel',0x485568,a-.026,y-.11,e-a+.052,.093,.043,d+.07)
              if(!petróleo){
                f.pieza(remate?'steel':'cement',remate?0x4f5b65:0xd5cabb,a,y-.23,e-a,.24,.042,d)
                if(volumenArena||crema){
                  for(let u=a+.06;u<e-.055;u+=n===2?.13:.21)
                    f.paño('steel',0x545a52,u,y-.012,.021,.55,d+.044)
                }else f.paño(sur?'glass':'cement',sur?0x798d94:tono,a+.027,y-.012,e-a-.05,.55,d+.044)
                f.paño('steel',sur?0x526879:0xe0ded0,a+.029,y+.56,e-a-.055,.047,d+.049)
              }
            }
          }
          if(calle&&petróleo&&k>0){
            f.pieza('solid',0x416067,.15,y-.33,l-.30,.36,.027,.125)
            f.pieza('solid',0x4f7479,.15,y-.078,l-.30,.08,.038,.128)
          }
        }
      }
      f.pieza('solid',petróleo&&k0?ladrillo:tono,.032,k1*paso-.23,l-.064,.43,.024,.17)
      if(petróleo&&calle&&k0===0&&l>8){
        f.pieza('cement',0xb1ad9f,.12,.15,l-.24,.32,.14,.81)
        for(let a=.43;a<l-.31;a+=n===2?.41:.61)
          b.rod('solid',0x788a56,f.punto(a,.45,.64),f.punto(a+.025,.84,.64),.176,.142,8)
        for(const a of [l*.27,l*.51,l*.74]){
          f.paño('solid',0xc3c9b8,a,2.67,.12,.032,.575)
          f.paño('solid',0xd2d4c8,a+.17,2.67,.078,.032,.575)
        }
      }
      if(petróleo&&calle&&k0>0){
        f.paño('steel',0x68736b,.09,k0*paso+.78,l-.18,.057,.203)
        for(let a=.15;a<l-.11;a+=n===2?.15:.26)
          f.paño('steel',0x68736b,a,k0*paso+.17,.025,.64,.195)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(planta[i][0],k1*paso+.17,planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa5aaa4)
    }
  }
  if(blanco){
    b.box('cement',0xd5d6cd,...P(-180.77,H+.53,804.11),3.83,1.06,3.42,.015)
    for(const [x,z] of [[-180.91,804.34],[-177.79,805.31]]){
      b.rod('steel',0x818982,P(x,H,z),P(x,H+2.77,z),.035,.022,8)
      b.rod('steel',0x777f77,P(x-.59,H+2.33,z),P(x+.55,H+2.33,z),.023,.023,7)
    }
  }
  if(id===1986873995){
    for(const [x,z] of [[-112.43,803.56],[-116.86,800.19]]){
      b.rod('steel',0x8a9389,P(x,H,z),P(x,H+1.66,z),.032,.025,8)
      b.rod('steel',0x79847d,P(x-.55,H+1.36,z),P(x+.55,H+1.36,z),.024,.022,7)
    }
  }
  if(torre){
    b.box('cement',0xbfc5c4,...P(-132.46,H+.49,804.33),6.42,.97,6.64,-.017)
    for(const x of [-136.32,-133.64,-130.99,-128.51])
      b.rod('steel',0x6a756f,P(x,pisos*paso+.24,813.77),P(x,pisos*paso+1.11,813.77),.033,.031,8)
    b.rod('steel',0x6a756f,P(-136.39,pisos*paso+1.06,813.77),P(-128.42,pisos*paso+1.06,813.77),.035,.033,8)
  }
}

function adoquínCarreraDieciocho85(T,mats){
  if(!mats||typeof document==='undefined')return 'paving'
  const clave='AdoquinCarreraDieciocho85'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=c.height=128
  const g=c.getContext('2d'),gris=['#a3a299','#b0ada3','#a9a79e']
  g.fillStyle='#817f78';g.fillRect(0,0,128,128)
  for(let j=-1;j<8;j++)for(let i=-1;i<8;i++){
    const q=(i+j+12)%4
    if(q!==0&&q!==2)continue
    g.fillStyle=gris[(13*i+19*j+96)%3]
    g.fillRect(i*16+1,j*16+1,q===0?30:14,q===2?30:14)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  map.wrapS=map.wrapT=T.RepeatWrapping
  mats[clave]=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.91})
  return clave
}

function andenesYMedianaP43Calle85(b,n,T,mats){
  const adoquín=adoquínCarreraDieciocho85(T,mats)
  const P=(x,z,y=.291)=>[x,y,z-.026*(x+115)]
  for(const [a,e] of [[-138.8,-125.2],[-122.8,-111.8],[-108.86,-103.13]]){
    const v=[P(a,817.68),P(a,819.14),P(e,819.14),P(e,817.68)]
    const uv=v.flatMap(([x,,z])=>[(x+z)*.77,(z-x)*.77])
    b.face(adoquín,v,0xffffff,uv)
  }
  for(const x of [-136.42,-133.78,-125.91,-117.21,-113.39,-108.78])
    b.rod('steel',0x666f66,P(x,820.02,.19),P(x,820.02,.87),.055,.048,8)
  const x=-111.98,z=818.16
  b.rod('solid',0xa3493e,P(x,z,.14),P(x,z,.77),.119,.098,9)
  b.rod('solid',0xbe9b4c,P(x,z,.76),P(x,z,.91),.111,.058,9)
  b.rod('solid',0xba9b53,P(x-.19,z,.61),P(x+.18,z,.61),.062,.064,8)
  const M=(x,y,z)=>[x,y,z-.024*(x+128)]
  // El borde medido del separador está entre 833,8 y 837,1 m en x = −128.
  b.face('solid',[M(-129.02,.279,834.46),M(-129.02,.279,836.01),
    M(-121.76,.279,836.01),M(-121.76,.279,834.46)],0xb79872)
  for(let x=-128.90;x<-122;x+=.45){
    const z=834.49+.18*Math.sin(x*7.2)
    b.box('paving',0xb2aa99,...M(x,.33,z),.31,.091,.23,.235*Math.sin(x*4))
  }
  for(const [x,z] of [[-128.91,835.62],[-125.92,835.40],[-122.01,835.81]]){
    b.box('solid',0x6c5c45,...M(x,.318,z),.35,.084,.31,0)
    b.rod('solid',0xcd753e,M(x,.36,z),M(x,.91,z),.159,.034,9)
    b.rod('solid',0xe8dfc8,M(x,.61,z),M(x,.67,z),.088,.072,8)
  }
  b.rod('solid',0xc3a852,M(-128.91,.89,835.62),M(-125.92,.89,835.40),.018,.018,7)
  b.rod('solid',0xc3a852,M(-125.92,.89,835.40),M(-122.01,.89,835.81),.018,.018,7)
  for(let x=-141.5;x<-103.45;x+=3.3){
    const e=x+3.3
    const v=[M(x,.196,823.64),M(x,.196,833.57),M(e,.196,833.57),M(e,.196,823.64)]
    b.face(adoquín,v,0xacaca4,v.flatMap(([x,,z])=>[(x+z)*.83,(z-x)*.83]))
    b.face('paint',[M(x,.208,837.48),M(x,.208,837.58),M(e,.208,837.58),M(e,.208,837.48)],0xc8a85d)
  }
  const poste=-122.87
  b.rod('cement',0xa4a69b,M(poste,.18,820.91),M(poste,7.67,820.91),.088,.058,10)
  b.rod('steel',0x778078,M(poste,7.65,820.91),M(poste-.27,7.87,822.08),.035,.029,8)
  b.box('steel',0xa5a69e,...M(poste-.26,7.85,822.1),.22,.10,.40,.035)
  b.rod('solid',0x889b9e,M(poste,.89,820.91),M(poste,1.04,820.91),.087,.083,10)
  b.rod('solid',0xa87779,M(poste,1.25,820.91),M(poste,1.34,820.91),.082,.080,10)
  for(const [x,z] of [[-120.03,855.55],[-113.01,855.39],[-84.61,855.03]]){
    b.rod('steel',0x626f63,[x,.24,z],[x,.82,z],.047,.037,8)
    b.rod('steel',0x7f8378,[x,.78,z],[x,.84,z],.36,.36,12)
  }
  for(const [x,z] of [[-82.87,856.61],[-79.79,856.46]]){
    b.rod('steel',0x727d6f,[x,.17,z],[x,2.68,z],.034,.030,8)
    for(let j=0;j<8;j++){
      const p=a=>[x+1.01*Math.cos(a),2.35,z+1.01*Math.sin(a)],v=[[x,2.67,z],p((j+1)*Math.PI/4),p(j*Math.PI/4)]
      b.face('solid',v,j%2?0x6d8e5c:0x78985f)
      b.face('solid',v.slice().reverse(),j%2?0x6d8e5c:0x78985f)
    }
  }
}

function paraderoYTáctilP44Calle85(b,T,mats){
  const x=-145.67,z=818.16
  for(const d of [-2.05,2.05]){
    b.rod('steel',0x848e88,[x+d,.19,z],[x+d,2.56,z],.054,.052,8)
    b.rod('steel',0x848e88,[x+d,.19,z-1.14],[x+d,2.56,z-1.14],.054,.052,8)
  }
  b.box('solid',0xd5d9d5,x,2.59,z-.57,4.47,.162,1.60,.018)
  b.box('glass',0x899d98,x,1.48,z-1.14,3.96,1.89,.052,.018)
  b.box('steel',0x6f7c74,x,.64,z-.66,2.27,.084,.39,.018)
  b.box('steel',0x6b7770,x-1.53,.63,z+.63,.56,.91,.52,.018)
  for(const x of [-149.24,-151.31])b.rod('steel',0x565f59,[x,.21,819.21],[x,.83,819.21],.054,.051,8)
  const q=(x,z)=>[x,.280,z+.025*(x+152)]
  for(const [a,e,z,Z] of [[-155.1,-149.77,820.72,820.95],[-155.1,-154.86,820.95,822.40],[-150.01,-149.77,820.95,822.40]])
    b.face('solid',[q(a,z),q(a,Z),q(e,Z),q(e,z)],0xc9ad55)
  for(const [x,z] of [[-149.18,833.73],[-146.27,833.83],[-143.78,833.78]]){
    b.box('solid',0x6c5e50,x,.172,z,.31,.077,.29,.05)
    b.rod('solid',0xce7b47,[x,.21,z],[x,.78,z],.153,.035,9)
    b.rod('solid',0xe4ddd2,[x,.47,z],[x,.55,z],.093,.069,8)
  }
  if(!mats||typeof document==='undefined')return
  const clave='PictogramaBiciParaderoP44Calle85'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.strokeStyle='#3d7198';g.lineWidth=13;g.lineCap='round';g.lineJoin='round'
    for(const a of [136,378]){
      g.beginPath();g.arc(a,168,67,0,Math.PI*2);g.stroke()
    }
    g.beginPath();g.moveTo(136,168);g.lineTo(207,94);g.lineTo(250,168)
    g.lineTo(136,168);g.moveTo(250,168);g.lineTo(332,88);g.lineTo(207,94)
    g.moveTo(378,168);g.lineTo(314,57);g.lineTo(354,56)
    g.moveTo(183,75);g.lineTo(217,75);g.stroke()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
  }
  b.face(clave,[[x+.81,.88,z-1.096],[x+.81,1.78,z-1.096],
    [x-.81,1.78,z-1.096],[x-.81,.88,z-1.096]],0xffffff,[1,0,1,1,0,1,0,0])
}

function adoquínYObraP45Calle85(b,n,T,mats){
  const A=adoquínCarreraDieciocho85(T,mats)
  const q=(x,y,z)=>[x,y,z-.0257*(x+185)]
  for(let x=-202.3;x<-166.6;x+=4.1){
    const e=x+4.1
    const v=[q(x,.194,822.97),q(x,.194,834.75),q(e,.194,834.75),q(e,.194,822.97)]
    b.face(A,v,0xa8aba3,v.flatMap(([x,,z])=>[(x+z)*.77,(z-x)*.77]))
    b.face('paint',[q(x,.212,823.30),q(x,.212,823.403),q(e,.212,823.403),q(e,.212,823.30)],0xe1dfd6)
  }
  for(const x of [-197.32,-193.67,-190.12,-177.57,-173.91])
    b.rod('steel',0x56615a,q(x,.21,820.21),q(x,.76,820.21),.052,.048,8)
  for(let j=0;j<9;j++){
    const a=-194.92+j*.64,c=j%2?0xb8a255:0x4c4d42
    b.face('solid',[q(a,.193,835.58),q(a,.193,835.69),q(a+.64,.193,835.69),q(a+.64,.193,835.58)],c)
  }
  for(const x of [-194.78,-192.44,-189.92]){
    const z=837.20
    b.box('solid',0x695a49,...q(x,.318,z),.29,.091,.31,0)
    b.rod('solid',0xd18147,q(x,.36,z),q(x,.96,z),.153,.039,11)
    b.rod('solid',0xe8dfc7,q(x,.65,z),q(x,.72,z),.087,.074,8)
  }
  const x=-196.57,z=837.41
  b.rod('steel',0x858e87,q(x,.20,z),q(x,7.29,z),.085,.071,9)
  for(const d of [-1,1]){
    b.rod('steel',0x858e87,q(x,7.18,z),q(x,7.33,z+d*1.11),.046,.041,8)
    b.box('steel',0x858e87,...q(x,7.29,z+d*1.18),.24,.087,.39,.018)
  }
  const X=-179.87,Z=820.48
  b.rod('steel',0x858e87,q(X,.21,Z),q(X,6.78,Z),.078,.046,8)
  b.rod('steel',0x858e87,q(X,6.78,Z),q(X,6.97,Z+1.22),.043,.031,8)
  b.box('steel',0x9ba49e,...q(X,6.94,Z+1.20),.22,.089,.41,.015)
  b.box('solid',0x4e6654,...q(-204.51,.57,818.91),.71,.75,.48,.016)
  for(const x of [-187.81,-176.34]){
    b.box('cement',0xa6a49b,...q(x,.40,818.35),1.84,.38,.71,.017)
    b.box('solid',0x737656,...q(x,.60,818.35),1.69,.051,.59,.017)
    for(let j=-1;j<=1;j++){
      b.rod('solid',0x75785a,q(x+j*.46,.61,818.35),q(x+j*.44,1.07,818.35),.065,.034,7)
      for(const d of [-1,1])
        b.rod('solid',0x6d864f,q(x+j*.44,1.05,818.35),q(x+j*.44+d*.24,.94,818.35+d*.17),.076,.016,7)
    }
  }
  const u=-194.67,zU=860.91
  b.box('solid',0x645c50,...q(u,.71,zU),.92,.89,.62,.017)
  b.rod('steel',0x716659,q(u,.28,zU),q(u,2.42,zU),.034,.031,8)
  for(let j=0;j<(n===2?12:8);j++){
    const J=n===2?12:8,o=j*2*Math.PI/J,f=(j+1)*2*Math.PI/J
    const p=a=>q(u+1.24*Math.cos(a),2.17,zU+1.15*Math.sin(a))
    const v=[q(u,2.50,zU),p(f),p(o)]
    b.face('solid',v,j%2?0xa44943:0xb14f47)
    b.face('solid',v.slice().reverse(),0x864341)
  }
}
function medianaYFrentesP47Calle85(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z-.022*(x+255)]
  const material=adoquínCarreraDieciocho85(T,mats)
  for(let a=-272.25;a<-239;a+=4.25){
    const e=a+4.25
    const v=[p(a,.194,822.73),p(a,.194,839.72),p(e,.194,839.72),p(e,.194,822.73)]
    b.face(material,v,0xa8aba3,v.flatMap(([x,,z])=>[(x+z)*.77,(z-x)*.77]))
  }
  for(let a=-272.25;a<-239;a+=7.8)for(const z of [829.11,834.01]){
    const e=a+3.18
    b.face('paint',[p(a,.213,z-.043),p(a,.213,z+.043),p(e,.213,z+.043),p(e,.213,z-.043)],0xdfddd3)
  }
  for(const [a,e,z,Z,y] of [[-273,-238.25,840.07,843.18,.274],[-273,-238.25,819.55,822.03,.285]]){
    const v=[p(a,y,z),p(a,y,Z),p(e,y,Z),p(e,y,z)]
    b.face(material,v,0xa6a79f,v.flatMap(([x,,z])=>[(x+z)*.74,(z-x)*.74]))
  }
  for(const x of [-265.6,-252.05]){
    const z=821.28
    b.rod('steel',0x777f77,p(x,.24,z),p(x,7.08,z),.081,.046,8)
    b.rod('steel',0x818980,p(x,7.02,z),p(x,7.25,z+1.36),.045,.033,7)
    b.box('steel',0x909b91,...p(x,7.18,z+1.41),.24,.095,.45,.013)
  }
  for(const x of [-263.63,-245.53]){
    const z=841.08
    b.rod('steel',0x7e887f,p(x,.22,z),p(x,7.22,z),.077,.052,8)
    for(const u of [-1,1]){
      b.rod('steel',0x7e887f,p(x,7.11,z),p(x,7.32,z+1.16*u),.045,.036,7)
      b.box('steel',0x979e94,...p(x,7.27,z+1.21*u),.26,.103,.42,.017)
    }
  }
  for(const [x,c] of [[-266.40,0x87718b],[-262.7,0xb76583],[-253.8,0x66865c],[-250.60,0x527187]]){
    const z=863.8,N=n===2?10:8
    b.box('solid',0x736657,...p(x,.68,z),.90,.74,.58,.021)
    b.rod('steel',0x776f66,p(x,.32,z),p(x,2.31,z),.030,.028,7)
    for(let j=0;j<N;j++){
      const q=a=>p(x+1.06*Math.cos(a),1.99,z+.98*Math.sin(a))
      const v=[p(x,2.31,z),q((j+1)*2*Math.PI/N),q(j*2*Math.PI/N)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
  const x=-262.63,z=841.11
  for(const [a,y,c] of [[0,.29,0x685667],[.072,.47,0x65817b],[-.062,.62,0xaa885d]])
    b.box('solid',c,...p(x+a,y,z+.02),.067,.098,.032,.018)
  const u=-264.22,w=864.26
  for(const a of [-1.12,1.12])for(const d of [-.58,.58])
    b.rod('steel',0x647575,p(u+a,.23,w+d),p(u+a,2.57,w+d),.047,.041,7)
  b.box('solid',0x527594,...p(u,2.66,w),2.58,.19,1.43,.017)
  for(const [a,e] of [[-267.84,-262.31],[-251.36,-246.83]]){
    b.box('cement',0x92968c,...p((a+e)*.5,.37,819.82),e-a,.32,.65,.018)
    for(let x=a+.27;x<e-.2;x+=n===2?.35:.52)
      b.rod('solid',0x73905b,p(x,.48,819.80),p(x+.07,.77,819.83),.16,.106,8)
  }
}

function kuepaP48Calle85(T,mats){
  const clave='KuepaP48Calle85'
  if(!mats||typeof document==='undefined'||typeof Path2D!=='function')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=928;c.height=248
    const g=c.getContext('2d')
    g.scale(8,8)
    g.fillStyle='#9f302e'
    // Contornos del logotipo publicado por Kuepa. El rojo corresponde a las letras del local.
    const trazos=[
      "M80.6112 3.47461C74.6499 3.47461 69.8159 8.3061 69.8159 14.2621V30.3346H74.449V23.1294C76.2013 24.3434 78.3212 25.0618 80.6112 25.0618C86.5758 25.0618 91.4135 20.2255 91.4135 14.2621C91.4135 8.3061 86.5758 3.47461 80.6112 3.47461M80.6118 20.4422C77.2013 20.4422 74.4321 17.6817 74.4321 14.2621C74.4321 10.8598 77.2013 8.0924 80.6118 8.0924C84.0298 8.0924 86.7914 10.8598 86.7914 14.2621C86.7914 17.6817 84.0298 20.4422 80.6118 20.4422Z",
      "M37.2121 4.50977V14.6203C37.2121 18.8254 35.4995 20.5198 31.8563 20.5198C28.2034 20.5198 26.5049 18.8254 26.5049 14.6203V4.50977H21.8665V14.0561C21.8665 21.8558 26.0433 25.1204 31.8563 25.1204C37.6711 25.1204 41.8545 21.8558 41.8545 14.0561V4.50977L37.2121 4.50977Z",
      "M13.8619 24.3652H20.5466L10.4774 13.435L18.843 4.4967H12.3813L4.64872 12.7966V-2H0V24.3652H4.64872V19.2166L7.15294 16.7311L13.8619 24.3652Z",
      "M111.358 4.08432V7.41052C110.719 5.93287 108.36 3.42755 104.63 3.41222C98.6557 3.38487 93.8126 8.25093 93.8126 14.2288C93.8126 20.1926 98.6557 25.0364 104.63 25.0364C108.4 25.0364 110.602 22.7151 111.358 20.9994V24.3652H115.998V4.08432H111.358ZM104.63 20.3955C101.222 20.3955 98.454 17.6307 98.454 14.2288C98.454 10.8145 101.222 8.05372 104.63 8.05372C108.042 8.05372 110.806 10.8145 110.806 14.2288C110.806 17.6307 108.042 20.3955 104.63 20.3955Z",
      "M66.6998 15.9068C66.7846 15.355 66.8427 14.7962 66.8427 14.2218C66.8427 8.25352 62.0027 3.41602 56.0309 3.41602C50.0594 3.41602 45.2181 8.25352 45.2181 14.2218C45.2181 20.1886 50.0594 25.0273 56.0309 25.0273C60.4666 25.0273 64.2726 22.3542 65.9419 18.536H60.4774C59.5315 19.7822 58.4358 20.6488 56.0309 20.6488C53.1838 20.6488 50.7866 18.5724 50.0654 15.9068L66.6998 15.9068ZM56.0294 7.90602C58.6861 7.90602 60.9488 9.67162 61.8271 12.0615H50.2308C51.1076 9.67162 53.3733 7.90602 56.0294 7.90602Z"
    ]
    for(const trazado of trazos)g.fill(new Path2D(trazado))
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa,transparent:true})
  }
  return clave
}

function oficinaP49Calle85(b,[,,,ring],n,altura,T){
  const color=0xb08064,paso=3.12,forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [mx,mz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(mx,mz)
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.09))
  for(const [escala,k0,k1] of [[1,0,5],[.74,5,6]]){
    const r=ring.map(([x,z])=>[mx+(x-mx)*escala,mz+(z-mz)*escala]),H=k1*paso+.19
    for(let i=0;i<r.length;i++){
      const f=fachada(b,r[i],r[(i+1)%r.length],relieve,giro),L=f.largo
      if(L<.08)continue
      const bajo=k0?k0*paso:-.27
      f.paño('solid',color,0,bajo,L,H-bajo)
      if(L<2.5)continue
      const calle=f.frenteZ>.71
      for(let y=bajo+.23;y<H-.1;y+=n===2?.235:.47)f.paño('solid',0xc59e83,.02,y,L-.041,.013,.018)
      for(let k=k0;k<k1;k++){
        const y=k*paso+.57
        if(!k&&calle){
          for(const [a,e] of [[.09,.388],[.612,.914]]){
            f.paño('solid',0x686e6a,a*L,.32,(e-a)*L,2.52,.079)
            for(let Y=.39;Y<2.79;Y+=n===2?.12:.20)
              f.paño('solid',0x939791,a*L+.039,Y,(e-a)*L-.08,.023,.095)
          }
          f.paño('glass',0x475351,L*.401,.77,L*.198,1.97,.087)
          f.paño('steel',0x6b736d,L*.497,.76,.062,1.98,.096)
          for(let j=0;j<4;j++)f.pieza('cement',0x8f9188,L*.382,.20+j*.145,L*.236,.148,.022,1.22-j*.255)
          continue
        }
        f.paño('steel',0x49514e,.185,y,L-.37,1.79,.040)
        f.paño('glass',0x52656b,.24,y+.064,L-.48,1.68,.060)
        for(let u=.87;u<L-.36;u+=n===2?1.05:1.66)
          f.paño('steel',0x4c5551,u,y+.063,.043,1.67,.087)
        if(calle)f.pieza('solid',color,.047,y-.23,L-.095,.18,.015,.127)
      }
      f.pieza('solid',color,.04,H-.24,L-.081,.25,.013,.112)
    }
    const roof=r.map(p=>new T.Vector2(...p))
    for(const tri of T.ShapeUtils.triangulateShape(roof,[])){
      const v=tri.map(i=>[r[i][0],H+relieve(...r[i],H),r[i][1]]),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa0a298)
    }
  }
}

function andénP49Calle85(b,n){
  const q=(x,y,z)=>[x,y,z-(x+325)*.0258]
  const x=-343.25,z=823.91
  b.box('steel',0x6f7971,...q(x,1.14,z),2.01,1.95,1.07,.0258)
  b.box('steel',0x59635c,...q(x,2.17,z),2.16,.14,1.19,.0258)
  b.box('glass',0x485e5a,...q(x,1.61,z+.55),1.76,.70,.056,.0258)
  for(const [u,y,c] of [[-.52,.63,0xbcb9aa],[.01,.71,0x9c8c68],[.48,.62,0xa66c5d]])
    b.box('solid',c,...q(x+u,y,z+.554),.39,.51,.012,.0258)
  b.box('solid',0xadad9e,...q(x-2.01,.72,z),.87,.066,.48,.0258)
  for(const u of [-2.33,-1.69])
    b.rod('steel',0x777e73,q(x+u,.23,z),q(x+u,.69,z),.033,.031,8)
  for(const u of [-334.47,-330.84])
    b.rod('steel',0x717a70,q(u,.23,824.66),q(u,.77,824.66),.062,.058,8)
  const [a,c]=[-336.08,840.91],y=.25
  b.box('cement',0x969288,a,y,c,1.07,.103,1.08,.026)
  b.box('solid',0x6d614b,a,y+.06,c,.88,.042,.88,.026)
  b.rod('solid',0x777159,[a,y,c],[a+.048,2.69,c+.072],.067,.042,8)
  for(let k=0;k<(n===2?8:5);k++){
    const u=k*2.39996
    b.rod('solid',0x657b4d,[a+.047,2.18,c+.074],[a+.53*Math.cos(u),2.69+.17*(k%3),c+.48*Math.sin(u)],.21,.089,8)
  }
  for(const dx of [-2.49,-1.49]){
    b.box('solid',0x77745f,...q(x+dx,.48,z+.49),.39,.081,.43,.021)
    for(const u of [-.15,.15])b.rod('steel',0x71796e,q(x+dx+u,.23,z+.63),q(x+dx-u,.51,z+.41),.022,.021,7)
  }
  for(let j=0;j<6;j++){
    const a=-332.85+j*2.06
    b.face('paint',[q(a,.208,826.46),q(a+.15,.208,826.46),q(a+1.12,.208,824.43),q(a+.97,.208,824.43)],0xe5e1d7)
  }
  const u=-338.3,v=829.82
  b.face('paint',[q(u,.209,v-.47),q(u,.209,v-.19),q(u-2.1,.209,v-.19),q(u-2.1,.209,v-.47)],0xe0dcd2)
  b.face('paint',[q(u-2.10,.209,v-.65),q(u-2.10,.209,v+.014),q(u-2.83,.209,v-.33)],0xe0dcd2)
  for(const [X,Z] of [[-343.92,824.75],[-321.29,823.09]]){
    b.rod('steel',0x7a817a,q(X,.23,Z),q(X,2.87,Z),.044,.040,8)
    const d=.303,v=[q(X-d,2.54,Z-.061),q(X,2.54+d,Z-.061),q(X+d,2.54,Z-.061),q(X,2.54-d,Z-.061)]
    b.face('solid',v,0xcda347);b.face('solid',v.slice().reverse(),0x9c8b66)
  }
}

function frentesCarreraDiecinueveBP48(b,[id,pisos,,ring],n,altura,T,mats){
  const kuepa=id===1791979744,torre=id===810095084,plazoleta=id===1617136289,solar=id===35449388,sur=!kuepa&&!torre
  const ladrilloSur=id===1126395270||id===390767877
  const H=pisos*3.13+.17,tono=kuepa||ladrilloSur?0xa97255:torre?0xbbbfb9:plazoleta?0xe2e0d8:solar?0xb17b5b:0xcbbba0
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.09))
  const P=(x,y,z)=>[x,y+relieve(x,z,y),z]
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,giro),l=f.largo
    if(l<.11)continue
    f.paño('solid',tono,0,-.26,l,H+.26)
    if(l<2.3)continue
    const calle=sur?f.frenteZ<-.71:f.frenteZ>.71
    if(kuepa||ladrilloSur||solar)for(let y=.18;y<H-.12;y+=n===2?.232:.464)
      f.paño('solid',0xbe9b83,.018,y,l-.038,.015,.015)
    for(let k=0;k<pisos;k++){
      const y=k*3.13+.52
      if(calle&&sur&&k===0){
        for(const [a,e,c] of [[.08,.35,0x87453e],[.39,.67,0x516c55],[.70,.93,0x8d4d44]]){
          f.paño('glass',0x65726a,a*l,.31,(e-a)*l,2.10,.065)
          f.pieza('solid',c,a*l,2.43,(e-a)*l,.33,.044,.55)
        }
      }else{
        const N=Math.max(1,Math.round(l/(torre?2.26:3.26))),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.26,e=(j+1)*w-.26
          if(e-a<.21)continue
          f.paño('steel',0x5b6560,a,y,e-a,1.80,.054)
          f.paño(sur&&!solar?'solid':'glass',sur?0x61706b:0x576b6c,a+.039,y+.063,e-a-.078,1.68,.084)
          if(sur&&k&&calle&&(j%2===0||plazoleta||solar)){
            const D=plazoleta?.52:.41
            f.pieza('solid',tono,a-.022,y-.30,e-a+.042,.28,.023,D)
            f.paño('solid',tono,a-.020,y-.026,e-a+.038,.41,D+.025)
            f.paño('steel',0x757d74,a,y+.39,e-a,.052,D+.046)
          }
        }
        if(calle&&!torre)f.pieza('solid',tono,.058,y-.31,l-.12,.36,.024,.28)
      }
    }
    if(kuepa&&calle&&l>10){
      for(const [a,e,tono] of [[.17,.32,0x454b46],[.34,.49,0x9d4c41],[.53,.69,0x484d49],[.71,.88,0x8e4943]])
        f.paño('solid',tono,l*a,.28,l*(e-a),.33,.112)
      const clave=kuepaP48Calle85(T,mats),p=(x,y)=>f.punto(x,y,.123)
      if(clave){
        const a=l*.12,e=a+1.49,Y=H-5.05
        const v=[p(a,Y),p(a,Y+5.03),p(e,Y+5.03),p(e,Y)]
        const uv=giro>0?[0,0,1,0,1,1,0,1]:[0,1,1,1,1,0,0,0]
        b.face(clave,giro>0?v:v.reverse(),0xffffff,uv)
      }
    }
    if(torre){
      f.paño('solid',0xd0d1cb,l*.154,.13,l*.085,H-.27,.121)
      f.paño('solid',0xb1b5af,l*.83,.12,l*.12,H-.29,.127)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa3a599)
  }
  if(plazoleta){
    b.box('cement',0xb0ad9c,...P(-307.48,H+.45,883.67),2.53,.90,2.4,.027)
    b.rod('steel',0x68736a,P(-308.14,H+.64,882.63),P(-308.14,H+2.45,882.63),.034,.021,8)
  }
}

function esquinasCarreraDiecinueveBP48(b,n){
  for(const [x,z] of [[-306.8,821.01],[-312.4,821.28]]){
    b.rod('steel',0x6f766f,[x,.26,z],[x,2.66,z],.046,.026,8)
    const N=n===2?10:8
    for(let i=0;i<N;i++){
      const p=a=>[x+1.46*Math.cos(a),2.32,z+1.37*Math.sin(a)]
      const v=[[x,2.66,z],p((i+1)*2*Math.PI/N),p(i*2*Math.PI/N)]
      b.face('solid',v,0xab443d);b.face('solid',v.slice().reverse(),0x8f3b37)
    }
  }
  for(const x of [-304.7,-303.58,-302.55]){
    const z=822.23
    for(const a of [-.23,.23])b.rod('steel',0x747d76,[x+a,.22,z],[x+a,.90,z],.035,.035,7)
    b.rod('steel',0x747d76,[x-.23,.90,z],[x+.23,.90,z],.035,.035,7)
  }
  for(const [x,z] of [[-288.31,843.16],[-290.31,843.22],[-292.31,843.28],[-294.31,843.34]]){
    b.box('solid',0xac8c46,x,.246,z,.46,.071,.24,.027)
    b.rod('solid',0xc5a74f,[x,.29,z],[x,.92,z],.049,.041,7)
    b.rod('solid',0xe2dfd2,[x,.66,z],[x,.72,z],.053,.052,7)
  }
  for(const [x,z] of [[-302.51,813.72],[-298.92,810.21]]){
    b.rod('steel',0x777f76,[x,.23,z],[x,4.38,z],.036,.030,8)
    const v=[[x,4.33,z],[x,3.31,z],[x-.97,3.18,z+.19],[x-1.13,4.12,z+.19]]
    b.face('solid',v,0x657d52);b.face('solid',v.slice().reverse(),0x718b5b)
  }
  const x=-287.91,z=842.97
  b.rod('steel',0x777f76,[x,.23,z],[x,2.74,z],.050,.044,8)
  for(let j=0;j<18;j++){
    const a=j*Math.PI/9,e=(j+1)*Math.PI/9,p=t=>[x+.27*Math.cos(t),2.42+.27*Math.sin(t),z-.029]
    b.face('solid',[[x,2.42,z-.029],p(e),p(a)],0xe0e0d9)
  }
}

function bloquesP50Calle85(b,[id,pisos,,ring],n,altura,T){
  const esquina=id===1046160861,sur=id===1488252832,locales=id===38824617
  const bloquesSur=id===422234051||id===1773436970
  const valla=id===2068349099,retirado=id===565204903
  const tono=esquina?0x9a634e:bloquesSur?0xaf7658:valla?0xc2c5bf:retirado?0xb6a88d:sur?0xb27a5b:0xaf7960,paso=3.09,H=(esquina?3:pisos)*paso+.20
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const relieve=(x,z,y)=>(base-altura(x,z))*Math.min(1,Math.max(0,y/3.10))
  for(let i=0;i<ring.length;i++){
    const f=fachada(b,ring[i],ring[(i+1)%ring.length],relieve,giro),L=f.largo
    if(L<.08)continue
    f.paño('solid',tono,0,-.22,L,H+.22)
    if(L<2.1)continue
    const calle=sur||bloquesSur?f.frenteZ<-.58:f.frenteZ>.56||Math.abs(f.frenteX)>.85&&L>12
    if(!valla&&!retirado)for(let y=.18;y<H-.10;y+=n===2?.236:.47)f.paño('solid',esquina?0xb08069:sur||bloquesSur?0xc29d86:0xb68b73,.03,y,L-.061,esquina?.012:.009,.012)
    for(let k=0;k<(esquina?3:pisos);k++){
      const y=k*paso+.56
      if(calle&&esquina){
        f.paño('steel',0x384540,L*.063,y,L*.872,1.91,.046)
        f.paño('glass',k?0x546660:0x465852,L*.066,y+.048,L*.866,1.82,.073)
        for(let a=L*.093;a<L*.924;a+=n===2?1.16:1.73)
          f.paño('steel',0x3d4842,a,y+.047,.052,1.83,.101)
        f.pieza('cement',0xbbb9ad,L*.053,y-.25,L*.889,.24,.031,.21)
        if(!k){
          f.pieza('steel',0x636760,.043,2.66,L-.084,.11,.02,.29)
          for(let a=L*.071;a<L*.93;a+=n===2?.173:.291)
            f.paño('steel',0x424945,a,y+.031,.024,1.45,.118)
        }else if(k===1){
          const e=L*.88,a=L*.071,d=1.07
          f.pieza('cement',0xbebfb4,a,y-.47,e-a,.31,.08,d)
          f.pieza('cement',0xcccfc4,a,y-.22,e-a,.47,d-.01,.124)
          for(let u=a+.17;u<e-.19;u+=n===2?.31:.55){
            const q=(y,d)=>f.punto(u,y,d)
            b.rod('solid',0x687b4f,q(y+.10,d-.32),q(y+.60,d-.29),.123,.064,8)
          }
          for(let u=a+.30;u<e-.17;u+=n===2?.46:.73){
            const p=y=>f.punto(u,y,d+.01)
            b.rod('solid',0x6a8150,p(y+.18),p(y+.55),.155,.091,8)
          }
          for(const [u,c] of [[.17,0xe2d8bc],[.33,0xd7c08e],[.69,0xdcd8c7]]){
            f.paño('solid',c,L*u,y+.82,.49,.35,.147)
          }
        }
      }else{
        if(valla){
          f.paño('steel',0x626e6e,.067,y-.044,L-.134,1.96,.056)
          f.paño('glass',0x60747e,.11,y+.024,L-.22,1.83,.086)
          for(let q=.51;q<L-.13;q+=n===2?1.06:1.72)
            f.paño('steel',0x6b7a7e,q,y+.02,.042,1.84,.108)
          f.pieza('solid',0xc7cac1,.033,y-.30,L-.068,.27,.020,.19)
          continue
        }
        if(calle&&locales&&!k){
          f.paño('glass',0x4f605b,.18,.26,L-.36,2.37,.087)
          for(const [u,v] of [[.10,.32],[.39,.59],[.70,.91]])for(let j=0;j<6;j++){
            const a=L*(u+(v-u)*j/6),e=L*(u+(v-u)*(j+1)/6)
            const viga=[f.punto(a,2.68,.15),f.punto(a,2.42,.84),f.punto(e,2.42,.84),f.punto(e,2.68,.15)]
            const c=j%2?0xe3dcd0:0x9e4d42
            b.face('solid',viga,c);b.face('solid',viga.slice().reverse(),c)
          }
          continue
        }
        if(calle&&bloquesSur&&k){
          f.pieza('cement',0xc8bca5,.05,y-.32,L-.10,.27,.021,.24)
        }
        if(calle&&!sur&&!bloquesSur){
          f.pieza('solid',0xd4c6b1,.06,y-.31,L-.12,.25,.023,.19)
          for(const u of [L*.08,L*.31,L*.71,L*.91])f.paño('solid',0xd2c2ab,u,.23,L*.035,H-.43,.121)
        }
        const N=Math.max(1,Math.round(L/3.14))
        for(let j=0;j<N;j++){
          const a=j*L/N+.31,e=(j+1)*L/N-.30
          if(e-a<.23)continue
          f.paño('steel',0x606762,a,y,e-a,1.76,.045)
          f.paño('glass',0x5b6b67,a+.05,y+.055,e-a-.10,1.65,.082)
          if((sur||retirado)&&calle&&k){
            f.pieza('solid',tono,a-.12,y-.21,e-a+.24,.44,.027,.74)
            f.paño('steel',0x68716a,a-.09,y+.59,e-a+.18,.046,.78)
            for(let u=a+.02;u<e+.04;u+=n===2?.19:.33)
              f.paño('steel',0x68716a,u,y+.20,.024,.39,.78)
          }
        }
      }
    }
    if(calle&&esquina){
      const ala=[f.punto(.05,H+.089,.02),f.punto(.05,H+.089,.81),f.punto(L-.05,H+.089,.81),f.punto(L-.05,H+.089,.02)]
      b.face('cement',ala,0xbdc0b6);b.face('cement',ala.slice().reverse(),0xb4b7ad)
      f.pieza('cement',0xc1c2b6,.059,H-.034,L-.118,.127,.021,.82)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],H+relieve(...ring[i],H),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x969a90)
  }
  if(retirado){
    const x=-398.23,z=774.13,p=(u,y,d)=>[u,y+relieve(u,d,y),d]
    b.rod('steel',0x818985,p(x,H,z),p(x,H+2.62,z),.032,.019,8)
    b.rod('steel',0x818985,p(x-.68,H+2.16,z),p(x+.68,H+2.16,z),.015,.015,6)
  }
  if(valla){
    const p=(x,y,z)=>[x,y+relieve(x,z,y),z]
    for(const x of [-348.34,-335.63]){
      b.rod('steel',0x525955,p(x,H,793.1),p(x,H+3.22,793.1),.059,.053,9)
      b.rod('steel',0x525955,p(x,H,791.9),p(x,H+2.96,793.1),.051,.052,8)
    }
    b.box('solid',0x292d2c,...p(-341.99,H+2.37,793.43),13.43,2.89,.27,.018)
    b.box('steel',0x616c66,...p(-342.10,H+.69,793.12),13.56,.18,.41,.018)
    for(const [x,c] of [[-347,0xa99b79],[-343.3,0x667e8b],[-340.81,0xb57f71],[-338.08,0x7b876d]])
      b.box('solid',c,...p(x,H+.39,793.13),1.83,.39,.032,.018)
  }
  if(sur){
    const p=(x,y,z)=>[x,y+relieve(x,z,y),z]
    const [a,e,z]=[-371.07,-360.26,873.20]
    for(const x of [a+.63,e-.76]){
      b.rod('steel',0x6d776d,p(x,H,z+.12),p(x,H+2.69,z+.12),.051,.044,8)
      b.rod('steel',0x6d776d,p(x,H,z+1.84),p(x,H+2.42,z+.14),.047,.039,8)
    }
    b.box('solid',tono,...p(-365.62,H+.38,880.88),3.26,.77,2.60,.031)
    const v=[p(a,H+.81,z),p(a,H+2.75,z),p(e,H+2.75,z),p(e,H+.81,z)]
    b.face('solid',v,0x759463);b.face('steel',v.slice().reverse(),0x686e64)
    b.face('solid',[p(a+.10,H+.87,z-.027),p(a+.10,H+1.28,z-.027),p(e-.10,H+1.28,z-.027),p(e-.10,H+.87,z-.027)],0xe3e0d4)
  }
}

function esquinasP50Calle85(b,n){
  const marca=(x,z)=>[x,.217,z]
  b.face('solid',[marca(-360.43,824.3),marca(-359.91,824.3),marca(-359.91,822.4),marca(-360.43,822.4)],0xdcdcd2)
  b.face('solid',[marca(-360.94,822.4),marca(-359.43,822.4),marca(-360.18,821.32)],0xdcdcd2)
  for(let z=822.93;z<826.9;z+=.71){
    const v=[marca(-362.44,z),marca(-361.66,z+.33),marca(-361.66,z+.43),marca(-362.44,z+.10)]
    b.face('solid',v.slice().reverse(),0xdcdcd2)
  }
  const x=-373.27,z=824.38
  b.box('steel',0x757b70,x,.91,z,1.36,1.19,.74,.013)
  b.box('solid',0xa29b74,x,.53,z+.38,1.07,.58,.035,.013)
  for(const [u,c] of [[-.34,0xc7a35a],[.04,0xc89455],[.35,0xa1a468]])
    b.box('solid',c,x+u,1.50,z,.21,.14,.28,.03)
  b.rod('steel',0x797b6f,[x,.30,z],[x,2.48,z],.039,.025,9)
  const colores=[0xefc438,0x75a44f,0xbe4d48,0x507db5]
  const R=n===2?12:8
  for(let i=0;i<R;i++){
    const p=a=>[x+1.37*Math.cos(a),2.24,z+1.36*Math.sin(a)]
    const v=[[x,2.48,z],p((i+1)*2*Math.PI/R),p(i*2*Math.PI/R)]
    const c=colores[Math.floor(i*4/R)]
    b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
  }
  b.box('solid',0xc5a65f,x+1.35,.66,z+.54,.48,.75,.055,.19)
  const q=(x,y,d)=>[x,y,842.87-.029*(x+360)+d]
  b.rod('steel',0x6d756d,q(-369.70,.23,0),q(-369.70,2.74,0),.039,.036,8)
  b.box('solid',0xd3d4cd,...q(-369.70,2.33,.012),.33,.62,.048,.021)
  const a=-351.04,Z=866.19
  b.box('steel',0x717970,a,1.27,Z,.91,2.12,.18,.03)
  b.box('solid',0xbcbfb3,a,1.47,Z-.101,.77,1.42,.025,.03)
  b.box('solid',0xc29478,a+.08,1.58,Z-.121,.38,.81,.018,.03)
  for(const x of [-378.24,-356.12]){
    const z=843.06-(x+360)*.029
    b.rod('steel',0x858980,[x,.23,z],[x,7.63,z],.082,.047,9)
    for(const dir of [-1,1]){
      b.rod('steel',0x858980,[x,7.59,z],[x,7.73,z+dir*1.71],.050,.031,8)
      b.box('steel',0x93978d,x,7.70,z+dir*1.69,.19,.079,.43)
    }
  }
  const X=-369.81,W=865.63
  b.rod('steel',0x6c766e,[X,.28,W],[X,2.43,W],.031,.025,8)
  for(let i=0;i<8;i++){
    const p=a=>[X+1.22*Math.cos(a),2.21,W+1.16*Math.sin(a)]
    const v=[[X,2.43,W],p((i+1)*Math.PI/4),p(i*Math.PI/4)]
    b.face('solid',v,i<4?0xac7762:0x7a8d69);b.face('solid',v.slice().reverse(),i<4?0xac7762:0x7a8d69)
  }
  b.box('steel',0x7b8278,X,.74,W,1.08,.62,.54,.018)

}


function bordePasarelaP51Calle85(b,n){
  for(const [x,z] of [[-389.22,822.05],[-385.03,821.96],[-382.31,821.87]]){
    b.box('cement',0xa4a096,x,.38,z,1.49,.31,.73,.027)
    for(let i=0;i<5;i++){
      const a=i*2.39996
      b.rod('solid',0x68824f,[x,.52,z],[x+.41*Math.cos(a),.83+.065*(i%3),z+.29*Math.sin(a)],.155,.093,8)
      b.rod('solid',0xa65654,[x+.38*Math.cos(a),.81,z+.25*Math.sin(a)],[x+.42*Math.cos(a),.93,z+.29*Math.sin(a)],.068,.038,7)
    }
  }
  const x=-399.05,z=845.61
  b.box('steel',0x67776e,x,.97,z,.82,1.56,.25,.022)
  for(const [u,y,c] of [[-.21,.81,0xad886c],[-.04,.95,0x60857d],[.13,1.09,0x967b87]])
    b.box('solid',c,x+u,y,z-.131,.21,.17,.024,.022)
  b.rod('steel',0x868f85,[-402.22,.19,846.73],[-402.22,7.11,846.73],.093,.062,9)
  b.box('steel',0x717e75,-402.22,5.46,846.73,.56,1.03,.62,.019)
  for(const d of [-.31,.32])for(let i=0;i<(n===2?7:5);i++){
    const J=n===2?7:5,p=a=>[-402.22+a*11.3,6.60-.51*Math.sin(Math.PI*a),846.73+d+.41*a]
    b.rod('steel',0x535e55,p(i/J),p((i+1)/J),.017,.017,6)
  }
  const xP=-436.99,zP=834.68
  for(const [a,y,c] of [[-.20,1.06,0x7c6b8c],[-.071,.83,0x6d8b80],[.021,1.26,0x926468],[.12,.69,0xa59278]])
    b.box('solid',c,xP+a,y,zP-.344,.090,.20,.008,0)
  b.rod('steel',0x747c72,[-410.83,.24,846.18],[-410.83,.274,846.18],.367,.367,16)
  b.box('solid',0x547e79,-408.21,.252,847.34,.89,.029,.52,.17)
  b.box('solid',0xd6d7cb,-408.83,.244,847.71,.39,.019,.32,.27)
  const X=-414.73,Z=851.03,H=7.67
  b.rod('solid',0x766d54,[X,.23,Z],[X+.18,H,Z],.138,.065,8)
  for(let i=0;i<(n===2?11:7);i++){
    const a=i*2.39996,r=1.12+.27*(i%3),x=X+.18+r*Math.cos(a),z=Z+r*Math.sin(a)
    b.rod('solid',0x647e52,[X+.18,H,Z],[x,H-.34,z],.095,.020,7)
    b.rod('solid',0x718859,[X+.18+.48*r*Math.cos(a),H-.10,Z+.48*r*Math.sin(a)],[x,H-.59,z],.113,.028,7)
  }

}

function texturaPasarelaP52Calle85(T,mats,grafiti){
  const clave=grafiti?'GrafitiCircularPasarelaP52':'BusZonaPasarelaP52'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=512
    const g=c.getContext('2d')
    if(grafiti){
      g.lineCap='round';g.lineJoin='round';g.strokeStyle='#bd534f';g.lineWidth=47
      g.beginPath();g.ellipse(251,247,166,160,-.16,.16,6.27);g.stroke()
      g.strokeStyle='#e9ded1';g.lineWidth=24
      g.beginPath();g.moveTo(98,304);g.bezierCurveTo(203,167,231,346,312,264);g.quadraticCurveTo(369,205,425,249);g.stroke()
      g.lineWidth=14;g.beginPath();g.moveTo(141,208);g.lineTo(192,149);g.lineTo(276,191);g.stroke()
    }else{
      g.fillStyle='#dfded1';g.textAlign='center';g.textBaseline='middle'
      g.font='800 167px Arial, sans-serif';g.fillText('BUS',256,134,464);g.fillText('ZONA',256,361,464)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
  }
  return clave
}

function casetasPasarelaP52Calle85(b,n,T,mats){
  const x=-401.72,z=811.52
  b.box('steel',0x7e8881,x,1.29,z,1.83,2.15,1.15,.29)
  b.box('steel',0x5e6a63,x,2.42,z,2.04,.14,1.42,.29)
  b.box('steel',0x606d65,x-.08,1.32,z-.617,1.44,1.06,.116,.29)
  b.box('glass',0x485c54,x-.08,1.60,z-.686,1.13,.45,.089,.29)
  b.box('solid',0x648069,x-.02,2.10,z-.637,1.70,.23,.060,.29)
  b.box('steel',0x5a675e,x-.82,.94,z-.45,.56,.08,.30,.29)
  const puesto=(x,z,c)=>{
    b.rod('steel',0x7d867a,[x,.24,z],[x,2.45,z],.037,.028,8)
    const L=n===2?12:8
    for(let i=0;i<L;i++){
      const p=a=>[x+1.08*Math.cos(a),2.17,z+1.03*Math.sin(a)]
      const v=[[x,2.45,z],p((i+1)*2*Math.PI/L),p(i*2*Math.PI/L)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
    b.box('steel',0x737d71,x,.75,z,1.18,.57,.51,.29)
    for(const [u,color] of [[-.39,0xb75447],[.36,0xd1b24e]]){
      b.box('solid',color,x+u,.40,z-.67,.34,.16,.31,.014)
      b.box('solid',color,x+u,.63,z-.80,.34,.37,.072)
    }
  }
  puesto(-394.96,815.39,0x526f97)
  puesto(-388.91,818.88,0x788079)
  b.box('steel',0x737e74,-396.82,1.23,819.05,.82,1.72,.16,.016)
  for(const [y,c] of [[.69,0xc49676],[.97,0x8aa09d],[1.24,0xb27871],[1.53,0xc2b790]])
    b.box('solid',c,-396.82,y,819.15,.60,.17,.033,.016)
  const m=texturaPasarelaP52Calle85(T,mats,true)
  if(m)b.face(m,[[-437.31,1.03,834.327],[-437.31,1.74,834.327],[-436.65,1.74,834.327],[-436.65,1.03,834.327]],
    0xffffff,[1,0,1,1,0,1,0,0])
  b.box('steel',0x69776e,-412.43,.79,844.41,1.34,1.10,.63,.07)
  b.box('solid',0x955351,-412.37,.83,844.076,.48,.36,.045,.07)
  if(m)b.face(m,[[-412.98,.36,844.049],[-412.98,1.04,844.049],[-412.52,1.04,844.049],[-412.52,.36,844.049]],
    0xffffff,[1,0,1,1,0,1,0,0])
  const q0=(x,y,z)=>[x,y,z-.226*(x+398)]
  for(const [a,e] of [[-393.8,-389.98],[-389.92,-385.73]]){
    b.face('paving',[q0(a,.28,817.61),q0(a,.28,818.32),q0(e,.28,818.32),q0(e,.28,817.61)],0xab7662,
      [0,0,0,.65,(e-a)*.56,.65,(e-a)*.56,0])
  }
  for(const x of [-390.72,-388.79]){
    const z=817.42,H=x<-390?4.45:5.31
    b.rod('solid',0x847666,q0(x,.22,z),q0(x+.12,H,z-.08),.083,.045,8)
    for(let j=0;j<7;j++){
      const a=j*Math.PI*2/7,r=.57+.15*(j%3)
      b.rod('solid',0x637e53,q0(x+.12,H,z-.08),q0(x+.12+r*Math.cos(a),H-.36,z-.08+r*Math.sin(a)),.095,.027,7)
    }
  }
  const xM=-392.31,zM=818.69
  for(const d of [-.62,.62]){
    b.rod('solid',0x373d39,q0(xM+d,.41,zM-.07),q0(xM+d,.41,zM+.07),.205,.205,10)
    b.rod('steel',0x7a837c,q0(xM+d,.41,zM-.081),q0(xM+d,.41,zM+.081),.091,.091,8)
  }
  b.rod('steel',0x525e55,q0(xM-.60,.42,zM),q0(xM+.21,.70,zM),.044,.044,7)
  b.rod('steel',0x525e55,q0(xM+.61,.41,zM),q0(xM+.43,.94,zM),.037,.037,7)
  b.box('solid',0x9e4843,...q0(xM-.53,.87,zM),.44,.37,.36,.21)
  b.box('solid',0x514e48,...q0(xM-.11,.76,zM),.54,.095,.26,.21)
  const zD=841.92,xD=-414.91
  b.rod('steel',0x767c72,[xD,.205,zD],[xD,.232,zD],.298,.295,14)
  for(let a=-.32;a<=.32;a+=.069)
    b.rod('steel',0x616a60,[xD+a,.238,zD-.62],[xD+a,.238,zD-.28],.015,.015,7)
  const poste=-387.62,zS=822.79
  b.rod('steel',0x838780,q0(poste,.23,zS),q0(poste,2.72,zS),.039,.035,8)
  b.rod('solid',0xe7e1d5,q0(poste,2.43,zS-.035),q0(poste,2.43,zS+.050),.265,.265,21)
  const calzada=texturaPasarelaP52Calle85(T,mats,false)
  const q=(a,z)=>[-403.3+(z-829.2)*.312+a,.217,z]
  if(calzada)b.face(calzada,[q(-.94,816.61),q(-.94,820.46),q(.76,820.46),q(.76,816.61)],0xffffff,[0,1,0,0,1,0,1,1])
}

export function detalle({b,t,d,n,altura,T,mats}) {
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===1046160861)){
    esquinasP50Calle85(b,n)
    bordePasarelaP51Calle85(b,n)
    casetasPasarelaP52Calle85(b,n,T,mats)
  }
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===79247351))andénP49Calle85(b,n)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===1791979744))esquinasCarreraDiecinueveBP48(b,n)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===554358899))medianaYFrentesP47Calle85(b,n,T,mats)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===2133219365))esquinasDiecinueveP46Calle85(b,n)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===488565019))andenesYMedianaP43Calle85(b,n,T,mats)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===1494151763))paraderoYTáctilP44Calle85(b,T,mats)
  if(n&&t.id==='-1_4'&&d[originales]?.some(([id])=>id===1458697873))adoquínYObraP45Calle85(b,n,T,mats)
  if(n&&t.id==='0_4'&&d[originales]?.some(([id])=>id===1452264494))paraderoNorteP42Calle85(b,n)
  if(n&&t.id==='0_4'&&d[originales]?.some(([id])=>id===1602854379))aceraDieciséisAP41Calle85(b,n,T,mats)
  if(n&&t.id==='0_4'&&d[originales]?.some(([id])=>id===959728085))ambosBordesDieciséisP40Calle85(b,n)
  if(n&&t.id==='0_4'&&d[originales]?.some(([id])=>id===1108869473)){
    refugioQuinceP37Calle85(b,n)
    mobiliarioCountryP38Calle85(b)
  }
  if(n&&t.id==='1_4'&&d[1].some(([id])=>id===1357436499)){
    frenteMilhojaP36Calle85(b,n,altura,T,mats)
    cruceMilhojaP36Calle85(b,n,T,mats)
    láminaObraP36Calle85(b,n)
  }
  if(n&&t.id==='1_4'&&d[originales]?.some(([id])=>id===1855265906))calleYCerramientoP35Calle85(b,n,T,mats)
  if(n&&t.id==='1_4'&&d[1].some(([id])=>id===589442402)){
    lecturaSmartFitPunto34Calle85(b,n,T,mats)
    panelesCulturalesPunto34Calle85(b,T,mats)
    if(d[1].some(([id])=>id===500771575))alcorquesYLocalPunto34Calle85(b,n)
  }
  if(n&&t.id==='1_4'&&d[originales]?.some(([id])=>id===287357529))bordeComerciosPunto33Calle85(b,n)
  if(n&&t.id==='1_4'){
    if(d[originales]?.some(([id])=>id===1888045639)){
      parqueTreceAvenida85(b,n)
      entornoCruceTrece85(b,d,n,altura)
      cruceAdoquinTrece85(b,n,T,mats)
    }
    if(d[originales]?.some(([id])=>id===1470883878)){
      parqueoOesteTrece85(b,n,T,mats)
      andenesOesteTrece85P32(b,n,mats)
    }
    if(d[1].some(([id])=>id===1546875844)){
      pielYEsculturasAc85(b,n,T,mats)
      parqueoAcHorario85(b,T,mats)
    }
  }
  if(n&&t.id==='2_4'){
    if(d[originales]?.some(([id])=>id===848846413))retirosCarreraDoce85(b,n)
    if(d[originales]?.some(([id])=>id===876441722)){
      mobiliarioCarreraDoce85(b,n,T,mats)
      detalleDoceOeste85(b,n,altura)
      muralesCarreraDoce85(b,n)
    }
    if(d[originales]?.some(([id])=>id===1150696574))localesBarrioOnce85(b,n,T,mats)
    if(d[originales]?.some(([id])=>id===1578034173))materasAzulesOnce85(b,n)
    if(d[1].some(([id])=>id===811960218)){
      esquinaOnce85(b,n,altura,T,mats)
      escalinataAmadeus85(b,n,altura)
      remateAmadeus85(b,n,altura)
      fachadaLocalOnce85(b,n,altura)
      plazaCorredorOnce85(b,n)
      bancasYCanalOnce85(b,n)
      detallesPaseoOnce85(b,n,altura)
    }
    retirosDecimaOeste85(b,n,true,T,mats)
    retirosDecimaOeste85(b,n,false,T,mats)
    floraNotaria85(b,n)
  }
  if(t.id==='3_4'){
    espacioCarreraNovena85(b,n)
    if(n){
      plazoletaCarreraNovena85(b,n)
      if(T&&mats)cartelesNovena85(b,T,mats,altura)
      andenesFrenteNovena85(b,n)
      andenesDecima85(b,n)
    }
  }
  if(t.id==='5_4'&&n===2)cruceCiclista(b,d)
  if(t.id==='5_4'&&n>0&&d[originales]?.some(([id])=>id===449839619))jardinTorreVidrio(b,n)
  if(t.id==='5_4')vado85(b,n)
  if(t.id==='4_4'){
    vadoGimnasio(b,n)
    if(n){
      antejardinCarrera8(b,n)
      plazaFrentePabellon85(b,n)
      parqueElRetiro85(b,n)
      gimnasioEsquinaCarrera8(b,n)
      mobiliarioCruceCarrera8(b,n)
    }
  }
  for (const [id,pisosCatastro,,ring] of d[originales]??[]) {
    const pisos=id===340796989?14:id===1811098152?1:id===1486057694?12:id===1375186979?12:id===280138264?4:pisosCatastro
    const {celda,tipo,paso} = modelos.get(id)
    if(t.id!==celda) continue
    if(tipo==='frenteComercialHotelDoce85'){
      frenteComercialHotelDoce85(b,[id,pisos,,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='frenteBrandDoce85'){
      frenteBrandDoce85(b,ring,n,altura,T,mats)
      continue
    }
    if(tipo==='panelesMetalCarreraDoce85'){
      panelesMetalCarreraDoce85(b,ring,n,altura,T,mats)
      continue
    }
    if(tipo==='ladrilloAlNorteBBC'){
      ladrilloAlNorteBBC(b,[id,pisos,,ring],n,altura,T)
      continue
    }
    if(tipo==='graficaVecinaGef85'){
      graficaVecinaGef85(b,[id,pisos,,ring],n,altura,T)
      continue
    }
    if(tipo==='almiranteColon85'){
      almiranteColonCountry85(b,[id,pisos,null,ring],n,altura,T,mats)
      patioAlmiranteColonP39Calle85(b)
      continue
    }
    if(tipo==='frentesCarreraDieciocho85'){
      frentesCarreraDieciochoP43Calle85(b,[id,pisos,null,ring],n,altura,T)
      continue
    }
    if(tipo==='esquinasP50Calle85'){
      bloquesP50Calle85(b,[id,pisos,null,ring],n,altura,T)
      continue
    }
    if(tipo==='oficinasP49Calle85'){
      oficinaP49Calle85(b,[id,pisos,null,ring],n,altura,T)
      continue
    }
    if(tipo==='frentesCarreraDiecinueveBP48'){
      frentesCarreraDiecinueveBP48(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='frentesDiecinueveP46Calle85'){
      frentesCarreraDiecinueveP46Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='costadosP42Calle85'){
      costadosP42Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='frentesDieciséisAP41'){
      arquitecturaDieciséisAP41Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='frentesDieciséisP39'){
      frenteDieciséisP39Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='cremaQuinceP37'||tipo==='azulQuinceP37'){
      edificiosCarreraQuinceP37Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='preseaP35Calle85'||tipo==='kfcP35Calle85'){
      comerciosOccidenteP35Calle85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='gefCarreraTrece85'||tipo==='mariaDolores85'){
      frentesOesteTrece85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='bbcCarreraTrece85'||tipo==='tejaCarreraTrece85'||tipo==='luchaCarreraTrece85'){
      volúmenesCruceTrece85(b,[id,pisos,,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='localCentralPunto85'){
      casaCentralPunto85(b,n,altura,T,mats)
      continue
    }
    if(tipo==='bbvaPunto33Calle85'||tipo==='ropaPunto33Calle85'||tipo==='corralPunto33Calle85'){
      comerciosPunto33Calle85(b,id,ring,n,altura,T,mats)
      continue
    }
    if(tipo==='localesOficialCentral85'||tipo==='localJuliaPunto85'){
      frentesRestaurantesPunto85(b,[id,pisos,null,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='chapaNumero41'||tipo==='torreCyglo85'){
      costadoComercialPunto85(b,ring,n,altura,T,mats,tipo==='torreCyglo85')
      continue
    }
    if(tipo==='contenedorFama85'){
      contenedorFama85(b,ring,n,altura,T,mats)
      continue
    }
    if(tipo==='fachadasTrece85'){
      fachadasTrece85(b,[id,pisos,,ring],n,altura,T,mats)
      continue
    }
    if(tipo==='costadosCarreraDoce85'){
      costadosCarreraDoce85(b,id,ring,n,altura,T)
      continue
    }
    if(tipo==='obraBarrioOnce85'){
      obraBarrioOnce85(b,[id,pisos,,ring],n,altura,T)
      continue
    }
    if(tipo==='localesBarrioOnce85'){
      cubiertasFrentesOccidente85(b,[id,pisos,,ring],n,altura,T,mats)
      continue
    }
    if(id===651895622){
      torreOchenta85(b,ring,pisos,paso,n,altura,T)
      continue
    }
    if(tipo==='esquinaCurvaCarrera8'){
      esquinaCurvaCarrera8(b,ring,pisos,paso,n,altura,T)
      continue
    }
    const niveles = ring.map(([x,z])=>altura(x,z))
    const base = (Math.min(...niveles)+Math.max(...niveles))*.5
    const relieve = (x,z,h=Infinity) => {
      const desnivel=base-altura(x,z)
      // Mantener vitrinas a cota local y unir el zócalo a los pisos horizontales.
      const ajuste=tipo==='torre85'?Math.min(1,Math.max(0,(h-3.37)/6.63)):1
      return desnivel*ajuste
    }
    const casaOeste=tipo==='miradorOeste85'||tipo==='casaPiedraOeste85'||tipo==='anexoOeste85'||tipo==='casaAntiguaOeste85'
    const alto = tipo==='anexoOeste85'?3.52:.43+pisos*paso
    if(n&&id===1375186979){
      for(const [x,z,w,l,h] of [[686.8,832.3,18.3,9.5,1.03],[687.1,831.4,10.8,6.1,.65]]){
        const y=alto+relieve(x,z)+.11+(w<12?1.03:0)
        b.box('clay',0xc18b71,x,y+h/2,z,w,h,l)
        b.box('cement',0xb0ada1,x,y+h+.08,z,w+.16,.16,l+.16)
      }
      for(const x of [693.1,695.9,698.7]){
        const z=837.9,y=alto+relieve(x,z)
        b.rod('solid',0x7b8278,[x,y+.06,z-2.08],[x,y+2.05,z-2.08],.047,.047,6)
        b.rod('solid',0x7b8278,[x,y+.06,z+2.08],[x,y+2.05,z+2.08],.047,.047,6)
        b.rod('solid',0x7b8278,[x,y+2.05,z-2.16],[x,y+2.05,z+2.16],.049,.049,6)
      }
    }
    if(n&&id===1205593362)terrazaRetraidaNovena85(b,868.1,837.8,alto,relieve,n)
    if(n&&id===1837102350)terrazaRetraidaNovena85(b,865.9,898.1,alto,relieve,n)
    const area = ring.reduce((s,[x,z],i)=>{
      const [X,Z] = ring[(i+1)%ring.length]
      return s+x*Z-X*z
    },0)
    const sentido = Math.sign(area)
    const puntos = ring.map(([x,z])=>new T.Vector2(x,z))
    if(tipo==='casonaDecima85'||casaOeste)cubiertaDecima85(b,ring,alto,relieve,T,n,id===915158017,id,mats)
    for (const tri of tipo==='casonaDecima85'||casaOeste?[]:T.ShapeUtils.triangulateShape(puntos,[])) {
      const p = tri.map(i=>[ring[i][0],alto+relieve(...ring[i]),ring[i][1]])
      const uv = tri.flatMap(i=>ring[i].map(k=>k*.4))
      const invertida = (p[1][0]-p[0][0])*(p[2][2]-p[0][2])>(p[1][2]-p[0][2])*(p[2][0]-p[0][0])
      b.face('cement',invertida?[p[0],p[2],p[1]]:p,0x787975,
        invertida?[uv[0],uv[1],uv[4],uv[5],uv[2],uv[3]]:uv)
    }
    for(let i=0;i<ring.length;i++){
      const a=ring[i], e=ring[(i+1)%ring.length]
      if(Math.hypot(e[0]-a[0],e[1]-a[1])<.01) continue
      const f = fachada(b,a,e,relieve,sentido)
      if(tipo==='vidrio') muroCortina(b,f,pisos,paso,n,i)
      else if(tipo==='torre85') torreLadrillo(b,f,pisos,paso,n)
      else if(tipo==='torreBeige') torreBeige(b,f,pisos,paso,n,i)
      else if(tipo==='vecinoLadrillo') vecinoLadrillo(b,f,pisos,paso,n,i)
      else if(tipo==='torreJardin'){
        torreJardin85(b,f,pisos,paso,n,i,mats,T)
        if(i===7&&n)silleriaVuelta85(b,f,n)
      }
      else if(tipo==='prismaSur') prismaSur(b,f,pisos,paso,n,i)
      else if(tipo==='pabellon85')pabellonColumnas85(b,f,n,i,pisos,paso,altura)
      else if(tipo==='blancoTras7A')residencialClaro85(b,f,pisos,paso,n,i)
      else if(tipo==='torreClaraCarrera8')torreClaraCarrera8(b,f,pisos,paso,n,i)
      else if(tipo==='joerOeste85')fachadaJoer85(b,f,n,T,mats,i,paso)
      else if(id===159196723)capillaOccidente85(b,f,n,i)
      else if(casaOeste||tipo==='notariaOeste85')fachadasOccidentalesDecima85(b,f,id,n,T,mats,i)
      else if(tipo==='oficinaOeste85')concretoNovena85(b,f,pisos,paso,n,i)
      else if(tipo==='localPaseoOnce85')localPaseoOnce85(b,f,pisos,paso,n,T,mats)
      else if(tipo==='casonaDecima85')casaDecima85(b,f,paso,n,id===915158017)
      else if(tipo==='residencialDecima85')balconesDecima85(b,f,pisos,paso,n,id)
      else if(tipo==='pastaioNovena85')pastaioNovena85(b,f,paso,n)
      else if(tipo==='ladrilloBarrioNovena85')ladrilloBarrioNovena85(f,pisos,paso,n)
      else if(tipo==='casaTerrazaNovena85')casaTerrazaNovena85(b,f,pisos,paso,n)
      else if(tipo==='torreAzulNovena85')torreAzulNovena85(b,f,pisos,paso,n)
      else if(tipo==='comercioRetiro85')comercioRetiro85(f,pisos,paso,n)
      else if(tipo==='localNovena85')localNovena85(f,paso,n)
      else if(tipo==='balconesDelSurNovena')balconesDelSurNovena85(b,f,pisos,paso,n,i,id)
      else if(tipo==='concretoNovena')concretoNovena85(b,f,pisos,paso,n,i)
      else if(tipo==='residencialSurCarrera8'||tipo==='residencialBlancoNovena')residencialSurCarrera8(b,f,pisos,paso,n,i,id)
      else if(tipo==='torreMixtaCarrera8'||tipo==='pabellonClaroCarrera8'||tipo==='terrazaBajaCarrera8')
        frentesOccidentalesCarrera8(b,f,pisos,paso,n,i,tipo)
      else gimnasio(b,f,alto,n,i,mats,T)
    }
  }
}
