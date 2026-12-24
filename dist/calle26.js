// Huellas visibles desde el corredor, procedentes de la capa de Construcción.
const edificios={
 "-12_22":{"2214077955":"avianca","2214077954":"camarainfra"},
 "-13_19":{"2213619200":"viveclaro"},
 "-14_20":{"2213176849":"compensar","2213176850":"compensar"},
 "-16_19":{"2212234752":"sanidad","2212234756":"seguros","2212234755":"suramericana"},
 "-17_18":{"2211747328":"contraloria","2211747329":"elemento"},
 "-17_19":{"2211751428":"camara"},
 "-18_18":{"2211255812":"corporate","2211255813":"capital"},
 "-19_18":{"2210747909":"juriscoop"},
 "-20_16":{"2210235970":"pricesmart"},
 "-22_16":{"2209232451":"elemental","2209232448":"centralpoint","2209232449":"centralpoint","2209232450":"centralpoint"},
 "-24_15":{"2208249369":"hilton"},
 "-25_13":{"2207782402":"metro","2207782400":"homecenter"},
 "-25_14":{"2207786499":"dhl"},
 "-26_12":{"2207327747":"carvajal"},
 "-26_14":{"2207335936":"doradoplaza","2207335940":"dc26","2207335941":"dc26","2207335942":"dc26","2207335943":"dc26"},
 "-27_12":{"2206893568":"carvajal","2206893569":"carvajal"},
 "-27_13":{"2206897666":"corona","2206897667":"cityexpress"},
 "-7_23":{"2216007169":"rtvc","2216007170":"rtvc"},
 "-8_23":{"2215618048":"rtvc","2215618049":"rtvc","2215618050":"rtvc","2215618051":"rtvc"},
 "-9_22":{"2215224849":"registraduria"},
}
// La Gobernación y la Secretaría de Educación están en salitreA.js; El Tiempo y el Hotel Capital, en salitreBSueltos.js.
const plazas={}

// Las caras de fachada conservan cada huella de Construcción. Las
// pasarelas usan ejes OSM y el sistema de desniveles y apoyos del juego.
const piedra='#c9c1ad',metal='#889194',oscuro='#38464a',concreto='#aba79a'
const estilos={
 oficina:['#b4b9b8','#517480','#758d90','#d1c7b8',3.25,2.35,'vidrio'],
 institucional:['#b8ab92','#535f60','#cfbf9f','#837c6e',3.65,3.2,'piedra'],
 ladrillo:['#926b59','#4a5559','#b28b6d','#c0afa2',3.25,3.4,'piedra'],
 hotel:['#c4c1b5','#526c78','#8c928e','#ded4c2',3.1,2.8,'hotel'],
 lineal:['#d6d0c0','#3f554f','#9ba99d','#645b50',3.45,2.0,'vidrio'],
 reflectante:['#768e9a','#547280','#91abb4','#334955',3.42,2.0,'vidrio'],
 centro:['#987c68','#414a4c','#c4ac8d','#785346',4.1,5.4,'local'],
 bodega:['#bdbab0','#50595a','#a9a99d','#686663',3.4,5.5,'local'],
 vivienda:['#987968','#536166','#c2ada2','#7f6b56',2.85,3.25,'hotel']
}
// Familia, rótulo público, niveles y color de marca donde domina el frente.
const perfiles={
 rtvc:['ladrillo','RTVC'],registraduria:['institucional','REGISTRADURIA'],
 gobernacion:['ladrillo','GOBERNACION'],asamblea:['institucional','ASAMBLEA'],
 avianca:['reflectante','AVIANCA',0,'#b12d34'],camarainfra:['oficina','CCI'],
 educacion:['ladrillo','EDUCACION'],
 granestacion:['centro','GRAN ESTACION',0,'#8a422f'],soho:['oficina','SOHO'],
 compensar:['lineal','COMPENSAR',0,'#d08226'],viveclaro:['bodega','VIVE CLARO',0,'#b14c65'],
 sanidad:['ladrillo',''],seguros:['oficina','SEGUROS BOLIVAR',0,'#456557'],
 camara:['lineal','CAMARA DE COMERCIO'],
 contraloria:['hotel','CONTRALORIA'],elemento:['reflectante','ELEMENTO'],
 corporate:['reflectante','BOGOTA CORPORATE CENTER'],
 capital:['lineal','CAPITAL CENTER'],juriscoop:['oficina','JURISCOOP'],
 pricesmart:['bodega','PRICESMART',0,'#aa3237'],elemental:['vivienda','ELEMENTAL'],
 centralpoint:['lineal','CENTRAL POINT'],hilton:['hotel','HILTON GARDEN INN',0,'#862e46'],
 doradoplaza:['centro','DORADO PLAZA'],dc26:['vivienda','DC 26'],dhl:['oficina','DHL',0,'#a96331'],
 metro:['bodega','METRO',0,'#44664a'],homecenter:['bodega','HOMECENTER',0,'#bd492f'],
 carvajal:['centro','CARVAJAL'],corona:['bodega','CORONA',0,'#3c4f70'],
 cityexpress:['hotel','CITY EXPRESS'],wbc:['oficina','WBC'],suramericana:['reflectante','SURA'],
}
const area=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-a[1]*b[0]},0)
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const media=q=>q.reduce(([x,z],p)=>[x+p[0]/q.length,z+p[1]/q.length],[0,0])
const metros=(e,u,v=0)=>[e.a[0]+u*e.dx+v*e.dz,e.a[1]+u*e.dz-v*e.dx]
function bordes(q){
 const anillo=area(q)>0?q:[...q].reverse()
 return anillo.map((a,i)=>{
  const b=anillo[(i+1)%anillo.length],l=dist(a,b)
  return {a,b,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
 }).filter(({l})=>l>.025)
}
const pixel={
 A:'2eaee',B:'6aeae',C:'68886',D:'6aaa6',E:'e8e8e',F:'e8e88',G:'68aa6',H:'aaeaa',I:'e444e',
 J:'222a4',K:'aacaa',L:'8888e',M:'affaa',N:'aeeea',O:'4aaa4',P:'eae88',Q:'4aa62',R:'eacaa',
 S:'e8e2e',T:'e4444',U:'aaaa4',V:'aaa44',W:'aaffa',X:'aa4aa',Y:'aa444',Z:'e248e','2':'e2e8e','6':'68ea4'
}
function rotulo(franja,texto,u,y,escala,v,color){
 const inicio=u-(texto.length*5-1)*escala/2
 for(let i=0;i<texto.length;i++){
  const raster=pixel[texto[i]]
  if(!raster)continue
  for(let f=0;f<5;f++){
   const bits=parseInt(raster[f],16)
   for(let g=0;g<4;g++)if(bits&(1<<(3-g)))
    franja(inicio+(i*5+g)*escala,escala*.96,y+(4-f)*escala,escala*.97,v,color)
  }
 }
}
function contexto(b,h,T){
 const nivel=([x,z],y)=>[x,y-h(x,z),z]
 function cara(q,cota,c,m){
  const p=q.map(a=>nivel(a,cota(a)))
  b.face(m,p,c,q.flatMap(([x,z])=>[x*.25,z*.25]))
 }
 function cubre(q,cota,c,m='solid'){
  const puntos=q.map(([x,z])=>new T.Vector2(x,z))
  for(const ids of T.ShapeUtils.triangulateShape(puntos,[])){
   const p=ids.map(i=>q[i])
   cara(area(p)>0?p.reverse():p,cota,c,m)
  }
 }
 function frente(e){
  return (u,w,y,H,v,c)=>{
   if(w<.025||H<.025)return
   const a=metros(e,u,v),p=metros(e,u+w,v)
   b.face('solid',[nivel(p,y),nivel(a,y),nivel(a,y+H),nivel(p,y+H)],c,[0,0,w,0,w,H,0,H])
  }
 }
 return {b,h,nivel,cara,cubre,frente}
}
function diagonales(k,e,margen,ancho,base,alto,n){
 const tramos=Math.max(1,Math.round(ancho/7))
 const luz=ancho/tramos
 const filas=Math.max(1,Math.round((alto-base)/7.8))
 const paso=(alto-base)/filas
 for(let i=0;i<filas;i++)for(let j=0;j<tramos;j++){
  const a=margen+luz*j,p=a+luz,y=base+i*paso
  for(const giro of [-1,1]){
   const u=giro>0?a:p,w=giro>0?p:a
   const A=metros(e,u,.078),B=metros(e,w,.078),d=n===2?.15:.23
   const cara=[
    k.nivel(B,y+paso-d),k.nivel(A,y-d),k.nivel(A,y+d),k.nivel(B,y+paso+d)
   ]
   k.b.face('solid',giro>0?cara:cara.reverse(),'#a7b0b2')
  }
 }
}
function* construir(k,q,plantas,perfil,n){
 const [familia,titulo,recuento,marca]=perfiles[perfil]
 const [muro,vidrio,marco,zocalo,piso,paso,tipo]=estilos[familia]
 const esquinas=bordes(q),c=media(q)
 const terreno=Math.min(...esquinas.map(e=>k.h(...e.a)))
 const base=k.h(...c)
 if(!esquinas.length)return
 const pisos=Math.round(Math.max(1,Math.min(21,recuento||plantas||1)))
 const primera=tipo==='local'?4.8:Math.max(piso,3.8)
 const alto=base+primera+piso*(pisos-1)+.47
 const principal=esquinas.reduce((a,b)=>a.l>=b.l?a:b)
 k.cubre(q,()=>alto,zocalo)
 for(const e of esquinas){
  const linea=k.frente(e)
  const borde=Math.min(terreno-.26,base-.32)
  linea(0,e.l,borde,alto-borde,0,muro)
  linea(0,e.l,borde,base+.55-borde,.016,zocalo)
  if(e.l<.6){yield;continue}
  linea(.015,e.l-.03,alto-.48,.42,.022,marco)
  if(e.l<2.15){yield;continue}
  const margen=Math.min(e.l*.11,1.54),ancho=e.l-2*margen
  const columnas=Math.max(1,Math.round(ancho/paso))
  const caja=ancho/columnas
  const letrero=titulo
  for(let i=0;i<pisos;i++){
   const y=i===0?base:base+primera+(i-1)*piso
   const h=i===0?primera:piso
   const entrada=i===0
   const fraccion=entrada?.66:tipo==='vidrio'?.81:tipo==='hotel'?.56:tipo==='local'?.46:.59
   const dintel=y+h*.21
   const vano=h*fraccion
   if(n===0){
    linea(margen,ancho,dintel,vano,.025,vidrio)
    continue
   }
   for(let j=0;j<columnas;j++){
    const u=margen+j*caja
    const separa=tipo==='vidrio'?.075:tipo==='hotel'?.23:tipo==='local'?.13:.19
    const w=caja*(1-separa)
    const tono=tipo==='vidrio'&&((j+2*i)%7===0)?marco:vidrio
    linea(u,w,dintel,vano,.03,tono)
    if(n===2){
     linea(u,w,dintel,.105,.041,marco)
     linea(u,w,dintel+vano-.055,.058,.045,oscuro)
     linea(u+w*.53-.024,.048,dintel,vano,.048,marco)
     if(tipo==='hotel')linea(u,w,dintel+vano*.54,.042,.049,marco)
    }
   }
   if(n===2&&piso>3&&i>0)linea(.04,e.l-.08,y-.105,.125,.03,marco)
   if(i%4===3)yield
  }
  if(perfil==='elemento'&&e.l>=5)diagonales(k,e,margen,ancho,base+primera,alto-.68,n)
  if(n&&e===principal&&e.l>=7&&letrero){
   const anchoRotulo=Math.min(e.l*.72,1.05*letrero.length)
   const escala=Math.min(.29,anchoRotulo/(5*letrero.length))
   const r=base+primera-.71
   linea((e.l-anchoRotulo)/2-.25,anchoRotulo+.5,r-.075,escala*5+.15,.055,marca??oscuro)
   rotulo(linea,letrero,e.l/2,r,escala,.072,'#f1efe5')
  }
  if(n===2&&tipo!=='local'&&e===principal&&e.l>8){
   const puerta=Math.min(e.l*.35,6.4),u=(e.l-puerta)*.5
   const suelo=k.h(...metros(e,e.l*.5))
   linea(u-.12,puerta+.24,suelo,2.85,.068,marco)
   linea(u,puerta,suelo+.04,2.69,.078,'#425257')
   for(let j=1;j<4;j++)linea(u+puerta*j/4-.032,.064,suelo+.04,2.69,.085,metal)
   linea(u+.08,puerta-.16,suelo+2.125,.062,.089,metal)
  }
  yield
 }
}
function plaza(k,q,nombre,n){
 // Pavimento situado sobre el MDT, subdividido para seguir sus cambios de cota.
 const bordillo=nombre.startsWith('Plaza')?'#ac9c86':'#9b9e8e'
 const subdivide=(a,b)=>Array.from({length:Math.ceil(dist(a,b)/5)},(_,i)=>{
  const t=i/Math.ceil(dist(a,b)/5)
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 })
 const perimetro=q.flatMap((a,i)=>subdivide(a,q[(i+1)%q.length]))
 const sube=p=>k.h(...p)+.04
 k.cubre(perimetro,sube,bordillo,'pavers')
 if(n<2)return
 // Subdividir el canto separadamente mantiene el pavimento de una pieza.
 for(const e of bordes(perimetro)){
  const {a,b}=e
  k.b.face('solid',[k.nivel(b,sube(b)-.07),k.nivel(a,sube(a)-.07),k.nivel(a,sube(a)),k.nivel(b,sube(b))],concreto)
 }
}
export const celdasCalle26=[...new Set([...Object.keys(edificios),...Object.keys(plazas)])]
export const sustituye=(id,sector)=>Object.hasOwn(edificios[sector]??{},id)
export function* dibujar(b,t,n,d,altura,T){
 const local=edificios[t.id]
 const espacio=plazas[t.id]
 if(!local&&!espacio)return
 const k=contexto(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  const perfil=local?.[id]
  if(perfil&&q.length>=3)yield* construir(k,q,pisos,perfil,n)
 }
 if(espacio)for(const [nombre,q] of espacio){
  plaza(k,q,nombre,n)
  yield
 }
}
