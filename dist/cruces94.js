import {plano94} from './ramales94.js'
// Ejes peatonales de OSM y bordes visibles de la ortofoto urbana SDP/IDECA 2025.
// Los anchos se ajustan a la losa visible y a las calzadas del juego.
const PAVIMENTO=.185, ANDEN=.324, RAMPA=1.55
const {abs,hypot,min,max,ceil,atan2}=Math
const rumbo=(a,b)=>{
 const l=hypot(b[0]-a[0],b[1]-a[1])
 return [(b[0]-a[0])/l,(b[1]-a[1])/l,l]
}
const punto=(p,u,v,s,t=0)=>[p[0]+u*s-v*t,p[1]+v*s+u*t]
const clavar=(x,a,b)=>max(a,min(b,x))
const lerp=(a,b,t)=>a+(b-a)*t

// Cada par de bordes corresponde a una calzada. El separador vuelve a su
// altura en la parte central y conserva salida directa hacia ambas rampas.
export const pasosCalle94=[
 {nombre:'Calle 94 · boca occidental',ancho:2.75,calzadas:[
  [[-545.77,-257.10],[-543.44,-250.40],false],
  [[-542.22,-247.67],[-539.56,-240.97],true],
 ]},
 {nombre:'Calle 94 · boca oriental',ancho:3.25,calzadas:[
  [[-247.14,-341.50],[-246.65,-334.35],true],
  [[-246.56,-332.95],[-245.83,-322.61],false],
 ]},
 // Paso OSM 14854 sobre el brazo local de la 19. Conserva el itinerario
 // a pie; en la ortofoto no se distingue un cebreado sobre esta calzada.
 {nombre:'Carrera 19 · brazo local',ancho:2.10,calzadas:[
  [[-254.49,-586.21],[-253.60,-581.54],false],
 ]},
]

const vados=[]
const calzadas=[]
const refugios=[]
for(const {ancho,calzadas:partes} of pasosCalle94){
 for(const [a,b,pintado] of partes){
  const [u,v,l]=rumbo(a,b)
  calzadas.push({a,b,u,v,l,ancho,pintado})
 }
 const a=partes[0][0],b=partes.at(-1)[1],[u,v]=rumbo(a,b)
 vados.push({p:a,u,v,ancho},{p:b,u:-u,v:-v,ancho})
 for(let i=1;i<partes.length;i++){
  const r=partes[i-1][1],s=partes[i][0],[u,v,l]=rumbo(r,s)
  refugios.push({a:r,u,v,l,ancho})
 }
}
// Las aceras genéricas se generan también en los empalmes, fuera
// de la máscara de excavación. Recortar sólo la franja de vehículos.
const tableros=plano94.puentes.flatMap(([eje,n])=>eje.slice(1).map((q,i)=>{
 const p=eje[i],[u,v,l]=rumbo(p,q)
 return [p,u,v,-.30,l+.30,max(2.38,n*1.58+.44)-.06]
}))
export function sobreCalzada94(x,z,margen=0){
 for(const [p,u,v,a,b,w] of tableros){
  const dx=x-p[0],dz=z-p[1],s=dx*u+dz*v
  if(s>=a-margen&&s<=b+margen&&abs(dz*u-dx*v)<w+margen)return true
 }
 return false
}
const modulosCruce=[
 ...tableros,
 ...calzadas.map(({a,u,v,l,ancho})=>[a,u,v,0,l,ancho*.5-.025]),
 ...vados.map(({p,u,v,ancho})=>[p,u,v,-RAMPA,.025,ancho*.5-.025]),
 ...refugios.map(({a,u,v,l,ancho})=>[a,u,v,-.025,l+.025,ancho*.5+.26]),
].map(([p,u,v,a,b,w])=>{
 const pasos=[[a,-w],[a,w],[b,-w],[b,w]].map(([s,t])=>punto(p,u,v,s,t))
 return {p,u,v,a,b,w,minX:min(...pasos.map(p=>p[0])),maxX:max(...pasos.map(p=>p[0])),
  minZ:min(...pasos.map(p=>p[1])),maxZ:max(...pasos.map(p=>p[1]))}
})

// Quitar los lomos que deja el borde genérico dentro de una rampa o una
// isleta propia. Devuelve sólo las partes exteriores de la cara original.
export function recortarCruce94(vertices){
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity
 for(const [x,,z] of vertices){minX=min(minX,x);maxX=max(maxX,x);minZ=min(minZ,z);maxZ=max(maxZ,z)}
 const recintos=modulosCruce.filter(r=>maxX>=r.minX&&minX<=r.maxX&&maxZ>=r.minZ&&minZ<=r.maxZ)
 if(!recintos.length)return
 let caras=[vertices]
 for(const {p,u,v,a,b,w} of recintos){
  const salientes=[]
  for(let cara of caras){
   for(const [ex,ez,cota] of [[u,v,a],[-u,-v,-b],[-v,u,-w],[v,-u,-w]]){
    if(cara.length<3)break
    const dentro=[],fuera=[]
    const distancia=([x,,z])=>(x-p[0])*ex+(z-p[1])*ez-cota
    let previo=cara.at(-1),d=distancia(previo)
    for(const actual of cara){
     const D=distancia(actual)
     if((D>=0)!==(d>=0)){
      const t=d/(d-D),q=previo.map((s,i)=>lerp(s,actual[i],t))
      dentro.push(q);fuera.push(q)
     }
     const lado=D>=0?dentro:fuera
     lado.push(actual)
     previo=actual;d=D
    }
    if(fuera.length>2)salientes.push(fuera)
    cara=dentro
   }
  }
  caras=salientes
 }
 return caras
}

// Secciones del andén (x, z, semiancho en metros). La explanada oriental
// enlaza la pasarela y el andén superior que pasa sobre los ramales de la 94.
const aceras=[
 // Costado occidental, desde la boca hasta el acceso a la pasarela de Diagonal 92.
 [[-539.35,-238.96,1.25],[-532.04,-241.23,1.25],[-517.33,-246.32,1.30],[-510.69,-248.68,1.35],
  [-502.33,-250.73,1.55],[-492.78,-251.94,1.65],[-482.18,-251.87,1.85],[-476.42,-250.69,1.95],[-469.37,-248.73,1.65]],
 [[-492.78,-251.94,1.35],[-492.65,-244.50,1.40],[-492.68,-241.85,1.40]],
 [[-553.16,-255.97,1.43],[-545.95,-258.25,1.43],[-539.00,-260.79,1.40],[-510.85,-270.87,1.40],[-488.91,-280.81,1.38],[-477.8,-284.75,1.36],[-469.70,-285.45,1.40]],
 [[-468.84,-249.49,1.55],[-469.80,-238.68,1.67],[-473.01,-231.03,1.55],[-485.39,-211.66,1.46],
  [-494.28,-197.67,1.55],[-504.57,-181.20,1.55],[-513.10,-167.90,1.53]],
 // Explanada y continuación a ambos extremos de la losa oriental.
 [[-444.54,-161.83,1.82],[-432.91,-179.97,2.07],[-418.96,-200.54,2.15],[-405.81,-220.07,2.25],
  [-397.26,-230.39,3.28],[-390.71,-240.23,3.94],[-381.91,-249.99,3.30],[-376.68,-259.55,3.56],
  [-370.22,-273.71,3.13],[-364.14,-285.65,3.42],[-358.56,-296.72,2.92],[-354.13,-304.94,2.62],
  [-348.76,-313.65,2.72],[-341.14,-324.93,3.18],[-335.75,-334.72,2.59],[-323.53,-353.55,2.12],
  [-313.99,-360.94,1.75],[-307.89,-370.47,1.49],[-291.66,-395.60,1.44],[-269.16,-430.98,1.45],
  [-247.73,-465.26,1.52],[-236.86,-487.52,1.60]],
 [[-390.71,-240.23,1.60],[-381.08,-237.91,1.57],[-369.32,-235.18,1.48],[-357.16,-235.11,1.48]],
 [[-357.16,-235.11,1.42],[-357.67,-283.82,1.46],[-356.74,-286.74,1.42],[-354.97,-289.32,1.43],
  [-352.10,-291.34,1.45],[-348.35,-292.59,1.45],[-305.50,-305.01,1.51],[-265.83,-312.78,1.53]],
 // Andenes de llegada a la boca oriental por ambos costados.
 [[-315.34,-350.96,1.56],[-312.77,-345.92,1.49],[-309.23,-341.87,1.52],[-300.18,-339.01,1.65],
  [-289.55,-339.55,1.74],[-276.27,-340.32,1.52],[-259.87,-341.91,1.67],[-247.19,-342.77,1.57],[-229.83,-343.98,1.51]],
 [[-285.40,-316.90,1.25],[-274.35,-318.84,1.41],[-260.91,-320.73,1.57],[-245.74,-321.39,1.59],[-226.79,-321.75,1.46]],
 // Ramal superior de la 19 y llegada del cruce cartografiado.
 [[-254.72,-587.55,1.35],[-255.41,-591.05,1.37],[-260.20,-591.72,1.40],[-266.52,-595.14,1.41],[-275.54,-601.54,1.37]],
 [[-253.39,-580.24,1.35],[-252.92,-578.00,1.40],[-251.04,-565.50,1.41],[-252.30,-558.48,1.57],
  [-255.18,-552.05,1.65],[-260.68,-542.31,1.57],[-268.55,-531.04,1.65],[-272.89,-527.77,1.65],[-278.99,-527.21,1.46]],
 [[-296.68,-607.50,1.56],[-292.06,-591.20,1.57],[-286.96,-574.16,1.56],[-283.52,-563.97,1.48],
  [-278.79,-550.86,1.55],[-273.55,-540.57,1.54],[-270.84,-536.80,1.40],[-270.14,-532.68,1.41],[-272.89,-527.77,1.54]],
]

const tiras=aceras.map(eje=>{
 const seccion=eje.map((p,i)=>{
  const a=eje[max(0,i-1)],b=eje[min(i+1,eje.length-1)],w=p[2]
  const [u,v]=rumbo(a,b)
  const [U,V]=rumbo(i?a:p,i?p:b)
  const d=w/max(.76,u*U+v*V)
  return [punto(p,u,v,0,-d),punto(p,u,v,0,d)]
 })
 const exterior=[...seccion.map(([a])=>a),...seccion.map(([,b])=>b).reverse()]
 return {seccion,exterior,minX:min(...exterior.map(p=>p[0])),maxX:max(...exterior.map(p=>p[0])),
  minZ:min(...exterior.map(p=>p[1])),maxZ:max(...exterior.map(p=>p[1]))}
})

function coordenadas(x,z,p,u,v){
 const dx=x-p[0],dz=z-p[1]
 return [dx*u+dz*v,dz*u-dx*v]
}

export function anden94(x,z){
 for(const {exterior,minX,maxX,minZ,maxZ} of tiras){
  if(x<minX||x>maxX||z<minZ||z>maxZ)continue
  let dentro=false
  for(let i=0,j=exterior.length-1;i<exterior.length;j=i++){
   const [a,b]=exterior[i],[c,d]=exterior[j]
   if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))dentro=!dentro
  }
  if(dentro)return true
 }
 return false
}

function perfilVado(s){return lerp(PAVIMENTO,ANDEN,clavar(-s/RAMPA,0,1))}
function perfilRefugio(s,l){return PAVIMENTO+.065*min(1,max(0,min(s,l-s)/.56))}

// El andén cruza el retorno de la 19 en su estribo occidental.
// Recuperar su altura mediante dos rampas a los lados del conector.
function retorno19(x,z){
 if(x<=-284||x>=-272||z<=-558||z>=-544)return
 const distancia=abs(z+550.86-(x+278.79)*(x< -278.79?.55:.027))
 return lerp(PAVIMENTO,ANDEN,clavar((distancia-3.16)/RAMPA,0,1))
}

export function apoyoPeaton94(x,z){
 if(x< -555||x> -222||z< -610||z> -159)return
 for(const {p,u,v,ancho} of vados){
  const [s,t]=coordenadas(x,z,p,u,v)
  if(s<=.025&&s>=-RAMPA&&abs(t)<ancho*.5)return perfilVado(s)
 }
 for(const {a,u,v,l,ancho} of calzadas){
  const [s,t]=coordenadas(x,z,a,u,v)
  if(s>=0&&s<=l&&abs(t)<ancho*.5)return PAVIMENTO
 }
 for(const {a,u,v,l,ancho} of refugios){
  const [s,t]=coordenadas(x,z,a,u,v)
  if(s>=0&&s<=l&&abs(t)<ancho*.5+.30)return perfilRefugio(s,l)
 }
 if(anden94(x,z))return retorno19(x,z)??ANDEN
}

// Estos dos registros genéricos pintaban cebras sobre el techo de los
// ramales. La travesía oeste es la ciclorruta OSM 18348; la oriental es una losa.
export const sustituyeCruce94=(x,z)=>hypot(x+463.2,z+284.7)<1||hypot(x+373.4,z+295.7)<1

// Centrado en los bordes de calzada. La ciudad aplica los rebajes a los
// sardineles y suprime la demarcación de carril dentro de las cebras locales.
export function vadosCalle94(x,z,u,v,l){
 const cortes=[]
 for(const {p,u:a,v:b,ancho} of vados){
  if(hypot(x-p[0],z-p[1])>l+ancho)continue
  if(abs(u*a+v*b)>.46)continue
  const [s,t]=coordenadas(...p,[x,z],u,v)
  if(abs(t)>.71||s<-ancho*.52||s>l+ancho*.52)continue
  const desde=max(0,s-ancho*.49),hasta=min(l,s+ancho*.49)
  if(hasta-desde>.58)cortes.push([desde,hasta,false,false,true])
 }
 return cortes
}
export function enCebra94(x,z){
 if(x< -550||x> -240||z< -346||z> -236)return false
 for(const {a,u,v,l,ancho,pintado} of calzadas){
  if(!pintado)continue
  const [s,t]=coordenadas(x,z,a,u,v)
  if(s>=-.18&&s<=l+.18&&abs(t)<ancho*.5+1.45)return true
 }
 return false
}

export function* mallasCruces94(T,grupo,altura,materiales,sobreRamal){
 const lotes=new Map()
 function tri(nombre,a,b,c){
  const det=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
  if(det>0)[b,c]=[c,b]
  let lote=lotes.get(nombre)
  if(!lote){lote={xyz:[],uv:[]};lotes.set(nombre,lote)}
  const rep=nombre==='pavimentoCruce94'?6.3:2.9
  for(const [x,y,z] of [a,b,c]){lote.xyz.push(x,y+altura(x,z),z);lote.uv.push(x/rep,z/rep)}
 }
 function cara(nombre,a,b,c,d,offset){
  const p=([x,z],y)=>[x,y,z]
  const A=p(a,offset(a)),B=p(b,offset(b)),C=p(c,offset(c)),D=p(d,offset(d))
  tri(nombre,A,B,C);tri(nombre,A,C,D)
 }
 function panel(nombre,p,u,v,a,b,w,W,offset){
  const P=(s,t)=>punto(p,u,v,s,t)
  cara(nombre,P(a,w),P(b,w),P(b,W),P(a,W),offset)
 }
 function canto(nombre,a,b,base,alto){
  const A=[a[0],base,a[1]],B=[b[0],base,b[1]],C=[b[0],alto,b[1]],D=[a[0],alto,a[1]]
  tri(nombre,A,B,C);tri(nombre,A,C,D)
 }
 const interpolar=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
 const cotaAnden=p=>{
  const h=retorno19(...p)
  return h===PAVIMENTO?h-.022:h??apoyoPeaton94(...p)??ANDEN
 }
 let franjas=0
 for(const {seccion} of tiras){
  const columnas=ceil(max(...seccion.map(([a,b])=>hypot(a[0]-b[0],a[1]-b[1])))/1.05)
  for(let i=1;i<seccion.length;i++){
   const [a,b]=seccion[i-1],[c,d]=seccion[i],n=ceil(max(hypot(c[0]-a[0],c[1]-a[1]),hypot(d[0]-b[0],d[1]-b[1]))/1.10)
   const p=interpolar
   for(let j=0;j<n;j++){
    const A=p(a,c,j/n),B=p(b,d,j/n),C=p(b,d,(j+1)/n),D=p(a,c,(j+1)/n)
    // Cada borde se mira aparte: donde sólo el canto del andén vuela sobre
    // el ramal, su centro está en tierra y también hace falta la baranda.
    const volados=[[A,D,B],[B,C,A]].map(([borde,fin,interior])=>{
     const [u,v]=rumbo(borde,interior),fuera=punto(p(borde,fin,.5),u,v,-.18)
     return {borde,fin,u,v,fuera,vacio:!anden94(...fuera)&&sobreRamal(...fuera)}
    })
    const puente=volados.some(q=>q.vacio)||sobreRamal(...p(p(A,B,.5),p(C,D,.5),.5))
    // La plataforma mantiene el perfil accesible en la intersección con un vado.
    for(let k=0;k<columnas;k++){
     const t=k/columnas,s=(k+1)/columnas
     const a=p(A,B,t),b=p(A,B,s),c=p(D,C,s),d=p(D,C,t)
     cara('anden94',a,b,c,d,cotaAnden)
     if(puente)cara('cantoPeaton94',a,b,c,d,()=>-.08)
    }
    if(++franjas%8===0)yield
    if(!puente)continue
    for(const {borde,fin,u,v,fuera,vacio} of volados){
     if(anden94(...fuera))continue
     canto('cantoPeaton94',borde,fin,-.08,ANDEN)
     if(!vacio)continue
     canto('barandaPeaton94',borde,fin,ANDEN+.98,ANDEN+1.05)
     canto('barandaPeaton94',borde,fin,ANDEN+.50,ANDEN+.54)
     // Pasamanos con cara superior y postes con dos caras. El antepecho
     // sigue el borde exterior de cada losa, fuera del paso libre.
     const paralelo=q=>punto(q,u,v,.085)
     cara('barandaPeaton94',borde,fin,paralelo(fin),paralelo(borde),()=>ANDEN+1.05)
     canto('barandaPeaton94',paralelo(borde),paralelo(fin),ANDEN+.98,ANDEN+1.05)
     canto('cantoPeaton94',paralelo(borde),paralelo(fin),ANDEN,ANDEN+.10)
     cara('cantoPeaton94',borde,fin,paralelo(fin),paralelo(borde),()=>ANDEN+.10)
     if(j%2===0){
      canto('barandaPeaton94',borde,p(borde,fin,.074),ANDEN,ANDEN+1.05)
      canto('barandaPeaton94',borde,paralelo(borde),ANDEN,ANDEN+1.05)
     }
    }
   }
  }
 }
 for(const {p,u,v,ancho} of vados){
  const semiancho=ancho*.5
  panel('vado94',p,u,v,-RAMPA,0,-semiancho,semiancho,q=>perfilVado(coordenadas(...q,p,u,v)[0])+.004)
  const h=q=>perfilVado(coordenadas(...q,p,u,v)[0])+.013
  // Juntas de las alas y despiece de la franja de alerta.
  for(const t of [-semiancho+.05,semiancho-.07])
   panel('cantoPeaton94',p,u,v,-RAMPA,-.04,t,t+.02,h)
  panel('tactil94',p,u,v,-.70,-.28,-semiancho+.16,semiancho-.16,h)
  for(let t=-semiancho+.535;t<semiancho-.18;t+=.444)
   panel('cantoPeaton94',p,u,v,-.70,-.28,t,t+.011,q=>h(q)+.003)
  for(let q=-semiancho+.26;q<semiancho-.19;q+=.148){
   for(const s of [-.61,-.47,-.34])panel('relieveTactil94',p,u,v,s,s+.044,q,q+.046,q=>h(q)+.007)
  }
 }
 for(const {a,u,v,l,ancho} of refugios){
  const w=ancho*.5+.30,m=min(.56,l*.5)
  for(const [s,t] of [[0,m],[m,l-m],[l-m,l]]){
   if(t>s+.001)panel('refugio94',a,u,v,s,t,-w,w,p=>perfilRefugio(coordenadas(...p,a,u,v)[0],l)+.006)
  }
 }
 for(const {a,u,v,l,ancho,pintado} of calzadas){
  const k=ceil(l/.85)
  for(let j=0;j<k;j++)panel('pavimentoCruce94',a,u,v,j*l/k,(j+1)*l/k,-ancho*.5,ancho*.5,()=>PAVIMENTO+.008)
  if(!pintado)continue
  const n=max(4,Math.round((l-.46)/.67)),paso=(l-.46)/n
  for(let i=0;i<n;i++){
   const s=.23+i*paso+paso*.19
   panel('cebra94',a,u,v,s,s+paso*.57,-ancho*.5,ancho*.5,()=>PAVIMENTO+.028)
  }
 }
 for(const [nombre,{xyz,uv}] of lotes){
  yield
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  const objeto=new T.Mesh(geo,materiales[nombre])
  objeto.name=nombre;objeto.receiveShadow=true
  grupo.add(objeto)
 }
}

export const crucesQA94={
 oeste:[-538.60,-238.47,atan2(-.36,.93),-.13],
 este:[-246.25,-320.20,atan2(-.07,.998),-.16],
 superficie:[-355.40,-302.52,atan2(-.57,.82),-.09],
 norte:[-252.70,-577.15,atan2(-.19,.98),-.14],
}
