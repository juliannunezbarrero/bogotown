// Avenida Novena. Coordenadas locales en metros, con materiales compartidos
// entre las fachadas del W y las torres de Teleport.
const grafito=0x222730,aluminio=0x909fa6,arena=0xc6baa2,acero=0x44535b
const ejeX=952.32
export const columnasW=[1,12,18,29,39.8,52.2,64,76,87,98]
export function jardineras(w,fn){
 const zonas=w?[-2449,-2455,-2462,-2469,-2477,-2483,-2490,-2497,-2503]:[-2414,-2421,-2427,-2433,-2439]
 for(const [j,z] of zonas.entries())fn(ejeX+.29*Math.sin(j),z,j)
}
export function teleport({T,b,portal,id,i,L,p,pieza,cara,bajo,alto,paso,altura,desde,hasta,nivel}){
 const w=id===1559119938
 if(!w&&id!==1776668749&&id!==1258164935)return false
 const punto=(s,y,d)=>{const [x,z]=p(s,d);return [x,y,z]}
 const lamina=(a,t,y,h,d,c,uv)=>{
  cara([punto(a,y,d),punto(a,y+h,d),punto(t,y+h,d),punto(t,y,d)],c,uv)
 }
 // Las divisiones del vidrio usan el mismo cálculo de reflejos que el resto de la ciudad.
 const vidrio=(a,t,y,h,d,tipo=1,modulo=1.49)=>{
  const u=tipo*256+1,v=-18.14,r=u+Math.max(1,Math.round((t-a)/modulo)),q=v-h/paso
  lamina(a,t,y,h,d,0x435463,[u,v,u,q,r,q,r,v])
 }
 // A distancia basta el frente. Cerca se incorporan el intradós y las
 // caras laterales, sin duplicar polígonos ocultos dentro del edificio.
 const viga=(a,t,y,h,d,c)=>{
  lamina(a,t,y,h,d,c)
  if(!nivel&&d<1||nivel===1&&h<.25)return
  const tapa=(k,o,q)=>cara([punto(a,k,o),punto(t,k,o),punto(t,k,q),punto(a,k,q)],c)
  tapa(y,d,0)
  if(h>.25)tapa(y+h,0,d)
 }
 const par=(s,y,h,ancho,d,c)=>{
  const a=s-ancho*.5,t=s+ancho*.5
  lamina(a,t,y,h,d,c)
  if(!nivel&&h<25||ancho<.105)return
  for(const [l,o,q] of [[a,0,d],[t,d,0]])cara([punto(l,y,o),punto(l,y+h,o),punto(l,y+h,q),punto(l,y,q)],c)
 }
 const franja=(s,ancho,y,h,d,c)=>lamina(s-ancho*.5,s+ancho*.5,y,h,d,c)
 if(id===1258164935){
  // El volumen de esquina en la calle 113 combina paños de granito oscuro,
  // vanos corridos, un atrio de vidrio y una visera sobre el primer piso.
  if(L<3)return true
  const base=altura(4)
  vidrio(0,L,base,alto-base,.343,1,1.51)
  const atrio=nivel===2&&i===0
  const arranque=atrio?3.914:bajo
  lamina(0,L,arranque,base-arranque,.362,0x52565b)
  for(const y of [5.64,10.32]){
   vidrio(.09,L-.09,y,1.97,.418,10,1.68)
   if(nivel)for(let j=1;j<L/1.69;j++)franja(j*1.69,.118,y,1.99,.447,0x41474b)
  }
  if(L>9){
   const w=Math.min(5.42,L*.252)
   vidrio(.51,w,.394,base-.34,.461,1,1.27)
   if(atrio){
    // Primer vano libre. El segundo da al árbol del andén (950.9, -2385.5).
    const m=w+.37+(L-w-.74)/6,a=m-2.21,e=m+2.21
    lamina(0,a,.014,3.96,.362,0x52565b)
    lamina(e,L,.014,3.96,.362,0x52565b)
    vidrio(e,L-.28,.356,3.571,.597,1,1.51)
    const {pared,losa}=portal(a,e,.334,3.603,.599,3.27,0x58534e,0x303434,0xa7a498)
    pared(a+.099,e-.099,.491,3.186,-3.185,0x826a58)
    for(const k of [-1,1]){
     const x=m+k*1.118
     pared(x-.774,x+.774,.491,2.695,-3.135,0x292928)
     pared(x-.698,x+.698,.504,2.583,-3.089,0x5f6264)
     pared(x-.014,x+.014,.514,2.574,-3.062,0x2e3233)
     pared(x-.102,x+.102,3.243,.081,-3.154,0xddc689)
     pieza(m+k*.146,.696,.037,.071,1.142,.834,aluminio)
    }
    for(const x of [a,m-1.209,m,m+1.209,e])par(x,.314,3.606,.092,.631,grafito)
    for(const y of [1.398,1.496,2.836])franja(m,4.432,y,y>2?.088:.046,.618,aluminio)
    for(let j=0;j<3;j++)losa(a+.364,e-.364,-.117-j*1.25,-.04-j*1.25,3.909,0xffedde,.81)
    losa(m-1.365,m+1.365,.455,-1.615,.372,0x2a2b30)
    // La baldosa acaba en mitad del escalón. El frente baja hasta el
    // pavimento de fondo conservando la cota de llegada a las puertas.
    pieza(m,1.149,4.781,1.148,.014,.323,0x8c8981)
    for(let j=0;j<11;j++)losa(m-1.41,m+1.41,1.577-j*.08,1.541-j*.08,.346,0x414247)
   }else vidrio(w+.48,L-.28,.356,3.571,.597,1,1.51)
   viga(w+.14,L,3.919,.374,1.42,0x41474f)
   for(let k=0;k<4;k++)par(w+.37+(L-w-.74)*k/3,.014,3.976,.447,i===1?.646:.904,0x55585a)
   for(let j=0;j<3;j++)par(j?L*j/3:.322,base,alto-base,.493,.675,0x44484c)
  }
  viga(0,L,base-.25,.41,.83,0x5b5f64)
  viga(0,L,alto-.38,.48,.47,acero)
  if(nivel)for(let f=5;f<hasta;f++)franja(L*.5,L,altura(f),.15,.384,0x556876)
  return true
 }
 // Materas angulares y setos sobre el separador entre la calzada rápida
 // y la vía de servicio. Se reaprovecha el atlas de hojas del mismo sector.
 if(!desde&&i===1&&nivel){
  const vegetacion=(x,z,y,r,c)=>{
   for(let n=0;n<3;n++){
    const dx=r*Math.cos(n*1.047),dz=r*Math.sin(n*1.047)
    b.face('follaje',[[x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+1.54*r,z+dz],[x-dx,y+1.54*r,z-dz]],c,
     [.012,.519,.483,.519,.483,.985,.012,.985],[[0,1,0],[0,1,0],[0,1,0],[0,1,0]])
   }
  }
  jardineras(w,(x,z,j)=>{
   const f=lado=>[x+lado,.783,z-1.411],c=lado=>[x+lado,.783,z+1.411]
   const a=lado=>[x+lado,.077,z-2.34],e=lado=>[x+lado,.077,z+2.34]
   // La vía lenta también mira hacia las materas. Los dos testeros y el
   // muro posterior cierran el cajón incluso desde el costado de los hoteles.
   const izq=-.749,der=.724
   cara([a(izq),e(izq),c(izq),f(izq)],0x85847d)
   cara([e(der),a(der),f(der),c(der)],0x73726e)
   cara([a(izq),f(izq),f(der),a(der)],0x75746e)
   cara([e(izq),e(der),c(der),c(izq)],0x86857f)
   cara([f(izq),c(izq),c(der),f(der)],0x37372b)
   if(nivel===2){
    for(const lado of [izq,der]){
     const a=lado<0?lado:lado-.085
     cara([[x+a,.792,z-1.411],[x+a,.792,z+1.411],[x+a+.085,.792,z+1.411],[x+a+.085,.792,z-1.411]],0x979286)
    }
   }
   vegetacion(x,z,.599,1.123,j%2?0x7c6248:0x887564)
   if(nivel===2)for(let k of [-1,1])vegetacion(x-.1,z+k*.829,.642,.786,0x8a8d55)
  })
  if(!w)for(const z of [-2419.33,-2435.76]){
   const x=ejeX+.56
   cara([[x,.19,z-.136],[x,.19,z+.136],[x,5.21,z+.092],[x,5.21,z-.092]],0x554334)
   vegetacion(x,z,2.799,3.178,0x9ca883)
   vegetacion(x,z-1.096,4.911,2.987,0x8ca573)
  }
 }
 const remate=0x38434c
 if(w){
  // Volumen de vidrio del W. El plano norte de la fachada baja presenta
  // una serie de pliegues que rematan contra las costillas de la torre.
  if(i===1&&!desde){
   const t=L*.54,m=10,ancho=(L-t)/m
   for(let j=0;j<m;j++){
    const a=t+j*ancho,f=.43+.068*j
    vidrio(a,a+ancho,6.16,alto-6.35,f,3)
    par(a,6.15,alto-6.29,.115,f+.06,acero)
    if(nivel)for(let k=2;k<hasta;k++)franja(a+ancho*.5,ancho,altura(k),.176,f+.024,grafito)
   }
   viga(t,L,5.966,.283,1.19,acero)
  }
  if(L>16){
   viga(0,L,alto-.57,.65,.62,remate)
   if(desde){
    // Coronas dobles y cuarto técnico retranqueado del último nivel.
    viga(0,L,alto+.17,.147,.36,aluminio)
    if(i===1||i===4){
     pieza(L*.49,-1.1,L*.54,1.5,alto,.984,0x444c52)
     if(nivel)for(let k=0;k<5;k++)franja(L*.49,L*.54,alto+.13+k*.183,.058,-.318,0x859098)
    }
   }
   if(nivel){
    const a=i===1&&!desde?L*.54:L
    for(let f=Math.max(desde+1,2);f<hasta;f++){
     const y=altura(f)
     viga(0,a,y-.075,.153,.337,0x313940)
     if(nivel===2)franja(a*.5,a,y+.095,.051,.34,aluminio)
    }
   }
  }
  if(desde||i!==1)return true
  // Entrada de vehículos, lamas en la planta baja y locales comerciales.
  const abierto=0x13171a
  if(nivel===2){
   // El acceso del W ocupa un vano de doble altura. Los pliegues de
   // latón, portales interiores y paredes retranqueadas quedan tras la W.
   const a=18.58,e=28.43
   lamina(0,a,bajo,5.93,.29,abierto)
   lamina(e,L,bajo,5.93,.29,abierto)
   lamina(a,e,5.495,.59,.29,abierto)
   const {pared,losa}=portal(a,e,.319,5.212,.304,5.13,0x383739,0x28242b,0x484047,false)
   for(let j=0;j<4;j++){
    const s=a+.08+j*2.425
    pared(s,s+2.382,.312,4.94,-5.097,j%2?0x372c28:0x352a33)
    for(let y of [.653,4.31])pared(s,s+2.382,y,.029,-5.08,0xeab576)
   }
   // Las puertas quedan al fondo del porche, fuera del carril de taxis.
   for(const s of [21.44,25.57]){
    vidrio(s-1.709,s+1.709,.311,3.382,-3.728,1,1.098)
    for(const k of [-1,1]){
     pieza(s+1.677*k,-3.669,.16,.192,.311,3.58,acero)
     pieza(s+.152*k,-3.591,.048,.061,1.05,1.179,aluminio)
    }
    pieza(s,-3.58,3.563,.464,3.523,.264,0x372d28)
    pared(s-1.565,s+1.565,3.582,.071,-3.34,0xffdea4)
    losa(s-1.42,s+1.42,-1.773,-3.691,.345,0x171819)
    for(const l of [1.372,1.49])pared(s-1.627,s+1.627,l,.029,-3.704,0xaaa798)
   }
   for(let k=0;k<5;k++){
    const d=-.67-k*.814
    losa(a+.21,e-.21,d-.109,d,5.489,0xdfba78,.977)
   }
   for(let k=0;k<6;k++){
    const u=30.12+k*1.43
    for(let j=0;j<3;j++){
     const y=.48+j*1.662,pts=[[u,y],[u-.705,y+.824],[u,y+1.66],[u+.705,y+.824]]
     for(let m=0;m<4;m++){
      const A=pts[m],B=pts[(m+1)%4]
      cara([punto(A[0],A[1],.317),punto(B[0],B[1],.317),punto(u,y+.83,.429)],
       [0x26232a,0x342f30,0x2a2527,0x181a20][m],[0,-1,0,-1,0,-1])
     }
    }
   }
   for(let j=0;j<7;j++){
    const s=a+.124+j*1.565
    losa(s,s+.027,.304,-4.997,.331,0x655e58)
   }
   for(let d=.301;d>-4.997;d-=.872)losa(a,e,d,d-.029,.335,0x605958)
  }else lamina(0,L,bajo,5.93,.29,abierto)
  for(let s of columnasW){
   const d=s<31?.738:1.09
   par(s,bajo,5.94,1.079,d,0x303237)
   if(nivel)franja(s+.413,.058,bajo,5.94,d+.014,0x686f74)
  }
  for(const [a,e] of [[1.59,11.42],[87.58,L-.08]]){
   franja((a+e)/2,e-a,.37,4.92,.56,nivel===2?0x757b7b:0x666d70)
   if(nivel===2)for(let j=0;j<29;j++)franja((a+e)/2,e-a,.42+.16*j,.043,.58,0x40454a)
  }
  for(const [a,e] of [[40.4,51.6],[52.8,63.4],[64.6,75.4],[76.6,86.4]]){
   vidrio(a,e,.36,5.26,.475,1,1.69)
   franja((a+e)*.5,e-a,3.39,1.42,.57,0x8fa9a8)
   franja((a+e)*.5,e-a,3.28,.13,.61,0x445658)
   if(nivel===2){
    const m=(a+e)*.5
    for(let k of [-1,0,1])par(m+k*1.13,.31,2.86,.062,.644,aluminio)
    for(let k of [-1,1])par(m+k*.126,1.246,.92,.04,.684,aluminio)
   }
  }
  viga(18.22,39.53,5.63,.272,2.19,0x24292e)
  viga(18.22,39.53,5.89,.085,2.239,aluminio)
  // Perfil de luz del W. El remate azul se enciende al atardecer.
  if(nivel)lamina(18.22,39.53,5.822,.061,2.21,0x434e5e,[-.89,-14,-.89,-14,-.89,-14,-.89,-14])
  // La W de acceso se construye con cuatro trazos biselados, sin imagen.
  const centro=30.55
  const letra=(x,y,h,a,d,c)=>{
   const perfil=[[-.55,1],[-.415,1],[-.265,.269],[-.058,.831],[.058,.831],
    [.265,.269],[.415,1],[.55,1],[.341,0],[.201,0],[0,.526],[-.201,0],[-.341,0]]
   const P=(i,D)=>punto(x+perfil[i][0]*a,y+perfil[i][1]*h,D)
   const tri=T.ShapeUtils.triangulateShape(perfil.map(([s,y])=>new T.Vector2(s,y)),[])
   for(const [i,j,k] of tri)cara([P(k,d),P(j,d),P(i,d)],c,[.87,-14,.87,-14,.87,-14])
   if(nivel===2){
    for(let i=0;i<perfil.length;i++){
     const j=(i+1)%perfil.length
     cara([P(i,d-.217),P(j,d-.217),P(j,d),P(i,d)],i%2?0x868d93:0xb1a899)
    }
   }
  }
  letra(centro,1.15,2.513,3.482,.78,0xece9dd)
  pieza(centro,.467,4.92,.888,.246,.91,0x505051)
  if(nivel){
   pieza(centro,.482,4.966,.918,1.126,.048,0x79756c)
   franja(centro,4.84,.353,.058,.921,0xb39859)
  }
  if(nivel===2){
   for(let k=0;k<11;k++){
    const s=19.4+k*1.874,y=5.606
    cara([punto(s-.12,y,1.83),punto(s+.12,y,1.83),punto(s+.12,y,1.569),punto(s-.12,y,1.569)],0xffe9bd,[.94,-14,.94,-14,.94,-14,.94,-14])
   }
   for(let k=0;k<3;k++)viga(40.44,86.56,.161+.089*k,.106,1.82-k*.33,0xaaa89c)
   for(let k=0;k<11;k++){
    const s=19.81+k*.748,e=s+.387
    cara([punto(s,.316,1.215),punto(s,.316,1.105),punto(e,.316,1.105),punto(e,.316,1.215)],0xeee9df)
   }
   // Franja amarilla y negra junto al acceso, sin invadir el paso vehicular.
   for(let j=0;j<34;j++){
    const a=34.6+.666*j,e=a+.666,c=j%2?0xddac37:0x302f2a
    lamina(a,e,.181,.179,1.888,c)
    cara([punto(a,.36,1.72),punto(e,.36,1.72),punto(e,.36,1.888),punto(a,.36,1.888)],c)
   }
  }
  return true
 }
 // Torre hacia la calle 113. Vidrio azul, piedra clara, aletas verticales
 // sobre la cubierta y una galería porticada de doble altura.
 if(L<4)return true
 const base=altura(4),canto=alto-base
 vidrio(0,L,base,canto,.31,1,1.517)
 viga(0,L,alto-.34,.43,.548,0x8c9698)
 if(i!==0&&i!==1&&i!==2)return true
 const eje=i===0?L*.655:L*.192
 if(L>10){
  if(i===1){
   par(eje,bajo,6.134,1.482,.737,arena)
   par(eje,6.29,alto-4.44,1.482,1.43,arena)
  }else par(eje,bajo,alto+1.69,1.482,1.43,arena)
  par(eje+.98,base,canto+1.73,.351,1.055,0x8c8982)
  par(L-.68,base,canto+.522,.775,.96,arena)
  vidrio(eje-2.62,eje-.78,base,canto-.158,.906,1,1.335)
  viga(eje-2.744,eje-.747,alto-.174,.267,1.017,arena)
  const a=eje+1.16,e=Math.min(a+L*.249,L-1.42)
  for(let f=5;f<hasta;f++){
   const y=altura(f)
   if(e>a){
    franja((a+e)*.5,e-a,y-.62,.72,.62,grafito)
    viga(a,e,y,.275,.866,arena)
    if(nivel)franja((a+e)*.5,e-a,y+.72,.053,.847,aluminio)
   }
   if(f%2===0)franja(L*.522,L*.95,y-.25,.362,.352,arena)
  }
  // Mirador alto bajo la cubierta.
  if(e>a){
   const mirador=alto-2*paso
   viga(a,e,mirador,.57,2.34,arena)
   viga(a,e,alto-.57,.64,2.34,arena)
   par(e-.19,mirador,paso*2,.38,2.34,arena)
   franja((a+e)*.5,e-a,mirador+.583,.826,2.166,0x627478)
  }
 }
 const acceso=i===1&&nivel===2,m=L*.563
 if(acceso){
  vidrio(0,m-2.678,.228,base-.24,.344,1,1.85)
  vidrio(m+2.678,L,.228,base-.24,.344,1,1.85)
  vidrio(m-2.678,m+2.678,4.11,base-4.14,.344,1,1.85)
 }else vidrio(0,L,.228,base-.24,.344,1,1.85)
 viga(0,L,6.29,.968,1.44,arena)
 viga(0,L,base-.827,.844,1.23,arena)
 const n=Math.ceil(L/7.8)
 for(let j=0;j<n;j++){
  const s=L*(j+.5)/n
  if(!acceso||Math.abs(s-m)>3.18)par(s,.21,6.11,.897,i===1?.798:1.11,0x3b4245)
  else par(s,4.39,1.93,.897,1.11,0x3b4245)
  par(s,7.27,base-7.9,.694,1.223,arena)
 }
 if(nivel){
  for(const h of [7.58,7.92,8.25])franja(L*.5,L,h,.063,1.264,0x585d61)
  if(nivel===2){
   for(let j=0;j<n*4;j++)par((j+.5)*L/(n*4),7.24,1.041,.053,1.283,0x727b82)
   for(let j=0;j<5;j++)franja(L*.5,L,7.61+1.12*j,.027,1.24,0x928f86)
   if(i===1){
    // Rampa de servicio de Teleport. La caseta y el apoyo se sitúan
    // tras el límite del carril. La barrera tiene contrapeso y pivote.
    const a=m-2.72,e=m+2.72
    const {pared,losa}=portal(a,e,.359,3.763,.391,6.32,0x434444,0x25272a,0x555658,false)
    lamina(a,e,.115,.246,.39,0x5c594f)
    for(let j=0;j<4;j++){
     const d=-.213-j*1.571
     losa(a+.25,e-.25,d-.119,d,4.082,0xd9d4b8,.67)
     for(let k of [-1,1]){
      const x=m+k*2.48
      pieza(x,d-.604,.329,1.39,.347,.165,0x555558)
      losa(x-.133,x+.133,d-.39,d-.73,.523,0xcaa239)
     }
    }
    pared(a+.182,e-.182,.319,3.617,-6.29,0x15191b)
    for(let j=0;j<9;j++)pared(a+.178,e-.178,.335+.405*j,.044,-6.28,0x292a2c)
    viga(m-3.27,m+3.27,4.098,.293,1.497,arena)
    for(let h of [-1,1])par(m+h*2.805,.224,3.886,.28,.721,grafito)
    const x=m+2.247
    pieza(x,-.451,.418,.68,.352,1.008,0x8a8e8c)
    pieza(x,-.439,.438,.702,1.335,.127,0x343d41)
    pared(x-.151,x+.15,.581,.515,-.096,0x323a3d)
    pared(x-.099,x+.099,.976,.079,-.086,0xd94c47)
    for(let j=0;j<11;j++){
     const s=m-2.313+.422*j
     pared(s,s+.422,1.175,.107,-.047,j%2?0xd74f40:0xf5f0e4)
    }
    losa(m-2.313,m+2.329,-.047,-.141,1.282,0x9a9c95)
    losa(m-2.313,m+2.329,-.141,-.047,1.175,0x6b6a67)
    pieza(m-2.308,-.106,.071,.102,.226,1.01,acero)
    for(let j=0;j<2;j++){
     const s=m-1.304+j*2.613
     for(let k=0;k<4;k++)losa(s-.046,s+.046,-.412-1.46*k,-1.872-1.46*k,.372,0xb2964e)
    }
   }
  }
 }
 return true
}
