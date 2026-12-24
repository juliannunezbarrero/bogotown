import {volumen,esquinas,emitirModelo} from './frentes85.js'

// Las dos huellas se conservan, incluido el entrante del lote de la obra.
// Altura y avance de la torre aproximados a partir de las vistas de la 15.
const obra=494734870,camara=525528717
const acero=0x3a454d,aluminio=0xc6cecf,losa=0xb0aeaa,rojo=0xac343a
function perfil(b,nivel,r,i){
 const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],w=Math.hypot(X-x,Z-z)
 return volumen(b,nivel,x,z,(X-x)/w,(Z-z)/w,w)
}
function* sede(T,mats,b,nivel,ring){
 const addTexture=(key)=>{
  if(mats[key]||!T?.CanvasTexture||typeof document==='undefined')return
  const c=document.createElement('canvas');c.width=768;c.height=160
  const g=c.getContext('2d');g.fillStyle='#f1eee8';g.fillRect(0,0,c.width,c.height)
  g.strokeStyle='#666b68';g.lineWidth=9
  for(const [x,y,r] of [[66,80,33],[94,65,24],[94,96,24],[121,80,33]]){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke()}
  g.fillStyle='#26292b';g.textBaseline='middle';g.font='bold 46px Arial';g.fillText('Cámara de Comercio',165,65)
  g.font='40px Arial';g.fillText('de Bogotá',165,112)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  mats[key]=new T.MeshPhongMaterial({map:tex,specular:0x111111,shininess:8})
 }
 addTexture('ccbNorteQuince')
 for(let i=0;i<ring.length;i++){
  yield
  const {w,placa,caja,vidrio,acceso,cerca}=perfil(b,nivel,ring,i)
  const frente=i===6
  if(w<3){placa(0,w,-.48,7.65,0,0x985b45);continue}
  placa(0,w,-.48,7.65,0,0x9e6047,'brick',[0,0,0,3.7,w/2,3.7,w/2,0])
  vidrio(.19,w-.19,.42,3.28,.07,Math.ceil(w/1.68))
  vidrio(.73,w-.73,4.64,6.18,.06,Math.ceil(w/1.42))
  caja(.55,w-.55,4.51,4.64,.23,.01,0x71544c)
  caja(-.04,w+.04,7.58,7.74,.15,-.14,acero)
  caja(-.14,w+.14,3.22,3.58,frente?1.46:.26,-.04,0xeae8e1)
  if(cerca){
   for(let y=3.68;y<7.53;y+=.14)if(y<4.53||y>6.22)
    placa(.02,w-.02,y,y+.014,.017,0x754937)
   for(let x=.62;x<w-.2;x+=3.52)caja(x,x+.12,.34,3.22,.23,.08,aluminio)
  }
  if(!frente)continue
  caja(w-2.12,w-.38,.23,7.49,.32,.03,rojo)
  caja(0,.27,.22,7.55,.18,-.02,0x863c30)
  acceso(w*.47,4.1,3.02,.27)
  for(let k=0;k<2;k++)caja(1+k*.26,w-1-k*.26,.14,.27+k*.13,1.18-k*.42,.01,0xadada9)
  if(mats.ccbNorteQuince)placa(9.86,17.06,3.15,4.65,1.5,0xffffff,'ccbNorteQuince',[1,0,1,1,0,1,0,0])
 }
 // El pin de la sede se sitúa en el frente de una huella de ocho pisos.
 // Conservar el cuerpo alto retranqueado por detrás del zócalo de la 15.
 const [f,...lados]=esquinas(b,nivel,121,-471,0,-1,24,19)
 const {caja}=f
 caja(-4,24,7.38,7.63,9,-19,0x92918c)
 caja(0,24,7.58,28,0,-19,0x935846,'brick')
 caja(6,16,28,29.4,-6,-14,0x777b7a)
 for(const {w,placa,vidrio,cerca} of [f,...lados]){
  yield
  for(let j=0;j<6;j++){
   const y=7.7+j*3.29
   vidrio(.62,w-.62,y+.72,y+2.76,.09,Math.ceil(w/1.86))
   placa(.36,w-.36,y+.61,y+.74,.14,acero)
   if(cerca)for(let x=2.9;x<w-.3;x+=4.1)placa(x,x+.18,y,y+3.29,.16,0xad7156)
  }
 }
}
function* grua(b,nivel){
 // Pluma paralela a la calle, apoyada en el interior del predio.
 const {caja,placa}=volumen(b,nivel,59,145,1,0)
 const oro=0xe7a322,negro=0x323941
 for(const x of [0,1.5])for(const z of [0,1.5])caja(x,x+.16,0,66,z,z-.16,oro)
 for(let y=1;y<66;y+=2.3){
  caja(0,1.66,y,y+.12,1.5,-.16,oro)
  if(nivel>0)for(const z of [0,1.5]){
   const [x,X]=Math.floor(y/2.3)%2?[0,1.5]:[1.5,0]
   b.face('solid',[[59+x,y,145-z],[59+x+.15,y,145-z],[59+X+.15,y+2.3,145-z],[59+X,y+2.3,145-z]],oro)
  }
 }
 yield
 caja(-8,25,61.1,61.43,1.7,-.26,oro)
 caja(-8,25,62.36,62.54,1.28,.24,oro)
 for(let x=-8;x<25;x+=1.35)caja(x,x+.12,61.42,62.38,1.34,.18,oro)
 caja(-7.75,-4.26,60.38,62.3,1.9,-.48,0x686661)
 caja(1.7,3.42,59.13,61.15,1.85,-.34,0xdad9d5)
 placa(1.85,3.31,59.57,60.97,1.88,acero,'glass')
 caja(19.94,20.01,51.8,61.12,.77,.7,negro)
 caja(19.67,20.25,51.31,51.98,1.03,.42,oro)
}
function* estructura(T,b,nivel,r){
 const h=3.57,pisos=15,alto=pisos*h+.18
 const {caja}=volumen(b,nivel,0,0,1,0)
 const tris=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
 // El último tramo deja pasar la luz entre placas. El núcleo sobresale
 // por encima de la última fundida.
 caja(60,69,-.4,alto+2.71,-142,-153,0x838789,'cement')
 for(let j=0;j<=pisos;j++){
  yield
  if(j>0&&j<pisos-4&&nivel<2)continue
  const y=.18+j*h
  for(const t of tris){
   const puntos=t.map(i=>[r[i][0],y,r[i][1]])
   b.face('cement',puntos.map(([x,y,z])=>[x,y-.29,z]),0x787772)
   b.face('cement',puntos.reverse(),losa)
  }
 }
 for(let i=0;i<r.length;i++){
  yield
  const {placa,caja,vidrio,w,cerca}=perfil(b,nivel,r,i)
  const n=Math.max(1,Math.round(w/4.6))
  for(let j=0;j<=pisos;j++){
   if(j%4===0)yield
   const y=.18+j*h
   placa(0,w,y-.29,y,.03,j%3?losa:0x91979a)
   if(j===pisos)break
   if(j<10){
    vidrio(0,w,y,y+h-.29,-.22,n*3)
    placa(0,w,y,y+.73,-.18,0x454e53)
   }else{
    placa(0,w,y+.99,y+1.09,.14,0xde8f2d)
    placa(0,w,y,y+.19,.14,0xd1913b)
    if(cerca)for(let x=.05;x<w;x+=2.2)placa(x,x+.07,y,y+1.1,.15,0xc8791c)
   }
  }
  for(let k=0;k<n;k++){
   const s=k*w/n
   caja(s,s+.39,-.33,alto,.02,-.46,0xa0a09f,'cement')
   if(cerca)for(let j=0;j<3;j++)caja(s+j*.12,s+j*.12+.039,alto,alto+1.27,-.04,-.09,0x754233)
  }
  // Cerramiento de obra y elevador de carga del costado oriental.
  placa(0,w,-.32,2.66,.28,0x3d665e)
  if(cerca)for(let x=0;x<w;x+=2.17)placa(x,x+.092,.18,2.71,.31,aluminio)
  if(i===4){
   for(let x=8;x<11;x+=.71)caja(x,x+.12,.16,alto+1,.89,.3,acero)
   caja(7.56,11.46,30,32.46,1.8,.24,0xd78127)
   placa(7.79,11.18,30.97,32.14,1.83,acero)
  }
 }
 yield* grua(b,nivel)
}
export function obraQuince(T,mats,b,id,nivel,ring,diferir=false){
 if(id===obra)return emitirModelo(estructura(T,b,nivel,ring),diferir)
 if(id===camara)return emitirModelo(sede(T,mats,b,nivel,ring),diferir)
 return false
}
