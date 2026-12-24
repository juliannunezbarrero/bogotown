// Calle 93. Planta en metros, con el norte hacia z negativo. El eje y
// Carrera 16 Bis siguen vias.json; los árboles pequeños siguen barrio.json.
// La acera nueva se ajusta a los bordes de los planos de esquinaSur y occidente.
const pendiente=.0105
const canto=3.8,dorso=4.022,acera=.316,sardinel=.33,rasante=.192
const giro=Math.atan(pendiente)
const grises=[0xc7c8c7,0xcdcecc,0xcacaca,0xc4c6c6]
const bordes=[0xa4a49d,0xafafa9,0xb4b4ae]
const z93=(lado,x,t)=>x*pendiente+lado*t

// Los centros son los del bucle de 2.5 m de roads(). Se conservan las
// filas de 93B y las filas de Calle 93 situadas fuera del circuito.
export function aceraSurReemplaza(lado,x){
 return (lado===1||lado===-1)&&((x>=-82&&x<=-7)||(x>=5.5&&x<=85.5))
}

const tramos=[
 [-1,-83.25,-73.705,6.86],[-1,-73.705,-14.295,4.02],[-1,-14.295,-7.76,6.86],[-1,-7.76,-5.75,4.02],
 [-1,5.72,7.76,4.02],[-1,7.76,25,6.59],[-1,25,41.6,7.45,-7],[-1,41.6,58,9.62,-9],[-1,58,78.3,6.86],[-1,78.3,86.75,6.28],
 [1,-90,-41.65,6.95],[1,-31.69,-23.627,6.86],[1,-23.627,-5.75,4.02],
 [1,6.0,24.677,4.16],[1,24.677,61.4,6.92],[1,61.4,86.75,6.9]
]

// Coordenadas de troncos del inventario y de los ejemplares ya plantados
// por barrio.js; el árbol de x=-21 está identificado en la vista de calle.
const arboles=[
 [-1,-21,-5.6,2.5,1.6,true],
 [-1,32,-4.8,1.52,1.28],[-1,48,-6,1.8,1.32],
 [1,-87.77,5.49,1.28,1.1],[1,-84.46,5.5,1.18,1.06],[1,-79.83,5.44,1.29,1.04],
 [1,-71,5,1.62,1.02],[1,-51.08,5.68,1.18,1.11],[1,-46.29,5.67,1.14,1.14],
 [1,-41.04,5.67,1.39,1.11,true],[1,-25.8,6,1.64,1.21],[1,-22.94,5.67,1.56,1.38,true]
]

// El hombro enlaza el sardinel entero con los anchos observados en cada portón.
const vados=[[-1,42.14,45.46],[1,56.10,60.80]]

export function aceraSur({b,solid,rod,pad,circle}){
 const punto=(lado,x,t,y)=>[x,y,z93(lado,x,t)]
 function cara(m,c,lado,p){
  const vertices=p.map(([x,t,y])=>punto(lado,x,t,y))
  if(lado<0)vertices.reverse()
  b.face(m,vertices,c,vertices.flatMap(([x,,z])=>[x/3.2,-z/3.2]))
 }
 function losa(m,c,lado,a,d,t,T,y,Y=y){
  cara(m,c,lado,[[a,T,Y],[d,T,Y],[d,t,y],[a,t,y]])
 }
 function cuadrado(m,c,lado,x,t,w,d,y){
  pad(m,c,x,z93(lado,x,t),w,d,y,1,giro)
 }
 function perfil(lado,a,d,t,T,y,Y,c){
  cara('solid',c,lado,[[d,T,Y],[d,T,rasante-.018],[a,t,rasante-.018],[a,t,y]])
 }
 const anchoJunta=.013
 for(const [lado,inicio,fin,fondo,contra] of tramos){
  const plaza=fondo<5
  const remate=x=>contra===undefined?fondo:x*pendiente-contra
  const vado=vados.find(([k,a,d])=>k===lado&&a>inicio&&d<fin)
  const [,bajada=Infinity,subida=Infinity]=vado??[]
  const altura=x=>{
   const f=Math.max(0,Math.min(1,(x-bajada+.6)/.6,(subida+.6-x)/.6))
   return sardinel+(rasante-sardinel)*f
  }
  const piezas=[inicio,fin]
  for(let x=Math.ceil((inicio+.25)/3.34)*3.34;x<fin-.25;x+=3.34)piezas.push(x)
  if(vado)piezas.push(bajada-.6,bajada,subida,subida+.6)
  piezas.sort((a,d)=>a-d)
  for(let i=1;i<piezas.length;i++){
   const a=piezas[i-1],d=piezas[i],A=altura(a),D=altura(d)
   cara('solid',bordes[i%3],lado,[[a,dorso,A],[d,dorso,D],[d,canto,D],[a,canto,A]])
   perfil(lado,a,d,canto,canto,A,D,0x898984)
  }
  if(plaza)continue
  const sonAlcorques=arboles.filter(([k,x,,,,sobre])=>k===lado&&!sobre&&x>inicio&&x<fin)
  const quiebres=[inicio,fin]
  for(let x=Math.ceil((inicio+.11)/1.67)*1.67;x<fin-.11;x+=1.67)quiebres.push(x)
  for(const [,x,,w] of sonAlcorques)quiebres.push(...[x-w/2,x+w/2].filter(a=>a>inicio&&a<fin))
  if(vado)quiebres.push(bajada-.6,bajada,subida,subida+.6)
  quiebres.sort((a,d)=>a-d)
  for(let i=1;i<quiebres.length;i++){
   const a=quiebres[i-1],d=quiebres[i],x=(a+d)/2
   if(d-a<.0001)continue
   const tono=Math.abs(Math.round(x*1.73+lado*3))
   const A=altura(a),D=altura(d)
   const Ta=remate(a),Td=remate(d)
   if(Math.max(Ta,Td)<=dorso+.001)continue
   const arbol=sonAlcorques.find(([,X,,w])=>Math.abs(x-X)<w*.5)
   if(arbol){
    const [,X,z,,ancho]=arbol,t=lado*(z-X*pendiente),cerca=t-ancho/2,lejos=t+ancho/2
    if(cerca>dorso)losa('paving',grises[tono%4],lado,a,d,dorso,cerca,acera)
    if(lejos<Math.min(Ta,Td))cara('paving',grises[tono%4],lado,[[a,Ta,acera],[d,Td,acera],[d,lejos,acera],[a,lejos,acera]])
    continue
   }
   if(Math.min(A,D)<sardinel){
    cara('paving',0xc6c7c4,lado,[[a,5.7,acera],[d,5.7,acera],[d,dorso,D],[a,dorso,A]])
    cara('paving',grises[tono%4],lado,[[a,Ta,acera],[d,Td,acera],[d,5.7,acera],[a,5.7,acera]])
    if(x>bajada&&x<subida)for(let t=4.23;t<5.55;t+=.23){
     const y=rasante+(acera-rasante)*(t-dorso)/(5.7-dorso)+.002
     losa('solid',0xa4a5a0,lado,a+.014,d-.014,t,t+.018,y,y+.0013)
    }
   }else{
    cara('paving',grises[tono%4],lado,[[a,Ta,acera],[d,Td,acera],[d,dorso,acera],[a,dorso,acera]])
    if(i+1<quiebres.length&&!sonAlcorques.some(([,X,,w])=>Math.abs(Math.abs(d-X)-w/2)<.0001)){
     losa('solid',0x929391,lado,d-anchoJunta/2,d+anchoJunta/2,dorso+.035,Td-.015,acera+.001)
    }
   }
  }
  if(fondo>=6.5){
   // Retícula transversal entre las juntas de las losas. Se interrumpe en
   // los árboles para que la línea no atraviese la tierra.
   let a=inicio
   const claros=sonAlcorques.map(([,x,,w])=>[x-w/2,x+w/2])
   if(vado)claros.push([bajada-.6,subida+.6])
   claros.sort(([a],[d])=>a-d)
   for(const [l,r] of claros){
    if(l>a)losa('solid',0x999b98,lado,a,l,5.428,5.442,acera+.0018)
    a=Math.max(a,r)
   }
   if(fin>a)losa('solid',0x999b98,lado,a,fin,5.428,5.442,acera+.0018)
  }
 }

 // Chaflanes de Cra 17, Av. 15 y Carrera 16 Bis. El perfil rebajado de los
 // dos pasos existentes coincide con sus cebras en z=-6.61. Carrera 16
 // conserva los dos retornos y el vado de esquinaSur.
 function esquina(lado,secciones){
  for(let i=1;i<secciones.length;i++){
   const [x,t,X,T,y]=secciones[i-1],[u,v,U,V,h]=secciones[i]
   const extA=[x,t,y],extB=[u,v,h],intA=[X,T,acera],intB=[U,V,acera]
   const ancho=Math.hypot(u-x,v-t)
   const va=i%2?0xb1b1aa:0xa9aaa4
   const perfilA=[x,t,rasante-.015],perfilB=[u,v,rasante-.015]
   const area=(u-x)*(T-t)-(v-t)*(X-x)
   const caraSegura=(m,c,p)=>{
    if(area>0)p.reverse()
    cara(m,c,lado,p)
   }
   if(Math.max(y,h)>rasante+.005)caraSegura('solid',0x82837d,[extA,perfilA,perfilB,extB])
   caraSegura('paving',va,[extA,extB,intB,intA])
   if(y===rasante&&h===rasante){
    // Baldosa de advertencia en la meseta, con tetones bajos agrupados en
    // el mismo lote. Las hileras siguen la pendiente de la propia losa.
    const interp=(f,g,e=0)=>[
     x+(u-x)*f+((X-x)+(U-u-X+x)*f)*g,
     t+(v-t)*f+((T-t)+(V-v-T+t)*f)*g,
     rasante+(acera-rasante)*g+e
    ]
    const a=.12/ancho,d=1-a
    caraSegura('paving',0xd2b66d,[interp(a,.23,.002),interp(d,.23,.002),interp(d,.46,.002),interp(a,.46,.002)])
    const n=Math.max(1,Math.floor((ancho-.18)/.22))
    for(let j=0;j<n;j++)for(const g of [.29,.395]){
     const [p,q,k]=interp(a+(d-a)*(j+.5)/n,g,.009)
     cuadrado('solid',0xbba05e,lado,p,q,.048,.049,k)
    }
   }
  }
 }
 esquina(-1,[
  [-83.25,canto,-83.25,6.86,sardinel],[-85.03,4.04,-84.15,7.03,sardinel],
  [-86.38,4.87,-84.85,7.25,.274],[-87.06,5.30,-85.24,7.41,rasante],
  [-87.25,7.24,-85.36,7.85,rasante],[-87.26,7.93,-85.35,8.35,.278],
  [-87.2,8.85,-85.30,8.85,sardinel]
 ])
 esquina(-1,[
  [86.75,canto,86.75,6.28,sardinel],[87.82,4.24,86.91,6.43,sardinel],
  [88.34,4.90,86.93,6.7,.267],[88.56,5.53,86.90,7.01,rasante],
  [88.59,7.49,86.80,7.84,rasante],[88.57,8.23,86.70,8.45,.276],
  [88.6,9.52,86.68,9.52,sardinel]
 ])
 esquina(1,[
  [-41.65,canto,-41.65,6.95,sardinel],[-40.78,4.07,-41.63,7.05,.303],
  [-40.08,4.91,-41.61,7.15,.248],[-39.9,5.63,-41.59,7.31,rasante],
  [-39.9,7.18,-41.62,7.67,rasante],[-39.9,8.13,-41.7,8.13,sardinel]
 ])
 esquina(1,[
  [-31.69,canto,-31.69,6.86,sardinel],[-32.56,4.07,-31.71,7.02,.303],
  [-33.26,4.91,-31.73,7.15,.248],[-33.44,5.63,-31.76,7.31,rasante],
  [-33.44,7.18,-31.70,7.67,rasante],[-33.44,8.13,-31.64,8.13,sardinel]
 ])
 esquina(1,[
  [86.75,canto,86.75,6.9,sardinel],[87.69,4.24,86.86,7.04,sardinel],
  [88.28,4.97,86.87,7.19,.275],[88.52,5.61,86.81,7.34,rasante],
  [88.55,7.53,86.71,7.73,rasante]
 ])

 function rejilla(lado,x){
  cuadrado('solid',0x52534c,lado,x,3.53,.76,.492,.193)
  cuadrado('solid',0x24282a,lado,x,3.53,.681,.413,.195)
  for(let j=-3;j<=3;j++)cuadrado('solid',j%2?0x575951:0x5f6158,lado,x+j*.088,3.53,.031,.411,.198)
 }
 for(const [lado,centros] of [[-1,[-82.66,-43.2,-8.32,6.88,41.37,84.92]],[1,[-82.65,-42.75,-30.52,26.92,47.88,83.12]]]){
  for(const x of centros)rejilla(lado,x)
 }

 for(const [lado,x,z,w,d,sobre] of arboles){
  const t=lado*(z-x*pendiente),plano=sobre?.324:.285,superior=sobre?.352:.327
  cuadrado('old',0x5e5547,lado,x,t,w-.128,d-.128,plano)
  for(const k of [-1,1]){
   const y=(plano+superior)/2
   solid(0x999991,x,y,z93(lado,x,t+k*(d-.064)/2),w-.128,superior-plano,.064,giro)
   const A=x+k*(w-.064)/2
   solid(0x9e9d94,A,y,z93(lado,A,t),.064,superior-plano,d,giro)
  }
 }

 // La cuadrícula continúa sobre el paño de occidente, al margen del árbol.
 for(const z of [-4.43,-5.62,-6.81]){
  const lados=z===-5.62?[[-25.86,-22.25],[-19.75,-16.07]]:[[-25.86,-16.07]]
  for(const [a,d] of lados)pad('solid',0x969892,(a+d)/2,z,d-a,.016,.321)
 }
 for(const x of [-25.86,-24.66,-23.46,-22.26,-21.06,-19.86,-18.66,-17.46,-16.26]){
  const lados=x>-22.25&&x<-19.75?[[-7.5,-6.4],[-4.8,-4.28]]:[[-7.5,-4.28]]
  for(const [a,d] of lados)pad('solid',0x969892,x,(a+d)/2,.016,d-a,.3216)
 }
 pad('old',0xe3e2db,-20.93,-8.06,5.18,.74,.325,1.06)
 for(const x of [-22.48,-19.38]){
  solid(0xc0c1ba,x,.48,-8.08,.78,.306,.53)
  pad('old',0x665d4f,x,-8.08,.66,.413,.635,1)
  for(let i=0;i<7;i++){
   const a=i*Math.PI*2/7,dx=.21*Math.cos(a),dz=.18*Math.sin(a)
   b.face('solid',[[x-dz*.22,.635,-8.08+dx*.22],[x+dz*.22,.635,-8.08-dx*.22],[x+dx,.76+(i%3)*.034,-8.08+dz]],i%2?0x657d4b:0x718358)
  }
  circle(x,-8.08,.405)
 }

 function registro(lado,x,t,w,d){
  cuadrado('solid',0x777a75,lado,x,t,w,d,.321)
  cuadrado('paving',0xa3a5a1,lado,x,t,w-.043,d-.044,.324)
  for(const k of [-1,1])cuadrado('solid',0x626761,lado,x+k*w*.303,t,.034,.10,.327)
 }
 for(const [lado,x,t] of [[-1,-67,5.59],[-1,-28.73,4.76],[-1,35.65,5.32],[-1,36.41,5.32],[-1,57.9,5.72],[1,-63.1,5.26],[1,27.9,5.86],[1,46.34,5.44],[1,47.27,5.44],[1,78.8,5.73]]){
  registro(lado,x,t,.71,.61)
 }
 const cx=37.47,cz=z93(-1,cx,5.42)
 for(const [r,y,color] of [[.329,.322,0x595d57],[.288,.325,0x797d77]]){
  const p=k=>[cx+Math.cos(k*Math.PI/8)*r,y,cz+Math.sin(k*Math.PI/8)*r]
  for(let k=0;k<16;k++)b.face('solid',[[cx,y,cz],p(k+1),p(k)],color)
 }
 for(const k of [-1,1])pad('solid',0x515750,cx+k*.15,cz,.043,.092,.328,1,giro)

 // Poste de concreto junto al acceso de Avante, separado de las tapas.
 const x=47.28,z=z93(1,x,4.48)
 rod(0x989994,[x,acera,z],[x-.064,7.59,z+.078],.147,.101,9)
 circle(x,z,.148)
}
