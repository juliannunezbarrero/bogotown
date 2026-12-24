import {letrero,medirLetrero} from './letrasTrazo.js'
import {altura} from './relieve.js'
// Unilago y el acceso vecino al Centro de Alta Tecnología. El origen de
// cada tramo es una arista de las dos huellas, orientada en su mismo sentido.
// La lona de obra sobre la 79 no es parte del edificio.
const grafito=0x292b30, metal=0x969896, arena=0xb09581, piedra=0xa59c8e
const liso=[0,-1,0,-1,0,-1,0,-1]
// Casetas, postes y motos comparten la misma planta entre dibujo y colisión.
// La sombrilla rosada se sitúa 1,5 m detrás del puesto principal.
const puestos=[[87.83,1549.47],[89.25,1542.48],[89.67,1535.016],[88.17,1532.45]]
const motos=[[89.42,1545.62,.51],[89.38,1546.83,.49],[89.3,1548.04,.54]]
const postes=[[90.73,1536.51],[90.04,1498.8]]
const quiosco=[88.24,1527.82],semaforo=[95.126,1427.85],senal=[91.93,1424.17],papelera=[94.89,1430.35]
// Rampa de la 15, en coordenadas del frente de Motorola.
const rampa15={a:1.12,e:5.97,inicio:.124,descanso:1.42,fin:7.07}
function cotaRampa(d){
 const {descanso,fin}=rampa15
 return .876-.566*Math.max(0,(d-descanso)/(fin-descanso))
}
export function obstaculosUnilago(agregar,id){
 // Las pilastras usan las mismas distancias locales que sus frentes.
 const fila=(x,z,dx,dz)=>{
  const giro=Math.atan2(dz,dx),u=Math.cos(giro),v=Math.sin(giro)
  return (a,e,d,r=0)=>{
   const s=(a+e)*.5,m=(d+r)*.5
   agregar(x+u*s+v*m,z+v*s-u*m,e-a,d-r,giro)
  }
 }
 if(id===1906796595||id===undefined){
  const L=Math.hypot(.3,8.9)
  fila(84.1,1536.7,-.3,8.9)(L-.95,L,.634)
  if(id===1906796595)return
 }
 for(const [x,z] of puestos)agregar(x,z,.85,1.43)
 for(const [x,z] of postes)agregar(x,z,.21,.21)
 for(const [x,z,g] of motos)agregar(x,z,1.97,.63,g)
 agregar(...quiosco,1.36,1.95)
 agregar(...semaforo,.16,.16);agregar(...senal,.08,.08);agregar(...papelera,.41,.43,1.15)
 // Ochave de la esquina y columnas que rodean el acceso a la calle 79.
 const g=Math.atan2(11.8,10.8)
 agregar(82.188,1435.32,16,.135,g)
 for(const k of [-1,1])agregar(82.2+k*5.99*Math.cos(g),1435.3+k*5.99*Math.sin(g),4.04,.756,g)
 // El paño de la entrada 5 une las dos salientes del predio catastral.
 agregar(84.41,1533.91,.72,5.66,.194)
 // Bordes físicos de la rampa y de la escalera en el estacionamiento.
 const norte=fila(81.4,1474.4,-.8,23.6),L=Math.hypot(.8,23.6)
 const {a,e,inicio,fin}=rampa15
 for(const s of [a,e])norte(s-.027,s+.027,fin,inicio)
 for(const s of [0,L-1.08])norte(s,s+1.08,1.284)
 for(const s of [7.03,16.58])norte(s-.266,s+.264,.694)
 const parqueo=fila(40.8,1430.4,5.7,.2),l=Math.hypot(5.7,.2)
 for(const s of [.006,l-2.067])parqueo(s,s+.165,2.941,.182)
 parqueo(l-1.9,l+.35,1.994)
}

// Al cargar el tramo cercano, guardar sólo los parámetros de cada escalera.
// La pendiente de paso interpola las huellas a mitad de la contrahuella.
const accesos=new Map()
export function apoyoUnilago(x,z){
 let apoyo=0
 for(const lista of accesos.values())for(const q of lista){
  const s=(x-q.x)*q.u+(z-q.z)*q.v-q.s,d=(x-q.x)*q.v-(z-q.z)*q.u
  if(d<0)continue
  let y
  if(q.rampa&&s+q.s>=rampa15.a&&s+q.s<=rampa15.e&&d<=rampa15.fin){
   y=cotaRampa(d)
  }else{
   if(d>q.d+q.n*.344+.172)continue
   const margen=q.w/2-Math.abs(s)
   if(margen<(q.tresLados?-.172:0))continue
   const avance=q.n*.344-(d-q.d),paso=q.tresLados?Math.min(avance,margen):avance
   y=.292+.146*Math.max(0,Math.min(q.n,paso/.344+.5))
  }
  const cota=y+(q.medio-altura(x,z))*(y-.16)/q.planta
  apoyo=Math.max(apoyo,cota-.29)
 }
 return apoyo
}

// Todas las placas comparten un atlas de 512 px generado en el nivel peatonal.
const textos=['unilago','78-33','78-08','77-75','CENTRO DE ALTA TECNOLOGÍA','motorola','moto ai','movistar','SAMSUNG','Parqueadero','','','ENTRADA 5','VIDRIOS TEMPLADOS','COMERCIANTES','']
function rotulos(T,mats){
 if(mats.letrasUni)return
 const c=document.createElement('canvas')
 c.width=c.height=512
 const g=c.getContext('2d')
 g.textBaseline='middle'
 const fondos=['','','','','#d9dcdd','#8c2840','#f2ede9','#1179bc','#e3e4e6','#223e63','#193344','#dadbdd','#222a38','#102d47','#222a38','#eee9e2']
 const bloque=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const pista=(t,x,y,h,w,c='#faf8f5',estilo='bold')=>{
  g.font=estilo+' '+h+'px Arial';g.textAlign='center';g.fillStyle=c;letrero(g,t,x,y,w)
 }
 function disco(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 for(let i=0;i<textos.length;i++){
  g.save()
  g.translate(i%2*256,64*Math.floor(i/2))
  if(fondos[i])bloque(0,0,256,64,fondos[i])
  if(!i){
   g.font='bold 60px Arial'
   const colores=['#df2b52','#e84341','#f4a933','#cdd541','#88c949','#0ba7c8','#216aba']
   let a=(256-medirLetrero(g,textos[i]))*.5
   g.textAlign='left'
   for(let k=0;k<7;k++){
    const t=textos[i][k]
    for(let h=3;h>=0;h--){
     g.fillStyle=h?'#34252b':colores[k]
     letrero(g,t,a+h,29+h)
    }
    a+=medirLetrero(g,t)
   }
  }else if(i===4){
   for(let j=0;j<64;j++)bloque(0,j,256,1,'hsl(200,5%,'+(68+8*Math.sin(j*.07)+j%3)+'%)')
   for(const k of [1,0]){
    pista('CENTRO DE',149+k,21+k,20,162,k?'#a1a4a7':'#242d37')
    pista('ALTA TECNOLOGÍA',149+k,44+k,20,162,k?'#a1a4a7':'#242d37')
   }
   g.lineWidth=5
   for(const k of [-1,1]){
    g.beginPath();g.strokeStyle=k<0?'#d19432':'#475a71'
    g.moveTo(32+7*k,15);g.lineTo(49+7*k,32);g.lineTo(32+7*k,49);g.lineTo(15+7*k,32);g.closePath();g.stroke()
   }
  }else if(i===5){
   g.save();g.translate(15,0);g.scale(.59,1)
   disco(35,32,21,'#f8f8f4')
   g.fillStyle=fondos[5];g.beginPath()
   g.moveTo(19,43);g.lineTo(27,18);g.lineTo(35,36);g.lineTo(43,18);g.lineTo(51,43)
   g.quadraticCurveTo(43,28,35,43);g.quadraticCurveTo(27,28,19,43);g.fill()
   g.restore();pista(textos[i],145,34,47,174,'#ffffff','normal')
  }else if(i===6){
   pista(textos[i],186,32,36,108,'#37272f','normal')
   bloque(0,0,119,64,'#1b1824')
   for(let k=0;k<15;k++){
    g.strokeStyle=k%3===1?'#aa6d92':'#404d69'
    g.beginPath();g.moveTo(-1,k*4.2);g.bezierCurveTo(45,k,74,82-k,118,2+3*k);g.stroke()
   }
  }else if(i===7){
   // Compensar el formato apaisado del bastidor de Movistar.
   g.save();g.translate(170,0);g.scale(.599,1)
   g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';g.beginPath()
   g.moveTo(63,46);g.bezierCurveTo(54,24,67,9,76,27);g.bezierCurveTo(87,49,99,-4,105,25);g.quadraticCurveTo(107,35,99,45);g.stroke()
   g.restore()
   pista('movistar',67,29,29,76)
   pista('fibra y móvil',67,49,13,61,'#daeefc','normal')
  }else if(i===15){
   pista('motorola',60,32,26,68,'#34353c','normal')
   pista('edge',117,32,26,36,'#743943')
   for(let k=0;k<3;k++){
    g.save();g.translate(165+k*24,33);g.rotate(-.21)
    bloque(-10,-24,20,48,['#d2b8a0','#ce4155','#496f83'][k])
    for(let j=0;j<2;j++)disco(-5,-19+6*j,2.4,'#242231')
    g.restore()
   }
  }else if(i===9){
   bloque(10,10,42,44,'#f7fbff')
   pista('P',31,34,39,37,fondos[i])
   pista(textos[i],153,34,31,180)
  }else if(i===10||i===11){
   // Expositores de telefonía y cómputo, sin letreros genéricos.
   const color=i===10?'#5fb9ca':'#8b74a3'
   for(let k=0;k<4;k++){
    g.save();g.translate(27+k*65,32-(k%2)*4);g.rotate(.1*(k-2))
    bloque(-20,-23,40,52,'#1a232d')
    bloque(-18,-21,36,46,color)
    disco(4,-9,10,'#f3b776');disco(-3,8,12,'#547a9d')
    bloque(-23,25,46,4,'#bcc1c3');g.restore()
   }
  }else if(i>=12){
   pista(textos[i],128,33,34,225)
   if(i===13)bloque(0,56,256,6,'#f4ca53')
  }else pista(textos[i],128,34,i===8?37:45,i===8?205:236,'#292629')
  g.restore()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 mats.letrasUni=new T.MeshPhongMaterial({map:tex,emissiveMap:tex,emissive:0x505050,alphaTest:.37})
}
export function unilago(T,mats,b,id,ring,nivel,diferir=false){
 const pasos=fasesUnilago(T,mats,b,id,ring,nivel)
 if(diferir)return pasos
 for(const _ of pasos){}
}
function* fasesUnilago(T,mats,b,id,ring,nivel){
 const vecino=id===1906796595,det=nivel===2,H=vecino?11.89:8.69
 const arcilla=new T.Color(1.19,1.22,1.31),ocre=new T.Color(1.02,1.07,1.08)
 const concreto=new T.Color(2.12,3.04,3.76)
 const color=vecino?0xaf775d:0xaa6b51
 const escaleras=[]
 let medio,planta
 if(det){
  rotulos(T,mats)
  const cotas=ring.map(([x,z])=>altura(x,z)),lo=Math.min(...cotas),hi=Math.max(...cotas)
  medio=(lo+hi)/2;planta=Math.max(3.4,Math.min(vecino?8.7:5.8,hi-lo+1.4))
 }
 // Publicar las escaleras solo cuando la malla ya pueda relevar a la anterior.
 // Cancelar el generador conserva todos los apoyos del sector aún visible.
 const publicar=()=>det?accesos.set(id,escaleras):accesos.delete(id)
 if(b.alCompletar)b.alCompletar(publicar)
 else publicar()
 // Cerca del jugador, el mobiliario usa el lote de sólidos del andén.
 // Recibe la sombra de los actores y no se vuelve candidato al espejo.
 const planoSimple=det?'solid':'urbano'
 const cara=(p,c)=>b.face(planoSimple,p,c,liso)
 const caras=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const [i,j,k] of caras)cara([k,j,i].map(a=>[ring[a][0],H,ring[a][1]]),0x7d7369)
 let sobreAnden
 function tramo([x,z],[X,Z]){
  const L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  const p=(s,y,d)=>sobreAnden?sobreAnden(x+u*s+v*d,y,z+v*s-u*d):[x+u*s+v*d,y,z+v*s-u*d]
  const frente=(a,e,l,t,d=0)=>[p(a,l,d),p(a,t,d),p(e,t,d),p(e,l,d)]
  const plano=(a,e,l,t,d,c,m='urbano')=>{
   if(m==='urbano')cara(frente(a,e,l,t,d),c)
   else b.face(m,frente(a,e,l,t,d),c,[a/2,l/2,a/2,t/2,e/2,t/2,e/2,l/2])
  }
  const caja=(a,e,l,t,d,c,r=0)=>{
   plano(a,e,l,t,d,c)
   if(d-r<.035)return
   cara([p(a,l,r),p(a,t,r),p(a,t,d),p(a,l,d)],c)
   cara([p(e,l,d),p(e,t,d),p(e,t,r),p(e,l,r)],c)
   cara([p(a,t,d),p(a,t,r),p(e,t,r),p(e,t,d)],c)
   if(l>.4)cara([p(a,l,r),p(a,l,d),p(e,l,d),p(e,l,r)],c)
  }
  // Los retornos usan el mismo aparejo, también en las torres de acceso.
  const muro=(a,e,l,t,d,c=arcilla,r=0)=>{
   d+=.014
   plano(a,e,l,t,d,c,'clay')
   if(d-r<.07)return
   const lateral=(s,u,v)=>b.face('clay',[p(s,l,u),p(s,t,u),p(s,t,v),p(s,l,v)],c,
    [u/2,l/2,u/2,t/2,v/2,t/2,v/2,l/2])
   lateral(a,r,d);lateral(e,d,r)
   cara([p(a,t,d),p(a,t,r),p(e,t,r),p(e,t,d)],color)
   if(l>.4)cara([p(a,l,r),p(a,l,d),p(e,l,d),p(e,l,r)],color)
  }
  const aviso=(k,s,y,w,h,d)=>{
   if(!det)return
   const a=(k%2)*.5+.003,e=a+.494,t=1-Math.floor(k/2)/8-.003,l=t-1/8+.006
   b.face('letrasUni',frente(s-w/2,s+w/2,y-h/2,y+h/2,d),0xffffff,[e,l,e,t,a,t,a,l])
  }
  const ventana=(a,e,l,t,d,n,tinte=0x35413f)=>{
   plano(a,e,l,t,d,tinte,'glass')
   if(!det)return
   for(let k=0;k<=n;k++){
    const s=a+(e-a)*k/n
    plano(s-.034,s+.034,l,t,d+.037,grafito)
   }
   for(const y of [l,t-.065])plano(a,e,y,y+.064,d+.042,grafito)
  }
  // Un peldaño por huella, sin apilar cajas ni dejar los laterales huecos.
  const esc=(s,w,n=4,d=0,tresLados=false)=>{
   if(!det)return
   escaleras.push({x,z,u,v,s,w,n,d,tresLados,medio,planta,rampa:w>15})
   for(let k=0;k<n;k++){
    const y=.292+k*.146,D=d+(n-k)*.344,h=y+.146
    const tira=tresLados?.344*k:0,a=s-w/2+tira,e=s+w/2-tira
    // Los 17 metros del acceso de la 15 no se pueden apoyar en dos cotas.
    const tramos=Math.ceil((e-a)/2.62)
    for(let j=0;j<tramos;j++){
     const A=a+(e-a)*j/tramos,E=a+(e-a)*(j+1)/tramos
     plano(A,E,k?y:.146,h,D,k%2?piedra:0xb2a99d)
     plano(A,E,h-.044,h-.027,D+.006,0x6b655e)
     cara([p(A,h,D),p(A,h,D-.344),p(E,h,D-.344),p(E,h,D)],0xb6afa5)
     cara([p(A,h+.005,D-.046),p(A,h+.005,D-.088),p(E,h+.005,D-.088),p(E,h+.005,D-.046)],0x5b5853)
    }
    for(const l of [a,e]){
     const r=tresLados?d:D-.344,t=tresLados&&k?y:.15
     const A=p(l,t,D),B=p(l,h,D),C=p(l,h,r),E=p(l,t,r)
     cara(l===a?[E,C,B,A]:[A,B,C,E],0x908876)
     if(tresLados&&k<n-1){
      const m=l===a?l+.344:l-.344
      const pieza=[p(l,h,D-.344),C,p(m,h,d),p(m,h,D-.344)]
      cara(l===a?pieza:pieza.reverse(),0xb6afa5)
     }
    }
   }
  }
  // El fondo y las vitrinas se ven por paralaje cuando se pasa junto al vidrio.
  // Frente, cantos, techo y suelo del zaguán llevan normales hacia el interior.
  const hueco=(a,e,suelo,techo,d,r)=>{
   plano(a,e,suelo,techo,r,0x30343a)
   cara([p(a,suelo,d),p(a,techo,d),p(a,techo,r),p(a,suelo,r)],0x53514d)
   cara([p(e,suelo,r),p(e,techo,r),p(e,techo,d),p(e,suelo,d)],0x545655)
   cara([p(a,suelo,d),p(a,suelo,r),p(e,suelo,r),p(e,suelo,d)],0x8b8882)
   cara([p(a,techo,r),p(a,techo,d),p(e,techo,d),p(e,techo,r)],0x797670)
  }
  const portal=(a,e,d,subida=.87,cinco=false)=>{
   const s=(a+e)/2,fondo=d-(vecino?3.8:3.04)
   const l=a+.19,r=e-.19,alto=cinco?3.04:3.255
   const color=vecino?0x465357:0x24303a
   if(!det){
    // El vidrio del nivel medio ya dibuja su interior. Conservar el
    // hueco exacto entre jambas sin añadir un segundo plano detrás.
    const tope=vecino?3.52:cinco?3.51:3.48
    plano(a,l,.16,tope,d,grafito)
    plano(r,e,.16,tope,d,grafito)
    plano(l,r,.16,subida,d,0x48433f)
    plano(l,r,alto,tope,d,0x242628)
    plano(l,r,subida,alto,d,color,'glass')
    return
   }
   hueco(l,r,subida,alto,d,fondo)
   // Zócalo, guías embutidas, tiradores de acero y perfil de aluminio.
   for(const x of [a,r])caja(x,x+.19,.16,3.5,d+.031,0x292827,d-.12)
   plano(l,r,.16,subida,d-.005,0x48433f)
   caja(l,r,alto,3.461,d+.046,0x242628,d-.104)
   plano(l+.25,r-.25,alto+.093,alto+.132,d+.054,0xf5eacb)
   if(cinco){
    aviso(12,s-.83,3.25,1.43,.33,d+.065)
    aviso(14,s+.84,3.25,1.43,.33,d+.065)
   }
   plano(l,r,subida,alto,d,color,mats.vidrio15?'vidrio15':'glass')
   const paso=(r-l-2.12)*.5
   for(const x of [l,l+paso,s,r-paso,r])
    caja(x-.024,x+.024,subida,alto,d+.04,grafito,d-.026)
   plano(l,r,subida,subida+.134,d+.045,0x4b4a48)
   for(const k of [-1,1]){
    const x=s+k*.134
    caja(x-.018,x+.018,subida+.61,subida+1.33,d+.151,0xbabfbd,d+.109)
    for(const y of [.65,1.26])caja(x-.017,x+.017,subida+y,subida+y+.041,d+.109,metal,d+.028)
   }
   // Baldosas, líneas de iluminación decrecientes y continuidad del pasillo.
   for(let i=1;i<4;i++){
    const z=d-i*.77
    for(const y of [subida+.007,alto-.016]){
     const caraP=[p(l+.02,y,z+.048),p(l+.02,y,z-.045),p(r-.02,y,z-.045),p(r-.02,y,z+.048)]
     if(y>subida+.5)b.face('warm',caraP.reverse(),0xf9edd0)
     else cara(caraP,i%2?0x655650:0x5f6062)
    }
   }
   plano(s-.89,s+.89,subida,alto-.18,fondo+.01,0x181b21)
   for(const k of [-1,1]){
    const x=k<0?l+.05:s+1.1,w=paso-.12
    const bajo=subida+.83
    caja(x,x+w,subida,bajo,fondo+1.26,k<0?0xb3aca1:0x424b58,fondo+.44)
    plano(x+.043,x+w-.043,subida+.22,bajo-.07,fondo+1.272,0x52606a)
    plano(x,x+w,bajo-.064,bajo,fondo+1.29,metal)
    const n=Math.max(2,Math.floor(w/.42))
    for(let i=0;i<n;i++){
     const X=x+.08+i*(w-.13)/n,Y=bajo+.018
     plano(X,X+.29,Y,Y+.202,fondo+.83,0x1a2228)
     plano(X+.015,X+.275,Y+.018,Y+.19,fondo+.842,[0x6c89a4,0x929694,0xb27252][i%3])
    }
    // Rótulos luminosos de las vitrinas y tarjetas de accesorios al fondo.
    if(cinco||vecino||s<10&&k>0)aviso(k<0?10:11,x+w/2,alto-.49,w,.54,fondo+.08)
    else{
     plano(x,x+w,alto-.74,alto-.292,fondo+.08,0x32363a)
     for(let j=0;j<3;j++){
      const u=x+.08+j*(w-.08)/3
      plano(u,u+(w-.29)/3,alto-.713,alto-.327,fondo+.094,[0x7e695f,0x364151,0x6e8589][j])
     }
    }
    for(let i=0;i<n;i++)for(let j=0;j<2;j++){
     const X=x+.07+i*(w-.15)/n,Y=bajo+.12+.34*j
     plano(X,X+.2,Y,Math.min(Y+.26,alto-.12),fondo+.052,[0x917968,0x9f9a86,0x394e64,0xc5bb9e][(i+j)%4])
    }
   }
  }
  return {L,p,plano,caja,muro,aviso,ventana,esc,portal,hueco}
 }
 for(let i=0;i<ring.length;i++){
  if(nivel||!(i%12))yield
  const {L,p,plano,caja,muro,aviso,ventana,esc,portal,hueco}=tramo(ring[i],ring[(i+1)%ring.length])
  const c=L/2
  if(!nivel){
   plano(0,L,.12,H,0,color)
   if(L>7)plano(0,L,1.31,3.39,.035,0x444947)
   continue
  }
  if(!vecino&&i>=6&&i<14)continue
  // En la entrada sur las dos propiedades comparten un retiro lineal.
  if(!vecino&&i>=23&&i<=26)continue
  if(vecino&&i===5){
   plano(0,L,3.52,H,0,0x575553)
   plano(0,.18,.14,3.52,0,0x575553)
   plano(L-1.07,L-.95,.14,3.52,0,0x575553)
   muro(L-.95,L,.14,H,.62)
   portal(.16,L-1.07,.12)
   caja(0,L-1,3.61,5.24,.52,metal)
   aviso(4,c-.52,4.41,L-1.13,1.47,.546)
   ventana(0,L-1,5.24,7.52,.347,3,0x68767c)
   caja(0,L-1,7.52,8.43,.586,0xa1a5a6)
   muro(0,L-1,8.43,H,.11)
   ventana(.15,L-1.2,8.62,9.52,.14,3)
   esc(c-.53,L-.66)
   if(det){
    for(const y of [3.62,5.18,7.57,8.37])plano(.08,L-1.04,y,y+.038,.603,0x626662)
    for(const x of [1.92,3.96,6.04]){
     plano(x,x+.022,3.64,5.19,.533,0x797a79)
     plano(x,x+.022,7.58,8.36,.596,0x797a79)
    }
    caja(.06,L-1.09,8.38,8.56,.6,0x66635c,.28)
    for(let j=0;j<26;j++){
     const x=.08+j*.285,y=8.94+.116*Math.sin(j*3)
     b.face('ash',[p(x-.27,8.46,.4),p(x+.33,8.46,.4),p(x+.38,y,.57),p(x-.32,y+.083,.56)],j%2?0xa6bc82:0x899c66)
    }
   }
   continue
  }
  if(vecino&&i===6){
   muro(-.06,L+.12,.14,H,.067)
   continue
  }
  if(vecino&&i===7){
   muro(0,L,.15,H,.06)
   muro(0,3.07,.15,H,.68)
   ventana(3.1,L,2.92,3.54,.17,11)
   muro(3.1,L,3.54,7.41,.78)
   ventana(3.1,L,7.41,7.97,.15,14)
   muro(3.1,L,7.97,8.87,.73)
   ventana(3.1,L,8.87,11.5,.16,10)
   caja(3,L,11.44,11.91,1.83,color)
   if(det){
    caja(3,L,9.03,9.1,1.01,metal,.96)
    for(let j=0;j<3;j++)aviso(j===0?8:j===1?10:11,11+j*9.51,5.53,9.26,3.21,.83)
    for(let j=0;j<11;j++)muro(3.1+j*3.02,3.39+j*3.02,8.87,11.48,.73)
   }
   continue
  }
  if(!vecino&&i===18){
   plano(0,L,3.48,H,0,0x302823)
   // Dos remates de cubierta a diferentes profundidades, tras las vitrinas.
   for(const a of [1.7,12.3]){
    const pts=[p(a,H,-3),p(a+3.5,12.83,-3),p(a+9.6,H,-3)]
    b.face('clay',pts,arcilla,[0,0,1.75,2.07,4.8,0])
    for(let k=0;k<2;k++){
     const A=pts[k],B=pts[k+1]
     cara([A,[A[0]-4.4,A[1],A[2]],[B[0]-4.4,B[1],B[2]],B],0x69564e)
    }
   }
   const cortes=[0,7.03,16.58,L]
   for(let j=0;j<3;j++){
    if(det)yield
    const a=cortes[j],e=cortes[j+1],s=(e+a)/2
    portal(a+.16,e-.16,.083)
    muro(a,e,3.48,5.13,.47)
    aviso([6,5,15][j],s+(1-j)*.423,4.306,e-a-(j===1?.605:1.451),1.39,.512)
    ventana(a+.15,e-.15,5.125,7.36,.12,4,0x1f2d34)
    muro(a,e,7.36,H,.43)
    if(det){
     for(const h of [5.37,5.66,5.93])plano(a,e,h,h+.031,.177,0x656968)
     for(let k=0;k<3;k++){
      const l=a+(k+.5)*(e-a)/3
      plano(l-.414,l+.414,6.76,6.821,.192,0xdedcc8,'warm')
     }
     for(let k=0;k<3;k++){
      const y=7.31-k*.141
      cara([p(a+.18,y-.055,.456),p(a+.18,y,.165),p(e-.18,y,.165),p(e-.18,y-.055,.456)],0x69696a)
      plano(a+.18,e-.18,y-.098,y-.055,.456,0x565655)
     }
     if(j===1){
      plano(a+.264,s+.045,.879,3.328,.257,0x332f2a)
      for(let k=0;k<17;k++)plano(a+.281,s+.029,.903+.14*k,1.026+.14*k,.271,0x554f49)
     }
    }
   }
   yield
   // El paso llega de frente a la puerta derecha y desemboca en un descanso.
   // El arranque queda libre de los contrafuertes de ladrillo y de la escalera.
   if(det){
    const {a,e,inicio,descanso,fin}=rampa15
    const cortesD=[inicio,descanso,descanso+(fin-descanso)/3,descanso+2*(fin-descanso)/3,fin]
    for(let i=1;i<cortesD.length;i++){
     const r=cortesD[i-1],D=cortesD[i],h=cotaRampa(r),y=cotaRampa(D)
     for(const s of [a,e]){
      const pared=[p(s,.21,r),p(s,h,r),p(s,y,D),p(s,.21,D)]
      cara(s===a?pared:pared.reverse(),0x89786a)
      caja(s-.024,s+.024,y,y+.882,D+.025,metal,D-.025)
      if(i===1)caja(s-.024,s+.024,h,h+.882,r+.025,metal,r-.025)
      for(const f of [.48,.86]){
       const l=s-.026,t=s+.026
       const A=p(l,h+f+.053,r),B=p(l,y+f+.053,D),C=p(t,y+f+.053,D),F=p(t,h+f+.053,r)
       cara([p(l,h+f,r),A,B,p(l,y+f,D)],metal)
       cara([p(t,y+f,D),C,F,p(t,h+f,r)],metal)
       cara([B,A,F,C],0xc3c4bc)
      }
     }
     for(let k=0;k<2;k++){
      const l=a+k*(e-a)*.5,t=l+(e-a)*.5
      cara([p(l,y,D),p(l,h,r),p(t,h,r),p(t,y,D)],i===1?0xb7af9d:0xada694)
     }
     if(i>1)cara([p(a,y+.004,D),p(a,y+.009,D-.045),p(e,y+.009,D-.045),p(e,y+.004,D)],0x726c64)
    }
    plano(a,e,.21,.31,fin,0x908776)
   }
   for(const a of cortes)muro(a-.266,a+.264,.16,H+.29,.68,ocre)
   for(const a of [0,L-1.08])muro(a,a+1.08,.14,H+.59,1.27)
   esc(14.71,17.48)
   continue
  }
  if(!vecino&&(i===14||i===22||i===5)){
   muro(det?.16:0,L,.14,1.39,.098,ocre)
   ventana(0,L,1.39,3.47,.028,12,0x445250)
   muro(0,L,3.47,7.31,.727)
   ventana(0,L,7.29,7.77,.037,9,0x282c2e)
   muro(0,L,7.76,H,.717,ocre)
   if(det){
    caja(0,L,H,H+.093,.79,0x625249)
    for(let j=0;j<6;j++){
     const a=j*L/6
     muro(a,a+.289,.17,3.47,.334)
     for(let k of [1,2.91])plano(a+k,a+k+1.23,.609,.776,.13,0x37312c)
    }
    if(i===22)aviso(7,c,5.38,L*.86,2.77,.793)
   }
   continue
  }
  if(!vecino&&i===1){
   caja(-.129,L,H,9.97,-.025,color,-6.1)
   plano(0,L,det?4.45:.16,9.99,0,0x272327)
   muro(-.37,L,4.45,7.93,.34)
   ventana(-.223,L,7.93,9.13,.18,3)
   if(det)for(const y of [7.93,9.086])plano(-.327,L,y,y+.048,.245,0xbdc3bf)
   muro(-.533,L,9.13,9.99,.52)
   muro(-.37,1.08,.16,4.449,.36)
   // La puerta de listones ocupa sólo media boca. La otra mitad muestra
   // el carril y el puesto de control protegidos por el dintel de ladrillo.
   if(det){
    hueco(1.08,L,.201,3.37,.062,-6.31)
    caja(1.08,L,3.37,4.48,.171,0x292929,.063)
    caja(1.18,1.51,.18,4.45,.62,arena)
    caja(2.13,6.04,3.443,4.31,.235,0x465461,.17)
    aviso(9,c+.32,3.88,3.81,.785,.248)
    // Panel de aglomerado de obra, aviso pequeño y travesaños de madera.
    for(let j=0;j<3;j++){
     const a=1.55+j*1.067
     caja(a,a+1.051,.17,2.74,.141,[0xad815b,0xab7c54,0x9c7351][j],.069)
     for(let k=0;k<13;k++){
      const u=a+.05+(.37*k)%1*.84,y=.19+2.38*((.57*k)%1)
      plano(u,u+.084,y,y+.014,.152,k%2?0xb48a64:0x835c3c)
     }
    }
    for(const y of [.48,2.25])caja(1.56,4.76,y,y+.094,.198,0x805f43,.134)
    plano(2.733,3.472,1.53,1.985,.168,0xe6e3da)
    for(const y of [1.645,1.735,1.819])plano(2.805,3.41,y,y+.027,.176,0x4d4b46)
    // Defensas cilíndricas de dos tramos frente al OSB.
    for(const a of [1.848,3.398]){
     for(const s of [a,a+1.104]){
      caja(s-.034,s+.034,.212,.982,.517,0xcca637,.447)
      for(const y of [.417,.78])caja(s-.037,s+.037,y,y+.138,.522,0x2a2720,.443)
     }
     caja(a-.034,a+1.138,.981,1.071,.517,0xc8a139,.447)
     for(const s of [a+.203,a+.748])caja(s,s+.171,.975,1.075,.523,grafito,.44)
    }
    for(const z of [-1.09,-3.39,-5.69]){
     b.face('warm',[p(5.14,3.309,z),p(6.99,3.309,z),p(6.99,3.309,z-.16),p(5.14,3.309,z-.16)],0xffefc3)
     caja(L-.41,L,.205,3.37,z,0x828079,z-.33)
     plano(L-.409,L,1.095,1.33,z+.015,0xc19946)
    }
    caja(1.55,4.91,.208,2.05,-1.04,0x655f52,-2.71)
    ventana(3.46,4.845,.98,1.97,-1.02,2)
    caja(4.84,5.11,.208,1.43,-.354,0xb57929,-.802)
    plano(4.88,5.07,1.17,1.349,-.338,0x323331)
    plano(4.91,5.04,1.205,1.241,-.327,0x729680)
    caja(4.96,L-.259,1.09,1.18,-.307,0xd7d4c4,-.405)
    for(let j=0;j<5;j++)plano(5.19+j*.411,5.36+j*.411,1.09,1.18,-.295,0xa93129)
    for(const x of [5.23,7.18])
     cara([p(x,.227,.026),p(x,.227,-6.21),p(x+.055,.227,-6.21),p(x+.055,.227,.026)],0xe0d19a)
    for(let i=0;i<6;i++)plano(6.27,7.28,3.618+i*.082,3.66+i*.082,.19,0x151516)
   }
   continue
  }
  if(!vecino&&i===3){
   plano(0,L,.12,H,0,0x261e1a)
   muro(0,L,4.23,H,.39)
   caja(.29,1.95,1.33,3.97,.083,0x733727)
   ventana(2,L,1.83,3.75,.149,2)
   esc(c-.91,L-1.82,8,.18)
   // Óculo con aro biselado, lamas y cuerpo de ladrillo en voladizo.
   muro(L-1.9,L+.35,.15,14.25,1.98,arcilla,-3.8)
   if(det){
    const q=(j,r,d)=>p(L-.74+r*Math.cos(j*Math.PI/8),11.65+r*Math.sin(j*Math.PI/8),d)
    for(let j=0;j<16;j++){
     cara([p(L-.74,11.65,2.008),q(j+1,.391,2.008),q(j,.391,2.008)],0x151719)
     cara([q(j,.386,2.012),q(j+1,.386,2.012),q(j+1,.417,2.043),q(j,.417,2.043)],0x64605b)
    }
    for(let i=-3;i<=3;i++){
     const y=11.65+i*.094,w=Math.sqrt(.141-(i*.094)**2)
     plano(L-.74-w,L-.74+w,y,y+.021,2.021,0x515050)
    }
    // Antepechos laterales con tapa continua a la misma pendiente que las gradas.
    for(const a of [.006,L-2.067]){
     const e=a+.165,D=2.941,r=.182
     const lado=(s)=>[p(s,.231,D),p(s,.977,D),p(s,1.999,r),p(s,.231,r)]
     const [A,B,C,F]=lado(a),[E,G,K,J]=lado(e)
     const tex=[0,0,0,.37,1.37,.884,1.37,0]
     b.face('clay',[F,C,B,A],arcilla,tex)
     b.face('clay',[E,G,K,J],arcilla,tex)
     b.face('clay',[A,B,G,E],arcilla,[0,0,0,.37,.082,.37,.082,0])
     cara([B,C,K,G],0xad9883)
    }
   }
   continue
  }
  if(!vecino&&(i===15||i===16||i===17||i===19||i===20||i===21)){
   const h=i===16||i===20?14.42:11.8
   muro(0,L,.14,h,.092,arcilla,i===16||i===20?-5.6:0)
   if(i===16||i===20)aviso(i===16?1:2,c,2.71,L*.9,.689,.123)
   continue
  }
  if(!vecino&&i===0){
   muro(0,L,.11,H,.02)
   muro(L-6.1,L,.11,7.93,.37)
   ventana(L-6.1,L+.219,7.93,9.13,.18,3)
   if(det)for(const y of [7.93,9.086])plano(L-6.1,L+.327,y,y+.048,.245,0xbdc3bf)
   muro(L-6.1,L+.487,9.13,9.99,.56)
   for(let j=0;j<6;j++)ventana(.43+j*5.76,5.27+j*5.76,5.7,7.36,.09,3)
   continue
  }
  muro(0,L,.14,H,.017,ocre)
  if(L>8){
   const n=Math.ceil(L/5.12)
   for(let j=0;j<n;j++){
    const a=j*L/n+.42,e=(j+1)*L/n-.42
    if(i!==0||j<n-2)ventana(a,e,1.24,3.24,.063,2,0x494844)
    ventana(a,e,5.46,7.13,.064,3,0x40403b)
   }
  }
 }
 yield
 if(!nivel||vecino)return
 // Esquina de la 79. Pilastras claras, escalones corridos y ventana en el ochave.
 {
  const {L,plano,caja,ventana,esc,muro}=tramo(ring[6],ring[14])
  const c=L/2
  plano(0,L,.16,H,0,concreto,'clay')
  for(const a of [0,L-4.03]){
   muro(a,a+4.03,.16,12.08,.37,concreto,-3.66)
  }
  caja(4.03,L-4.03,3.52,H,.157,arena)
  plano(4.04,L-4.04,3.54,H,.181,concreto,'clay')
  ventana(5.01,L-5.01,5.41,7.26,.244,3,0x859090)
  caja(5.34,L-5.34,.874,3.48,.052,0x733b28)
  esc(c,7.87,4,.13,true)
  if(det){
   for(let k of [-1,1]){
    plano(c+.68*k-.38,c+.68*k+.38,2.39,2.78,.071,0xd4d1c5)
    plano(c+.68*k-.28,c+.68*k+.28,2.51,2.563,.081,0x675f58)
   }
   plano(c-.029,c+.029,.94,3.49,.083,0x44322a)
   for(const k of [-1,1]){
    const a=c+k*.19,s=c+k*2.589
    caja(a-.028,a+.028,1.69,2.24,.174,0xa19b90,.114)
    for(const y of [1.739,2.154])caja(a-.026,a+.026,y,y+.039,.124,metal,.03)
    caja(s-.05,s+.05,.91,3.557,.147,0x553c32,.05)
    plano(Math.min(a,s),Math.max(a,s),1.052,1.187,.071,0x9b9085)
   }
   caja(5.208,L-5.208,3.443,3.566,.397,0x6f5a49,.051)
   caja(4.941,L-4.941,5.327,5.427,.428,0x897c6d,.175)
   for(const a of [0,L-4.03]){
    for(const h of [1.069,3.52,5.405,7.257,9.06,10.865])plano(a,a+4.03,h,h+.019,.39,0x8d8472)
    plano(a,a+4.03,.315,.478,.397,0x70634e)
   }
  }
 }
 yield
 // Paso al Centro de Alta Tecnología y torre de ladrillo con el número 77-75.
 {
  const {L,muro,plano,caja,ventana,portal,esc,aviso}=tramo(ring[23],[84.1,1536.7])
  plano(0,L,3.51,H,0,0x352822)
  portal(.026,L,.046,.32,true)
  muro(0,L,3.51,5.3,.42)
  aviso(0,L/2,4.39,3.44,1.07,.48)
  ventana(.09,L-.063,5.31,7.18,.106,3)
  muro(0,L,7.18,H,.416)
  muro(-3.94,-.035,.16,11.82,1.02,arcilla,-5.31)
  aviso(3,-1.98,2.95,2.98,.68,1.06)
 }
 yield
 if(!det)return
 // Los edificios compensan la pendiente hacia una cota de piso horizontal.
 // Retirar esa deformación en el mobiliario para que el diámetro de las
 // ruedas y la altura de las sombrillas no dependan de la cota de la torre.
 sobreAnden=(x,y,z)=>{
  const delta=medio-altura(x,z)
  const h=y<.16?y:y>.16+planta+delta?y-delta:.16+(y-.16)*planta/(planta+delta)
  return [x,h,z]
 }
 const suelo=(x,z,X,Z,h,c,m='paving',dx=0)=>{
  const q=[[x,z],[x+dx,Z],[X+dx,Z],[X,z]]
  b.face(m==='urbano'?planoSimple:m,q.map(([x,z])=>sobreAnden(x,h,z)),c,
   m==='urbano'?liso:q.flatMap(([x,z])=>[x/3.35,z/3.35]))
 }
 // La plaza mantiene 2,57 m libres para las losas del andén de la 15.
 const borde=z=>96.2-.03421*(z-1423.3)
 for(let z=1426,j=0;z<1583;z+=2.5,j++){
  if(j%16===0)yield
  const X=borde(z)-2.548
  const A=z<1431?33:z<1441?76:z<1471?85:z<1498?80:z<1546?83:84.9
  const n=Math.ceil((X-A)/3.65)
  for(let k=0;k<n;k++){
   const x=A+(X-A)*k/n,e=A+(X-A)*(k+1)/n
   suelo(x,z,e,z+2.5,.286,[0xe4e1d9,0xe8e5dd,0xe2e0d9][(j+k)%3],'paving',-.0855)
  }
  if(A>70)suelo(A+.07,z,X-.031,z+.016,.292,0x877d72,'urbano')
 }
 yield
 // Franja transversal de adoquín y dos tapas con chapa y ranuras.
 for(const [x,z] of [[90,1498.8],[85.24,1540.42]]){
  for(let u=x;u<borde(z)-.02;u+=1.92)suelo(u,z-.19,Math.min(u+1.92,borde(z)-.026),z+.19,.318,0xc08b77,'pavers')
 }
 for(const [x,z] of [[90.72,1538.96],[91.03,1535.17]]){
  suelo(x-.48,z-.34,x+.48,z+.34,.315,0x433e38,'urbano')
  for(const d of [-.226,.226]){
   suelo(x+d-.217,z-.31,x+d+.217,z+.31,.321,0xaaa295)
   for(const k of [-1,1])suelo(x+d-.075,z+k*.23-.017,x+d+.075,z+k*.23+.017,.327,0x393939,'urbano')
  }
 }
 // Alcorques bajo los troncos del inventario, en la 79 y la 15.
 yield
 for(const [x,z] of [[91.2,1434],[93.4,1451.4],[93.5,1466.8],[92.4,1482.2],[91.1,1522.8],[50,1423],[63.1,1423.7]]){
  suelo(x-.598,z-.645,x+.598,z+.645,.314,0x938c81)
  suelo(x-.543,z-.591,x+.543,z+.591,.323,0x544538,'urbano')
  for(const d of [-1,1])for(let k=-.43;k<.49;k+=.175)
   suelo(x+k-.022,z+.42*d-.138,x+k+.022,z+.42*d+.138,.329,0x373837,'urbano')
  for(let j=0;j<7;j++){
   const a=2*Math.PI*j/7,u=x+.27*Math.cos(a),v=z+.29*Math.sin(a)
   b.face('ash',[[u-.14,.313,v],[u+.16,.313,v],[u+.16,.528,v+.09],[u-.14,.49,v+.09]].map(q=>sobreAnden(...q)),0x74905b)
  }
 }
 // Elementos aislados. Las cajas de fachada se cierran también por detrás.
 function piezas(x,z,ang=Math.PI/2){
  const t=tramo([x,z],[x+Math.cos(ang),z+Math.sin(ang)])
  const {p,caja}=t
  function pieza(a,e,l,h,d,c,r){
   caja(a,e,l,h,d,c,r)
   cara([p(a,l,r),p(e,l,r),p(e,h,r),p(a,h,r)],c)
  }
  function rueda(s,y,r,ancho,d,aro,seg=10){
   const q=(j,f,h)=>p(s+f*r*Math.cos(j*2*Math.PI/seg),y+f*r*Math.sin(j*2*Math.PI/seg),d+h)
   for(let j=0;j<seg;j++){
    const a=q(j,1,ancho),e=q(j+1,1,ancho),u=q(j,1,-ancho),v=q(j+1,1,-ancho)
    cara([a,e,v,u],0x212124)
    if(r<.2){
     cara([a,p(s,y,d+ancho),e],0x292a2c)
     cara([v,p(s,y,d-ancho),u],0x292a2c)
    }else{
     cara([a,q(j,.73,ancho),q(j+1,.73,ancho),e],0x1a1b1e)
     cara([u,v,q(j+1,.73,-ancho),q(j,.73,-ancho)],0x1a1b1e)
     cara([q(j,.73,ancho),q(j,.61,ancho),q(j+1,.61,ancho),q(j+1,.73,ancho)],aro)
     if(aro===0xe27330)cara([q(j,.73,-ancho),q(j+1,.73,-ancho),q(j+1,.61,-ancho),q(j,.61,-ancho)],aro)
     if(j%2===0)cara([q(j,.61,ancho),p(s,y,d),q(j+1,.61,ancho)],0x4c4f52)
    }
   }
  }
  return {...t,pieza,rueda}
 }
 yield
 // Semáforo, señal triangular y papelera, junto a la esquina de la 79.
 {
  const amarillo=0xe8a927,negro=0x242429
  const {pieza,plano,p}=piezas(...semaforo,.51)
  pieza(-.077,.077,.255,3.719,.073,amarillo,-.072)
  for(const y of [.389,.94,1.413])pieza(-.081,.081,y,y+.236,.079,negro,-.079)
  pieza(-.212,.212,2.427,3.313,.306,negro,.073)
  for(let i=0;i<2;i++){
   const y=2.657+i*.415
   plano(-.179,.179,y-.174,y+.174,.315,0x101317)
   pieza(-.214,.214,y+.17,y+.201,.469,negro,.305)
  }
  // El módulo mira al otro andén de la 79 y sólo dispone de dos ventanas.
  const fx=Math.sin(.51),fz=-Math.cos(.51)
  if(b.g)(b.g.userData.semaforos??=[]).push(semaforo[0]+fx*.33,semaforo[1]+fz*.33,3.072,
   Math.atan2(fx,fz),5,.999,.036)
  const v=piezas(...senal,.93)
  v.pieza(-.036,.036,.24,2.675,.036,0xe9e8db,-.036)
  v.pieza(-.039,.039,.65,1.28,.039,negro,-.039)
  v.pieza(-.337,.337,2.093,2.771,.088,0xd6d5c5,.042)
  for(const [r,h,c] of [[.298,.1,negro],[.261,.115,0xf0c323]])
   cara([v.p(-r,2.404-r*.731,h),v.p(0,2.404+r,h),v.p(r,2.404-r*.731,h)],c)
  cara([v.p(-.025,2.549,.124),v.p(.062,2.549,.124),v.p(-.016,2.414,.124),v.p(-.071,2.381,.124)],negro)
  cara([v.p(-.071,2.381,.124),v.p(.059,2.421,.124),v.p(-.04,2.298,.124)],negro)
  const t=piezas(...papelera,1.15)
  t.pieza(-.064,.064,.251,.67,.062,negro,-.062)
  t.pieza(-.215,.215,.547,1.121,.177,negro,-.177)
  t.pieza(-.237,.237,1.085,1.146,.201,0x4b4e51,-.201)
  t.plano(-.153,.153,.902,1.029,.184,0x0f1213)
  for(let k=0;k<6;k++)t.plano(-.181+k*.07,-.171+k*.07,.589,.879,.185,0x393c3e)
 }
 yield
 // Poste del acceso sur con rastros de afiches, luminaria de brazo corto en el norte.
 for(const [i,[x,z]] of postes.entries()){
  const {p,pieza,plano}=piezas(x,z),alto=i?6.14:8.4
  for(let k=0;k<8;k++){
   const q=(s,h,r)=>p(Math.sin(s*Math.PI/4)*r,h,Math.cos(s*Math.PI/4)*r)
   for(const [a,e,r,R,c] of [[.284,.62,.141,.141,0x7f8080],[.62,alto,.12,.087,0xa3a09a]]){
    cara([q(k,a,r),q(k,e,R),q(k+1,e,R),q(k+1,a,r)],c)
   }
   if(!i&&k%3)cara([q(k,1.45,.123),q(k,2-.05*(k%4),.124),q(k+1,1.93,.124),q(k+1,1.5,.123)],k%2?0xcbc8b4:0xb3b1a3)
  }
  if(i){
   pieza(-.034,.034,5.98,6.06,1.47,0x646569,-.067)
   pieza(-.142,.142,5.92,6.063,1.78,0x47484d,1.31)
   plano(-.12,.12,5.926,5.99,1.79,0xe3dac7)
  }
 }
 // Cuatro puestos frente al paso sur. Los de accesorios cuelgan las fundas
 // en una rejilla y el primero tiene una urna de vidrio sobre el carro.
 for(const [i,[x,z]] of puestos.entries()){
  yield
  const {pieza,plano,p,rueda,aviso}=piezas(x,z)
  const tonos=[0xf2f1e9,0x37794c,0x222733,0x242428]
  const telas=[0xf4ede0,0xe7bf47,0x37383c,0xda799a]
  const accesorios=i>=2
  for(const s of [-.52,.52])for(const d of [-.295,.285])rueda(s,.41,.13,.044,d,metal,8)
  pieza(-.675,.675,.465,1.037,.334,tonos[i],-.334)
  pieza(-.72,.72,1.03,1.082,.389,metal,-.39)
  pieza(-.02,.02,1.08,2.66,-.276,grafito,-.319)
  if(accesorios){
   if(i===3)aviso(13,0,.79,1.21,.297,.349)
   else{
    for(let j=0;j<7;j++){
     const x=-.623+j*.18
     plano(x,x+.153,.588,.894,.34,[0x3d5965,0x663738,0x989085][j%3])
     plano(x+.024,x+.059,.843,.882,.346,0x161b21)
    }
   }
   pieza(-.644,.644,1.083,1.664,-.158,grafito,-.221)
   for(let j=0;j<9;j++)for(let k=0;k<3;k++){
    const s=-.604+j*.135,y=1.087+k*.184
    plano(s,s+.11,y,y+.168,-.134,[0xb6b8be,0x723842,0x38485e,0x294049,0xaba597,0xa87a63,0x52584f][(j*5+k*3+i)%7])
    plano(s+.006,s+.04,y+.127,y+.161,-.125,0x2e3032)
   }
   for(let j=0;j<6;j++)pieza(-.60+j*.21,-.44+j*.21,1.082,1.134+.021*(j%3),.337,j%2?0x929294:0x283847,.031)
  }else{
   for(let j=0;j<6;j++)pieza(-.57+j*.19,-.413+j*.19,1.083,1.245+.087*(j%2),.237,[0xbe6636,0xd2ad69,0x84a4a2][j%3],.076)
   if(!i){
    for(const s of [-.636,.607])pieza(s,s+.029,1.08,1.514,.309,metal,.268)
    plano(-.608,.606,1.085,1.484,.288,0x769094,mats.vidrio15?'vidrio15':'glass')
    pieza(-.65,.65,1.483,1.523,.32,0xd4d6cd,-.236)
   }
  }
  const punta=(j,h,r=1.09)=>p(Math.sin(j*Math.PI/5)*r,h,Math.cos(j*Math.PI/5)*r-.18)
  for(let j=0;j<10;j++){
   const c=i===1&&j%2?0x367d43:telas[i]
   const a=punta(j,2.263),e=punta(j+1,2.263),v=p(0,2.71,-.18)
   cara([a,v,e],c)
   cara([punta(j+1,2.254),p(0,2.695,-.18),punta(j,2.254)],c)
   cara([punta(j,2.117),a,e,punta(j+1,2.117)],c)
   cara([punta(j,2.124,1.096),punta(j,2.139,1.096),punta(j+1,2.139,1.096),punta(j+1,2.124,1.096)],0xd1cab9)
   cara([a,punta(j,2.242),p(0,2.683,-.18),v],0x534c47)
  }
 }
 yield
 // Kiosco cubierto junto al muro de Movistar.
 {
  const {pieza,aviso,plano}=piezas(...quiosco)
  pieza(-.92,.92,.282,1.14,.598,0x393d40,-.57)
  pieza(-.94,.94,1.139,2.29,-.432,0x424448,-.57)
  for(const s of [-.91,.87])pieza(s,s+.046,1.14,2.29,.62,metal,.57)
  pieza(-1,1,2.29,2.49,.81,0x2d353f,-.66)
  pieza(-.985,.985,1.11,1.174,.713,metal,.375)
  aviso(11,0,1.74,1.63,.76,-.417)
  for(let k=0;k<7;k++)plano(-.88+k*.26,-.682+k*.26,1.19,1.42,.43,k%3?0xa6a393:0xbf7736)
 }
 // Siluetas de las tres motos alineadas junto al bordillo de la 15.
 for(const [i,[x,z,a]] of motos.entries()){
  yield
  const {pieza,rueda,plano,p}=piezas(x,z,a)
  const gris=i===0?0x303943:0x2c2d33
  for(const s of [-.669,.669])rueda(s,.608,.312,.065,0,i===1?0xe27330:0x6b7074,12)
  pieza(-.27,.225,.58,.948,.151,gris,-.155)
  for(let k=0;k<4;k++)plano(-.182,.16,.65+.043*k,.665+.043*k,.162,0x777a7b)
  const seccion=(a,e,h,H,alto,c,d=.109)=>{
   const A=p(a,h,d),B=p(a,h+alto,d),C=p(e,H+alto,d),D=p(e,H,d)
   cara([A,B,C,D],c)
   cara([p(a,h,-d),p(e,H,-d),p(e,H+alto,-d),p(a,h+alto,-d)],c)
   cara([B,p(a,h+alto,-d),p(e,H+alto,-d),C],c)
  }
  seccion(-.69,-.22,.62,.89,.108,0x474953)
  seccion(-.92,.04,1.018,.917,.14,gris,.164)
  seccion(-.858,.002,1.144,1.03,.069,0x1b1b20,.173)
  seccion(-.08,.334,.912,1.094,.218,gris,.19)
  seccion(.34,.381,1.42,1.29,.047,0x878582)
  seccion(.383,.681,1.274,.576,.103,0x68686a,.086)
  seccion(.32,.64,1.073,1.169,.179,gris,.119)
  pieza(.582,.666,1.184,1.299,.088,0xcecbad,-.095)
  pieza(-.94,-.844,1.063,1.145,.1,0x952d21,-.111)
  pieza(.298,.357,1.374,1.429,.315,grafito,-.315)
  for(const l of [-1,1]){
   const d=l*.298
   pieza(.543,.607,1.154,1.197,l*.147+.023,0xdc832e,l*.147-.023)
   pieza(.294,.32,1.418,1.601,d+.022,grafito,d-.016)
   pieza(.287,.329,1.576,1.652,d+.082,0x3b3f41,d-.082)
  }
  pieza(-.17,-.145,.276,.634,.167,0x333639,.12)
 }
 const {caja,aviso}=tramo([20,1431],[31,1431.39])
 for(const s of [.2,8.9])caja(s,s+.22,.14,3.08,.17,0x4f5051,-.08)
 caja(-.3,9.4,3.04,3.42,.4,0x494e59,-2.9)
 caja(1.22,8.01,3.25,4.33,.48,0x2c4871)
 aviso(9,4.59,3.8,6.68,1.03,.512)
}
