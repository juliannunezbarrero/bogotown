// Edificios con frente a la Av. NQS (Carrera 30) entre la Calle 92 y la Calle 26.
// Cada uno se levanta sobre su predio catastral y conserva la huella de colisión.
import {volumen} from './frentes85.js'
export const edificiosNqs={
 '-4_4':{447418342:'polo'},
 '-5_4':{1339772662:'primax'},
 '-6_5':{1299677383:'renault'},
 '-6_7':{2052301889:'texaco'},
 '-6_8':{1678033321:'toyota'},
 '-6_9':{732756644:'terpel'},
 '-6_11':{951948706:'ladrillo65'},
 '-6_12':{2216343041:'via30'},
 '-5_14':{2216724021:'suzuki'},
 '-5_15':{2216728163:'yamaha'},
 '-4_19':{2217113103:'celosia53'},
 '-3_21':{2217485825:'igac'},
 '-2_20':{2217838091:'conjunto48'},
 '-2_21':{2217842230:'blanco47'},
 '-1_24':{2218206720:'bch',2218206721:'bchBajo',2218206722:'bchBajo'},
 '-2_25':{2217858563:'contraloria'}
}
export const celdasNqsCentro=Object.keys(edificiosNqs)
export function sustituye(id,sector){return edificiosNqs[sector]?.[id]!==undefined}
const {hypot,max,min,round,ceil,floor,abs,atan2}=Math
const area=p=>p.reduce((s,q,i)=>{const r=p[(i+1)%p.length];return s+q[0]*r[1]-q[1]*r[0]},0)
const eje=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
// v>0 sale del predio, igual que en nizaSuba127.js.
export const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
export function lados(q){
 const r=area(q)>0?q:[...q].reverse()
 return r.map((a,i)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
}
const queDa=(e,[x,z])=>e.dz*x-e.dx*z
// La avenida cambia de rumbo: normal que mira a la calzada desde cada costado.
const este=[.93,-.37],oeste=[-.98,.2],esteNorte=[.99,-.1]

const metal=0x4b545a,negro=0x23282c,marco=0xd9d6cc,vidrio=0x6d8088
function util(b,h,T,n){
 const pos=([x,z],y)=>[x,y-h(x,z),z],piso=q=>h(...q)
 function plano(q,y,c,m='solid',abajo=false){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(r=>new T.Vector2(...r)),[])){
   const t=ijk.map(i=>q[i])
   if((area(t)>0)!==abajo)t.reverse()
   b.face(m,t.map(r=>pos(r,y)),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 // Muros desde bajo el terreno, en paños de 6 m, y cubierta plana.
 function cuerpo(q,y0,y1,c,azotea,m='solid',escala=.4){
  for(const e of lados(q)){
   const N=ceil(e.l/6)
   for(let i=0;i<N;i++){
    const s=e.l*i/N,t=e.l*(i+1)/N,v=[[s,y0],[s,y1],[t,y1],[t,y0]]
    b.face(m,v.map(([u,y])=>pos(p(e,u),y)),c,v.flatMap(([u,y])=>[u*escala,y*escala]))
   }
  }
  plano(q,y1,azotea)
 }
 // Capa de fachada: s recorre el lado, d sale a la calle, y desde la base.
 function capa(e,y0){
  const f=volumen({face:(m,pts,c,uv)=>b.face(m,pts.map(([x,y,z])=>pos([x,z],y0+y)),c,uv)},n,e.a[0],e.a[1],e.dx,e.dz,e.l,0)
  let k=round(abs(e.a[0]*7+e.a[1]*3))
  // v en [-1024,-1023] activa el interior con profundidad del material 'glass'.
  f.hoja=(a,c,y,h,d,tono=vidrio,salas=1)=>{
   const u=(k++%97)*3
   f.placa(a,c,y,h,d,tono+0x050302*(k%4),'glass',[u,-1024,u,-1023,u+salas,-1023,u+salas,-1024])
  }
  f.vitrina=(a,c,y,h,d,ancho=1.7,tono)=>{
   const N=max(1,round((c-a)/ancho))
   f.hoja(a,c,y,h,d,tono,N)
   if(n===2)for(let i=0;i<=N;i++){const s=a+(c-a)*i/N;f.placa(s-.035,s+.035,y,h,d+.03,metal,'steel')}
  }
  f.aviso=(clave,s,y,an,al,d)=>{
   const i=claves.indexOf(clave),t=(i*64+1)/ALTO,u=(i*64+63)/ALTO
   if(i<0)throw Error('Rótulo '+clave)
   f.placa(s-an/2,s+an/2,y,y+al,d,0xffffff,'rotulosNqs',[.998,1-u,.998,1-t,.002,1-t,.002,1-u])
  }
  return f
 }
 return {b,pos,piso,plano,cuerpo,capa}
}

// Rótulos con tipografía del sistema: [fondo, tinta, texto, fuente].
const rotulos={
 toyota:['#f1f2f2','#c8202c','TOYOTA','800 46px Arial'],servicio:['#f1f2f2','#3d4246','Servicio · Repuestos','600 38px Arial'],
 yokomotor:['#f1f2f2','#3d4246','Yokomotor','600 38px Arial'],renault:['#1a1b1c','#f6d32b','RENAULT','700 44px Arial'],
 suzuki:['#f4f5f5','#1f3f8f','SUZUKI','900 46px Arial'],yamaha:['#c5202a','#ffffff','YAMAHA','900 46px Arial'],
 terpel:['#d8232a','#ffffff','terpel','italic 800 48px Arial'],texaco:['#1c1d1f','#ffffff','TEXACO','900 46px Arial'],
 primax:['#f26a21','#ffffff','PRIMAX','italic 900 46px Arial'],igac:['#e7e4db','#23508a','INSTITUTO GEOGRÁFICO AGUSTÍN CODAZZI','700 34px Arial']
}
const claves=Object.keys(rotulos),ALTO=1024
export const rotulosNqs=claves
function atlas(T,mats){
 if(!mats||mats.rotulosNqs||typeof document==='undefined')return
 const lienzo=document.createElement('canvas')
 lienzo.width=1024;lienzo.height=ALTO
 const g=lienzo.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 claves.forEach((c,i)=>{
  const [fondo,tinta,texto,fuente]=rotulos[c]
  g.fillStyle=fondo;g.fillRect(0,i*64,1024,64)
  g.font=fuente;g.fillStyle=tinta
  g.save();g.translate(512,i*64+34);g.scale(min(2.4,960/g.measureText(texto).width),1);g.fillText(texto,0,0);g.restore()
 })
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulosNqs=new T.MeshPhongMaterial({map,alphaTest:.43,specular:0x121416,emissive:0x0b0c0c})
}

// Hileras de ventanas en todos los lados. A lo lejos, una cinta de vidrio por piso.
function* ventanas(k,q,y,n,{pisos,alto,desde=0,paso=3.1,ancho=1.7,h=1.45,antepecho=.95,tono=marco,losa,salvo}){
 for(const e of lados(q)){
  if(e.l<2.1||salvo?.(e))continue
  const f=k.capa(e,y),N=max(1,floor((e.l-.5)/paso)),m=e.l/N,w=min(ancho,m-.5)
  for(let i=0;i<pisos;i++){
   const a=desde+i*alto+antepecho
   if(losa!==undefined&&n)f.placa(0,e.l,desde+i*alto-.14,desde+i*alto+.14,.05,losa)
   if(!n){f.hoja(.5,e.l-.5,a,a+h,.05,vidrio,N);continue}
   for(let j=0;j<N;j++){
    const s=(j+.5)*m
    f.placa(s-w/2-.09,s+w/2+.09,a-.09,a+h+.09,.04,tono)
    f.hoja(s-w/2,s+w/2,a,a+h,.07)
    if(n===2){
     f.placa(s-.03,s+.03,a,a+h,.09,metal,'steel')
     f.caja(s-w/2-.14,s+w/2+.14,a-.17,a-.08,.18,0,tono)
    }
   }
  }
  yield
 }
}
// Cinta corrida de ventanas con montantes: oficinas.
function* cintas(k,q,y,n,{pisos,alto,desde=0,antepecho=1,h=1.5,margen=.5,tono,salvo}){
 for(const e of lados(q)){
  if(e.l<3||salvo?.(e))continue
  const f=k.capa(e,y)
  for(let i=0;i<pisos;i++){
   const a=desde+i*alto+antepecho
   f.vitrina(margen,e.l-margen,a,a+h,.06,1.8,tono)
   if(n)f.caja(margen-.1,e.l-margen+.1,a-.16,a,.2,0,0xc9c4b7)
  }
  yield
 }
}
const remate=(k,q,y,c,n,alto=.9)=>{for(const e of lados(q))if(e.l>.5){const f=k.capa(e,y);f.caja(-.05,e.l+.05,-.25,alto,.1,-.18,c)}}
const frente=(q,dir)=>lados(q).filter(e=>queDa(e,dir)>.75).sort((a,b)=>b.l-a.l)[0]
const ladrillo=0xc98a6c,ladrilloClaro=0xc9c4b4

// Conjunto Polo Club: bloques escalonados de cinco niveles en ladrillo.
function* polo(k,q,n,y){
 k.cuerpo(q,y-.5,y+13.4,ladrillo,0x9b978e,'brick',.32);yield
 yield* ventanas(k,q,y,n,{pisos:5,alto:2.6,paso:2.9,ancho:1.6,h:1.3,losa:0xd6d0c2})
 remate(k,q,y+13.4,0xd6d0c2,n,.6)
}
// Concesionario Toyota Yokomotor (Calle 72): vitrina, friso blanco y dos cintas bajo alero.
function* toyota(k,q,n,y){
 const top=17
 k.cuerpo(q,y-.5,y+top,0x93a2a6,0x8d8a82,'brick',.3);yield
 const principal=frente(q,oeste)
 for(const e of lados(q)){
  if(e.l<3)continue
  const f=k.capa(e,y),w=e.l,calle=queDa(e,oeste)>-.3
  if(calle){
   f.caja(0,w,-.4,.35,.12,-.02,0x77736a)
   f.vitrina(.25,w-.25,.35,4.7,.1,1.9)
   f.caja(-.1,w+.1,4.7,5.25,.9,-.02,0xe3e4e3)
   f.caja(-.05,w+.05,5.25,7.9,.3,-.02,0xeeefee)
   if(n===2)for(let s=2.4;s<w;s+=2.4)f.placa(s-.012,s+.012,5.25,7.9,.31,0xc4c6c6)
  }
  for(const a of [9.1,14.2]){
   f.caja(-.05,w+.05,a-.45,a-.12,.55,-.02,0xa39d8f)
   f.vitrina(.7,w-.7,a,a+1.35,.06,1.35,0x46545b)
   f.caja(-.05,w+.05,a+1.35,a+1.75,.75,-.02,0xa39d8f)
  }
  yield
 }
 if(principal){
  const f=k.capa(principal,y),w=principal.l
  f.aviso('toyota',w*.76,5.85,min(6,w*.36),1.5,.33)
  f.aviso('servicio',w*.42,6.1,w*.26,.85,.33)
  f.aviso('yokomotor',w*.14,6.1,w*.2,.8,.33)
  // Pórtico rojo de acceso.
  const s=w*.12
  for(const t of [s-1.5,s+1.5])f.caja(t-.28,t+.28,.2,4.6,.75,0,0xc8202c)
  f.caja(s-1.78,s+1.78,3.5,4.6,.75,0,0xf1f2f2);f.aviso('toyota',s,3.75,2.6,.6,.77)
  f.acceso(s,2.2,2.9,.14)
 }
 remate(k,q,y+top,0xa39d8f,n,.5)
}
// Salas de venta de uno o dos pisos: vitrina, friso de marca y paños lisos.
const marcas={
 renault:{alto:6.4,muro:0xe4e4e0,friso:0x1a1b1c,dir:este,an:6},
 suzuki:{alto:7.4,muro:0xe9eaea,friso:0xf4f5f5,dir:oeste,an:6.4,filo:0x1f3f8f},
 yamaha:{alto:7.4,muro:0xdedfde,friso:0xc5202a,dir:oeste,an:6.4,filo:0x222426}
}
function* sala(k,q,n,y,clave){
 const {alto,muro,friso,dir,an,filo}=marcas[clave]
 k.cuerpo(q,y-.5,y+alto,muro,0xa9aca9);yield
 for(const e of lados(q)){
  if(e.l<4||queDa(e,dir)<.3)continue
  const f=k.capa(e,y),w=e.l,hv=min(4,alto-2.4)
  f.caja(0,w,-.4,.3,.1,-.02,0x6f7070)
  f.vitrina(.4,w-.4,.3,hv,.08,1.9)
  for(const s of [.15,w-.15])f.caja(s-.2,s+.2,0,alto,.32,-.02,friso)
  f.caja(-.05,w+.05,hv,hv+1.7,.6,-.02,friso)
  if(filo)f.placa(-.05,w+.05,hv,hv+.14,.61,filo)
  const ancho=min(an,w-1.2);f.aviso(clave,w/2,hv+.35,ancho,min(1.05,ancho/4),.62)
  if(n)f.acceso(w*.3,2.2,2.7,.12)
  yield
 }
 remate(k,q,y+alto,friso,n,.35)
}
// Edificio Via 30 (Calle 65): dos cuerpos en ladrillo claro y rojo, balcones a la avenida.
function* via30(k,q,n,y){
 const pisos=9,alto=2.75,base=3.2,top=base+pisos*alto-alto
 k.cuerpo(q,y-.5,y+top,ladrilloClaro,0x9b978e,'brick',.32);yield
 const avenida=e=>queDa(e,esteNorte)>.8&&e.l>3
 for(const e of lados(q)){
  const f=k.capa(e,y),w=e.l
  if(w>1)f.caja(0,w,-.4,base,.06,-.02,0x34373a)
  if(!avenida(e))continue
  f.placa(.3,w-.3,base,top,.05,0x7b4336)
  for(let i=0;i<pisos-1;i++){
   const a=base+i*alto
   f.vitrina(.7,w-.7,a+.12,a+2.3,.08,1.5)
   f.caja(.1,w-.1,a-.12,a+.1,1.25,0,0xb9ac98)
   if(n)for(const h of n===2?[.35,.6,.85,1.08]:[.6,1.08])f.placa(.1,w-.1,a+h,a+h+.045,1.23,metal,'steel')
  }
  yield
 }
 yield* ventanas(k,q,y,n,{pisos:pisos-1,alto,desde:base,paso:3,ancho:1.5,h:1.35,salvo:avenida})
 remate(k,q,y+top,0xbfa78c,n)
}
// Vecino de cinco pisos: ladrillo a la vista y ventanas de aluminio oscuro.
function* ladrillo65(k,q,n,y){
 k.cuerpo(q,y-.5,y+14.4,ladrillo,0x9b978e,'brick',.32);yield
 yield* ventanas(k,q,y,n,{pisos:5,alto:2.8,paso:2.5,ancho:1.55,h:1.2,tono:0x4a4a48})
 remate(k,q,y+14.4,0xa9674e,n,.5)
}
// Av. Calle 53: zócalo oscuro, cubo de celosía negra sobre lámina verde y alas blancas con rasgos.
const cubo53=[[-888.2,4769.5],[-937.2,4784.6],[-926.2,4820.2],[-877.2,4805]]
function* celosia53(k,q,n,y){
 k.cuerpo(q,y-.5,y+13.5,0xd3d4d1,0xc9cac6);yield
 for(const e of lados(q)){
  if(e.l<6)continue
  const f=k.capa(e,y),w=e.l
  f.caja(-.02,w+.02,-.4,1.1,.08,-.02,0x55585a)
  for(const a of [2.2,5.6,9]){
   f.vitrina(w*.1,w*.62,a,a+.75,.05,2.2,0x2f383d)
   if(n)f.caja(w*.1-.1,w*.62+.1,a+.75,a+.9,.16,0,0xb9bab6)
  }
  yield
 }
 remate(k,q,y+13.5,0xc3c4c0,n,.6)
 const alto=21.5
 k.cuerpo(cubo53,y-.5,y+alto,0x3b3f41,0xb7b8b3);yield
 for(const e of lados(cubo53)){
  const f=k.capa(e,y),w=e.l
  // Zócalo en paneles.
  f.caja(-.3,w+.3,-.4,6,.35,-.02,0x303336)
  if(n)for(let s=3;s<w;s+=3)f.placa(s-.015,s+.015,0,6,.36,0x1f2123)
  f.placa(.1,w-.1,6.1,alto-.4,.4,0x8f9a35)
  if(n)for(let s=0;s<=w+.01;s+=w/round(w/4))f.caja(s-.06,s+.06,6,alto,.72,.4,0x2a2d2f)
  // Lamas horizontales: más separadas abajo, donde se ve la lámina verde.
  const paso=n===2?.42:n?.84:2.2
  for(let a=7.9;a<alto-.2;a+=paso)f.placa(-.05,w+.05,a,a+paso*(a<9.5?.45:.68),.7,0x26292b)
  f.caja(-.3,w+.3,alto-.25,alto+.35,.78,-.1,0x303336)
  yield
 }
}
// Instituto Geográfico Agustín Codazzi: laboratorios bajos y bloque alto paralelo a la avenida.
export const bloqueIgac=[[-747.5,5111],[-711.5,5203],[-728.5,5210],[-764.5,5118]]
function* igac(k,q,n,y){
 k.cuerpo(q,y-.5,y+7.6,0xd6d0c1,0xc6c5bd);yield
 yield* cintas(k,q,y,n,{pisos:2,alto:3.6,antepecho:1.1,h:1.4,salvo:e=>e.l<6})
 remate(k,q,y+7.6,0xb8b1a0,n,.5)
 const top=27
 k.cuerpo(bloqueIgac,y+7,y+top,ladrillo,0xaaa79e,'brick',.32);yield
 for(const e of lados(bloqueIgac)){
  const f=k.capa(e,y),w=e.l
  if(w<30)continue
  // Pisos corridos entre losas blancas; los extremos quedan en ladrillo.
  for(let i=0;i<5;i++){
   const a=8.6+i*3.6
   f.caja(3,w-3,a-.5,a+.45,.35,-.02,0xe0dccf)
   f.vitrina(3,w-3,a+.45,a+2.75,.08,2.1)
   yield
  }
  f.caja(3,w-3,26.1,26.8,.35,-.02,0xe0dccf)
 }
 remate(k,bloqueIgac,y+top,0xa9674e,n,.6)
 // Torre de escaleras acristalada con remate de ladrillo.
 const largo=eje(bloqueIgac[0],bloqueIgac[1]),ancho=17
 const torre=[p(largo,36,1.8),p(largo,45,1.8),p(largo,45,-ancho+6),p(largo,36,-ancho+6)]
 const lado=queDa(largo,este)>0?1:-1
 const t=lado>0?torre:[p(largo,36,-1.8),p(largo,45,-1.8),p(largo,45,ancho-6),p(largo,36,ancho-6)]
 k.cuerpo(t,y-.5,y+31.5,ladrillo,0x9b978e,'brick',.32)
 for(const e of lados(t)){
  const f=k.capa(e,y)
  f.vitrina(.6,e.l-.6,e.l>9.5?27.8:3,28.6,.08,1.5)
  if(n)for(let a=6;a<28;a+=3.6)if(e.l<9.5)f.caja(.5,e.l-.5,a-.12,a+.12,.16,0,0xc9c4b7)
 }
 remate(k,t,y+31.5,0xa9674e,n,.5)
 const e=lados(t).filter(e=>queDa(e,este)>.7)[0]
 if(e)k.capa(e,y).aviso('igac',e.l/2,29.2,8,.8,.12)
}
// Conjunto residencial de la Calle 48: ocho pisos de ladrillo claro con ranuras oscuras.
function* conjunto48(k,q,n,y){
 const pisos=8,alto=2.8,top=pisos*alto+.6
 k.cuerpo(q,y-.5,y+top,ladrilloClaro,0x9b978e,'brick',.32);yield
 for(const e of lados(q)){
  if(e.l<14)continue
  const f=k.capa(e,y),N=round(e.l/13)
  for(let j=1;j<N+1;j++){
   const s=e.l*(j-.5)/N
   f.placa(s-.75,s+.75,.3,top-.2,.05,0x4d3a32)
   if(n)for(let i=0;i<pisos;i++)f.hoja(s-.55,s+.55,i*alto+1.1,i*alto+2,.08)
  }
 }
 yield* ventanas(k,q,y,n,{pisos,alto,paso:3.25,ancho:1.9,h:1.4,tono:0xb9b3a5})
 remate(k,q,y+top,0xb58c6c,n)
}
// Edificio blanco de siete pisos en la Calle 47.
function* blanco47(k,q,n,y){
 k.cuerpo(q,y-.5,y+21,0xe2e3e0,0xb3b3ae);yield
 for(const e of lados(q)){
  const f=k.capa(e,y),w=e.l
  f.vitrina(.4,w-.4,.3,2.9,.08,1.8)
  f.caja(-.05,w+.05,2.9,3.5,.7,-.02,0x3f5f8f)
 }
 yield* cintas(k,q,y,n,{pisos:6,alto:2.9,desde:3.5,antepecho:.95,h:1.35,margen:.9,tono:0x4b5a63})
 remate(k,q,y+21,0xcfd1ce,n)
}
// Torres del BCH: la de dieciséis pisos con balcones de antepecho en ladrillo y las bajas de seis.
function* torreBch(k,q,n,y,pisos){
 const alto=2.75,top=pisos*alto+1
 k.cuerpo(q,y-.5,y+top,ladrillo,0x9b8f84,'brick',.32);yield
 const balcon=e=>pisos>10&&e.l>5.5
 for(const e of lados(q)){
  if(!balcon(e))continue
  const f=k.capa(e,y),w=e.l
  for(let i=0;i<pisos;i++){
   const a=i*alto+.5
   f.vitrina(.4,w-.4,a+1,a+2.35,.06,1.6,0x4b565b)
   if(i&&n)f.caja(.15,w-.15,a-.1,a+.85,.85,-.02,ladrillo,'brick')
  }
  yield
 }
 yield* ventanas(k,q,y,n,{pisos,alto,desde:.5,paso:3,ancho:1.6,h:1.2,tono:0x5a4238,salvo:balcon})
 remate(k,q,y+top,0xa9674e,n)
}
// Contraloría de Bogotá: torre de ladrillo de diecisiete pisos con cintas horizontales.
function* contraloria(k,q,n,y){
 const pisos=17,alto=3.05,top=pisos*alto+2.4
 k.cuerpo(q,y-.5,y+top,0xc4805f,0x9b8f84,'brick',.32);yield
 yield* cintas(k,q,y,n,{pisos,alto,desde:1,antepecho:1.05,h:1.2,margen:1.4,tono:0x3f4b50,salvo:e=>e.l<7})
 remate(k,q,y+top,0xa9674e,n,1.1)
}
const modelos={polo,toyota,via30,ladrillo65,celosia53,igac,conjunto48,blanco47,contraloria,
 bch:(k,q,n,y)=>torreBch(k,q,n,y,16),bchBajo:(k,q,n,y)=>torreBch(k,q,n,y,6)}

// ---------------------------------------------------------------------------
// Estaciones de servicio: marquesina sobre columnas, islas y surtidores. El predio
// queda abierto (pasarPorPatio en sedes.js) y chocan sólo columnas y surtidores.
const servicio={terpel:[0xd8232a,0xf3c623],texaco:[0x1c1d1f,0xd8232a],primax:[0xf26a21,0x2b3a8c]}
export function plantaServicio(q){
 const l=lados(q).sort((a,b)=>b.l-a.l)[0]
 let a=Infinity,b=-Infinity,c=Infinity,d=-Infinity
 for(const [x,z] of q){
  const u=(x-l.a[0])*l.dx+(z-l.a[1])*l.dz,v=(x-l.a[0])*l.dz-(z-l.a[1])*l.dx
  a=min(a,u);b=max(b,u);c=min(c,v);d=max(d,v)
 }
 const e=eje(p(l,a,d),p(l,b,d)),W=d-c,N=max(2,round(e.l/7))
 const columnas=Array.from({length:N},(_,i)=>p(e,e.l*(i+.5)/N,-W/2))
 const surtidores=Array.from({length:N-1},(_,i)=>p(e,e.l*(i+1)/N,-W/2))
 return {e,W,columnas,surtidores,giro:atan2(e.dz,e.dx),anillo:[p(e,0),p(e,e.l),p(e,e.l,-W),p(e,0,-W)]}
}
function* marquesina(k,q,n,clave){
 const [c,filo]=servicio[clave],{e,W,columnas,surtidores,giro,anillo}=plantaServicio(q)
 const y=k.piso(p(e,e.l/2,-W/2)),b=k.b
 k.plano(anillo,y+5.6,0xd8d9d6);k.plano(anillo,y+4.75,0xeceded,'solid',true)
 for(const l of lados(anillo)){
  const f=k.capa(l,y)
  f.placa(0,l.l,4.75,5.65,0,c);f.placa(0,l.l,4.75,4.9,.02,filo)
  f.aviso(clave,l.l/2,4.98,min(3.6,l.l*.55),.6,.03)
 }
 const caja=(m,color,[x,z],y0,w,h,d)=>b.box(m,color,x,y0+h/2,z,w,h,d,giro)
 for(const q of columnas){caja('solid',0xe3e4e2,q,0,.42,4.8,.42);caja('cement',0xb7b4aa,q,.1,2.2,.16,1.1)}
 for(const q of surtidores){
  caja('cement',0xb7b4aa,q,.1,2.6,.16,1.1)
  caja('solid',c,q,.26,.9,1.75,.5)
  if(n)for(const z of [-1,1]){
   const s=[q[0]-Math.sin(giro)*z*.26,q[1]+Math.cos(giro)*z*.26]
   caja('solid',0x20262a,s,1.25,.6,.42,.03);caja('solid',0xeceded,s,.55,.7,.5,.03)
  }
 }
 yield
}
const abiertas=new Map()
export function arboladoOnce(id,d){
 const propios=edificiosNqs[id]
 if(!propios)return
 for(const [pid,,,q] of d[1])if(servicio[propios[pid]])abiertas.set(id,plantaServicio(q))
}
export function murosInstitucionales(id,rect){
 const s=abiertas.get(id)
 if(!s)return
 for(const q of s.columnas)rect(...q,.42,.42,s.giro)
 for(const q of s.surtidores)rect(...q,.9,.5,s.giro)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const propios=edificiosNqs[t.id]
 if(!propios)return
 atlas(T,mats)
 const k=util(b,altura,T,n)
 for(const [id,,,q] of d[1]){
  const clave=propios[id]
  if(!clave)continue
  if(servicio[clave]){yield* marquesina(k,q,n,clave);continue}
  const y=min(...q.map(k.piso))
  if(marcas[clave])yield* sala(k,q,n,y,clave)
  else yield* modelos[clave](k,q,n,y)
  yield
 }
}
