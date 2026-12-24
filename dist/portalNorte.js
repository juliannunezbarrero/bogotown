// Centro Comercial Santafé y entorno de la Autopista Norte.
// Las huellas catastrales conservan su colisión en espacio.js.
const centro=2212984323,anexo=2212521524
const celdaCentro='-14_-33',celdaAnexo='-15_-34'
export const celdasPortalNorte=[celdaCentro,celdaAnexo,'-14_-34','-14_-35','-13_-33','-13_-31','-13_-32']
export function sustituye(id,celda){
 return id===centro&&celda===celdaCentro||id===anexo&&celda===celdaAnexo
}

const crema='#cabc9d',carbon='#373d3e',vidrio='#49656a',metal='#8c9492',concreto='#a8a596'
const cubierta='#9b9f99',verde='#687849',ladrillo='#a77862',amarillo='#d7ad58'
const petalos=['#5b6ccc','#7761ae','#a96da5','#ca6b7a','#d58751','#d2b04f','#789540']
const borde=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return {a,l,x:(b[0]-a[0])/l,z:(b[1]-a[1])/l}}
const punto=(e,u,v=0)=>[e.a[0]+e.x*u+e.z*v,e.a[1]+e.z*u-e.x*v]
const rect=(e,u,v,w,d)=>[punto(e,u,v),punto(e,u+w,v),punto(e,u+w,v+d),punto(e,u,v+d)]
const area=q=>q.reduce((s,[x,z],i)=>s+x*q[(i+1)%q.length][1]-z*q[(i+1)%q.length][0],0)
const pintar=(k,e,u,v,w,d,c,y=.19,m='solid')=>k.plano(rect(e,u,v,w,d),q=>k.h(...q)+y,c,m)

function dibujo(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 function plano(q,cota,c,m='solid'){
  const deTriangulo=ijk=>{
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(p=>pos(p,cota(p))),c,t.flatMap(([x,z])=>[x*.23,z*.23]))
  }
  if(q.length===4&&q.every((p,i)=>(area([p,q[(i+1)%4],q[(i+2)%4]])>0)===(area(q)>0))){
   deTriangulo([0,1,2])
   deTriangulo([0,2,3])
   return
  }
  for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[]))deTriangulo(t)
 }
 function paño(e,u,w,y,Y,v,c,m='solid'){
  if(w<=0||Y<=y)return
  const a=punto(e,u,v),d=punto(e,u+w,v)
  b.face(m,[pos(d,y),pos(a,y),pos(a,Y),pos(d,Y)],c,[w*.26,0,0,0,0,(Y-y)*.26,w*.26,(Y-y)*.26])
 }
 function caja(q,y,w,alto,d,giro,c,m='solid'){
  b.box(m,c,q[0],y+alto/2-h(...q),q[1],w,alto,d,giro)
 }
 function poste(q,r,y,c,base=.10){
  const suelo=h(...q)
  b.rod('solid',c,pos(q,suelo+base),pos(q,suelo+y),r,r*.88,5)
 }
 return {h,pos,plano,paño,caja,poste}
}

// Rótulo en geometría plana, legible sin imágenes externas a pie de calle.
const glifos={
 S:['11111','10000','11111','00001','11111'],A:['01110','10001','11111','10001','10001'],
 N:['10001','11001','10101','10011','10001'],T:['11111','00100','00100','00100','00100'],
 F:['11111','10000','11110','10000','10000'],E:['11111','10000','11110','10000','11111'],
 P:['11110','10001','11110','10000','10000'],O:['01110','10001','10001','10001','01110'],
 R:['11110','10001','11110','10100','10010'],L:['10000','10000','10000','10000','11111'],
 U:['10001','10001','10001','10001','01110'],H:['10001','10001','11111','10001','10001'],
 C:['01111','10000','10000','10000','01111'],I:['11111','00100','00100','00100','11111'],
 '1':['01100','00100','00100','00100','01110'],'8':['01110','10001','01110','10001','01110'],
 '3':['11110','00001','01110','00001','11110'],'7':['11111','00001','00010','00100','00100']
}
function letras(k,e,texto,centro,y,escala,v,color){
 let u=centro+texto.length*3*escala
 for(const letra of texto){
  for(const [j,fila] of (glifos[letra]??[]).entries())for(const barra of fila.matchAll(/1+/g))
   k.paño(e,u-(barra.index+barra[0].length)*escala,barra[0].length*escala,y+(4-j)*escala,y+(5-j)*escala,v,color)
  u-=6*escala
 }
}
function marcaSantafe(b,k,e,u,y,w,v){
 const p=(i,j)=>k.pos(punto(e,u+w*(.5-i),v),y+(j-.5)*w*40/134)
 b.face('marcaSantafe',[p(0,0),p(1,0),p(1,1),p(0,1)],'#ffffff',[0,0,1,0,1,1,0,1])
}

function* edificio(b,k,huella,n,esMall){
 const q=area(huella)>0?huella:[...huella].reverse()
 const base=k.h(...q[Math.floor(q.length/2)])
 const cima=base+(esMall?15.5:12.4)
 k.plano(q,()=>cima,cubierta)
 for(const [i,p] of q.entries()){
  const e=borde(p,q[(i+1)%q.length])
  if(e.l<.02)continue
  const a=k.h(...p),d=k.h(...punto(e,e.l))
  const frente=esMall&&Math.abs(e.x)<.76&&e.z>.69&&p[0]>-3625
  const posterior=esMall&&e.x>.6&&e.z<-.18&&p[1]<-8740
  const coronacion=frente?1.5:.56
  const y1=base+3.1,y2=base+10.7
  b.face('solid',[k.pos(punto(e,e.l),d-.38),k.pos(p,a-.38),k.pos(p,y1),k.pos(punto(e,e.l),y1)],crema)
  k.paño(e,0,e.l,y1,cima,0,frente?carbon:posterior?vidrio:esMall?([crema,'#bfad90','#d1c1a2'][i%3]):ladrillo)
  k.paño(e,0,e.l,cima,cima+coronacion,.07,frente?carbon:metal)
  if(e.l>3){
   k.paño(e,.12,e.l-.24,y1-.20,y1+.20,.09,esMall?carbon:concreto)
   k.paño(e,.12,e.l-.24,y2,y2+.25,.10,carbon)
   if(frente||posterior||!esMall){
    k.paño(e,.36,e.l-.72,y1+.24,y2,.038,vidrio)
    k.paño(e,.18,e.l-.36,y2+.30,cima-.65,.045,frente?carbon:metal)
    if(n)for(let u=.6;u<e.l-.45;u+=n===2?2.45:5.2){
     k.paño(e,u,.11,y1+.25,y2,.095,metal)
     k.paño(e,u,.067,y2+.32,cima-.62,.08,frente?'#575c5c':concreto)
    }
    if(frente){
     k.paño(e,.15,e.l-.30,y1+4.2,y1+4.35,.073,carbon)
     k.paño(e,.15,e.l-.30,cima-3.15,cima-3.04,.073,'#515655')
    }
   }else if(n&&e.l>8){
    for(let u=1;u<e.l-3;u+=n===2?6.2:12.4){
     k.paño(e,u,Math.min(3.8,e.l-u-.22),y1+.58,y1+1.8,.09,vidrio)
     if(n===2)k.paño(e,u,.065,y1+1.86,cima-.25,.09,concreto)
    }
   }
  }
  if(i%8===7)yield
 }
}

const fachadaAutopista=borde([-3582.6,-8786.8],[-3546.9,-8669])
const norte=borde([-3766,-8771],[-3638,-8814.5])
const macetasAutopista=[8,19,72,82]
const columnasAutopista=[29,39.5,52.5,63]
const cochera=borde([-3795,-8782],[-3695,-8815])
const bermaPortal=borde([-3340,-7927],[-3349,-7954])
const azotea=borde([-3806,-8702],[-3581,-8775])

function* fachada(k,b,n){
 const e=fachadaAutopista,a=Math.atan2(e.z,e.x),y=k.h(...punto(e,45))
 // Tres pisos sobre el zócalo, marquesina de acero y pórtico de vidrio.
 k.caja(punto(e,46,5.4),y+3.55,35,.65,8.3,a,carbon)
 k.caja(punto(e,46,7.75),y+3.35,34,.22,3.8,a,concreto)
 k.paño(e,29,34,y+.32,y+3.59,2.0,vidrio)
 for(const u of columnasAutopista){
  k.caja(punto(e,u,8.75),y+.12,.46,3.45,.46,a,metal)
  if(n)k.paño(e,u,.11,y+.21,y+3.6,2.035,concreto)
 }
 const paño=borde(punto(e,13,3.5),punto(e,80,3.5))
 k.paño(paño,0,67,y+5.2,y+15.25,0,'#2a3035')
 k.paño(paño,0,67,y+15.2,y+15.42,.08,'#797d77')
 if(n)for(let u=2;u<67;u+=3.35)k.paño(paño,u,.045,y+5.33,y+15.18,.022,'#474b50')
 for(const [u,Y,i,w] of [[11,11.4,5,1.8],[17,7.7,4,2.05],[23,13,6,1.5],[18,12.5,1,1.4],
  [58,12.2,2,1.4],[55,7,0,1.6],[61,8.7,3,2.35],[64,11.4,6,1.5]]){
  const q=(a,d)=>k.pos(punto(paño,u+a,.043),y+Y+d)
  b.face('solid',[q(w,0),q(0,0),q(w*.20,w*.79)],petalos[i])
 }
 marcaSantafe(b,k,paño,33.5,y+10.18,24,.085)
 for(const u of macetasAutopista){
  const p=punto(e,u,7.7),base=k.h(...p)
  k.caja(p,base+.10,4.0,.32,1.55,a,ladrillo)
  k.caja(p,base+.41,3.8,.18,1.34,a,'#4f6843')
  if(n)for(let i=-1.4;i<=1.4;i+=.65)
   k.caja(punto(e,u+i,7.7),base+.60,.35,.22,.48,a,petalos[(Math.floor(u+i)+19)%petalos.length])
 }
 if(n===2){
  for(let u=30;u<63;u+=2.1){
   k.paño(e,u,.045,y+.35,y+3.50,2.042,carbon)
   k.caja(punto(e,u,8.15),y+3.29,.20,.034,2.2,a,metal)
  }
  k.paño(e,29,34,y+2.48,y+2.55,2.05,metal)
  k.paño(e,41,10,y+.34,y+.41,2.05,metal)
 }
 yield
 // Acceso meridional sobre la plaza: cajones negros de distinto alto, triángulos de color y una aleta oscura.
 // u corre de oriente a poniente.
 const s=borde([-3630.9,-8583.3],[-3673.7,-8570]),g=Math.atan2(s.z,s.x),ys=k.h(...punto(s,20)),negro='#2a3035'
 const cajon=(u,v,y0,y1,d,c)=>k.caja(punto(s,(u+v)/2,d/2-.2),ys+y0,v-u,y1-y0,d+.4,g,c)
 cajon(24.5,33,5.8,10.8,1.5,negro);cajon(11,24.5,8.6,10.8,1.5,negro);cajon(10,24.5,5.6,8,3.4,negro);cajon(8.6,9.5,-.4,12.6,2.6,negro)
 k.paño(s,11,32,ys+.15,ys+5.6,.2,vidrio);marcaSantafe(b,k,s,28.7,ys+8.1,7.2,1.75)
 if(n){for(let u=11;u<=32;u+=n===2?2.6:7)k.paño(s,u,.12,ys+.15,ys+5.6,.24,metal);for(const u of [12,18,24])k.caja(punto(s,u,3),ys-.2,.5,5.8,.5,g,concreto)
  for(const [i,u] of [12.5,14.6,17,19.2,21.6,23.4,26,31].entries()){const q=(a,d)=>k.pos(punto(s,u+a,1.76),ys+9.6+(i%3)*.2+d);b.face('solid',[q(.8,0),q(0,0),q(.3,.65)],petalos[i%7])}}
 yield
 const yn=k.h(...punto(norte,88))
 k.caja(punto(norte,93,1.8),yn+3.15,18,.54,5.2,Math.atan2(norte.z,norte.x),carbon)
 k.paño(norte,84,18,yn+.24,yn+3.15,.52,vidrio)
 yield
}

function* techos(k,n){
 // Las bóvedas de las galerías están en centrosRevisados.js.
 const y=k.h(...punto(azotea,94))+15.45,a=Math.atan2(azotea.z,azotea.x)
 // Torre de estacionamiento y oficinas, sobre el extremo noroccidental.
 for(let j=0;j<5;j++){
  const c=punto(azotea,12,23)
  k.caja(c,y+j*2.8,25,2.8,15,a,j%2?carbon:vidrio)
  k.caja(c,y+j*2.8+2.57,25.52,.23,15.5,a,concreto)
  if(n)for(let u=1;u<=22;u+=n===2?2.1:4.2)
   k.paño(azotea,u,.14,y+j*2.8,y+j*2.8+2.57,30.53,metal)
 }
}

const estacionamiento=borde([-3792.5,-8771.7],[-3697.2,-8804.4])
const coches=[[6.9,'#6b4c47'],[17.5,'#bcc2c0'],[28.1,'#4e5e6c'],[44,'#b6b1a6'],[54.6,'#686d6c'],
 [65.2,'#854b45'],[75.8,'#afb1ac'],[89,'#555e62']]
const frentePortal=borde([-3341,-7907],[-3359.1,-7967])
const borde187=borde([-3666,-8816],[-3628,-8829])
const separador=borde([-3450,-8363],[-3504,-8532])
const jardineras={
 '-14_-34':[[borde187,12,8,8,1.25],[borde187,25,8,8,1.25]],
 '-13_-31':[[bermaPortal,12,5.5,9,1.45]]
}
const defensas={'-15_-34':[[cochera,34,5.15],[cochera,42,5.15]],'-13_-31':[[frentePortal,12,3.4],[frentePortal,23,3.4],[frentePortal,34,3.4]]}
const orient=e=>Math.atan2(e.z,e.x)

export function murosInstitucionales(id,rectangulo){
 for(const [e,u,v,w,d] of jardineras[id]??[])rectangulo(...punto(e,u,v),w,d,orient(e))
 for(const [e,u,v] of defensas[id]??[])rectangulo(...punto(e,u,v),.28,.28,0)
 if(id===celdaAnexo){
  for(const [u] of coches)rectangulo(...punto(estacionamiento,u,3.38),1.77,4.24,orient(estacionamiento))
  rectangulo(...punto(cochera,41,1.25),3.8,2.1,orient(cochera))
 }
 if(id===celdaCentro){
  for(const u of columnasAutopista)rectangulo(...punto(fachadaAutopista,u,8.75),.46,.46,orient(fachadaAutopista))
  for(const u of macetasAutopista)rectangulo(...punto(fachadaAutopista,u,7.7),4,1.55,orient(fachadaAutopista))
 }
}

function* suelo(k,id,n){
 for(const [e,u,v,w,d] of jardineras[id]??[]){
  const q=punto(e,u,v),y=k.h(...q)
  k.caja(q,y+.08,w,.45,d,orient(e),ladrillo)
  k.caja(q,y+.51,w-.2,.09,d-.2,orient(e),verde)
  if(n)for(let s=-w/2+.7;s<w/2-.6;s+=1.45)
   k.caja(punto(e,u+s,v),y+.53,.87,.27+Math.abs(Math.sin(s))*.24,d*.69,orient(e),'#778453')
 }
 for(const [e,u,v] of defensas[id]??[])k.poste(punto(e,u,v),.14,.94,amarillo)
 if(id===celdaAnexo){
  pintar(k,estacionamiento,2,.8,96,6.0,'#555a58',.215)
  for(let u=3;u<97;u+=2.65){
   pintar(k,estacionamiento,u,1,.105,4.7,'#e1dbbc',.23)
   if(n===2)pintar(k,estacionamiento,u+.58,5.15,1.4,.17,amarillo,.235)
  }
  for(const [u,c] of coches){
   const e=estacionamiento,q=punto(e,u,3.38),base=k.h(...q)+.23
   k.caja(q,base+.21,1.77,.65,4.24,orient(e),c)
   k.caja(punto(e,u,3.58),base+.86,1.6,.53,2.42,orient(e),'#394747')
   k.caja(punto(e,u,3.58),base+1.39,1.50,.08,1.31,orient(e),c)
   if(n)for(const [v,color] of [[1.25,'#9b5246'],[5.52,'#dbd1a0']]){
    k.caja(punto(e,u,v),base+.52,1.40,.13,.09,orient(e),color)
    for(const lado of [-.84,.84])k.caja(punto(e,u+lado,v===1.25?2.02:4.74),base,.10,.57,.62,orient(e),carbon)
   }
  }
  const q=punto(cochera,41,1.25)
  k.caja(q,k.h(...q)+.12,3.8,2.68,2.1,orient(cochera),crema)
  k.paño(cochera,39.3,3.4,k.h(...q)+1.16,k.h(...q)+2.45,2.33,vidrio)
  k.caja(q,k.h(...q)+2.8,5,.2,2.9,orient(cochera),carbon)
  const e=borde(punto(cochera,51,3.4),punto(cochera,55,3.4))
  const y=k.h(...e.a)
  k.caja(punto(e,2),y+2.35,4.1,.94,.16,orient(e),'#254775')
  k.poste(punto(e,2),.071,2.43,metal)
  letras(k,e,'P',2,y+2.52,.124,.095,'#faf3da')
  yield
 }
 if(id==='-14_-34'){
  pintar(k,borde187,1,2,36,9,ladrillo,.195,'pavers')
  for(let u=2;u<35;u+=8)k.poste(punto(borde187,u,2.8),.078,3.35,carbon)
  yield
 }
 if(id==='-13_-31'){
  pintar(k,frentePortal,1,2.9,41,5.2,ladrillo,.195,'pavers')
  for(const u of [7,38])k.poste(punto(frentePortal,u,5.3),.09,4.45,carbon)
  yield
 }
 if(id==='-13_-32'){
  for(let u=5;u<76;u+=14){
   const q=punto(separador,u,0)
   k.poste(q,.14,8.7,metal)
   k.caja(q,k.h(...q)+8.55,3.4,.12,.16,orient(separador)+Math.PI/2,metal)
  }
  yield
 }
}

export function* dibujar(b,t,n,d,h,T){
 const k=dibujo(b,h,T)
 const id=t.id
 if(id===celdaCentro||id===celdaAnexo){
  const predio=d[1].find(([p])=>sustituye(p,id))
  if(predio)yield* edificio(b,k,predio[3],n,id===celdaCentro)
 }
 if(id===celdaCentro){
  yield* fachada(k,b,n)
  yield* techos(k,n)
 }
 if(id==='-14_-35'||id==='-13_-33'){
  const e=id==='-14_-35'?borde([-3654,-8967],[-3645,-8941]):borde([-3458,-8616],[-3450,-8591])
  const q=punto(e,9)
  const y=h(...q)
  k.caja(q,y+2.75,4.25,1.04,.14,orient(e),'#365b4f')
  k.poste(q,.075,2.87,metal)
  letras(k,e,id==='-14_-35'?'CALLE 187':'CALLE 183',9,y+3.04,.068,.081,'#ece9d5')
  yield
 }
 yield* suelo(k,id,n)
}
