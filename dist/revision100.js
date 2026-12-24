// Huellas catastrales confirmadas para el ciclo de revisión 100.
// El Liceo aparecía como un único cuerpo de cuatro pisos. La unión de las
// once huellas catastrales coincide en 99,2 % con la huella anterior; dividir
// los cuerpos recupera sus cubiertas de 1 a 4 pisos. Cancha y patio ya estaban
// fuera del contorno de construcción. Las coordenadas están en metros del
// juego y se devuelven en decímetros, como espera ciudad.
const LICEO=1851032956
const partesLiceo=[
 [54616444,1,[[890.9,1013.1],[901.6,981.1],[896.6,980.3],[895.1,984.9],[885.3,981.4],[883.7,986.2],[884.5,986.5],[881.4,995.9],[881.8,996.0],[877.6,1008.5]]],
 [54610181,1,[[941.9,1063.2],[962.2,1069.8],[967.9,1053.7],[936.8,1043.6],[932.5,1057.1],[942.8,1060.5]]],
 [54605954,4,[[890.8,1029.5],[876.9,1024.7],[875.5,1028.8],[870.9,1027.2],[854.5,1074.5],[862.1,1077.0],[863.0,1074.4],[870.4,1077.0],[869.6,1079.5],[881.7,1083.4],[885.9,1071.3],[886.9,1071.3],[888.1,1068.0],[891.1,1069.3],[893.3,1061.0],[880.9,1056.8],[883.6,1048.2],[884.7,1048.4]]],
 [54605952,1,[[887.3,1023.5],[874.1,1018.9],[872.9,1022.6],[872.6,1022.4],[870.9,1027.2],[875.5,1028.8],[876.9,1024.7],[885.9,1027.8]]],
 [54597533,3,[[920.9,1069.8],[919.0,1075.9],[935.4,1081.5],[937.2,1075.3]]],
 [54597862,2,[[887.2,1070.7],[925.1,1083.7],[921.1,1096.6],[927.2,1098.7],[932.9,1080.6],[919.0,1075.9],[919.5,1074.4],[892.2,1065.4],[891.1,1069.3],[888.1,1068.0]]],
 [54598117,2,[[938.1,1074.9],[942.8,1060.5],[932.5,1057.1],[927.7,1072.0],[937.2,1075.3],[937.5,1074.8]]],
 [54617816,1,[[862.1,1077.0],[869.6,1079.5],[870.4,1077.0],[863.0,1074.4]]],
 [54616930,3,[[890.8,1029.5],[884.7,1048.4],[883.6,1048.2],[880.9,1056.8],[884.5,1058.1],[893.4,1030.3]]],
 [54598112,2,[[884.5,1058.1],[886.8,1058.8],[895.7,1031.0],[893.4,1030.3]]],
 [54618125,2,[[890.9,1013.1],[877.6,1008.5],[874.1,1018.9],[887.3,1023.5]]]
]

export function separarLiceo(predios){
 const i=predios.findIndex(([id])=>id===LICEO)
 if(i<0)return predios
 const [, ,perfil]=predios[i]
 const piezas=partesLiceo.map(([id,pisos,ring])=>[
  id,pisos,perfil,ring.map(([x,z])=>[Math.round(x*10),Math.round(z*10)]),
  ring.map((_,j)=>j)
 ])
 const salida=predios.slice()
 salida.splice(i,1,...piezas)
 return salida
}

export const conteoLiceo=partesLiceo.length

// Ejes ortonormales de los pabellones. Las huellas, el vacío del claustro
// y los quiebres de las cubiertas se recortan en este mismo plano.
const giro=Math.atan2(16.4,47.3),cos=Math.cos(giro),sen=Math.sin(giro)
const local=([x,z])=>[(x-870.9)*cos+(z-1027.2)*sen,(z-1027.2)*cos-(x-870.9)*sen]
const mundo=([u,v],y)=>[870.9+u*cos-v*sen,y,1027.2+v*cos+u*sen]
const claustro=[[6.3,6],[13.3,6],[13.3,39],[6.3,39]]

// Cada faldón es un plano afín. Conservar el menor de dos planos forma
// una cumbrera y el mayor una limahoya. Cortar antes de triangular evita
// diagonales que taparían el patio o atravesarían una esquina en L.
const U=x=>([u])=>u-x,V=z=>([,v])=>v-z
const X=x=>([u])=>x-u,Z=z=>([,v])=>z-v
const menor=(...planos)=>({planos,signo:1}),mayor=(...planos)=>({planos,signo:-1})
function perfilTecho(id,p){
 if(id===54605954){
  const esquina=mayor(X(20.3),menor(V(24.25),mayor(X(29.9),Z(33.55))))
  const interior=mayor(X(6.3),U(13.3),Z(6),V(39))
  return menor(U(-.25),V(-4.6),Z(50.25),X(33.35),esquina,interior)
 }
 if(id===54597862)return menor(U(29.25),X(76.75),V(28.55),Z(49.55),mayor(Z(36.15),U(69.15)))
 const u=p.map(q=>q[0]),v=p.map(q=>q[1])
 return menor(U(Math.min(...u)-.1),X(Math.max(...u)+.1),V(Math.min(...v)-.1),Z(Math.max(...v)+.1))
}
function recortar(p,delta,signo){
 const q=[]
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,a=delta[i],d=delta[j]
  if(a*signo>=0)q.push(p[i])
  if(a*d<0&&(p.length>2||i===0)){
   const k=a/(a-d)
   q.push([p[i][0]+k*(p[j][0]-p[i][0]),p[i][1]+k*(p[j][1]-p[i][1])])
  }
 }
 return q
}
function dividir(p,perfil){
 if(typeof perfil==='function')return [[p,perfil]]
 const {planos,signo}=perfil
 let caras=dividir(p,planos[0])
 for(let i=1;i<planos.length;i++){
  const nuevas=[]
  for(const [poligono,f] of caras)for(const [q,g] of dividir(poligono,planos[i])){
   const d=q.map(v=>signo*(g(v)-f(v)))
   if(Math.min(...d)>-1e-8)nuevas.push([q,f])
   else if(Math.max(...d)<1e-8)nuevas.push([q,g])
   else nuevas.push([recortar(q,d,1),f],[recortar(q,d,-1),g])
  }
  caras=nuevas
 }
 return caras
}
function* tejado(b,id,ring,techo,nivel,T,estuco){
 const planta=ring.map(local),patio=id===54605954?claustro:[]
 const forma=perfilTecho(id,planta),pendiente=id===54610181?.42:.46
 const punto=(p,h)=>mundo(p,techo+.11+pendiente*h)
 const vector=arr=>arr.map(([x,z])=>new T.Vector2(x,z))
 const indices=T.ShapeUtils.triangulateShape(vector(planta),patio.length?[vector(patio)]:[])
 const todos=planta.concat(patio)
 const barro=[0xc56e4e,0xba6648,0xc67451,0xbe6343][id%4]
 const aristas=new Map()
 for(const tri of indices){
  for(const [q,f] of dividir(tri.map(i=>todos[i]).reverse(),forma)){
   const eje=f([0,0])===f([0,1])?1:0
   const uv=q.map(p=>[p[eje]/.215,-12-f(p)/10])
   const P=q.map(p=>punto(p,f(p)))
   for(let i=2;i<q.length;i++){
    const [a,d,c]=[q[0],q[i-1],q[i]]
    if((d[1]-a[1])*(c[0]-a[0])-(d[0]-a[0])*(c[1]-a[1])<1e-7)continue
    b.face('urbano',[P[0],P[i-1],P[i]],barro,[...uv[0],...uv[i-1],...uv[i]])
   }
   if(nivel)for(let i=0;i<q.length;i++){
    const j=(i+1)%q.length,a=q[i],d=q[j]
    if(Math.hypot(a[0]-d[0],a[1]-d[1])<.12)continue
    const clave=p=>Math.round(p[0]*1e4)+','+Math.round(p[1]*1e4)
    const k=[clave(a),clave(d)].sort().join('|')
    const antes=aristas.get(k)
    if(antes&&antes!==f){
     // Remate de teja caballete sólo en crestas convexas.
     const dx=d[0]-a[0],dz=d[1]-a[1],s=.115/Math.hypot(dx,dz)
     if(f([a[0]+dz*s,a[1]-dx*s])>=f(a))continue
     const v=(p,k)=>mundo([p[0]+dz*s*k,p[1]-dx*s*k],techo+.11+pendiente*f(p)+(k?-.024:.108))
     for(const t of [-1,0])b.face('solid',[v(a,t),v(d,t),v(d,t+1),v(a,t+1)],0xd08056)
    }
    aristas.set(k,f)
   }
  }
  yield
 }
 if(patio.length){
  // Linterna baja de vidrio y aluminio en la crujía transversal sur.
  const P=(u,v,y)=>mundo([u,44.625+v],techo+y)
  for(let i=0;i<12;i++){
   const a=7.55+.68*i,d=a+.68
   for(const t of [-1,1]){
    const q=(x,X,h)=>[P(x,0,h),P(x,t*.95,h-.24),P(X,t*.95,h-.24),P(X,0,h)]
    const cara=q=>t>0?q:q.reverse()
    b.face('solid',cara(q(a,d,2.88)),0x879694)
    b.face('solid',cara(q(a,a+.047,2.91)),0xc1c3ba)
    b.face('solid',cara([P(a,t*.95,2.64),P(a,t*.95,2.16),P(d,t*.95,2.16),P(d,t*.95,2.64)]),0x696f70)
   }
  }
  for(const u of [7.55,15.71]){
   const q=[P(u,-.95,2.64),P(u,0,2.88),P(u,.95,2.64)]
   const r=[P(u,-.95,2.16),q[0],q[2],P(u,.95,2.16)]
   for(const v of [q,r])b.face('solid',u===7.55?v.reverse():v,0x858988)
  }
  yield
 }
 for(const borde of [planta,patio])for(let i=0;i<borde.length;i++){
  const a=borde[i],d=borde[(i+1)%borde.length]
  const L=Math.hypot(d[0]-a[0],d[1]-a[1]),u=(d[0]-a[0])/L,v=(d[1]-a[1])/L
  const P=(s,y,r=0)=>mundo([a[0]+u*s-v*r,a[1]+v*s+u*r],y)
  for(const [q,f] of dividir([a,d],forma)){
   const [p,r]=q
   if(Math.hypot(p[0]-r[0],p[1]-r[1])<.0001)continue
   b.face('solid',[mundo(p,techo),mundo(r,techo),punto(r,f(r)),punto(p,f(p))],estuco)
  }
  if(borde===patio){
   b.face('solid',[P(0,.08),P(L,.08),P(L,techo),P(0,techo)],0xe3dcc9)
   if(nivel)for(let y=1;y<techo;y+=3.35){
    const n=Math.round(L/3.3)
    for(let j=0;j<n;j++){
     const x=j*L/n+.42,X=(j+1)*L/n-.42
     b.face('solid',[P(x,y,.03),P(X,y,.03),P(X,y+1.8,.03),P(x,y+1.8,.03)],0x294465)
     b.face('solid',[P(x,y,.09),P(X,y,.09),P(X,y+.1,.09),P(x,y+.1,.09)],0xe9ad55)
    }
   }
  }
  if(!nivel)continue
  const r=borde===patio?.28:.43
  b.face('solid',[P(0,techo+.12),P(0,techo+.04,r),P(L,techo+.04,r),P(L,techo+.12)],barro)
  b.face('solid',[P(0,techo-.13,r),P(L,techo-.13,r),P(L,techo+.05,r),P(0,techo+.05,r)],0x203b61)
  b.face('solid',[P(0,techo-.13),P(L,techo-.13),P(L,techo-.13,r),P(0,techo-.13,r)],0x674637)
  yield
 }
}

// La bóveda metálica pertenece al tramo corto junto al patio occidental.
function* boveda(b,ring,techo,nivel,estuco){
 const [a,d,c,e]=ring,partes=nivel?20:8
 const punto=(p,q,t,h)=>[p[0]+(q[0]-p[0])*t,techo+h,p[1]+(q[1]-p[1])*t]
 for(const [p,q] of [[d,c],[e,a]]){
  b.face('solid',[punto(p,q,0,0),punto(p,q,1,0),punto(p,q,1,.12),punto(p,q,0,.12)],0x607181)
 }
 for(let i=0;i<partes;i++){
  const t=i/partes,r=(i+1)/partes
  const P=(x,y,u)=>punto(x,y,u,.12+6.7*u*(1-u))
  const A=P(a,d,t),B=P(a,d,r),C=P(e,c,r),D=P(e,c,t)
  b.face('solid',[A,B,C,D],i%3?0x9ea8ad:0xaab1b5)
  b.face('solid',[punto(a,d,t,0),punto(a,d,r,0),B,A],estuco)
  b.face('solid',[punto(e,c,r,0),punto(e,c,t,0),D,C],estuco)
  if(nivel===2){
   const j=t+.004
   b.face('solid',[A,punto(a,d,j,6.7*j*(1-j)+.17),punto(e,c,j,6.7*j*(1-j)+.17),D],0x707980)
  }
  if(i%5===4)yield
 }
}
const idsLiceo=new Set(partesLiceo.map(p=>p[0]))
export function dibujarLiceo(b,id,pisos,ring,nivel,T,diferir=false){
 if(!idsLiceo.has(id))return false
 const construir=pabellon(b,id,pisos,ring,nivel,T)
 if(diferir)return construir
 for(const _ of construir){}
 return true
}
function* pabellon(b,id,pisos,ring,nivel,T){
 if(id===54616444){
  // Patio descubierto. Se asienta vértice a vértice sobre el relieve.
  const tri=T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])
  const mitad=(a,d)=>[(a[0]+d[0])/2,(a[1]+d[1])/2]
  function piso(a,d,c){
   const lados=[[a,d,c],[d,c,a],[c,a,d]]
   const largo=([p,q])=>(p[0]-q[0])**2+(p[1]-q[1])**2
   const lado=lados.reduce((x,y)=>largo(x)>largo(y)?x:y)
   if(largo(lado)>16){
    const [p,q,r]=lado
    const m=mitad(p,q)
    piso(p,m,r);piso(m,q,r)
    return
   }
   b.face('solid',[a,d,c].map(([x,z])=>[x,.17,z]),0x45474a)
  }
  for(const [a,d,c] of tri){piso(ring[c],ring[d],ring[a]);yield}
  return
 }
 const capilla=id===54610181,paso=capilla?6.25:3.35,techo=pisos*paso+.43
 const estuco=[0xeeede5,0xf6f4ec,0xf2f1eb][id%3]
 if(id===54618125)yield* boveda(b,ring,techo,nivel,estuco)
 else yield* tejado(b,id,ring,techo,nivel,T,estuco)
 yield* fachadaLiceo(b,id,pisos,ring,nivel,capilla,paso,techo,estuco)
}
function* fachadaLiceo(b,id,pisos,ring,nivel,capilla,paso,techo,estuco){
 const concreto=0xfbf9ef,metal=0x273940,piedra=0xadaea7
 const colonial=id===54597862||id===54598117,azul=0x184278,ocre=0xe1a747
 for(let i=0;i<ring.length;i++){
  // Todas las piezas catastrales tienen orientación horaria en X,Z.
  const a=ring[i],d=ring[(i+1)%ring.length],dx=d[0]-a[0],dz=d[1]-a[1],L=Math.hypot(dx,dz)
  if(L<.001)continue
  const u=dx/L,v=dz/L
  const P=(s,y,off=0)=>[a[0]+u*s-v*off,y,a[1]+v*s+u*off]
  const panel=(x,X,y,Y,off,c)=>b.face('solid',[P(x,y,off),P(X,y,off),P(X,Y,off),P(x,Y,off)],c)
  const cornisa=(x,X,y,h,r,c)=>{
   panel(x,X,y,y+h,r,c)
   b.face('solid',[P(x,y+h),P(x,y+h,r),P(X,y+h,r),P(X,y+h)],c)
   b.face('solid',[P(x,y),P(X,y),P(X,y,r),P(x,y,r)],c)
  }
  panel(0,L,-.42,techo,0,estuco)
  if(nivel===2&&colonial&&L>2.2){
   // Ménsulas de madera bajo el alero corrido.
   const count=Math.max(2,Math.floor(L/2.8))
   for(let k=0;k<count;k++){
    const s=L*(k+.5)/count
    const tirante=(a,t)=>P(s+a,techo-.58+.46*t,.045+.32*t)
    // El material es de doble cara. Evitar dos planos coincidentes.
    b.face('solid',[tirante(-.06,0),tirante(.06,0),tirante(.06,1),tirante(-.06,1)],0x493c32)
   }
  }
  if(!nivel||L<1.22)continue
  panel(0,L,.11,.55,.017,piedra)
  if(nivel===2){
   cornisa(0,L,.52,.074,.088,concreto)
   for(const [x,X] of [[0,.21],[L-.21,L]])panel(x,X,.59,techo-.15,.06,concreto)
  }
  const patio=(id===54598112&&i===1)||(id===54597862&&i===6)
  const puerta=capilla?i===1:patio||id===54605954&&i===3
  const modulos=Math.max(1,Math.round(L/(capilla?2.7:3.68))),ancho=L/modulos
  for(let piso=0;piso<pisos;piso++){
   const y=.2+paso*piso
   if(nivel===2&&L>3.5&&!capilla)cornisa(0,L,y+paso-.14,.15,patio?.65:.12,concreto)
   for(let j=0;j<modulos;j++){
    const centro=(j+.5)*ancho
    const acceso=puerta&&!piso&&j===Math.floor(modulos/2)
    // Las puertas de acceso son dobles, pero quedan en un módulo de fachada
    // con muro a ambos lados; no deben abrirse casi hasta las jambas del vano.
    // Este ancho deja dos hojas de unos 1,1 m en el pabellón escolar.
    const r=acceso?Math.min(1.15,ancho*.32):ancho*(capilla?.16:.39)
    const x=centro-r,X=centro+r,lo=y+(acceso?0:capilla?1.42:.97),hi=y+(capilla?5.12:2.68)
    const tono=acceso?azul:capilla?0x385567:[0x324b65,0x416284,0x284464][(j+piso)%3]
    if(colonial&&!piso){
     // Arco rebajado, dovelas y postigos de madera pintada.
     const inicio=hi-.49,h=.53,w=r+.12
     const pt=(R,t)=>P(centro+(w+R)*Math.cos(t),inicio+(h+R)*Math.sin(t),.145)
     const segmentos=nivel===2?12:6
     for(let k=0;k<segmentos;k++){
      const a=k*Math.PI/segmentos,d=(k+1)*Math.PI/segmentos
      b.face('solid',[pt(0,a),pt(.16,a),pt(.16,d),pt(0,d)],k%3?ocre:0xd99e3f)
      if(k)b.face('solid',[pt(0,0),pt(0,a),pt(0,d)],0x263e5a)
     }
     for(const k of [-1,1]){
      const s=centro+k*(w+.08)
      panel(s-.08,s+.08,lo-.12,inicio,.144,ocre)
     }
     if(nivel===2&&!acceso){
      for(const k of [-1,1]){
       const t=centro+k*r*.78
       panel(t-r*.21,t+r*.21,lo,inicio,.155,azul)
       for(let j=0;j<8;j++){
        const y=lo+.065+j*(inicio-lo)/8
        panel(t-r*.18,t+r*.18,y,y+.037,.18,0x396592)
       }
      }
     }
    }
    // El marco oscuro se retranquea entre dos jambas salientes.
    panel(x-.07,X+.07,lo-.06,hi+.05,.032,azul)
    panel(x,X,lo,hi,.048,tono)
    if(nivel!==2)continue
    const canto=capilla?.16:.102
    for(const t of [x,X]){
     const dir=t===x?-1:1
     panel(t+Math.min(dir*.1,0),t+Math.max(dir*.1,0),lo,hi,canto,colonial?ocre:azul)
     const p=[P(t,lo,.049),P(t,lo,canto),P(t,hi,canto),P(t,hi,.049)]
     b.face('solid',t===x?p.reverse():p,0xc2c2ba)
    }
    if(!acceso)cornisa(x-.11,X+.11,lo-.085,.089,.165,concreto)
    panel(centro-.036,centro+.036,lo,hi,.067,acceso?0xb9a47a:azul)
    panel(x,X,hi-.44,hi-.383,.065,azul)
    if(!acceso&&!capilla&&ancho>2.7){
     // Los vanos son conjuntos de hojas, no un único vidrio plano: tres
     // montantes y dos travesaños finos repiten la modulación escolar.
     for(const k of [-1,1]){
      const t=centro+k*r*.52
      panel(t-.023,t+.023,lo,hi,.068,azul)
     }
     for(const q of [.36,.69]){
      const y=lo+(hi-lo)*q
      panel(x,X,y-.027,y+.027,.069,azul)
     }
     // Vierteaguas continuo y pequeño goterón bajo cada grupo de ventanas.
     panel(x-.13,X+.13,lo-.105,lo-.035,.19,0xe3e0d7)
    }
    if(acceso){
     cornisa(x-.21,X+.21,hi,.14,.86,concreto)
     // Dintel de acceso, placa de luz y jambas diferenciadas del paño acristalado.
     panel(x-.14,x-.075,lo,hi,.093,0xf4f0e7)
     panel(X+.075,X+.14,lo,hi,.093,0xf4f0e7)
     for(const q of [.48,.78]){
      const y=lo+(hi-lo)*q
      panel(x,X,y-.035,y+.035,.099,0xbfc2b8)
     }
     // Marco de la sobrepuerta y dos hojas con paneles embutidos.
     if(capilla){
      const dintel=lo+3.1
      panel(x,X,dintel,hi,.072,0x42596a)
      for(let k=1;k<6;k++){
       const s=x+(X-x)*k/6
       panel(s-.019,s+.019,dintel,hi,.093,0xc7bfa9)
      }
      for(const z of [dintel,dintel+.78,hi-.09])cornisa(x,X,z,.065,.14,0xeee8d6)
      for(const lado of [-1,1]){
       const q=centro+lado*r*.5
       for(const [y,h] of [[lo+.32,.65],[lo+1.17,1.58]]){
        panel(q-r*.38,q+r*.38,y,y+h,.083,0x102b2f)
        panel(q-r*.335,q+r*.335,y+.046,y+h-.046,.089,0x284548)
       }
      }
     }else{
      const medio=centro
      panel(x,medio-.027,lo+.08,hi-.08,.086,0x193e71)
      panel(medio+.027,X,lo+.08,hi-.08,.086,0x193e71)
      panel(medio-.027,medio+.027,lo+.08,hi-.08,.094,metal)
      for(const lado of [-1,1]){
       const q=centro+lado*r*.56
       panel(q-.025,q+.025,lo+.86,lo+1.39,.108,0xd5b36d)
       panel(q-.06,q+.06,lo+.80,lo+.87,.11,0x8c7753)
      }
     }
     // Zócalo metálico bajo las hojas dobles.
     panel(x+.035,X-.035,lo+.13,lo+.22,.071,metal)
     for(const t of [centro-.14,centro+.14]){
      panel(t-.022,t+.022,lo+.79,lo+1.32,.105,0xe5b75d)
      panel(t-.045,t+.045,lo+.52,lo+.59,.106,0x8d7448)
     }
    }else if(capilla){
     for(const q of [1,2,3]){
      const t=lo+q*(hi-lo)/4
      panel(x,X,t-.023,t+.023,.084,0xe2e3db)
     }
     for(const t of [centro-r*.5,centro+r*.5])panel(t-.014,t+.014,lo,hi,.08,0x9daeb0)
     const arco=(a,w)=>P(centro+w*Math.cos(a),hi+w*Math.sin(a),.113)
     for(let k=0;k<8;k++){
      const a=k*Math.PI/8,d=a+Math.PI/8
      b.face('solid',[arco(a,r),arco(a,r+.13),arco(d,r+.13),arco(d,r)],concreto)
      b.face('solid',[P(centro,hi,.113),arco(a,r),arco(d,r)],k%2?0x536f81:0x819397)
     }
    }
    if(patio&&piso){
     panel(j*ancho,(j+1)*ancho,y+.75,y+.83,.6,metal)
     panel(j*ancho,j*ancho+.14,y,y+paso,.59,concreto)
     for(let k=1;k<6;k++){
      const t=(j+k/6)*ancho
      panel(t-.018,t+.018,y,y+.76,.59,metal)
     }
    }
   }
   if(nivel===2&&modulos>3)yield
  }
  if(capilla&&i===1){
   const m=L/2
   panel(m-.12,m+.12,5.55,7.46,.21,0x997436)
   panel(m-.85,m+.85,6.45,6.68,.22,0x997436)
  }
 }
}
