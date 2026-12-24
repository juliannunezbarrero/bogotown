// Detalle de las fachadas corrientes del Centro Internacional: lo que separa
// una casa republicana de un bloque de los sesenta o de una torre de ladrillo.
// Las piezas van sobre los ejes entre vanos y sobre los entrepisos, que
// siempre son muro: no tapan las ventanas que dibuja el sombreador. Es una
// lectura por tipología, no un levantamiento predio por predio.
import {rasgosChapinero} from './fichasChapinero.js'
const {min,max,floor,round,PI}=Math
const luz=c=>{const v=parseInt(c.slice(1),16);return (.3*(v>>16)+.59*(v>>8&255)+.11*(v&255))/255}

// Estilo estable por predio: republicana, moderna o ladrillo a la vista.
export function estiloFachada(f,r){
 const [,tipo,pisos,uso,,,,,,,piel]=f
 if(!['casa','bloque','torre'].includes(tipo)||piel!==''&&piel!=='ladrillo')return ''
 if(pisos>9)return piel==='ladrillo'?'pilares':uso<=1?'losas':''
 if(piel==='ladrillo')return 'ladrillo'
 return pisos<=3&&uso!==2&&uso!==6&&r<.55?'republicana':'moderna'
}

// e: lado; s: sello; nb y ancho: vanos; y0: primer entrepiso; yTop: coronación.
export function vestirFachada(k,e,s,o){
 const {estilo,nb,ancho,y0,yTop,color,piso,r,tono}=o,{n}=k,{L}=e
 if(!estilo||L<2.5)return
 const claro=luz(color)>.72?tono(color,.86):'#e6e0d1',alto=yTop-y0
 const plantas=[]
 for(let y=s.base+s.pb;y<yTop-1;y+=s.paso)if(y>=y0-.01)plantas.push(y)
 if(estilo==='pilares'){
  // Machones de ladrillo de toda la altura; se ven también de media distancia.
  const cada=r<.5?2:3,c=tono(color,.93)
  for(let j=0;j<=nb;j+=cada){
   const u=min(L-.24,max(.24,j*ancho))
   e.caja(u-.24,u+.24,y0,alto,.26,'solid',c,tono(color,.72),n===2)
  }
  e.caja(-.05,L+.05,yTop-.42,.42,.36,'solid',tono(color,1.08),tono(color,.8),true,n===2)
  if(n===2)e.caja(0,L,y0-.12,.3,.32,'solid','#cfc7b6','#a9a192',true,true)
  return
 }
 if(estilo==='losas'){
  // Cantos de losa a la vista y paño lateral lleno.
  for(const [q,y] of plantas.entries())if(n===2||q%2===0)e.caja(0,L,y-.14,.2,.2,'cement',claro,tono(claro,.8),n===2)
  if(n===2)e.caja(-.05,L+.05,yTop-.3,.3,.42,'cement',claro,tono(claro,.8),true,true)
  return
 }
 if(n<2)return
 if(estilo==='republicana'){
  const tope=yTop-.62
  for(let j=0;j<=nb;j+=nb>5?2:1){
   const u=min(L-.17,max(.17,j*ancho))
   e.caja(u-.15,u+.15,y0,tope-y0,.08,'solid',claro,tono(claro,.78),false)
   e.caja(u-.21,u+.21,tope-.2,.2,.13,'solid',claro,tono(claro,.78))
  }
  for(const y of plantas)e.caja(0,L,y-.1,.16,.12,'solid',claro,tono(claro,.8))
  // Cornisa sobre dentículos.
  e.caja(-.06,L+.06,tope,.16,.16,'solid',claro,tono(claro,.8),false)
  e.caja(-.12,L+.12,tope+.32,.16,.38,'solid',claro,tono(claro,.8),true,true)
  const paso=max(.42,L/40)
  for(let u=.1;u<L-.2;u+=paso)e.caja(u,u+.18,tope+.16,.16,.28,'solid',claro,tono(claro,.7),false)
  return
 }
 if(estilo==='ladrillo'){
  // Hilada parada en cada entrepiso y machones en los extremos.
  const fuerte=tono(color,.78)
  for(const y of plantas){
   e.caja(0,L,y-.13,.24,.05,'solid',fuerte,fuerte)
   for(let u=.4;u<L&&L<34;u+=.8)e.franja(u,u+.03,y-.13,.24,'solid',tono(color,.55),.055)
  }
  for(const u of [.2,L-.2])e.caja(u-.2,u+.2,y0,alto-.1,.14,'solid',tono(color,.94),tono(color,.7))
  e.caja(-.04,L+.04,yTop-.02,.12,.2,'cement','#c9c3b5','#a49e91',true,true)
  return
 }
 // Moderna: aleros delgados y un paño lateral de otro material.
 for(const y of plantas)e.caja(0,L,y-.08,.13,.28,'cement',claro,tono(claro,.78),true,true)
 const lado=r*7%1<.5,w=min(.7,L*.09),c=r*13%1<.5?'#8d4f38':tono(color,.62)
 e.caja(lado?0:L-w,lado?w:L,y0,alto,.34,'solid',c,tono(c,.75))
 e.caja(-.05,L+.05,yTop-.1,.14,.36,'cement',claro,tono(claro,.78),true,true)
}

// Instalaciones a la vista: bajante, contadores junto a la puerta y equipos
// de aire en los pisos altos. suelo(u) da la cota del andén.
export function instalaciones(k,e,s,{y0,yTop,r,suelo,inicio,ancho,uso,color,tono,muro}){
 if(k.n<2||e.L<4)return
 const u=r<.5?.12:e.L-.22,pie=suelo(u)
 const tubo=tono(color,.84)
 e.caja(u,u+.08,pie+.1,yTop-pie-.5,.13,'steel',tubo,tono(tubo,.7),false)
 for(let y=pie+2.2;y<yTop-1;y+=2.9)e.caja(u-.03,u+.13,y,.05,.15,'steel','#77756e',undefined,false)
 // Donde hay vitrina no queda muro para los contadores.
 if(inicio>=0&&muro){
  // Sobre el machón entre dos vanos, para no tapar la ventana.
  const c=(inicio+1)*ancho-.2
  if(c+.95<e.L){
   const b=suelo(c+.4)
   e.caja(c,c+.42,b+.75,.5,.17,'solid','#c9c4b2','#98937f')
   e.caja(c+.03,c+.37,b+1.4,.4,.14,'steel','#8d9290','#5f6462')
  }
 }
 if(uso===2||uso===3)for(let q=0,y=y0+s.paso*.12;y<yTop-1.2;q++,y+=s.paso){
  if((r*(q+3)*17)%1>.2)continue
  const v=.5+((r*(q+5)*29)%1)*(e.L-1.9)
  e.caja(v,v+.85,y,.6,.42,'solid','#dcdad2','#aaa89f',true,true)
  e.franja(v+.08,v+.56,y+.07,.46,'steel','#5d6262',.43)
 }
}

// Azotea habitada: lavadero de zinc, equipos, claraboya y antenas.
export function azotea(k,p,y,{pisos,uso,or,dentro,azar}){
 if(k.n<2)return
 const cabe=(x,z,a,b)=>[[-a,-b],[a,-b],[a,b],[-a,b]].every(([i,j])=>dentro(p,x+i,z+j))
 const bloque=(x,z,a,b,h,m,c,techo=c)=>{
  const q=[[x-a,z-b],[x+a,z-b],[x+a,z+b],[x-a,z+b]]
  for(let i=0;i<4;i++){const e=k.borde(q[i],q[(i+1)%4]);e.franja(0,e.L,y,h,m,c)}
  k.piso(q,y+h,m,techo)
 }
 const puesto=(i,a,b)=>{
  for(let t=0;t<4;t++){
   const x=or[0]+(azar(i,t)-.5)*15,z=or[1]+(azar(i+20,t)-.5)*15
   if(Math.hypot(x-or[0],z-or[1])>3.6&&cabe(x,z,a+.4,b+.4))return [x,z]
  }
 }
 if(uso===2||uso===3||pisos>9)for(let i=0;i<(pisos>9?4:2);i++){
  const q=puesto(100+i,.75,.5)
  if(q){bloque(...q,.75,.5,1.05,'solid','#b9bab4','#8c8e89');k.piso([[q[0]-.4,q[1]-.4],[q[0]+.4,q[1]-.4],[q[0]+.4,q[1]+.4],[q[0]-.4,q[1]+.4]],y+1.07,'solid','#3b4041')}
 }
 else if(pisos<=5){
  const q=puesto(130,1.4,1.1)
  if(q)bloque(...q,1.4,1.1,2.1,'solid','#c4b8a4','#8b9290')
 }
 const c=puesto(150,.7,.7)
 if(c&&azar(160,0)<.5)bloque(...c,.7,.7,.4,'glass','#5b6c74')
 const a=puesto(170,.2,.2)
 if(a){
  const e=k.borde([a[0]-.5,a[1]],[a[0]+.5,a[1]])
  e.franja(.48,.52,y,2.4,'steel','#6f7472')
  for(const [h,w] of [[2.35,.34],[2.1,.42],[1.85,.5]])e.franja(.5-w,.5+w,y+h,.03,'steel','#8a8f8d',.01)
 }
}

// ---------------------------------------------------------------------------
// Rasgos vistos en fotos de calle (2024 y 2025), predio por predio, según las
// descripciones de source/cotejo_centro/consolidado.json. Cada ficha es una
// lista de letra + color:
//  h vivienda en planta baja (ventanas y puerta, no vitrina)
//  V marco de ventana (r recto, a arco, o redondo; @q solo en la planta q)
//  R rejas en planta baja   k balcones de hierro   K balcón corrido
//  I balcones de losa       L antepechos corridos  X miradores en zigzag
//  C cornisa   D cornisa con dentículos   W balaustrada   F frontón curvo
//  S franja de remate   J franja sobre la planta baja   B franja por planta
//  P pilastras   Q pilastras de planta baja   N parteluces   H ladrillo dentado
//  Z panel ciego sobre las vitrinas   m mural de color en toda la fachada
//  A alero con canes   G mansarda   T baranda de azotea   U toldo   E enredadera
const fichasVistas=`
2220103190 S222
2220103193 S222
2220103195 Ibdb8ae
2220103197 Vrf2f0ea
2220107265 Jb03a2e
2220107266 h Vre8dcb8 Vae8dcb8@2 De8dcb8 R2a2a2a
2220107267 Fe6dcc6 Ce6dcc6
2220111361 Id9c89a
2220115456 L8d8c88
2220115457 La85b40
2220115459 Cf2efe6
2220115463 Xa8523a
2220115464 Xa8523a
2220115467 Lc9bfa8 R333
2220115468 Le8e6df
2220115469 Ua33a2c
2220115472 R2b2b2b
2220115474 A5a3020
2220115475 h Rf0eee6
2220115476 h R555
2220115484 Vo3c8c50
2220115485 k2b2b2b
2220115489 G3a3d42
2220115490 Cb03428 Vr3566a8
2220119587 Le9dfc4
2220119588 Vaf4f1e8@1 Df4f1e8 Pf4f1e8
2220119589 K20292b Ddfeae5 Vrdfeae5
2220119590 h R2b2b2b k2b2b2b
2220119591 Sb8322c
2220119595 Icfc8ba
2220119597 h Vrf0e2d4 Cf0e2d4 R222
2220119598 Hb0573c
2220119631 K4a2c1c Vr4a2c1c A4a2c1c
2220119632 h R333 A5a3020
2220119633 Qa8503a
2220353078 Lb5b4b0 T3a3d40
2220353080 Nd8ccb4
2220353081 X9a9a96
2220353084 T9fb4bc
2220353085 Ib9b6ae
2220353086 Jb8322c
2220353096 h R333 Sf2efe4
2220353097 h Vrf2f0ea
2220353111 La8533a
2220353112 La8533a
2220353113 Nd8ccb4
2220353114 h Vrb0362c
2220353124 K6b4a30
2220357123 La9573d T2b2b2b
2220357125 Vrb0362c
2220357126 h Rf2f0ea
2220357127 h Vr2347a8 A5a3020
2220357130 Le9e9e5
2220357131 h Vr2f62b0
2220357132 h R333
2220357133 h Vr9cc4e0 R333 A5a3020
2220357135 Le6e5e0
2220357136 Vr5b3a28
2220357137 h Vra5302a R333
2220357138 h Vr8f2f28 A6b2f26
2220357140 Pa44a34 Ba44a34
2220357142 k2b2b2b
2220357146 h Vrb0362c
2220357147 h Vrf2f0ea R333
2220357149 h Vr6b3a8c S6b3a8c A5a3020
2220357150 h J2f62b0 Vre8b92e
2220357151 La8533a
2220357153 h Vrd09a2c A5a3020
2220357154 h E R5a3a24
2220357155 h E R5a3a24
2220357158 Ib5633f
2220357159 h Vre0b02c Rf2f0ea A6b4a30
2220357160 h Vra5302a R222 A5a3020
2220357162 h A5a3020
2220361224 Le2d8c0
2220361226 Lb9b8b3
2220361231 If0eee8
2220361235 Ba2533a
2220361236 Ia2533a
2220361237 Lcfc3ab
2220361239 H9a4a35 T3a3d40
2220361240 Qb7aea0 Lc4c3be
2220361250 J9a9a96
2220361252 A8f8c86
2220361253 K5b2c2a Vr3c7a52 Ce8dcc0
2220365314 Le9e6dd U7a2430
2220365316 Ld2a03c
2220365317 h Vrf4f1e8 Pf4f1e8 Df4f1e8 R3c7a52
2220365318 Ib98a34 Bb98a34
2220365321 Xe6e4dc
2220365322 Leceae4
2220365323 L8a3a2c
2220369414 I2f62b0
2220369415 h R333
2220369459 Ld8ccb0
2220369460 B3c8c50
2220369461 Vrd9702c
2220369462 Lcfcec8
2220369500 Hb0573c
2220369501 Vr55585a Va55585a@1 D55585a
2220369504 I*
200421439 h Vrf2f0ea Df2f0ea R222
2102580995 h S2f62b0 R2f62b0
427031495 Ib9b6ae
438848383 h Vre39aa6 R2f62b0 A5a3020
466454957 S2f62b0
483680659 h Vra5302a R333 A5a3020
603724748 k2b2b2b Ub0302a
702287906 T2b2b2b Ub0302a
820172945 S2350b8
200530943 Vr26406f T9fb4bc
2016654208 h E
2032492370 h Fa5302a Vab0362c
2050515976 h Vrf2f0ea
2110081848 h R333
2126715386 h R333 A5a3020
21725508 h Rf2f0ea
34738174 Sf2f0ea
349503868 h Rf2f0ea k7a4a30
383702708 h Vrb0362c R333
49479595 h Pe3b23c De3b23c R222
59029481 h Vad09a2c A5a3020
615171946 Sf2f0ea k3a3d40
68784700 h Va8f2f28 A5a3020
713093314 h Vab0362c Ab0362c
756315230 h H8f4030 R333
866595939 h R333
897762249 Vr2f5a3c D2f5a3c
141942365 Icfc8ba
176010843 h A5a3020
2042465358 Vrb0362c Jb0362c
2091447515 h Rf2f0ea A5a3020
262668199 R222
267428169 Vaf2efe6@1 k222222 Cb0362c
304438120 Hb0573c T2b2b2b
330918836 h Vre59a82 A5a3020
339337088 h R333
852275050 h Rf0eee8
859087290 Vr5a3a24@1
895479277 If0eee8
2220606983 h Vra5302a A5a3020
2220606984 k222222 De9e2c8 We9e2c8 U2f6b45
`
const hex=c=>'#'+(c.length===3?[...c].map(x=>x+x).join(''):c)
const vistas=new Map((fichasVistas+rasgosChapinero.trim()).trim().split('\n').map(l=>{
 const [id,...t]=l.split(' ')
 return [+id,t.map(q=>{
  const m=/^([a-zA-Z])([rao](?=[0-9a-f]{3,6}(?:@|$)))?([0-9a-f]*|\*)(?:@(\d))?$/.exec(q)
  return {t:m[1],forma:m[1]==='V'?m[2]:'',c:m[3]==='*'?'*':m[3]?hex(m[1]==='V'?m[3]:(m[2]??'')+m[3]):'',q:m[4]===undefined?-1:+m[4]}
 })]
}))
export const rasgos=id=>vistas.get(id)
export const esVivienda=id=>vistas.get(id)?.some(r=>r.t==='h')??false

// Hueco que dibuja el sombreador urbano en un frente (edificios.js): margen
// lateral, base y tope en fracción del vano y de la planta.
export function hueco(tipo,serie,bahia,q,torre,garaje){
 const mod=(v,n)=>(v%n+n)%n
 const uso=tipo>>2,acabado=tipo%4,vivienda=uso<2||uso===5
 if(q===0&&(bahia===0||uso===2||uso===3||garaje&&bahia===1&&(vivienda||uso===6)))return null
 if(uso<2&&q>0&&(bahia+12+acabado)%3===0)return null
 let m=uso===2?.015:uso===7?.3:acabado===0?.18:acabado===1?.095:.145,b=uso===7?.17:acabado===1?.22:.31,t=uso===7?.89:.806+serie%3*.024
 if(vivienda){
  if(serie===1||serie===5)m+=.063
  if(serie===6||serie===3){m=.05;b=.24}
  if(serie%2===0&&mod(bahia+8,3)===1){m+=.05;b+=.081}
  if(q===0)b=max(b,.34)
 }
 if(vivienda&&torre&&q>1&&serie!==1&&mod(bahia+serie,4)===0)return [.296,.157,.863]
 if(uso===6)return [m,.59,.8]
 if(uso===2&&serie!==1||uso===4&&acabado===2)return null
 return [m,b,t]
}
const colores=['#e2b32c','#c23a2e','#2f62b0','#3c8c50']

// Fachada con los rasgos vistos. grupos: tramos de planta baja con su cota.
export function fachadaVista(k,e,s,{id,nb,ancho,inicio,pisos,yb,yTop,grupos,tono,azar,lado,calle,garaje}){
 const lista=vistas.get(id),{n}=k,{L,P}=e
 if(!lista||L<1.5)return
 const nivel=(j,q)=>{
  if(q)return [yb+s.pb+(q-1)*s.paso,s.paso]
  const u=(j+.5)*ancho,g=grupos?.find(g=>u>=g.u0&&u<g.u1)?.s??s
  return [g.base,g.pb]
 }
 const ventanas=(hacer,soloQ=-1)=>{
  // Las fachadas laterales usan otros huecos en el sombreador.
  if(!calle)return
  for(let q=0;q<min(7,pisos);q++){
   // En las torres, los marcos de los pisos altos no se distinguen.
   if(soloQ>=0&&q!==soloQ)continue
   for(let j=0;j<nb;j++){
    const h=hueco(s.tipo,s.serie,j-inicio,q,s.pisos>=5,garaje)
    if(!h)continue
    const [y,alto]=nivel(j,q)
    if(y+alto>yTop+.2)continue
    hacer((j+h[0])*ancho,(j+1-h[0])*ancho,y+h[1]*alto,y+h[2]*alto,j,q)
   }
  }
 }
 // Polígono convexo en abanico de cuadriláteros.
 const poligono=(pts,prof,m,c)=>{
  for(let i=1;i+1<pts.length;i+=2){
   const q=[pts[0],pts[i],pts[i+1],...(i+2<pts.length?[pts[i+2]]:[])]
   k.cara(m,c,q.map(([u,y])=>P(u,y,prof)),q.flatMap(([u,y])=>[u*.52,y*.58]))
  }
 }
 // Medio óvalo sobre (u0,u1) desde y; en el orden que mira a la calle.
 const ovalo=(u0,u1,y,h,vuelta=PI)=>{const c=(u0+u1)/2,r=(u1-u0)/2,m=vuelta>4?16:9;return Array.from({length:m+(vuelta>4?0:1)},(_,i)=>[c+r*Math.cos(vuelta*i/m),y+h*Math.sin(vuelta*i/m)]).reverse()}
 const barrotes=(u0,u1,y,h,prof,c,paso=.14)=>{
  for(let u=u0;u<=u1;u+=paso)e.franja(u-.011,u+.011,y,h,'steel',c,prof)
  for(const t of [.06,h*.5,h-.08])e.franja(u0,u1,y+t,.03,'steel',c,prof+.004)
 }
 const plantas=Array.from({length:max(0,pisos-1)},(_,i)=>yb+s.pb+i*s.paso).filter(y=>y<yTop-1)
 for(const {t,forma,c,q} of lista){
  const osc=c&&c!=='*'?tono(c,.72):''
  // Lo que cambia la silueta se ve también de media distancia.
  if(t==='L')for(const y of plantas)e.caja(-.02,L+.02,y-.3,s.paso*.42,.16,'solid',c,osc,n===2,n===2)
  else if(t==='I'){
   for(const [i,y] of plantas.entries())for(let j=(i+lado)%2;j<nb;j+=nb>3?3:2){
    const a=j*ancho+.1,b=min(L-.1,(j+(nb>3?2:1))*ancho-.1),col=c==='*'?colores[floor(azar(id,i,j)*4)]:c
    if(b-a<1)continue
    e.caja(a,b,y-.14,1.02,c==='*'?.9:1.05,'solid',col,tono(col,.74),n===2,true)
   }
  }else if(t==='Z'||t==='m'){
   // Panel ciego sobre las vitrinas, o mural de color en toda la fachada.
   const y=pisos>1?yb+s.pb-.5:yb+s.pb*.7,h=yTop+.04-y
   if(t==='Z'){e.caja(-.02,L+.02,y,h,.14,'solid',c,osc,true,true);if(n===2)for(let u=1.6;u<L-.6;u+=1.6)e.franja(u,u+.02,y,h,'solid',osc,.145)}
   else{
    const v=['#d8322c','#f0b428','#2f7fc1','#3a9d5d','#8f2f6d','#1d1f26','#e8763a','#f0ece0'],a=max(1,round(L/2.6)),b=max(1,round(h/2.2))
    for(let i=0;i<a;i++)for(let j=0;j<b;j++){
     const u0=i*L/a,u1=(i+1)*L/a,y0=y+j*h/b,y1=y+(j+1)*h/b,m=azar(id,i,j)
     k.cara('solid',v[floor(m*8)],[P(u1,y0,.12),P(u0,y0,.12),P(u0,y1,.12),P(u1,y1,.12)])
     if(n<2)continue
     // Figuras sueltas de dos colores, sin copiar el dibujo real.
     const w=u1-u0,q=y1-y0,r=x=>azar(id+i*31+j,x,7),X=t=>u0+w*t,Y=t=>y0+q*t,a1=r(1)*.5,b1=.5+r(2)*.5
     k.cara('solid',v[floor(r(3)*8)],[P(X(b1),Y(r(4)*.4),.135),P(X(a1),Y(.1+r(5)*.4),.135),P(X(r(6)*.4),Y(.6+r(7)*.4),.135),P(X(.6+r(8)*.4),Y(.5+r(9)*.5),.135)])
     if(r(10)<.45){const h=.18+.2*r(11);poligono(ovalo(X(.5-h),X(.5+h*.8),Y(.3+.4*r(12)),q*h*.8,2*PI),.15,'solid',v[floor(r(13)*8)])}
    }
   }
  }else if(t==='N')for(let j=0;j<=nb;j++){const u=min(L-.2,max(.2,j*ancho));e.caja(u-.2,u+.2,yb+s.pb,yTop-yb-s.pb,.38,'solid',c,osc,false)}
  else if(t==='X'){
   const cada=max(1,round(2.6/ancho)),y0=yb+s.pb,h=yTop-y0-.3
   for(let j=0;j+cada<=nb;j+=cada){
    const a=j*ancho+.12,b=(j+cada)*ancho-.12,m=(a+b)/2,v=.95
    k.cara('glass','#38454d',[P(m,y0,v),P(a,y0,0),P(a,y0+h,0),P(m,y0+h,v)])
    k.cara('glass','#38454d',[P(b,y0,0),P(m,y0,v),P(m,y0+h,v),P(b,y0+h,0)])
    for(const y of [...plantas,y0+h-.55]){
     const alto=y===y0+h-.55?.55:s.paso*.36
     k.cara('solid',c,[P(m,y,v+.05),P(a,y,.05),P(a,y+alto,.05),P(m,y+alto,v+.05)])
     k.cara('solid',tono(c,.88),[P(b,y,.05),P(m,y,v+.05),P(m,y+alto,v+.05),P(b,y+alto,.05)])
    }
    k.cara('solid',c,[P(a,y0+h,0),P(b,y0+h,0),P(m,y0+h,v)])
    k.cara('solid',osc,[P(b,y0,0),P(a,y0,0),P(m,y0,v)])
   }
  }else if(t==='G'){e.franja(-.02,L+.02,yTop-.15,1.9,'solid',c,.12,-.8);if(n)for(let j=0;j<nb;j++)e.caja((j+.3)*ancho,(j+.7)*ancho,yTop+.2,1.15,.02,'solid','#d8d3c6','#b5b0a4',true,false,-.7)}
  else if(t==='F'){
   const w=min(L*.8,6),u=L/2,h=min(1.3,w*.24),arco=ovalo(u-w/2,u+w/2,yTop-.05,h)
   poligono(arco,.06,'solid',c);poligono(ovalo(u-w/2+.25,u+w/2-.25,yTop-.05,h-.22),.09,'solid',s.color);poligono(arco.slice().reverse(),-.12,'solid',osc)
  }else if(n<2)continue
  else if(t==='V')ventanas((a,b,y0,y1)=>{
   if(forma==='o'){
    const r=min(.5,(b-a)/2,(y1-y0)/2),u=(a+b)/2,y=(y0+y1)/2
    e.franja(a-.04,b+.04,y0-.04,y1-y0+.08,'solid',s.color,.03)
    poligono(ovalo(u-r-.13,u+r+.13,y,r+.13,2*PI),.05,'solid',c);poligono(ovalo(u-r,u+r,y,r,2*PI),.07,'glass','#38464e')
    return
   }
   const g=.11
   e.caja(a-g,a,y0,y1-y0,.06,'solid',c,osc,false);e.caja(b,b+g,y0,y1-y0,.06,'solid',c,osc,false)
   e.caja(a-g-.04,b+g+.04,y0-.13,.13,.13,'solid',c,osc,true,true)
   if(forma==='a'){
    const h=min(.42,(b-a)*.24)
    poligono(ovalo(a-g,b+g,y1-.02,h+g),.05,'solid',c);poligono(ovalo(a+.02,b-.02,y1-.03,h),.065,'glass','#3a4850')
   }else e.caja(a-g,b+g,y1,g+.02,.09,'solid',c,osc,true,true)
  },q)
  else if(t==='R')ventanas((a,b,y0,y1)=>barrotes(a+.03,b-.03,y0,y1-y0,.12,c),0)
  else if(t==='k')ventanas((a,b,y0,y1,j,q)=>{
   if(q!==1&&(q+j)%2)return
   const y=nivel(j,q)[0]-.02,u=(a+b)/2,w=min(.95,(b-a)/2+.15)
   e.caja(u-w,u+w,y,.1,.62,'cement','#cfcabe','#a9a498',true,true)
   barrotes(u-w+.03,u+w-.03,y+.1,.95,.6,c,.13)
   for(const x of [u-w,u+w])k.cara('steel',c,[P(x,y+.95,.6),P(x,y+.95,0),P(x,y+1.05,0),P(x,y+1.05,.6)])
  },-1)
  else if(t==='K'&&pisos>1){
   const y=yb+s.pb-.12
   e.caja(.15,L-.15,y,.14,.85,'solid',osc,osc,true,true)
   barrotes(.2,L-.2,y+.14,.95,.82,c,max(.14,L/90))
   for(let u=.4;u<L-.2;u+=1.6)e.caja(u-.05,u+.05,y-.22,.22,.6,'solid',osc)
  }
  else if(t==='C'||t==='D'){
   e.caja(-.06,L+.06,yTop-.34,.14,.2,'solid',c,osc,true,true);e.caja(-.12,L+.12,yTop-.1,.16,.36,'solid',c,osc,true,true)
   if(t==='D')for(let u=.12,p=max(.36,L/50);u<L-.2;u+=p)e.caja(u,u+.16,yTop-.22,.12,.26,'solid',c,osc,false)
  }else if(t==='W'){
   for(let u=.1,p=max(.28,L/50);u<L-.1;u+=p)e.franja(u,u+.12,yTop+.02,.55,'solid',c,.02)
   e.caja(0,L,yTop+.57,.12,.12,'solid',c,osc,true,true,-.1)
  }else if(t==='S')e.caja(0,L,yTop-.62,.55,.04,'solid',c,osc)
  else if(t==='J')e.caja(0,L,yb+s.pb-.2,.36,.07,'solid',c,osc)
  else if(t==='B')for(const y of plantas)e.caja(0,L,y-.16,.34,.06,'solid',c,osc)
  else if(t==='P'||t==='Q')for(let j=0;j<=nb;j++){
   const u=min(L-.16,max(.16,j*ancho)),[y]=nivel(min(nb-1,j),0)
   e.caja(u-.16,u+.16,y,(t==='P'?yTop-.3:yb+s.pb-.15)-y,.1,'solid',c,osc,false)
  }else if(t==='H')for(const y of [...plantas,yTop-.3]){
   e.caja(0,L,y+.1,.1,.14,'solid',c,osc,true,true)
   for(let u=.05,p=max(.3,L/60);u<L-.1;u+=p)e.caja(u,u+.13,y-.02,.12,.1,'solid',c,osc,false)
  }else if(t==='A'){
   e.caja(-.1,L+.1,yTop-.02,.09,.62,'solid',osc,osc,true,true)
   for(let u=.15,p=max(.6,L/34);u<L;u+=p)e.caja(u,u+.09,yTop-.15,.13,.5,'solid',c,osc,false,true)
  }else if(t==='T'){
   const claro=parseInt(c.slice(1,3),16)>100
   for(let u=.05;u<=L;u+=max(1.4,L/14))e.franja(u-.025,u+.025,yTop,1,'steel','#4a4e50',-.08)
   e.franja(0,L,yTop+.97,.05,'steel','#4a4e50',-.07)
   if(claro)e.franja(.05,L-.05,yTop+.06,.86,'glass',c,-.09);else for(const h of [.3,.6])e.franja(0,L,yTop+h,.03,'steel',c,-.08)
  }else if(t==='U'){
   const a=L*.12,b=L*.88,y=yb+s.pb-.55
   k.cara('solid',c,[P(b,y,.05),P(a,y,.05),P(a,y-.5,1.15),P(b,y-.5,1.15)]);k.cara('solid',osc,[P(a,y-.5,1.15),P(a,y,.05),P(b,y,.05),P(b,y-.5,1.15)])
   e.franja(a,b,y-.68,.18,'solid',osc,1.15)
  }else if(t==='E'){
   // Hojas en rombo, más densas hacia el remate.
   const m=min(700,round(L*(yTop-yb)*9)),v=['#3f6b34','#56803c','#2f5529','#6b8f45']
   for(let i=0;i<m;i++){
    const u=.2+azar(id,lado*50+i,1)*(L-.4),y=yb+.7+azar(id,lado*50+i,2)**.62*(yTop-yb-.8),w=.13+.15*azar(id,i,3),d=.04+.12*azar(id,i,5),a=.09*(azar(id,i,6)-.5)
    k.cara('solid',v[floor(azar(id,i,4)*4)],[P(u+a,y-w,d),P(u-w*.8,y+a,d+.05),P(u-a,y+w,d),P(u+w*.8,y-a,d+.02)])
   }
  }
 }
}
