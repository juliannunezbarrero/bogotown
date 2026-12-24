// Calles, andenes y pisos de La Candelaria y del Eje Ambiental.
// En el núcleo histórico la calzada pasa del asfalto al adoquín de piedra,
// al adoquín de arcilla (calles 10 y 11 bajas) o al empedrado de canto con
// cañuela (las calles más antiguas y empinadas). Junto al sardinel corre una
// cuneta de concreto; el andén es angosto, de ladrillo, contra la fachada y
// escalonado en las cuestas. En el Eje Ambiental el piso es de ladrillo.
// La red vial, las colisiones y los datos de la celda no cambian: ciudad.js
// consulta pisoCentro() y deja de dibujar solo lo que este módulo reemplaza.
import {carrilEje,albercas,sobreAdoquin} from './avenidaJimenezDatos.js'
const {abs,ceil,floor,hypot,max,min,round,sqrt}=Math

// Carrera 6 a Carrera 1 Este y Avenida Jiménez a Calle 7, en x, z del juego.
const nucleo=[1848,2560,8470,9425]
// La plazoleta del Chorro y la Calle del Embudo son del frente chorro.
const chorro=[2300,2440,8575,8735]
// Borde sur de la plazoleta sobre la Calle 12B: sin andén alto encima de su piso.
const bordeChorro=[2362,2378,8735,8752]
// El Eje Ambiental: el carril de adoquín y, desde la Quinta, las albercas (avenidaJimenezDatos.js).
const canal=[carrilEje,albercas.filter(a=>a[0]>2140).flatMap(([a,b,c,d])=>[[a,b],[c,d]])]
const anchoEje=22
const tramosCanal=canal.flatMap(c=>c.slice(1).map(([x,z],k)=>{
 const [a,b]=c[k],u=x-a,v=z-b,l=hypot(u,v)
 return {a,b,u:u/l,v:v/l,l,x0:min(a,x),x1:max(a,x),z0:min(b,z),z1:max(b,z)}
}))
export const celdasCalles=['5_34','6_34','7_33','7_34','7_35','7_36','7_37','8_33','8_34','8_35','8_36','8_37',
 '9_32','9_33','9_34','9_35','9_36','9_37','10_31','10_32','10_34','10_35','10_36','10_37','11_31']
const registradas=new Set(celdasCalles)

function cercaCanal(x,z,r){
 for(const s of tramosCanal){
  if(x<s.x0-r||x>s.x1+r||z<s.z0-r||z>s.z1+r)continue
  const t=max(0,min(s.l,(x-s.a)*s.u+(z-s.b)*s.v))
  if((x-s.a-t*s.u)**2+(z-s.b-t*s.v)**2<r*r)return true
 }
 return false
}
const enCaja=(c,x,z)=>x>=c[0]&&x<=c[1]&&z>=c[2]&&z<=c[3]
export function zonaCentro(x,z){
 if(cercaCanal(x,z,anchoEje))return 'eje'
 if(enCaja(nucleo,x,z)&&!enCaja(chorro,x,z))return 'nucleo'
 return null
}
const avenida=nombre=>/^Avenida/.test(nombre)
const esCalle=nombre=>/^(Calle|Diagonal)/.test(nombre)

// Guía real (guia-real.md §1.7, fotos t01-t06): adoquín de piedra gris
// (#8C857C) en hiladas perpendiculares al eje en casi todas las calles;
// arcilla a un solo nivel en las peatonales renovadas (Calle 10 y Calle 11
// junto a la Luis Ángel Arango); canto rodado con cañuela de losas en el
// Camarín del Carmen (Calle 9) y en los callejones más empinados hacia los cerros.
const deCanto=/^(Calle (9|9A|10A|6C|6F|6G|6D Bis A|12B Bis|12B Bis A|12D Bis)|Carrera (1 Este|2 Este|1 Bis|1A|4 Este|4A Este))$/
export function tipoCalzada(nombre,x,pendiente){
 if(nombre==='Calle 10'||nombre==='Calle 11'&&x<2100)return 'arcilla'
 if(deCanto.test(nombre)||x>2330&&pendiente>.12)return 'canto'
 return 'piedra'
}

// Colores por vértice. El atlas de piedra es neutro: los tonos rojizos eligen
// el ladrillo (ver muestraPiedra). Arcilla, losas y concreto salen del atlas
// del andén de ciudad.js (suelos.js) por la coordenada V.
const tonoCanto=0xd8cfc0,tonoAdoquin=0xd2c9bd,tonoArcilla=0xd6c0b4,tonoLadrilloEje=0xb86e4c
const tonoAnden=0xf2ddd2,tonoLosa=0xfbf6ee
const sardinel=0x8c877e,sardinelTope=0x9c968c,contrahuella=0x8c5f4d,respaldo=0x8a857c
// Repetición en metros de cada mitad del atlas de piedra.
const pasoCanto=1.6,pasoAdoquin=2,pasoLadrillo=2,codigoAdoquin=20480
// Capas sobre el terreno. Las calzadas quedan bajo el asfalto (0,185) para
// que en los cruces con avenidas gane siempre el mismo plano; las calles
// sobre las carreras. La cuneta va encima de todas.
const cotaCalle=.177,cotaCarrera=.169,cotaRelleno=.161,cotaCuneta=.192,cotaPeatonal=.2,altoAnden=.36

// Atlas de 768 x 256: canto rodado, adoquín de piedra y ladrillo tolete. Se
// pinta por filas durante la carga del sector, sobre la textura ya creada.
function* pintarPiedra(datos){
 const lado=256,ancho=3*lado
 const azar=(i,j,k)=>{
  let h=Math.imul(i*374761393+j*668265263+k*2246822519,1274126177)
  h=Math.imul(h^h>>>13,1103515245)
  return ((h^h>>>16)>>>0)/4294967296
 }
 const poner=(k,v,r,g,b)=>{
  datos[k]=v*r<0?0:v*r>255?255:v*r;datos[k+1]=v*g<0?0:v*g>255?255:v*g;datos[k+2]=v*b<0?0:v*b>255?255:v*b;datos[k+3]=255
 }
 // Canto rodado de 9 a 14 cm (1,6 m por repetición): domos con luz de lado
 // y juntas hundidas de tierra.
 const N=14,celda=lado/N,px=new Float32Array(N*N),py=new Float32Array(N*N),pt=new Float32Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  px[j*N+i]=(i+.15+.7*azar(i,j,1))*celda;py[j*N+i]=(j+.15+.7*azar(i,j,2))*celda;pt[j*N+i]=azar(i,j,3)
 }
 for(let y=0;y<lado;y++){
  const cj=floor(y/celda)
  for(let x=0;x<lado;x++){
   const ci=floor(x/celda)
   let d1=1e9,d2=1e9,tono=0,cx=0,cy=0
   for(let dj=-1;dj<=1;dj++){
    const fila=((cj+dj+N)%N)*N
    for(let di=-1;di<=1;di++){
     const q=fila+(ci+di+N)%N
     let dx=px[q]-x,dy=py[q]-y
     if(dx>128)dx-=lado;else if(dx<-128)dx+=lado
     if(dy>128)dy-=lado;else if(dy<-128)dy+=lado
     const d=dx*dx+dy*dy*1.2
     if(d<d1){d2=d1;d1=d;tono=pt[q];cx=dx;cy=dy}else if(d<d2)d2=d
    }
   }
   const borde=(sqrt(d2)-sqrt(d1))/celda,grano=(azar(x,y,7)-.5)*20
   let v
   if(borde<.11)v=58+grano*.5
   else{
    const lomo=min(1,(borde-.11)/.32),luz=(-cx-cy)/(celda*.9)
    v=(118+70*tono)*(.62+.38*sqrt(lomo))*(1+.16*luz*lomo)+grano
   }
   poner((y*ancho+x)*4,v,1,.975,.93)
  }
  if(y%16===15)yield
 }
 // Adoquín de piedra de 20 x 12,5 cm a soga (2 m por repetición).
 for(let y=0;y<lado;y++){
  const alto=lado/16,fila=floor(y/alto),v=y-fila*alto,largo=lado/10
  for(let x=0;x<lado;x++){
   const u=(x+(fila%2)*largo/2)%lado,col=floor(u/largo),w=u-col*largo
   const junta=min(w,largo-w,v,alto-v),grano=(azar(x,y,8)-.5)*22,pieza=azar(col,fila,5)
   let valor
   if(junta<1.6)valor=60+grano*.5
   else{
    const canto=min(1,(junta-1.6)/3.2)
    valor=(126+62*pieza)*(.7+.3*canto)*(1+.08*((largo/2-w)/largo-(alto/2-v)/alto))+grano
   }
   poner((y*ancho+lado+x)*4,valor,1,.985,.96)
  }
  if(y%32===31)yield
 }
 // Ladrillo de 20 x 10 cm a soga (2 m por repetición), con mortero.
 const largo=lado/10,alto=lado/20
 for(let y=0;y<lado;y++){
  const fila=floor(y/alto),v=y-fila*alto
  for(let x=0;x<lado;x++){
   const u=(x+(fila%2)*largo/2)%lado,col=floor(u/largo),w=u-col*largo
   const junta=min(w,largo-w,v,alto-v),grano=(azar(x,y,9)-.5)*16
   const pieza=.82+.3*azar(col,fila,4)
   poner((y*ancho+2*lado+x)*4,junta<1.2?118+grano*.5:205*pieza*(junta<2.4?.9:1)+grano,1,.97,.95)
  }
  if(y%32===31)yield
 }
}
// Cada tercio del atlas se repite solo. V >= 16384 (más allá de cualquier
// coordenada de mundo) elige el adoquín y un tono
// rojizo del vértice, el ladrillo; si no, el canto rodado.
const muestraPiedra=`
 vec2 celdaPiedra=fract(vMapUv);
 float tercio=vColor.r>1.7*vColor.b+.05?512.:vMapUv.y>16384.?256.:0.;
 vec2 atlasPiedra=vec2((tercio+1.+celdaPiedra.x*254.)/768.,celdaPiedra.y);
 vec4 sampledDiffuseColor=textureGrad(map,atlasPiedra,dFdx(vMapUv)*vec2(1./3.,1.),dFdy(vMapUv)*vec2(1./3.,1.));
 diffuseColor*=sampledDiffuseColor;
`
// Único material nuevo del frente: piedra y ladrillo de calzadas y pisos.
// El material nace con la textura en gris; la primera celda que lo dibuja
// termina de pintarla por partes (pintura compartida entre celdas).
let pintura=null
function prepararPiedra(T,mats){
 if(!mats||mats.piedraCentro)return
 if(!mats.paint||!mats.solid){mats.piedraCentro=mats.paving;return}
 const datos=new Uint8Array(768*256*4).fill(150)
 const mapa=new T.DataTexture(datos,768,256)
 mapa.colorSpace=T.SRGBColorSpace
 mapa.wrapS=mapa.wrapT=T.RepeatWrapping
 mapa.magFilter=T.LinearFilter
 mapa.minFilter=T.LinearMipmapLinearFilter
 mapa.generateMipmaps=true
 mapa.anisotropy=4
 const material=mats.paint.clone()
 const base=mats.solid.onBeforeCompile
 material.onBeforeCompile=(s,renderer)=>{
  base?.(s,renderer)
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',muestraPiedra)
 }
 material.customProgramCacheKey=()=>'piedraCentro'
 material.map=mapa
 material.name='Piedra del centro'
 // Sin sombra propia y con las normales del relieve, como los demás pisos.
 material.userData.normalesSuelo=true
 mats.piedraCentro=material
 pintura=pintarPiedra(datos)
}
function* terminarPiedra(mats){
 while(pintura){
  const g=pintura
  if(g.next().done){
   if(pintura===g){pintura=null;mats.piedraCentro.map.needsUpdate=true}
  }else yield
 }
}

// --- Enganche con ciudad.js -------------------------------------------------
// Devuelve null fuera de las celdas del frente. Las funciones parten la celda
// con la misma regla que usa dibujar(), de modo que nada queda dos veces.
export function pisoCentro(i,j,T,mats,vias){
 if(!registradas.has(i+'_'+j))return null
 prepararPiedra(T,mats)
 const ejes=[]
 for(const [ancho,,,r] of vias??[])for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],[c,d]=r[k],l=hypot(c-a,d-b)
  if(l>.1)ejes.push([a,b,(c-a)/l,(d-b)/l,l,ancho/100])
 }
 const lejosDeCalle=(x,z)=>ejes.every(([a,b,u,v,l,w])=>{
  const t=max(0,min(l,(x-a)*u+(z-b)*v))
  return (x-a-t*u)**2+(z-b-t*v)**2>(w+9)**2
 })
 // Llave propia: con el nombre del material, la celda entera tomaba el tono del primer bloque.
 const canto=['piedraCentro',tonoCanto,pasoCanto,'canto'],ladrillo=['piedraCentro',tonoLadrilloEje,pasoLadrillo,'ladrillo']
 return {
  // Piso de fondo de la celda. En las laderas sin calle se conserva el prado.
  suelo(x,z,monte){
   const zona=zonaCentro(x,z)
   if(zona==='eje')return ladrillo
   if(zona!=='nucleo')return null
   if(monte&&lejosDeCalle(x,z))return null
   return canto
  },
  // Verdadero si la calzada la dibuja este módulo.
  calzada(nombre,x,z){
   // Las bocacalles cruzan la Jiménez sobre el mismo adoquín, sin asfalto encima.
   return sobreAdoquin(x,z)||!avenida(nombre)&&zonaCentro(x,z)==='nucleo'
  },
  // Sobre el adoquín de la Jiménez no hay líneas de carril.
  sinPintura:sobreAdoquin,
  // Tramos de sardinel que siguen en ciudad.js.
  bordes(bordes){
   const r=[]
   for(const entero of bordes){
    const borde=partirEje(entero)
    let tramo=[]
    for(let k=1;k<borde.length;k++){
     const A=borde[k-1],B=borde[k]
     if(zonaCentro((A[0]+B[0])*.5,(A[1]+B[1])*.5)){
      if(tramo.length>1)r.push(tramo)
      tramo=[]
      continue
     }
     if(!tramo.length)tramo.push(A)
     tramo.push(B)
    }
    if(tramo.length>1)r.push(tramo)
   }
   return r
  },
  // Senderos del inventario que este módulo reemplaza o vuelve a dibujar.
  omitir(t,r){
   if(t!==6&&t!==8)return false
   const zona=zonaCentro(...medio(r))
   // Los senderos del mapa cruzaban el adoquín como cintas de concreto.
   return zona==='nucleo'||zona==='eje'||r.filter(p=>zonaCentro(...p)==='eje').length>r.length/2
  }
 }
}
function medio(r){
 let L=0
 for(let k=1;k<r.length;k++)L+=hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1])
 let s=L/2
 for(let k=1;k<r.length;k++){
  const l=hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1])
  if(s<=l||k===r.length-1){
   const f=l?min(1,s/l):0
   return [r[k-1][0]+(r[k][0]-r[k-1][0])*f,r[k-1][1]+(r[k][1]-r[k-1][1])*f]
  }
  s-=l
 }
 return r[0]
}

// Sin árboles de alineación en las calles del núcleo: se conservan los de
// patios, parques y plazoletas.
export function arboladoOnce(id,d){
 if(!registradas.has(id))return
 const ejes=[]
 for(const [ancho,,,r] of d[0])for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],[c,e]=r[k],l=hypot(c-a,e-b)
  if(l>.1)ejes.push([a,b,(c-a)/l,(e-b)/l,l,ancho/100])
 }
 const verdes=d[2].filter(([t])=>t===1||t===2).map(([,r])=>r)
 d[3]=d[3].filter(([x,z])=>{
  if(zonaCentro(x,z)!=='nucleo')return true
  if(verdes.some(r=>dentro(r,x,z)))return true
  return ejes.every(([a,b,u,v,l,w])=>{
   const t=max(0,min(l,(x-a)*u+(z-b)*v))
   return (x-a-t*u)**2+(z-b-t*v)**2>(w+3.3)**2
  })
 })
}
function dentro(r,x,z){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[e,f]=r[j]
  if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

// --- Geometría ---------------------------------------------------------------
// Las cotas son relativas al terreno: Batch les suma la altura del relieve en
// cada vértice. Una huella horizontal se emite restando el relieve local.
function taller(b,altura){
 const uv=[0,0,0,0,0,0,0,0]
 let caras=0
 // En esquinas muy cerradas las paralelas se cruzan: se omite la cara volteada.
 const volteada=([A,B,C])=>(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])<-1e-6
 return {
  // Cara del atlas del andén: s a lo largo, w a lo ancho, canal de suelos.js.
  atlas(p,canal,s,w,c){
   if(volteada(p))return
   for(let k=0;k<4;k++){uv[2*k]=s[k]/2.9;uv[2*k+1]=12288+canal+(.202+w[k])/2.9}
   b.face('paving',p,c,uv);caras++
  },
  // Cara del atlas de piedra con coordenadas propias (s, o en metros).
  piedra(p,c,s,o,paso,codigo=0){
   if(volteada(p))return
   for(let k=0;k<4;k++){uv[2*k]=o[k]/paso;uv[2*k+1]=codigo+s[k]/paso}
   b.face('piedraCentro',p,c,uv);caras++
  },
  solido(c,p){b.face('solid',p,c);caras++},
  absoluta:(x,Y,z)=>[x,Y-altura(x,z),z],
  get caras(){return caras},
  set caras(v){caras=v}
 }
}
// Cara de un material de calzada: s a lo largo y o a lo ancho.
function cara(k,tipo,p,s,o){
 if(tipo==='piedra')k.piedra(p,tonoAdoquin,s,o,pasoAdoquin,codigoAdoquin)
 else if(tipo==='canto')k.piedra(p,tonoCanto,s,o,pasoCanto)
 else if(tipo==='ladrillo')k.piedra(p,tonoLadrilloEje,s,o,pasoLadrillo)
 else k.atlas(p,3,s,o.map(w=>.707+(w-o[2])),tonoArcilla)
}

// Ingletes de ciudad.js para las juntas de una polilínea de calzada.
function inglete(r,k,u,v,l,ancho){
 const n=r.length-1,cerrada=r[0][0]===r[n][0]&&r[0][1]===r[n][1]
 const extremo=(i,s)=>{
  const q=r[i+s]||(cerrada?r[s<0?n-1:1]:null)
  if(!q)return 0
  const a=q[0]-r[i][0],d=q[1]-r[i][1],L=hypot(a,d)
  const giro=(u*d-v*a)/max(.001,L+s*(u*a+v*d))
  const tope=min(1.31,.47*min(l,L)/ancho)
  return max(-tope,min(tope,giro))
 }
 return [extremo(k-1,-1),extremo(k,1)]
}

// Calzadas del núcleo. Mismas piezas que ciudad.js, para repartir la celda
// por el centro de cada pieza; sin solapes en las juntas de la polilínea.
function* calzadas(k,vias,n,altura){
 const paso=n===2?1.75:3
 for(const [ancho,,nombre,r] of vias){
  if(avenida(nombre))continue
  const w=ancho/100,cota=esCalle(nombre)?cotaCalle:cotaCarrera
  for(let idx=1;idx<r.length;idx++){
   const [x,z]=r[idx-1],[X,Z]=r[idx],l=hypot(X-x,Z-z)
   if(l<.02)continue
   const u=(X-x)/l,v=(Z-z)/l
   const piezas=ceil(l/paso),h=l/piezas
   let propias=0
   for(let q=0;q<piezas;q++){
    const t=(q+.5)*h
    if(zonaCentro(x+t*u,z+t*v)==='nucleo')propias++
   }
   if(!propias)continue
   const [g0,g1]=inglete(r,idx,u,v,l,w)
   const tipo=tipoCalzada(nombre,(x+X)*.5,abs(altura(X,Z)-altura(x,z))/l)
   const P=(s,o)=>[x+s*u-o*v,cota,z+s*v+o*u]
   // Franjas a lo ancho. La arcilla en hiladas de 1,01 m (diez filas del
   // atlas, sin costura); el canto con cañuela de losas de 40 cm al centro.
   const c=tipo==='canto'?.2:0,franjas=c?[[-c,c,-1]]:[]
   for(const lado of [-1,1]){
    let o=c,i=0
    while(o<w-.02){
     const fin=min(w,o+(tipo==='arcilla'?1.01:2))
     franjas.push(lado<0?[-fin,-o,i]:[o,fin,i])
     o=fin;i++
    }
   }
   const fase=x*u+z*v
   for(let q=0;q<piezas;q++){
    const t=(q+.5)*h
    if(zonaCentro(x+t*u,z+t*v)!=='nucleo')continue
    const s0=q*h,s1=(q+1)*h
    const inicio=o=>q?s0:max(-1.9,min(1.9,o*g0)),fin=o=>q===piezas-1?l-max(-1.9,min(1.9,o*g1)):s1
    for(const [a,d,i] of franjas){
     const p=[P(inicio(d),d),P(fin(d),d),P(fin(a),a),P(inicio(a),a)]
     const S=[inicio(d),fin(d),fin(a),inicio(a)].map(s=>s+fase)
     if(i<0){k.atlas(p,2,S,[.707+d+c,.707+d+c,.707+a+c,.707+a+c],tonoLosa);continue}
     if(tipo!=='arcilla'){cara(k,tipo,p,S,[d,d,a,a]);continue}
     // Cada franja corre las juntas a lo largo para no repetir la hilada.
     const corrido=i*2.02+(a>0?0:30.3)
     const W=a>0?[d,d,a,a].map(o=>.707+o-a):[-d,-d,-a,-a].map(o=>.707+o+d)
     k.atlas(p,3,S.map(s=>s+corrido),W,tonoArcilla)
    }
    if(k.caras>420){k.caras=0;yield}
   }
  }
 }
}

// Índice de las fachadas de la celda para medir el retiro desde el sardinel.
function fachadas(predios){
 const lado=8,red=new Map()
 for(const p of predios){
  const r=p[3]
  if(!r||r.length<3)continue
  let area=0
  for(let i=0,j=r.length-1;i<r.length;j=i++)area+=(r[j][0]-r[i][0])*(r[j][1]+r[i][1])
  const signo=area>0?1:-1
  for(let i=0;i<r.length;i++){
   const A=r[i],B=r[(i+1)%r.length],dx=B[0]-A[0],dz=B[1]-A[1],l=hypot(dx,dz)
   if(l<.05)continue
   // Normal exterior de la arista según el sentido del anillo.
   const e={a:A[0],b:A[1],dx,dz,nx:signo*dz/l,nz:-signo*dx/l}
   for(let i0=floor(min(A[0],B[0])/lado);i0<=floor(max(A[0],B[0])/lado);i0++)
    for(let j0=floor(min(A[1],B[1])/lado);j0<=floor(max(A[1],B[1])/lado);j0++){
     const clave=i0*65536+j0
     if(!red.has(clave))red.set(clave,[])
     red.get(clave).push(e)
    }
  }
 }
 // Distancia hasta la primera fachada en la dirección (nx,nz), o null.
 return (x,z,nx,nz,alcance=4)=>{
  let mejor=Infinity,dentro=false
  const vistas=new Set()
  for(let f=0;f<=alcance;f+=lado*.5){
   const X=x+nx*f,Z=z+nz*f,clave=floor(X/lado)*65536+floor(Z/lado)
   if(vistas.has(clave))continue
   vistas.add(clave)
   for(const e of red.get(clave)??[]){
    const det=nx*e.dz-nz*e.dx
    if(abs(det)<1e-6)continue
    const ax=e.a-x,az=e.b-z
    const t=(ax*e.dz-az*e.dx)/det,s=(ax*nz-az*nx)/det
    if(s<0||s>1||t<-.05||t>alcance||t>=mejor)continue
    mejor=t;dentro=nx*e.nx+nz*e.nz>0
   }
  }
  if(mejor===Infinity)return null
  return dentro?0:max(0,mejor)
 }
}

// Vía más cercana al costado exterior de un sardinel: ancho del andén y
// material del relleno entre la calzada y la cuneta.
function viaVecina(vias,x,z,altura){
 let mejor=Infinity,via=null
 for(const v of vias){
  const r=v[3]
  for(let k=1;k<r.length;k++){
   const [a,b]=r[k-1],[c,d]=r[k],l=hypot(c-a,d-b)
   if(l<.1)continue
   const u=(c-a)/l,w=(d-b)/l,t=max(0,min(l,(x-a)*u+(z-b)*w))
   const D=hypot(x-a-t*u,z-b-t*w)-v[0]/100
   if(D<mejor){mejor=D;via=[v,a,b,c,d,l]}
  }
 }
 const semilla=((round(x*.37)*73856093^round(z*.37)*19349663)>>>0)%7
 if(!via)return {W:.9+(semilla-3)*.05,tipo:'piedra'}
 const [[ancho,,nombre],a,b,c,d,l]=via,w=ancho/100
 return {
  W:(w>3?1.2:.9)+(semilla-3)*.05,
  tipo:avenida(nombre)?'canto':tipoCalzada(nombre,(a+c)*.5,abs(altura(c,d)-altura(a,b))/l)
 }
}

// Un sardinel largo que entra al adoquín de la Jiménez se parte cada tres metros, para cortarlo donde empieza.
function partirEje(r){
 if(!r.some((p,q)=>sobreAdoquin(...p)||q&&sobreAdoquin((p[0]+r[q-1][0])/2,(p[1]+r[q-1][1])/2)))return r
 return r.flatMap((p,q)=>{
  if(!q)return [p]
  const a=r[q-1],N=max(1,ceil(hypot(p[0]-a[0],p[1]-a[1])/3));return Array.from({length:N},(_,i)=>[a[0]+(p[0]-a[0])*(i+1)/N,a[1]+(p[1]-a[1])*(i+1)/N])
 })
}
// Andén angosto a lo largo de un sardinel del inventario. Del sardinel de
// los datos (borde de la calzada) a la fachada: relleno de calzada, cuneta de
// concreto, sardinel alto y andén de ladrillo. Si no hay fachada cerca, el
// andén arranca en el borde de la calzada con un respaldo de piedra.
function* andenes(k,bordes,vias,predios,n,altura,estilo){
 const retiro=fachadas(predios)
 for(let r of bordes){
  // El sardinel de las bocacalles atravesaba el carril de TransMilenio: ahí el piso es de un solo nivel.
  if(estilo==='eje')r=partirEje(r)
  const tramos=[]
  for(let q=1;q<r.length;q++){
   const [x,z]=r[q-1],[X,Z]=r[q],l=hypot(X-x,Z-z)
   if(l<.02){tramos.push(null);continue}
   const u=(X-x)/l,v=(Z-z)/l,mx=(x+X)*.5,mz=(z+Z)*.5
   tramos.push({x,z,u,v,l,nx:-v,nz:u,propio:zonaCentro(mx,mz)===estilo&&!sobreAdoquin(mx,mz)&&!enCaja(bordeChorro,mx,mz)})
  }
  if(estilo==='nucleo'){
   // Retiro de la fachada: mediana de los rayos cada dos metros.
   for(const s of tramos){
    if(!s?.propio)continue
    const muestras=[],cantidad=max(1,round(s.l/2))
    for(let q=0;q<cantidad;q++){
     const t=(q+.5)*s.l/cantidad,D=retiro(s.x+s.u*t+s.nx*.03,s.z+s.v*t+s.nz*.03,s.nx,s.nz)
     if(D!==null)muestras.push(D)
    }
    s.D=muestras.length*2>=cantidad?muestras.sort((a,b)=>a-b)[floor(muestras.length/2)]:null
    Object.assign(s,viaVecina(vias,s.x+s.u*s.l*.5-s.nx*.5,s.z+s.v*s.l*.5-s.nz*.5,altura))
   }
   // Las curvas de las esquinas heredan el retiro del tramo largo vecino.
   for(let q=0;q<tramos.length;q++){
    const s=tramos[q]
    if(!s?.propio||s.l>=2.5)continue
    for(let d=1;d<tramos.length;d++){
     const a=tramos[q-d],c=tramos[q+d],vecino=a?.propio&&a.l>=2.5?a:c?.propio&&c.l>=2.5?c:null
     if(vecino){s.D=vecino.D;s.W=vecino.W;s.tipo=vecino.tipo;break}
     if(q-d<0&&q+d>=tramos.length)break
    }
   }
  }
  for(const s of tramos){
   if(!s?.propio)continue
   if(estilo==='eje'){s.a=0;s.b=2.57;s.respaldo=false;continue}
   const D=s.D,W=s.W
   // a: cara del sardinel; b: fondo del andén. Si la fachada está sobre la
   // calzada el andén se queda en 15 cm dentro de ella, fuera de los carros.
   if(D==null){s.a=0;s.b=W;s.respaldo=true}
   else if(D>=W+.3){s.a=D-W;s.b=D;s.respaldo=false}
   else if(D>=.5){s.a=0;s.b=D;s.respaldo=false}
   else{s.a=max(-.15,D-.5);s.b=max(D,.05);s.respaldo=false}
   // Plataforma única: el andén de arcilla arranca en el borde de la calzada.
   if(s.tipo==='arcilla'&&s.a>0)s.a=0
  }
  // Junta entre tramos: inglete con la media de los dos desplazamientos.
  const cerrada=r.length>2&&r[0][0]===r.at(-1)[0]&&r[0][1]===r.at(-1)[1]
  const junta=(A,B,p,campo,mover)=>{
   const o=(A[campo]+B[campo])*.5+mover,mx=A.nx+B.nx,mz=A.nz+B.nz,dot=1+A.nx*B.nx+A.nz*B.nz
   if(dot<.3)return null
   return [p[0]+mx/dot*o,p[1]+mz/dot*o]
  }
  for(let q=0;q<tramos.length;q++){
   const s=tramos[q]
   if(!s?.propio)continue
   const previo=q>0?tramos[q-1]:cerrada?tramos.at(-1):null
   const siguiente=q+1<tramos.length?tramos[q+1]:cerrada?tramos[0]:null
   const unido=t=>t?.propio&&t.a!==undefined
   // Recta paralela al sardinel a la distancia del campo más un margen.
   const linea=(campo,mover=0)=>{
    const o=s[campo]+mover
    const A=unido(previo)&&junta(previo,s,[s.x,s.z],campo,mover)||[s.x+s.nx*o,s.z+s.nz*o]
    const B=unido(siguiente)&&junta(s,siguiente,[s.x+s.u*s.l,s.z+s.v*s.l],campo,mover)||[s.x+s.u*s.l+s.nx*o,s.z+s.v*s.l+s.nz*o]
    return f=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]
   }
   yield* anden(k,s,linea,n,altura,estilo)
  }
 }
}

// Un tramo recto de andén entre dos juntas.
function* anden(k,s,linea,n,altura,estilo){
 // Las peatonales renovadas de arcilla van a un solo nivel, sin sardinel.
 const eje=estilo==='eje',ancho=s.b-s.a,plano=!eje&&s.tipo==='arcilla'
 if(ancho<.04)return
 const fase=s.x*s.u+s.z*s.v
 const borde=linea('a'),fondo=linea('b'),tope=linea('a',min(.16,ancho*.45))
 const P=(p,y)=>[p[0],y,p[1]]
 // Cuneta de concreto de 35 cm al pie del sardinel y relleno de calzada
 // entre ella y el borde de los datos.
 if(!eje&&!plano&&n>0){
  const cuneta=linea('a',-.35),relleno=s.a-.35>.05?linea('a',-(s.a)):null
  const partes=max(1,ceil(s.l/(n===2?3:6)))
  for(let q=0;q<partes;q++){
   const f0=q/partes,f1=(q+1)/partes,S=[s.l*f0,s.l*f1,s.l*f1,s.l*f0].map(t=>t+fase)
   k.atlas([P(borde(f0),cotaCuneta),P(borde(f1),cotaCuneta),P(cuneta(f1),cotaCuneta),P(cuneta(f0),cotaCuneta)],0,S,[1.057,1.057,.707,.707],tonoLosa)
   if(relleno){
    const w=s.a-.35
    cara(k,s.tipo,[P(cuneta(f0),cotaRelleno),P(cuneta(f1),cotaRelleno),P(relleno(f1),cotaRelleno),P(relleno(f0),cotaRelleno)],S,[w,w,0,0])
   }
  }
 }
 if(!n&&!eje)return
 // Pendiente a lo largo del andén, medida en su eje.
 const centro=f=>{const p=borde(f),q=fondo(f);return [(p[0]+q[0])*.5,(p[1]+q[1])*.5]}
 const h0=altura(...centro(0)),h1=altura(...centro(1))
 const escalones=n===2&&!eje&&abs(h1-h0)/s.l>.045
 const partes=escalones?max(1,min(ceil(s.l/.45),round(abs(h1-h0)/.16))):max(1,ceil(s.l/(n===2?3:n?6:12)))
 const alto=eje?.287:plano?.205:altoAnden,pie=eje?.15:cotaCuneta-.01
 let anterior=null
 for(let q=0;q<partes;q++){
  const f0=q/partes,f1=(q+1)/partes
  const A=borde(f0),B=borde(f1),C=fondo(f1),D=fondo(f0),a2=tope(f0),b2=tope(f1)
  let Y=null
  // Huellas a cota absoluta constante cuando hay escalones.
  const y=escalones?(Y=altura(...centro((f0+f1)*.5))+alto,p=>k.absoluta(p[0],Y,p[1])):p=>[p[0],alto,p[1]]
  const s0=fase+s.l*f0,s1=fase+s.l*f1
  // Ladrillo del sardinel a la fachada; tope del sardinel en concreto.
  k.atlas([y(D),y(C),y(b2),y(a2)],3,[s0,s1,s1,s0],[hypot(D[0]-a2[0],D[1]-a2[1]),hypot(C[0]-b2[0],C[1]-b2[1]),0,0],tonoAnden)
  k.solido(sardinelTope,[y(a2),y(b2),y(B),y(A)])
  if(n&&!plano){
   k.solido(sardinel,[P(A,pie),P(B,pie),y(B),y(A)])
   if(s.respaldo&&n===2)k.solido(respaldo,[y(D),y(C),P(C,.02),P(D,.02)])
  }
  if(escalones&&anterior!==null){
   // Contrahuella entre la huella anterior y esta.
   k.solido(contrahuella,[k.absoluta(A[0],anterior,A[1]),k.absoluta(D[0],anterior,D[1]),y(D),y(A)])
  }
  anterior=Y
  if(k.caras>400){k.caras=0;yield}
 }
}

// Calles peatonales del inventario: la Calle 10 del núcleo, de arcilla con
// gradas donde la pendiente pasa del 8 %, y los pasos del Eje, de ladrillo.
function* peatonales(k,zonas,n,altura){
 for(const [t,r] of zonas){
  if(t!==8)continue
  const zona=zonaCentro(...medio(r))
  if(zona!=='nucleo'&&zona!=='eje')continue
  const w=2.45
  for(let q=1;q<r.length;q++){
   const [x,z]=r[q-1],[X,Z]=r[q],l=hypot(X-x,Z-z)
   if(l<.05)continue
   const u=(X-x)/l,v=(Z-z)/l
   const [g0,g1]=inglete(r,q,u,v,l,w)
   const P=(s,o)=>[x+s*u-o*v,z+s*v+o*u]
   const h0=altura(x,z),h1=altura(X,Z)
   const gradas=zona==='nucleo'&&n===2&&abs(h1-h0)/l>.08
   const partes=gradas?max(1,round(abs(h1-h0)/.15)):max(1,ceil(l/(n===2?2.5:n?6:12)))
   const fase=x*u+z*v
   let anterior=null
   for(let p=0;p<partes;p++){
    const s0=l*p/partes,s1=l*(p+1)/partes
    const a=o=>p?s0:max(-1.9,min(1.9,o*g0)),e=o=>p===partes-1?l-max(-1.9,min(1.9,o*g1)):s1
    // Sobre la calzada de la Jiménez el piso ya es de adoquín: otra capa taparía el carril.
    if(zona==='eje'&&sobreAdoquin(x+u*(s0+s1)/2,z+v*(s0+s1)/2))continue
    const pts=[P(a(w),w),P(e(w),w),P(e(-w),-w),P(a(-w),-w)]
    let Y=null
    const y=gradas?(Y=altura(x+u*(s0+s1)*.5,z+v*(s0+s1)*.5)+cotaPeatonal,p=>k.absoluta(p[0],Y,p[1])):p=>[p[0],cotaPeatonal,p[1]]
    const S=[a(w),e(w),e(-w),a(-w)].map(s=>s+fase)
    k.piedra(pts.map(y),zona==='eje'?tonoLadrilloEje:0xcf8f74,S,[w,w,-w,-w],pasoLadrillo)
    if(gradas&&anterior!==null){
     const [A,,,D]=pts
     k.solido(contrahuella,[k.absoluta(A[0],anterior,A[1]),y(A),y(D),k.absoluta(D[0],anterior,D[1])])
    }
    anterior=Y
    if(k.caras>400){k.caras=0;yield}
   }
  }
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!registradas.has(t.id))return
 prepararPiedra(T,mats)
 yield* terminarPiedra(mats)
 const vias=d[0].filter(via=>abs(via[6]||0)<2&&!(via[6]===1&&via[2]==='Salidas'))
 const k=taller(b,altura)
 yield* calzadas(k,vias,n,altura)
 yield
 yield* andenes(k,d[4],vias,d[1],n,altura,'nucleo')
 yield
 yield* andenes(k,d[4],vias,d[1],n,altura,'eje')
 yield
 yield* peatonales(k,d[2],n,altura)
 yield
}
