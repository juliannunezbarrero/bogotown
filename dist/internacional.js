import {estilos,moduloU} from './muroCortina.js'
// Catastro UAECD y plantas OSM. Los predios originales siguen en el índice
// físico. Solo sus representaciones renderizadas se sustituyen.
const sitios={
 '5_28':[[2220111366,'davivienda'],[2220111376,'corfi'],[2220111363,'occidente'],[2220111362,'astilla'],[2220111377,'bulevar']],
 '6_27':[[2220357166,'museo']],
 // El conjunto Bavaria y Seguros Tequendama pasaron a centroIntegral.js.
 // La celda se conserva por las escaleras de la Calle 27.
 '6_28':[],
 // El Hotel Tequendama pasó a centroIntegral.js con su torre en T y su marquesina.
 '6_29':[[2220365325,'colpatria']],
 // Las Torres del Parque pasaron a salmona.js.
 '7_28':[[31837154,'plaza']],
 '7_29':[[989368652,'planetario'],[1690914213,'mambo']],
 '7_30':[[2220606982,'biblioteca']]
}
export const reemplazosInternacional=Object.fromEntries(Object.entries(sitios).map(([s,pares])=>[s,pares.map(([id])=>id)]))
export function sustituye(id,sector){return reemplazosInternacional[sector]?.includes(id)??false}

const {cos,sin,hypot,ceil,PI}=Math
const piedra='#b9a687', piedraClara='#cbb99b', junta='#897860'
const ocre='#a8644b', teja='#8d503b', terracota='#bc7656', sombra='#484344'
const marfil='#d9d5c9', vidrio='#68808a', oscuro='#424f55', hierro='#555651'
const cruz=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const interp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const centro=p=>p.reduce(([x,z],[a,c])=>[x+a/p.length,z+c/p.length],[0,0])
const giro=(p,a)=>[p[0]*cos(a)-p[1]*sin(a),p[0]*sin(a)+p[1]*cos(a)]
const polo=(or,r,a)=>[or[0]+r*cos(a),or[1]+r*sin(a)]
const rect=(or,w,d,a)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(p=>{
 const q=giro(p,a)
 return [or[0]+q[0],or[1]+q[1]]
})
const escala=(p,or,s)=>p.map(q=>interp(or,q,s))
const circulo=(or,r,k)=>Array.from({length:k},(_,i)=>polo(or,r,i*2*PI/k))
const pares=p=>p.map((a,i)=>[a,p[(i+1)%p.length]])

function herramientas(b,T,altura,n){
 function cara(m,c,p,uv){b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)}
 function borde(a,c){
  const L=hypot(c[0]-a[0],c[1]-a[1]),dx=(c[1]-a[1])/L,dz=(a[0]-c[0])/L
  const P=(u,y,v=0)=>[a[0]+(c[0]-a[0])*u/L+dx*v,y,a[1]+(c[1]-a[1])*u/L+dz*v]
  const franja=(u,v,y,h,m,co,s=0,g=0)=>{
   cara(m,co,[P(v,y,s),P(u,y,s),P(u,y+h,s+g),P(v,y+h,s+g)],
    [v*.52,y*.58,u*.52,y*.58,u*.52,(y+h)*.58,v*.52,(y+h)*.58])
  }
  return {L,P,franja}
 }
 function piso(p,y,m,c){
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const t of tris){
   let [a,b,q]=t.map(i=>p[i])
   if(cruz(a,b,q)>0)[b,q]=[q,b]
   const ps=[a,b,q]
   cara(m,c,ps.map(([x,z])=>[x,y,z]),ps.flatMap(([x,z])=>[x*.42,z*.42]))
  }
 }
 function volumen(p,y,h,m,c,mTecho=m,cTecho=c){
  for(const e of pares(p)){const f=borde(...e);f.franja(0,f.L,y,h,m,c)}
  piso(p,y+h,mTecho,cTecho)
 }
 function socalo(p,y,h,m,c){
  for(const e of pares(p)){const f=borde(...e);f.franja(0,f.L,y,h,m,c,.065)}
 }
 function ventanal(f,u,v,y,h,m='glass',c=vidrio,s=.016){
  f.franja(u,v,y,h,m,c,s)
  if(n===2&&h>1.55){
   f.franja(u,v,y,h*.067,'solid',hierro,s+.01)
   const w=(v-u)*.012
   f.franja((u+v)/2-w,(u+v)/2+w,y,h,'solid',hierro,s+.011)
  }
 }
 return {cara,borde,piso,volumen,socalo,ventanal,altura,atlas:null}
}
function nivelBase(p,altura){return Math.min(...p.map(([x,z])=>altura(x,z)))-.28}

// Perfil octogonal con cuatro chaflanes acristalados. La planta se tomó
// del contorno de los machones del levantamiento OSM 955123534, ajustado al atlas.
const fusteColpatria=[
 [1603.1,7396.1],[1621.9,7380.9],[1627,7380.7],[1642.2,7399.4],
 [1641.1,7403.9],[1621.5,7419.5],[1617,7419.5],[1602.1,7400.7]
]
const anexoColpatria=[
 [1604.2,7424.3],[1611.5,7418.4],[1618.7,7420.4],[1624.4,7420.5],
 [1632.9,7420.7],[1635.4,7419],[1645,7419.2],[1650.5,7444.6],
 [1598.7,7446.5]
]
const pisoColpatria=3.78, oficinasColpatria=48, inicioColpatria=8.18
const miradorColpatria=inicioColpatria+oficinasColpatria*pisoColpatria

export function materialesColpatria(mats){
 if(!mats?.solid?.onBeforeCompile)return {vidrio:'glass',led:'solid',panel:'solid'}
 const base=mats.solid
 if(!mats.vidrioColpatria){
  const m=base.clone()
  m.specular.setHex(0x0c141a)
  m.shininess=70
  m.onBeforeCompile=base.onBeforeCompile
  m.customProgramCacheKey=()=> 'vidrioColpatria'
  mats.vidrioColpatria=m
 }
 if(!mats.ledColpatria){
  const m=base.clone()
  m.customProgramCacheKey=()=> 'ledColpatria'
  m.onBeforeCompile=s=>{
   base.onBeforeCompile(s)
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float nocheColpatria=smoothstep(.52,.91,timeOfDay);
    vec3 ledColpatria=vW.y>184.?vec3(1.25,.72,.04):
     (vW.y>133.?vec3(.03,.22,1.45):vec3(1.42,.038,.075));
    outgoingLight+=nocheColpatria*ledColpatria;
    #include <opaque_fragment>
   `)
  }
  mats.ledColpatria=m
 }
 if(!mats.panelColpatria){
  const m=base.clone()
  m.customProgramCacheKey=()=> 'panelColpatria'
  m.onBeforeCompile=s=>{
   base.onBeforeCompile(s)
   s.vertexShader='varying vec2 uvPanelColpatria;\n'+s.vertexShader.replace('#include <uv_vertex>',
    '#include <uv_vertex>\nuvPanelColpatria=uv;')
   s.fragmentShader='varying vec2 uvPanelColpatria;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 pCol=uvPanelColpatria*vec2(2.34,3.62);
    vec2 anchoCol=fwidth(pCol);
    vec2 juntaCol=abs(fract(pCol-.5)-.5);
    vec2 losetaCol=smoothstep(vec2(.015),vec2(.015)+anchoCol,juntaCol);
    float variacionCol=fract(sin(dot(floor(pCol),vec2(37.5,61.4)))*2113.9);
    diffuseColor.rgb*=1.+(.06*variacionCol-.03)*losetaCol.x*losetaCol.y;
    diffuseColor.rgb*=1.-.075*(1.-losetaCol.x*losetaCol.y)*(1.-smoothstep(.15,.47,max(anchoCol.x,anchoCol.y)));
   `)
  }
  mats.panelColpatria=m
 }
 return {vidrio:'vidrioColpatria',led:'ledColpatria',panel:'panelColpatria'}
}

function cajaColpatria(k,f,u,v,y,h,prof,origen,material,color,canto=color,techo=false){
 const {P}=f
 f.franja(u,v,y,h,material,color,prof)
 k.cara(material,canto,[P(u,y,origen),P(u,y,prof),P(u,y+h,prof),P(u,y+h,origen)])
 k.cara(material,canto,[P(v,y,prof),P(v,y,origen),P(v,y+h,origen),P(v,y+h,prof)])
 if(techo)k.cara(material,color,[P(u,y+h,origen),P(v,y+h,origen),P(v,y+h,prof),P(u,y+h,prof)])
}

function* anexoDeColpatria(k,n,y,{vidrio,panel}){
 const a=anexoColpatria, piedra='#b7b6ae', granito='#aaa9a1'
 const alto=26.4
 k.piso(a,y+alto,'solid','#807c72')
 for(const [i,e] of pares(a).entries()){
  const f=k.borde(...e), {L}=f
  if(i>0&&i<6){
   f.franja(0,L,y-.6,alto+.6,'solid',piedra)
   continue
  }
  // La banda comercial de la Carrera 9 tiene vidrio negro abajo y
  // panel de vidrio opalino arriba. El volumen ciego sobresale sobre ambos.
  f.franja(0,L,y-.55,3.64,'solid','#bbb8b0')
  f.franja(0,L,y+3.09,1.72,vidrio,'#24282b',.23)
  f.franja(0,L,y+4.81,2.05,'solid','#b9c9cc',.23)
  const P=f.P
  for(const [u,desde,hasta] of [[0,0,.51],[L,.51,0]]){
   k.cara('solid','#8c8c85',[P(u,y+6.86,desde),P(u,y+6.86,hasta),P(u,y+alto,hasta),P(u,y+alto,desde)])
  }
  f.franja(0,L,y+6.86,alto-6.86,panel,granito,.51)
  f.franja(0,L,y+6.81,.09,'solid','#777871',.51)
  if(L>12){
   const pasos=Math.round(L/3.45)
   for(let j=1;j<pasos;j++){
    const x=j*L/pasos
    f.franja(x-.036,x+.036,y+6.95,alto-7,'solid','#777972',.519)
   }
  }
  if(i===8||i===7){
   const u=i===8?L*.68:L*.58, v=Math.min(L,u+L*.19)
   f.franja(u,v,y+.06,2.93,'solid','#27292a',.025)
   f.franja(u+.2,v-.2,y+2.43,.153,'solid','#c3a26b',.032)
   for(const x of [L*.15,L*.42,L*.55]){
    f.franja(x,x+L*.08,y+.07,2.65,vidrio,'#363c3d',.019)
    if(n===2)f.franja(x+L*.038,x+L*.041,y+.08,2.63,'solid','#aebabd',.027)
   }
   if(n===2)for(let u=1.45;u<L-.6;u+=1.45)f.franja(u,u+.036,y+3.12,3.7,'solid','#899194',.244)
  }
  if(i===8&&n){
   placa(k,f,'TORRE',L-2.2,y+7.52,.084,granito,.523)
   placa(k,f,'COLPATRIA',L-2.2,y+7.03,.077,granito,.523)
  }
  yield
 }
}

function* colpatria(k,n,{vidrio,led,panel}){
 const torre=fusteColpatria, or=centro(torre)
 const y=k.altura(1610.1,7406.8)+.42
 const hormigon='#d0d0c7', canto='#a6a8a3', aluminio='#8d918d'
 const azotea=escala(torre,or,.983)
 for(const [i,e] of pares(torre).entries()){
  const f=k.borde(...e), {L,P}=f, ancho=i%2===0, entrada=i===0||i===6
  const modulo=L/(ancho?9:1)
  const caraVidrio=['#30363d','#222a31','#333a42','#283238'][i%4]
  const portal=entrada?5.05:3.2
  f.franja(0,L,y-.62,portal+.62,vidrio,'#292e32',-.04)
  f.franja(0,L,y+portal,inicioColpatria-portal,'solid','#454b50',-.04)
  f.franja(0,L,y+inicioColpatria,miradorColpatria-inicioColpatria,vidrio,caraVidrio)
  // Antepechos oscuros en el plano del vidrio. La lectura desde lejos
  // conserva las costillas continuas y reduce sólo el detalle de los pisos.
  const salto=n===0?3:n===1?2:1
  for(let p=0;p<oficinasColpatria;p+=salto){
   const h=y+inicioColpatria+p*pisoColpatria
   f.franja(0,L,h,.80,'solid','#4b4e50',.012)
   if(n===2){
    f.franja(0,L,h+.91,.055,'solid','#272c30',.015)
    f.franja(0,L,h+2.58,.049,'solid','#61676b',.015)
   }
   if(p%12===0)yield
  }
  // El fuste llega hasta el mirador. Los chaflanes tienen un vano central
  // con dos machones, y las fachadas largas tienen nueve vanos de vidrio.
  const machon=ancho?.69:.54
  for(let j=0;j<=Math.round(L/modulo);j++){
   const u=Math.max(0,j*modulo-machon/2),v=Math.min(L,j*modulo+machon/2)
   const profundidad=ancho?.49:.26
   if(n) cajaColpatria(k,f,u,v,y-.73,miradorColpatria+4.1+.73,profundidad,0,'solid',hormigon,canto)
   else f.franja(u,v,y-.73,miradorColpatria+4.1+.73,'solid',hormigon,profundidad)
   // Los canales de LED siguen las costillas, con una emisión común
   // que reutiliza el reloj nocturno de la ciudad.
   if(led!=='solid'&&ancho){
    const x=(u+v)*.5
    f.franja(x-.045,x+.045,y+inicioColpatria,miradorColpatria-inicioColpatria,led,'#b4b5b2',profundidad+.011)
   }
  }
  f.franja(0,L,y+miradorColpatria-.42,.58,'solid','#b5b6ae',.21)
  f.franja(.06,L-.06,y+miradorColpatria+.16,3.59,vidrio,'#354a54',.04)
  if(n)for(let u=.64;u<L-.07;u+=.96)f.franja(u,u+.044,y+miradorColpatria+.16,3.58,'solid',aluminio,.065)
  f.franja(0,L,y+miradorColpatria+3.75,.66,'solid',hormigon,.27)
  if(entrada){
   const puerta=L*.496
   cajaColpatria(k,f,puerta-2.53,puerta+2.53,y+3.87,.23,1.08,0,'solid','#555a5a','#3f4448',true)
   if(n){
    for(const x of [-2.32,-1.13,0,1.13,2.32]){
     f.franja(puerta+x-.062,puerta+x+.062,y+.07,3.83,'solid','#b8b9b2',.084)
    }
    f.franja(puerta-2.36,puerta+2.36,y+2.84,.068,'solid','#b8b9b2',.086)
    const rampa=modulo*.47, anchoRampa=1.55
    for(let escalon=0;escalon<3;escalon++){
     const alto=.27+escalon*.163, saliente=1.95-escalon*.66
     for(const [a,b] of [[.54,rampa],[rampa+anchoRampa,L-.54]]){
      cajaColpatria(k,f,a,b,y-.47,alto,saliente,.05,'solid','#9a8076','#785f57',true)
     }
    }
    k.cara('solid','#a49a92',[P(rampa,y+.21,.02),P(rampa+anchoRampa,y+.21,.02),
     P(rampa+anchoRampa,y-.45,1.96),P(rampa,y-.45,1.96)])
    if(n===2){
     for(const x of [puerta-.24,puerta+.24])f.franja(x-.037,x+.037,y+.95,.26,'solid','#b9b8ac',.098)
     for(const x of [rampa+.035,rampa+anchoRampa-.035]){
      k.cara('solid','#4d4745',[P(x,y+1.1,.05),P(x,y+.47,1.89),P(x,y+.53,1.89),P(x,y+1.16,.05)])
      for(const [offset,h] of [[.12,.17],[.98,-.12],[1.85,-.41]]){
       f.franja(x-.035,x+.035,y+h,.92,'solid','#554c49',offset)
      }
     }
    }
   }
  }
  yield
 }
 // La cubierta casi enrasada deja visible el mirador bajo el pretil.
 const cubierta=y+196
 k.volumen(azotea,y+miradorColpatria+4.41,196-miradorColpatria-4.41,'solid',hormigon,'solid','#8b8c87')
 const aro=circulo(or,9.75,n===0?16:n===1?24:40)
 const interior=circulo(or,9.48,aro.length)
 k.piso(aro,cubierta+.011,'solid','#dddcd1')
 k.piso(interior,cubierta+.024,'solid','#5379bd')
 const marca=(x,z,w,d)=>k.piso(rect([or[0]+x,or[1]+z],w,d,-.677),cubierta+.04,'solid','#f2eee0')
 const eje=giro([1.11,0],-.677)
 marca(-eje[0],-eje[1],.23,1.48)
 marca(eje[0],eje[1],.23,1.48)
 marca(0,0,1.11,.19)
 if(n){
  const señal=(x,z,w,d,a=-.677)=>{
   const q=giro([x,z],-.677)
   k.piso(rect([or[0]+q[0],or[1]+q[1]],w,d,a),cubierta+.04,'solid','#dfded9')
  }
  // Marcas laterales y peine de aproximación visibles en el satélite.
  for(const x of [-5.9,5.9]){
   for(const z of [-1.05,1.05])señal(x,z,.69,.075)
   for(const u of [-.69,.69])señal(x+u,0,.075,1.05)
  }
  for(let i=0;i<8;i++){
   const a=-1.32+i*.21
   señal(5.95*cos(a),5.95*sin(a),.42,.073,a-.677)
  }
 }
 // Antenas cortas y barandillas en el borde, fuera del círculo del helipuerto.
 for(const i of [1,5]){
  const pos=interp(or,azotea[i],.89)
  k.volumen(rect(pos,.11,.11,0),cubierta, n?1.68:1.18,'solid','#61696c')
  if(n===2)k.volumen(rect(pos,.35,.042,-.677),cubierta+1.34,.08,'solid','#778083')
 }
 if(n){
  for(const e of pares(escala(azotea,or,.97))){
   const f=k.borde(...e)
   f.franja(0,f.L,cubierta+.91,.068,'solid','#777b77')
   for(let u=.06;u<f.L;u+=n===2?1.43:3.82)f.franja(u,u+.063,cubierta,.94,'solid','#777b77')
  }
 }
 yield
 yield* anexoDeColpatria(k,n,k.altura(1599.9,7439.4)+.1,{vidrio,panel})
}

function* planetario(k,p,n,y){
 const or=[1717.2,7221.6],nodos=n===2?40:n?28:20
 k.volumen(p,y-3.2,10.9,'solid','#c2baac','solid','#a29c90')
 k.socalo(p,y+6.75,.86,'cement','#c7bfb0')
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L>3.4&&e[0][0]<1720)k.ventanal(f,.25,f.L-.25,y+1.7,2.68,'glass',oscuro)
 }
 k.volumen(circulo(or,14.3,nodos),y+7.69,1.05,'solid','#beb9b0')
 const pisos=n===2?9:6
 for(let j=0;j<pisos;j++){
  const a=j*PI/(2*pisos),b=(j+1)*PI/(2*pisos)
  const A=circulo(or,14.18*cos(a),nodos),B=circulo(or,14.18*cos(b),nodos)
  const ua=y+8.7+10.2*sin(a),ub=y+8.7+10.2*sin(b)
  for(let i=0;i<nodos;i++){
   const t=(i+1)%nodos,P=([x,z],y)=>[x,y,z]
   const quad=[P(A[t],ua),P(A[i],ua),P(B[i],ub),P(B[t],ub)]
   k.cara('solid',j%2?'#b7b3aa':'#c1bdb1',j===pisos-1?quad.slice(0,3):quad)
  }
  yield
 }
}

function* plaza(k,p,n,suelo){
 const or=[1730.7,7085.7],r=42.0,l=n===2?80:n?56:36
 // El predio incluye accesos bajos junto al parque. Determinar la cota del
 // edificio por la puerta occidental y los peldaños por el relieve del ruedo.
 const y=k.altura(or[0]-r,or[1])-.18
 const base=circulo(or,r,l),anillo=circulo(or,r-.68,l)
 const P=([x,z],h)=>[x,y+h,z]
 for(let i=0;i<l;i++){
  const j=(i+1)%l,f=k.borde(base[i],base[j])
  f.franja(0,f.L,suelo,12.1+y-suelo,'solid',i%2?'#b77559':'#ba795e')
  f.franja(0,f.L,y+11.68,.54,'solid','#dfad8b',.06)
  f.franja(0,f.L,y+4.58,.21,'solid','#daa488',.075)
  f.franja(0,f.L,y+8.62,.23,'solid','#daa488',.075)
  f.franja(0,f.L,y+.2,.48,'cement',junta,.06)
  k.cara('brick',terracota,[P(base[i],12.2),P(anillo[i],12.2),P(anillo[j],12.2),P(base[j],12.2)])
  f.franja(f.L*.02,f.L*.11,y+.65,11.04,'solid','#8f5641',.056)
  if(n===2)for(let h=.9;h<11.5;h+=.61)f.franja(.05,f.L-.05,y+h,.021,'solid','#945e4c',.019)
  if(i%2===0){
   for(const h of [1.07,5.02,9.01])ventanaArco(k,f,f.L*.48,f.L*.65,y+h,2.25,'solid','#685047',.064)
  }
  const entrada=base[i][0]<1690&&Math.abs(base[i][1]-7084)<4.2
  if(entrada){
   f.franja(0,f.L,y+.28,7.56,'solid','#d29b7e',.098)
   ventanaArco(k,f,f.L*.5,f.L*.79,y+.45,5.17,'solid','#534744',.110)
   for(let u=.23;u<f.L-.14;u+=.33)f.franja(u,u+.029,y+.52,3.25,'solid','#ab8c7a',.122)
  }
  const fa=k.borde(anillo[j],anillo[i])
  fa.franja(0,fa.L,y+9.52,2.68,'brick',teja)
  if(i%3===0)yield
 }
 const portal=k.borde([1688.52,7090.5],[1688.52,7081.15])
 const u=portal.L*.5
 portal.franja(.12,portal.L-.12,y+.36,7.65,'solid','#ca9476',.73)
 ventanaArco(k,portal,u,5.85,y+.52,5.69,'solid','#554441',.76)
 for(const a of [.23,1.3,portal.L-1.3,portal.L-.44])portal.franja(a,a+.24,y+.54,6.42,'solid','#e3af8d',.81)
 if(n)placa(k,portal,'SANTAMARÍA',u,y+6.94,.114,'#886253',.83)
 const gradas=n===2?10:n?7:5
 for(let s=0;s<gradas;s++){
  const r0=23+s/gradas*18.27,r1=r0+18.27/gradas
  const A=circulo(or,r0,l),B=circulo(or,r1,l)
  const h=2.5+s/gradas*7.1
  for(let i=0;i<l;i++){
   const j=(i+1)%l
   k.cara('cement',s%2?'#957d6b':'#aa927c',[P(A[j],h),P(B[j],h),P(B[i],h),P(A[i],h)])
   k.cara('brick',teja,[P(B[j],h),P(B[i],h),P(B[i],h+7.1/gradas),P(B[j],h+7.1/gradas)])
  }
  yield
 }
 // El ruedo es continuo incluso donde el MDT tiene algo de pendiente.
 const rueda=circulo(or,23.08,l)
 k.piso(rueda,y+2.46,'solid','#c6a172')
 for(const [a,b] of pares(rueda)){
  const f=k.borde(b,a)
  f.franja(0,f.L,y+2.40,.89,'solid','#94392d')
  f.franja(0,f.L,y+3.29,.1,'solid','#ead7b5')
 }
 yield
 // Zócalos de los anexos ajustados a la cota de cada borde.
 for(const e of pares(p)){
  const [x,z]=interp(...e,.5)
  if(hypot(or[0]-x,or[1]-z)<r+.7)continue
  const f=k.borde(...e)
  const arranque=k.altura(x,z)-.15
  f.franja(0,f.L,arranque,2.55,'solid',ocre)
  if(f.L>3)f.franja(f.L*.15,f.L*.83,arranque+.24,1.95,'steel','#665651',.02)
  yield
 }
}

// Rótulos con tipografía real en un atlas de canvas compartido. Sin canvas,
// p. ej. en Node, queda la placa de fondo y no se inventan letras.
// Cada fila: texto, tinta, fuente y escala horizontal.
const rotulos={
 'MUSEO NACIONAL':['#efe7d2','600 84px Georgia, "Times New Roman", serif'],
 'HOTEL TEQUENDAMA':['#f1eee6','bold 84px Arial, Helvetica, sans-serif'],
 'TEQUENDAMA':['#e3cf8e','600 84px Georgia, "Times New Roman", serif'],
 'SANTAMARÍA':['#f4d5af','bold 84px Georgia, "Times New Roman", serif'],
 'MAMBO':['#eeebe0','bold 92px Arial, Helvetica, sans-serif'],
 'BIBLIOTECA NACIONAL':['#efe9da','600 84px Georgia, "Times New Roman", serif'],
 'TORRE':['#272c2f','bold 84px Arial, Helvetica, sans-serif'],
 'COLPATRIA':['#272c2f','bold 84px Arial, Helvetica, sans-serif'],
 'DAVIVIENDA':['#d7261e','bold 96px Arial, Helvetica, sans-serif'],
 'CCI':['#2b2f33','bold 96px Arial, Helvetica, sans-serif'],
 'Centro de Comercio Internacional':['#2b2f33','bold 84px Arial, Helvetica, sans-serif'],
 'Banco de Occidente':['#ffffff','bold 88px Arial, Helvetica, sans-serif'],
 'corfi':['#ffffff','bold 104px "Trebuchet MS", Arial, sans-serif','anillo'],
 'colombiana':['#ffffff','64px "Trebuchet MS", Arial, sans-serif'],
 'occidente':[null,null,'espiral']
}
const filasAtlas=16, altoFila=128
export function atlasRotulos(T,mats){
 if(!mats||!T?.CanvasTexture||typeof document==='undefined')return null
 if(mats.rotulosInternacional)return mats.rotulosInternacional.userData.filas
 const c=document.createElement('canvas')
 c.width=2048;c.height=filasAtlas*altoFila
 const g=c.getContext('2d')
 if(!g)return null
 const filas={}
 g.textBaseline='alphabetic';g.textAlign='left'
 for(const [i,[texto,[tinta,fuente,marca]]] of Object.entries(rotulos).map((e,i)=>[i,e])){
  const y0=i*altoFila
  let ancho
  if(marca==='espiral'){
   // Cuadrado en espiral girado 45 grados, como el emblema del banco.
   g.save();g.translate(64,y0+64);g.rotate(PI/4)
   g.strokeStyle='#1d5fd0';g.lineWidth=11;g.lineJoin='miter'
   g.beginPath()
   for(const [x,z] of [[-14,-14],[-14,40],[40,40],[40,-40],[-40,-40],[-40,14],[14,14]])g.lineTo(x,z)
   g.stroke();g.restore()
   ancho=128
  }else{
   g.font=fuente;g.fillStyle=tinta
   let x=12
   if(marca==='anillo'){
    g.strokeStyle=tinta;g.lineWidth=12
    g.beginPath();g.arc(62,y0+62,36,0,2*PI);g.stroke()
    x=118
   }
   const medida=Math.min(2030-x,g.measureText(texto).width)
   g.save();g.translate(x,y0+98)
   g.scale(medida/Math.max(1,g.measureText(texto).width),1)
   g.fillText(texto,0,0);g.restore()
   ancho=x+medida+12
  }
  filas[texto]={v0:1-i/filasAtlas,v1:1-(i+1)/filasAtlas,u1:ancho/2048,aspecto:ancho/altoFila}
 }
 const mapa=new T.CanvasTexture(c)
 mapa.anisotropy=8;mapa.colorSpace=T.SRGBColorSpace
 const m=new T.MeshBasicMaterial({map:mapa,alphaTest:.42,side:T.DoubleSide})
 m.userData.filas=filas
 mats.rotulosInternacional=m
 return filas
}
// Rótulo en una fachada. La lectura va hacia u decreciente, igual que
// la convención de los bordes con normal exterior.
export function rotulo(k,f,texto,u,y,alto,salida){
 const fila=k.atlas?.[texto]
 if(!fila)return 0
 const H=alto*altoFila/64,W=H*fila.aspecto
 const {P}=f
 k.cara('rotulosInternacional','#ffffff',[P(u+W/2,y,salida),P(u-W/2,y,salida),P(u-W/2,y+H,salida),P(u+W/2,y+H,salida)],
  [0,fila.v1,fila.u1,fila.v1,fila.u1,fila.v0,0,fila.v0])
 return W
}
function anchoRotulo(k,texto,alto){
 const fila=k.atlas?.[texto]
 if(fila)return alto*altoFila/64*fila.aspecto
 // Estimación sin canvas para dimensionar la placa de fondo.
 return alto*altoFila/64*(texto.length*(texto===texto.toUpperCase()?.49:.37)+.2)
}
// La línea base de las mayúsculas queda en y y su altura es t*5.
function placa(k,f,texto,u,y,t,fondo='#56514b',salida=.098){
 const alto=t*5,ancho=anchoRotulo(k,texto,alto)
 f.franja(u-ancho*.5,u+ancho*.5,y-.12,alto+.24,'solid',fondo,salida)
 rotulo(k,f,texto,u,y-alto*.47,alto,salida+.012)
}
function* sillares(f,y,h,paso,alto,cotejado){
 for(let j=0;j<h/alto-1;j++){
  if(j&&j%3===0)yield
  const a=y+j*alto
  f.franja(.02,f.L-.02,a,.033,'solid',cotejado?'#a09279':'#b3a48b',.016)
  for(let i=j%2?paso*.5:paso;i<f.L-.07;i+=paso)f.franja(i,i+.039,a,alto,'solid','#b2a38b',.018)
 }
}
function ventanaArco(k,f,u,w,y,h,m,c,s=.06){
 const r=w/2
 f.franja(u-r,u+r,y,h-r,m,c,s)
 const mid=f.P(u,y+h-r,s)
 for(let i=0;i<8;i++){
  const a=i*PI/8,b=(i+1)*PI/8
  const punto=(a,v)=>f.P(u+v*cos(a),y+h-r+v*sin(a),s)
  k.cara(m,c,[mid,punto(b,r),punto(a,r)])
  k.cara('solid','#cbb198',[punto(b,r),punto(b,r+.15),punto(a,r+.15),punto(a,r)])
 }
}
function* museo(k,p,n,y){
 k.volumen(p,y,10.4,'solid','#c4b497','clay','#897064')
 k.socalo(p,y+.38,.72,'cement',junta)
 k.socalo(p,y+9.18,.18,'cement',junta)
 k.socalo(p,y+9.58,.56,'cement',piedraClara)
 k.socalo(p,y+10.21,.18,'cement','#a79577')
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L<2.6)continue
  const vanos=ceil(f.L/5.9),paso=f.L/vanos
  const frente=f.P(f.L*.5,y,0),fachada=f.P(f.L*.5,y,1)[0]<frente[0]
  if(n&&fachada)yield* sillares(f,y+.9,8.62,n===2?1.35:2.7,n===2?.48:.72,true)
  for(let i=0;i<vanos;i++){
   if(i&&i%6===0)yield
   const u=i*paso,w=paso*.54,v=u+(paso-w)*.5
   f.franja(u+.16,u+.69,y+.85,8.57,'solid',piedraClara,.118)
   f.franja(u+.07,u+.77,y+1.01,.28,'solid',junta,.135)
   f.franja(u+.06,u+.79,y+8.83,.28,'solid',piedraClara,.132)
   if(fachada&&n===2){
    for(let s=0;s<10;s++)f.franja(u+.16,u+.69,y+1.33+s*.76,.036,'solid',junta,.126)
   }
   if(!fachada||f.L<9){
    f.franja(v,v+w,y+3.08,2.2,'cement',junta,.016)
    k.ventanal(f,v+.11,v+w-.11,y+3.20,1.93,'glass','#655f56',.024)
    f.franja(v+.11,v+w-.11,y+5.13,.24,'brick','#807265',.019)
   }
  }
  if(fachada&&f.L>22&&frente[0]<1560){
   const u=f.L*.52,w=2.7
   f.franja(u-w-.36,u+w+.36,y+.38,5.94,'solid',piedraClara,.047)
   ventanaArco(k,f,u,w*1.65,y+.54,5.27,'solid','#534d42',.063)
   for(const x of [-1.65,-.82,0,.82,1.65])f.franja(u+x-.027,u+x+.027,y+.57,3.12,'solid','#a69371',.076)
   if(n)placa(k,f,'MUSEO NACIONAL',u,y+6.67,.18)
   f.franja(u-3.15,u+3.15,y+5.96,.24,'solid','#dac8a0',.10)
  }
  yield
 }
}
function* equipamiento(k,p,n,y,tipo){
 const biblioteca=tipo==='biblioteca',a=centro(p)
 const m='solid',c=biblioteca?'#d0c8b5':'#b88469'
 k.volumen(p,y,biblioteca?11.55:9.9,m,c,'cement',biblioteca?'#939183':'#746956')
 if(biblioteca){
  k.volumen(escala(p,a,.78),y+11.55,3.1,'cement','#bfb9a7','cement','#a29e92')
  k.volumen(escala(p,a,.35),y+14.65,.86,'cement','#c6c0af')
 }else{
  const salas=escala(p,a,.69)
  k.volumen(salas,y+9.9,4.4,'solid','#a97660','cement','#766355')
  k.volumen(escala(p,a,.47),y+14.3,2.9,'solid','#ae7c66','cement','#7e695d')
  for(const h of [2.77,5.69,9.46])k.socalo(p,y+h,.16,'brick','#b47759')
 }
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L<3.25)continue
  const u=f.L*.5
  if(biblioteca){
   if(n)yield* sillares(f,y+.6,8.5,n===2?2.1:4.2,1.58,false)
   f.franja(.12,f.L-.12,y+.65,.36,'cement','#8b8472',.05)
   f.franja(.03,f.L-.03,y+8.80,.33,'cement','#c7c2af',.076)
   f.franja(.03,f.L-.03,y+10.58,.58,'cement','#cecab8',.06)
   const pasos=ceil(f.L/2.66)
   for(let i=0;i<pasos;i++){
    const a=(i+.12)*f.L/pasos,b=(i+.73)*f.L/pasos
    k.ventanal(f,a,b,y+3.18,5.1,'glass','#535e5c')
    f.franja(a-.13,a+.02,y+.7,8.31,'solid','#e3d8c3',.063)
    f.franja(b+.12,b+.27,y+.7,8.31,'solid','#e3d8c3',.063)
    if(n)f.franja(a,b,y+5.17,.16,'solid','#b9ad94',.040)
   }
   if(n&&f.L>17&&f.P(u,y,1)[1]>f.P(u,y,0)[1]){
    f.franja(u-3.35,u+3.35,y+.3,2.75,'glass','#414849',.092)
    f.franja(u-3.80,u+3.80,y+3.05,.44,'solid','#e1d4bc',.098)
    placa(k,f,'BIBLIOTECA NACIONAL',u,y+9.3,.116)
   }
  }else if(f.L>10){
   const ventanas=ceil(f.L/5.2)
   for(let i=0;i<ventanas;i++){
    const v=(i+.2)*f.L/ventanas,w=v+f.L/ventanas*.52
    for(const nivel of [4.3,7.2]){
     f.franja(v-.11,w+.11,y+nivel-.11,1.48,'brick','#795248',.009)
     k.ventanal(f,v,w,y+nivel,1.27,'glass','#5a6262',.015)
     if(n===2)for(let m=0;m<5;m++)f.franja(w+.13,w+.24,y+nivel+m*.24,.13,'brick','#765145',.027)
    }
   }
   f.franja(u-2.7,u+2.7,y+.72,2.83,'glass','#454746',.018)
   f.franja(u-2.77,u+2.77,y+3.59,.22,'steel','#59534f',.063)
   if(n)placa(k,f,'MAMBO',u,y+3.98,.21,'#4e4b45')
   for(const x of [-2,-1,0,1,2])f.franja(u+x,u+x+.08,y+.72,2.82,'solid','#685c51',.035)
  }
  yield
 }
}

function* hoteles(k,p,n,y,tipo,pisos){
 const hotel=tipo==='hotel', bavaria=tipo==='bavaria'
 const piedra=hotel?'#d4cbbc':bavaria?'#a96b57':'#cbc7bf'
 const m='solid', or=centro(p)
 const alturaPiso=hotel?3.25:2.92
 k.volumen(p,y,5.15,m,piedra,'cement','#92918a')
 const alto=5.15+pisos*alturaPiso
 const volumen=hotel?rect([1491.4,7208],7.5,31.3,.089):escala(p,or,bavaria?.59:.74)
 k.volumen(volumen,y+5.14,alto-5.14,m,piedra,'cement','#969289')
 k.volumen(escala(volumen,or,.74),y+alto,1.8,'cement','#a5a097')
 for(const e of pares(volumen)){
  const f=k.borde(...e)
  if(f.L<1.3)continue
  const pasos=ceil(f.L/(hotel?2.4:3.2))
  if(hotel){
   for(let j=0;j<pasos;j++)f.franja(f.L*j/pasos,f.L*j/pasos+.16,y+5.15,alto-5.15,'solid','#e5dbcc',.082)
   f.franja(0,f.L,y+alto-.38,.59,'solid','#e4dbcf',.12)
  }
  for(let i=0;i<pisos;i++){
   if(n===0&&i%2)continue
   const a=y+5.8+i*alturaPiso
   if(hotel){
    for(let j=0;j<pasos;j++){
     const u=f.L*j/pasos,v=u+f.L/pasos
     k.ventanal(f,u+.15,v-.21,a,1.68,'glass',j%4===0?'#536167':'#676e6e')
    }
   }else{
    k.ventanal(f,.08,f.L-.08,a,1.44,'glass',bavaria?'#6e625c':'#52666e')
    f.franja(0,f.L,a+1.65,.51,m,piedra,.085)
   }
   if(i%3===0)yield
  }
 }
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L<5)continue
  k.ventanal(f,.72,f.L-.72,y+.55,3.04,'glass',oscuro)
  f.franja(.3,f.L-.3,y+3.68,.32,m,piedra,.18)
  if(n&&hotel&&f.L>17&&f.P(f.L*.5,y,1)[0]>f.P(f.L*.5,y,0)[0])placa(k,f,'HOTEL TEQUENDAMA',f.L*.5,y+4.22,.105)
  if(hotel)for(let u=1;u<f.L-1;u+=2.15)f.franja(u,u+.19,y+.5,3.17,'solid','#d4c6b3',.093)
  yield
 }
}

// Los peldaños de Calle 27 siguen el perfil medido del terreno. Los extremos
// se mezclan con la superficie existente y nunca cubren la calzada de la Séptima.
function* escaleras27(k,altura,n){
 const a=[1587.8,7099.9],c=[1610.1,7092.5],L=hypot(c[0]-a[0],c[1]-a[1])
 const dx=(c[1]-a[1])/L,dz=(a[0]-c[0])/L
 const plano=(u,v)=>{
  const p=interp(a,c,u)
  return [p[0]+v*dx,p[1]+v*dz]
 }
 const secciones=n?32:16
 for(let i=0;i<secciones;i++){
  const u=i/secciones,v=(i+1)/secciones,A=plano(u,-2.3),B=plano(v,-2.3),C=plano(v,2.3),D=plano(u,2.3)
  const h=(altura(...A)+altura(...D)+altura(...B)+altura(...C))*.25+.03
  const P=([x,z])=>[x,h,z]
  const descanso=i===0||i===secciones-1||i===Math.floor(secciones/2)
  if(!descanso){
   k.cara('pavers',i%2?'#a39484':'#8e7f72',[P(A),P(B),P(C),P(D)],[0,0,4,0,4,1,0,1])
   k.cara('brick','#8a796d',[P(D),P(A),[A[0],h-.18,A[1]],[D[0],h-.18,D[1]]],[0,0,4,0,4,.4,0,.4])
  }
  if(i%8===0)yield
 }
}

// Bordes con la normal exterior más cercana a una dirección dada.
function frente(p,dx,dz){
 let mejor=-2,res
 for(const [i,[a,c]] of pares(p).entries()){
  const L=hypot(c[0]-a[0],c[1]-a[1]),cos=((c[1]-a[1])*dx+(a[0]-c[0])*dz)/L
  if(L>4&&cos>mejor){mejor=cos;res=i}
 }
 return res
}

// Centro de Comercio Internacional, hoy Torre Davivienda (Calle 28 # 13A-15).
// Losa de 45 plantas con testeros ciegos de hormigón y una franja oscura
// central. Las caras largas son de vidrio con montantes claros, dos pilastras
// y el rótulo rojo en la corona. Ancho de OSM 538836762, recortado al predio
// catastral para que la colisión coincida. 190 m de cubierta.
const torreDavivienda=rect([1280.6,6989.3],22,12.3,.0215)
const altoDavivienda=190
function* davivienda(k,p,n,y){
 const hormigon='#bdb8ad', hormigonOscuro='#a29d93', blanco='#e2dfd6'
 const yt=k.altura(1280.6,6989.3)-.3
 // Podio blanco sobre todo el predio, con el vestíbulo bajo la losa.
 k.volumen(p,y,7.4,'solid','#d9d6cc','cement','#a8a69e')
 for(const [i,e] of pares(p).entries()){
  const f=k.borde(...e)
  if(f.L<3)continue
  f.franja(.3,f.L-.3,y+.35,3.1,'glass','#2f3538',.03)
  f.franja(0,f.L,y+6.95,.45,'solid',blanco,.09)
  if(n===2)for(let u=1.8;u<f.L-.4;u+=3.6)f.franja(u,u+.32,y+.35,3.1,'solid','#c9c6bd',.05)
  // El letrero del CCI va en la cara del podio que da a la plazoleta de la
  // Calle 28, junto a la boca de la cubierta de la Cra 13A (foto 13 Cl 28,
  // abr. 2025, rumbo 220). La cara sobre la 13A queda bajo la losa del CCI.
  const [cx,cz]=interp(...e,.5)
  if(n&&f.L>20&&cx>1286&&cx<1293&&cz>6945&&cz<6965){
   const u=f.L*.6
   rotulo(k,f,'CCI',u+6.2,y+4.15,1.05,.1)
   rotulo(k,f,'Centro de Comercio Internacional',u-2.4,y+4.25,.48,.1)
  }
  yield
 }
 const pisos=45, entre=(altoDavivienda-10.5)/pisos
 for(const [i,e] of pares(torreDavivienda).entries()){
  const f=k.borde(...e), {L}=f, larga=i%2===0
  if(!larga){
   // Testero: dos hojas de hormigón y una franja vidriada central hundida.
   const a=L*.375,b=L*.625
   f.franja(0,a,yt,altoDavivienda,'solid',hormigon,.0)
   f.franja(b,L,yt,altoDavivienda,'solid',hormigon,.0)
   f.franja(a,b,yt+7.4,altoDavivienda-7.4,'glass','#2c353b',-.9)
   for(const u of [a,b]){
    const {P}=f
    k.cara('solid',hormigonOscuro,[P(u,yt,0),P(u,yt,-.9),P(u,yt+altoDavivienda,-.9),P(u,yt+altoDavivienda,0)])
   }
   if(n)for(let s=0;s<pisos;s+=n===2?1:3){
    const h=yt+10.5+s*entre
    f.franja(a,b,h,.42,'solid','#4a5257',-.86)
   }
   if(n===2)for(let s=1;s<8;s++)f.franja(0,L,yt+s*altoDavivienda/8,.035,'solid',hormigonOscuro,.012)
   yield
   continue
  }
  // Cara larga: base de vestíbulo, vidrio corrido, montantes y forjados.
  f.franja(0,L,yt,7.4,'glass','#30383d',-.6)
  // Retícula de aletas claras cada 1,5 m sobre antepechos grises, una por
  // planta, dibujada por el muro cortina del vidrio.
  {
   const {P}=f,y0=yt+7.4,y1=yt+altoDavivienda,U=u=>moduloU(estilos.parrilla,u/1.52),W=y=>(y-yt-10.5)/entre+4
   k.cara('glass','#d3d0c6',[P(L,y0),P(0,y0),P(0,y1),P(L,y1)],[U(L),W(y0),U(0),W(y0),U(0),W(y1),U(L),W(y1)])
  }
  f.franja(0,L,yt+altoDavivienda-6.2,6.2,'solid','#ece9e1',.06)
  const pilastras=[0,L/3,2*L/3,L]
  for(const x of pilastras){
   const u=Math.max(0,x-.85),v=Math.min(L,x+.85)
   f.franja(u,v,yt-.3,altoDavivienda+.3,'solid',hormigon,.42)
   if(n){
    const {P}=f
    if(u>0)k.cara('solid',hormigonOscuro,[P(u,yt,0),P(u,yt,.42),P(u,yt+altoDavivienda,.42),P(u,yt+altoDavivienda,0)])
    if(v<L)k.cara('solid',hormigonOscuro,[P(v,yt,.42),P(v,yt,0),P(v,yt+altoDavivienda,0),P(v,yt+altoDavivienda,.42)])
   }
  }
  // DAVIVIENDA en rojo sobre la banda clara de la corona.
  rotulo(k,f,'DAVIVIENDA',L*.5,yt+altoDavivienda-5.6,2.45,.08)
  yield
 }
 // Cubierta roja con el helipuerto visto en el satélite.
 const or=[1280.6,6989.3],cub=yt+altoDavivienda
 k.piso(escala(torreDavivienda,or,.985),cub-.02,'solid','#a4513a')
 for(const e of pares(escala(torreDavivienda,or,.985))){
  const f=k.borde(...e)
  f.franja(0,f.L,cub-.02,1.05,'solid',hormigon,.0)
 }
 const ring=circulo([1285,6989.4],8.2,n===2?36:20)
 k.piso(ring,cub+.03,'solid','#f0ede3')
 k.piso(circulo([1285,6989.4],7.6,n===2?36:20),cub+.05,'solid','#2b5a9a')
 for(const [x,z,w,d] of [[-2.3,0,.42,3.1],[2.3,0,.42,3.1],[0,0,2.3,.42]]){
  k.piso(rect([1285+x,6989.4+z],w,d,.0215),cub+.07,'solid','#f0ede3')
 }
 if(n)k.volumen(rect([1265.5,6989],5,6.5,.0215),cub,3.4,'solid','#c3beb4','solid','#8e8a82')
 yield
}

// Edificio Internacional, sede de Corficolombiana (Carrera 13 con Calle 26).
// Podio de dos niveles, piso abierto sobre pilotes y quince plantas de
// retícula prefabricada beige. Corona azul con el logotipo blanco.
function* corfi(k,p,n,y){
 const beige='#d7cbaa', sombraBeige='#b3a685', granito='#6f5242', azul='#24427c'
 // Losa paralela al borde de la 26. Medidas sobre OSM 537261977 y fotos de calle.
 const a=[1328.5,7164.8],c=[1361.8,7181.5],L=hypot(c[0]-a[0],c[1]-a[1])
 const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,fondo=16.2
 const losa=[a,c,[c[0]+uz*fondo,c[1]-ux*fondo],[a[0]+uz*fondo,a[1]-ux*fondo]]
 const ord=pares(losa).reduce((s,[q,r])=>s+q[0]*r[1]-q[1]*r[0],0)<0?losa.reverse():losa
 const hp=8.3, abierto=3.1, piso=3.3, plantas=15
 const y0=y+hp+abierto, yc=y0+plantas*piso
 k.volumen(p,y,hp,'solid',beige,'cement','#9d9786')
 const calle=frente(p,-.45,.89), principal=frente(ord,-.45,.89)
 for(const [i,e] of pares(p).entries()){
  const f=k.borde(...e)
  if(f.L<3)continue
  // Bajos: cortinas metálicas y vitrinas entre pilastras de granito.
  const tramos=Math.max(1,Math.round(f.L/5.4))
  for(let j=0;j<tramos;j++){
   const u=j*f.L/tramos,v=(j+1)*f.L/tramos
   f.franja(u,u+.7,y-.2,4.6,'solid',granito,.12)
   f.franja(u+.7,v,y+.2,3.7,j%3===1?'glass':'steel',j%3===1?'#3a4246':'#9a9c99',.02)
  }
  f.franja(0,f.L,y+4.6,.5,'solid',sombraBeige,.16)
  f.franja(.4,f.L-.4,y+5.35,2.1,'glass','#3b4a52',.03)
  if(n===2)for(let u=1.2;u<f.L-.4;u+=1.25)f.franja(u,u+.06,y+5.35,2.1,'solid','#c9c2ad',.05)
  f.franja(0,f.L,y+hp-.45,.45,'solid','#e2d8bb',.12)
  if(i===calle&&n){
   // Sucursal Davivienda en el bajo, sobre la 26.
   f.franja(f.L*.6,f.L*.86,y+3.25,.95,'solid','#f3f1ec',.16)
   rotulo(k,f,'DAVIVIENDA',f.L*.73,y+3.28,.38,.175)
  }
  yield
 }
 // Piso abierto con núcleo vidriado y pilotes bajo la losa.
 const or=centro(ord)
 k.volumen(escala(ord,or,.82),y+hp,abierto,'glass','#2d363b')
 for(const q of ord){
  const pq=interp(or,q,.9)
  k.volumen(rect(pq,.45,.45,Math.atan2(uz,ux)),y+hp,abierto,'solid','#cfc3a2')
 }
 // Losa de oficinas: vidrio de fondo, aletas verticales y antepechos.
 for(const [i,e] of pares(ord).entries()){
  const f=k.borde(...e), {P}=f
  // Intradós de la losa visto desde el piso abierto, por ambas caras.
  k.cara('cement','#cfc3a2',[P(0,y0,0),P(f.L,y0,0),P(f.L,y0,-3.4),P(0,y0,-3.4)])
  k.cara('cement','#cfc3a2',[P(0,y0,-3.4),P(f.L,y0,-3.4),P(f.L,y0,0),P(0,y0,0)])
  f.franja(0,f.L,y0,plantas*piso,'glass',i%2?'#4d5d66':'#55656d')
  const paso=n===2?1.62:n?3.24:6.48
  for(let u=0;u<=f.L+.01;u+=paso){
   const x=Math.min(u,f.L)
   if(n)cajaColpatria(k,f,Math.max(0,x-.14),Math.min(f.L,x+.14),y0,plantas*piso,.5,0,'solid',beige,sombraBeige)
   else f.franja(Math.max(0,x-.16),Math.min(f.L,x+.16),y0,plantas*piso,'solid',beige,.5)
  }
  for(let s=0;s<plantas;s++){
   if(n===0&&s%2)continue
   const h=y0+s*piso
   f.franja(0,f.L,h,1.05,'solid',s%2?beige:'#d2c6a5',.34)
   if(n===2)f.franja(0,f.L,h+1.05,.05,'solid',sombraBeige,.36)
   if(s%5===4)yield
  }
  // Corona azul con el logotipo en minúsculas de la fachada principal.
  f.franja(-.05,f.L+.05,yc,3.3,'solid',azul,.2)
  if(i===principal){
   rotulo(k,f,'corfi',f.L*.78,yc+1.05,1.45,.23)
   rotulo(k,f,'colombiana',f.L*.66,yc+.32,.62,.23)
  }
  yield
 }
 k.piso(ord,yc+3.3,'cement','#8e8c84')
 if(n)k.volumen(rect(interp(ord[0],ord[2],.5),5,3.2,Math.atan2(uz,ux)),yc+3.3,2.6,'solid','#bdb4a0')
 yield
}

// Banco de Occidente (Carrera 13 # 27-47). Torre de placas beige con dos
// ranuras vidriadas por cara, corona retranqueada y emblema azul. OSM 24252000.
const torreOccidente=[
 [1325.8,7026.2],[1329.8,7022.5],[1353.7,7024.4],[1357.1,7028.4],
 [1355.8,7059],[1351.6,7063.1],[1328.1,7061.3],[1324.4,7057.5]
]
function* occidente(k,p,n,y,extra){
 const piedra='#bfb5a0', junta='#a0977f', oscuro='#2a3137'
 k.volumen(p,y,9,'solid','#cbc3b0','cement','#9c968a')
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L<3)continue
  f.franja(.3,f.L-.3,y+.4,3.6,'glass','#323a3f',.04)
  f.franja(0,f.L,y+4.3,.4,'solid','#e0d9c8',.1)
  if(n)for(let u=2;u<f.L-.5;u+=4.2)f.franja(u,u+.42,y+.4,3.6,'solid',junta,.07)
  yield
 }
 if(extra){
  // Astilla catastral del mismo podio; sin ella quedaría un hueco en la esquina.
  const q=pares(extra).reduce((s,[a,b])=>s+a[0]*b[1]-a[1]*b[0],0)<0?extra.slice().reverse():extra
  k.volumen(q,y,9,'solid','#cbc3b0','cement','#9c968a')
 }
 const t=torreOccidente, or=centro(t), yt=k.altura(...or)-.3
 const alto=98, corona=escala(t,or,.86)
 for(const [i,e] of pares(t).entries()){
  const f=k.borde(...e), {L,P}=f
  if(L<8){f.franja(0,L,yt,alto,'solid',piedra);yield;continue}
  // La piedra se corta en tres paños para dejar ver las ranuras hundidas.
  const r=[L*.3-.85,L*.3+.85,L*.7-.85,L*.7+.85]
  for(const [u,v] of [[0,r[0]],[r[1],r[2]],[r[3],L]])f.franja(u,v,yt,alto,'solid',piedra)
  for(const [u,v] of [[r[0],r[1]],[r[2],r[3]]]){
   f.franja(u,v,yt,9.4,'solid',piedra)
   f.franja(u,v,yt+alto-1.6,1.6,'solid',piedra)
  }
  for(let h=yt+9.5;h<yt+alto;h+=n===2?3.3:n?6.6:13.2)for(const [u,v] of [[0,r[0]],[r[1],r[2]],[r[3],L]])f.franja(u,v,h,.06,'solid',junta,.012)
  for(const s of [.3,.7]){
   const u=L*s-.85,v=L*s+.85
   f.franja(u,v,yt+9.4,alto-11,'glass',oscuro,-.45)
   if(n){
    k.cara('solid',junta,[P(u,yt+9.4,0),P(u,yt+9.4,-.45),P(u,yt+alto-1.6,-.45),P(u,yt+alto-1.6,0)])
    k.cara('solid',junta,[P(v,yt+9.4,-.45),P(v,yt+9.4,0),P(v,yt+alto-1.6,0),P(v,yt+alto-1.6,-.45)])
   }
   if(n===2)for(let h=yt+9.4;h<yt+alto-2;h+=3.3)f.franja(u,v,h,.12,'solid','#596168',-.43)
  }
  // Emblema azul cerca de la esquina alta de las cuatro caras largas.
  if(k.atlas)rotulo(k,f,'occidente',L*.14,yt+alto-9.5,2.2,.04)
  yield
 }
 k.piso(t,yt+alto,'cement','#97938a')
 k.volumen(corona,yt+alto,6.2,'solid','#c3bba8','cement','#8b877f')
 for(const [i,e] of pares(corona).entries()){
  const f=k.borde(...e)
  if(f.L<8)continue
  f.franja(0,f.L,yt+alto+2.2,3.2,'solid','#1f3264',.05)
  rotulo(k,f,'Banco de Occidente',f.L*.5,yt+alto+2.55,1.25,.07)
  yield
 }
}

// Bulevar Tequendama: torre de ladrillo con antepechos claros por planta
// sobre un podio comercial. Planta de la torre de OSM 698755070.
const torreBulevar=[
 [1312.6,7099.5],[1312,7113.8],[1291.9,7113],[1291.7,7128.1],[1298.9,7128.6],[1298.7,7136.4],
 [1295.6,7139.6],[1284.6,7139],[1281.8,7135.2],[1278.7,7131.7],[1274.7,7126.7],[1277.3,7097.1],
 [1281.3,7094.6],[1288.2,7098.8]
]
function* bulevar(k,p,n,y,pisos){
 const ladrillo='#ad6446', claro='#ddd3c2'
 k.volumen(p,y,6.2,'solid','#cfc7b8','cement','#9b968c')
 for(const e of pares(p)){
  const f=k.borde(...e)
  if(f.L<3)continue
  k.ventanal(f,.4,f.L-.4,y+.45,3.2,'glass','#3a4246',.03)
  f.franja(0,f.L,y+3.9,.38,'solid',claro,.1)
 }
 yield
 const t=pares(torreBulevar).reduce((s,[a,b])=>s+a[0]*b[1]-a[1]*b[0],0)<0?torreBulevar.slice().reverse():torreBulevar
 const yt=y+6.2,alto=(pisos-2)*2.85
 k.volumen(t,yt,alto,'solid',ladrillo,'cement','#8e8880')
 for(const e of pares(t)){
  const f=k.borde(...e)
  if(f.L<1.5)continue
  for(let s=0;s<pisos-2;s+=n===2?1:n?2:4){
   const h=yt+s*2.85
   f.franja(0,f.L,h,.32,'solid',claro,.05)
   if(f.L>2.4)k.ventanal(f,f.L*.12,f.L*.88,h+.78,1.45,'glass','#4b5256',.02)
  }
  yield
 }
 k.volumen(escala(t,centro(t),.4),yt+alto,3,'solid','#b8afa2')
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const modelos=sitios[t.id]
 if(!modelos)return
 const k=herramientas(b,T,altura,n)
 k.atlas=atlasRotulos(T,mats)
 for(const [id,tipo] of modelos){
  const predio=d[1].find(p=>p[0]===id)
  if(!predio)continue
  const [,pisos,,huella]=predio
  const p=pares(huella).reduce((s,[a,b])=>s+a[0]*b[1]-a[1]*b[0],0)<0?huella.slice().reverse():huella
  const y=nivelBase(p,altura)
  switch(tipo){
  case 'colpatria':yield* colpatria(k,n,materialesColpatria(mats));break
  case 'planetario':yield* planetario(k,p,n,altura(1717.2,7221.6)-.6);break
  case 'plaza':yield* plaza(k,p,n,y);break
  case 'museo':yield* museo(k,p,n,y);break
  case 'mambo':case 'biblioteca':yield* equipamiento(k,p,n,y,tipo);break
  case 'davivienda':yield* davivienda(k,p,n,y);break
  case 'corfi':yield* corfi(k,p,n,y);break
  case 'occidente':yield* occidente(k,p,n,y,d[1].find(q=>q[0]===2220111362)?.[3]);break
  case 'astilla':break
  case 'bulevar':yield* bulevar(k,p,n,y,pisos);break
  default:yield* hoteles(k,p,n,y,tipo,pisos)
  }
  yield
 }
 if(t.id==='6_28')yield* escaleras27(k,altura,n)
}
