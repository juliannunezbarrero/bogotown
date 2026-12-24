// Centro Administrativo Nacional y Maloka. El Terminal Salitre está en salitreD.js.
// Las envolventes institucionales conservan las huellas del mapa base.
const edificios={
 '-10_20':[[2214831616,14,'cristal'],[2214831618,23,'consejo']],
 '-10_21':[[2214835716,23,'educacion'],[2214835715,19,'minas'],[2214835714,5,'dane']],
 '-11_20':[[2214446601,14,'dane']],
 '-11_21':[[2214450692,13,'dane']],
 '-9_21':[[2215220737,12,'esap']],
 '-18_20':[[2211264017,0,'prisma'],[2211264018,3.5,'maloka'],[2211264019,3.35,'maloka'],[2211264020,0,'domo']],
 '-17_20':[[2211755520,3.8,'maloka']]
}
const celdasPaseo=['-17_21','-11_22']
export const celdasDistritoCAN=[...Object.keys(edificios),...celdasPaseo]
export function sustituye(id,sector){
 return edificios[sector]?.some(([pid])=>pid===id)??false
}

export const area=p=>p.reduce((sum,[x,z],i)=>{
 const [u,v]=p[(i+1)%p.length]
 return sum+x*v-z*u
},0)
export const firme=p=>area(p)>0?p:p.slice().reverse()
const centro=p=>p.reduce(([u,v],[x,z])=>[u+x/p.length,v+z/p.length],[0,0])
const mezcla=(a,b,f)=>a+(b-a)*f
export function eje(a,q){
 const largo=Math.hypot(q[0]-a[0],q[1]-a[1])
 return {a,largo,dx:(q[0]-a[0])/largo,dz:(q[1]-a[1])/largo}
}
export const desde=(e,u,v=0)=>[e.a[0]+u*e.dx+v*e.dz,e.a[1]+u*e.dz-v*e.dx]
export const bordes=p=>firme(p).map((a,i,ps)=>eje(a,ps[(i+1)%ps.length])).filter(e=>e.largo>.05)
export function herramientas(b,altura,T){
 const pt=([x,z],y)=>[x,y-altura(x,z),z]
 const fijo=(q,h=0)=>altura(...q)+h
 function cara(p,c,m='solid',y){
  b.face(m,p,c,y)
 }
 function piso(p,y,c,m='solid',invertir=false){
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const f of tris){
   const q=f.map(i=>p[i])
   if((area(q)>0)!==invertir)q.reverse()
   cara(q.map(x=>pt(x,y(x))),c,m,q.flatMap(([x,z])=>[x*.34,z*.34]))
  }
 }
 function paño(e,u,y,w,h,c,v=.035,m='solid'){
  if(w<=0||h<=0)return
  const q=[[u+w,y],[u,y],[u,y+h],[u+w,y+h]]
  cara(q.map(([u,y])=>pt(desde(e,u,v),y)),c,m,q.flatMap(([u,y])=>[u*.7,y*.7]))
 }
 function caja(e,u,v,y,w,h,d,c,m='solid'){
  const q=desde(e,u,v)
  b.box(m,c,q[0],y+h/2-altura(...q),q[1],w,h,d,Math.atan2(e.dz,e.dx))
 }
 function rod(q,v,y,h,r,c,lados=5){
  b.rod('solid',c,pt(q,y),pt(v,h),r,r,lados)
 }
 function orto(e,u,v,w,d){
  return [[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]].map(([u,v])=>desde(e,u,v))
 }
 function losa(p,y,h,c,m='solid'){
  for(const e of bordes(p))paño(e,0,y,e.largo,h,c,0,m)
  piso(p,()=>y+h,c,m)
  piso(p,()=>y,c,m,true)
 }
 function andén(e,a,z,v,w,c,h=.16,m='paving'){
  for(let u=a;u<z;u+=5){
   const len=Math.min(5,z-u)
   piso(orto(e,u+len/2,v,len,w),q=>fijo(q,h),c,m)
  }
 }
 return {b,pt,fijo,cara,piso,paño,caja,rod,orto,losa,andén}
}

const metal='#b7b9b2',grafito='#414648',concreto='#a9a59a'
const vidrio=['#476167','#507174','#3c5358','#5a7473','#405e61']
const estilos={
 cristal:['#c9ceca','#8c9998',4.3,3.45,.26],
 consejo:['#d4d5cc','#a3aaa5',6.4,3.65,1.15],
 educacion:['#ddd9cc','#a1a9a4',3.33,3.36,.46],
 minas:['#b99c80','#9a937e',3.4,3.65,.53],
 dane:['#b69072','#a79986',3.65,3.4,.48],
 esap:['#b28b6f','#877e72',3.4,3.5,.5],
 maloka:['#afa99a','#85877d',3.1,3.35,.28]
}

function* institucional(k,p,h,tipo,n){
 const [muro,techo,luz,piso,pilar]=estilos[tipo]
 const y=k.fijo(centro(p),.14)
 const paredes=bordes(p)
 k.piso(p,()=>y+h,techo)
 for(const e of paredes){
  const L=e.largo
  const base=Math.min(y-.42,k.fijo(e.a,-.36),k.fijo(desde(e,L),-.36))
  k.paño(e,0,base,L,y+h-base,muro,0)
  if(L<2){yield;continue}
  const altoBase=tipo==='maloka'?.32:tipo==='consejo'?2.9:1.05
  const márgenes=tipo==='cristal'?.37:.47
  const filas=Math.max(1,Math.floor((h-altoBase-.44)/piso))
  const vanos=Math.max(1,Math.round(L/(n===0?luz*2:luz)))
  const ancho=L/vanos,paso=(h-altoBase-.43)/filas
  for(let f=0;f<filas;f++){
   const z=y+altoBase+f*paso
   const dintel=tipo==='consejo'?.115:.46
   for(let i=0;i<vanos;i++){
    const a=i*ancho,tono=vidrio[(i*3+f*2)%vidrio.length]
    const w=ancho-pilar-márgenes
    k.paño(e,a+pilar*.7,z,w,paso-dintel,tono,.042)
    if(n){
     k.paño(e,a+pilar*.7,z+.015,w,.07,metal,.071)
     k.paño(e,a+pilar*.7+w*.49,z,.064,paso-dintel,metal,.074)
    }
    if(n===2){
     k.paño(e,a+pilar*.7,z+(paso-dintel)*.72,w,.052,metal,.073)
     if((i+f)%4===1)k.paño(e,a+pilar*.7+.11,z+.13,w*.42,.13,'#82938a',.076)
    }
    if(i%14===13)yield
   }
   if(n&&tipo!=='maloka'&&tipo!=='consejo')k.caja(e,L*.5,.06,z+paso-.36,L,.21,.28,muro)
   yield
  }
  k.caja(e,L/2,.04,y+h-.46,L,.46,.35,muro)
  if(tipo==='consejo'){
   for(let i=0;i<vanos;i++)k.paño(e,i*ancho+.61,y+.52,ancho-.98,1.87,vidrio[(i+1)%5],.06)
   k.caja(e,L*.5,.08,y+2.53,L,.34,.37,muro)
  }
  if(n===2&&['cristal','consejo','educacion'].includes(tipo)){
   for(let u=1;u<L-.5;u+=luz){
    k.caja(e,u,.09,y+1,.22,h-1.45,.37,muro)
    if(u>1&&Math.round(u/luz)%14===0)yield
   }
  }
  yield
 }
 const r=centro(p)
 if(tipo!=='maloka'&&n){
  const e=paredes.reduce((a,q)=>q.largo>a.largo?q:a)
  const ducto=eje(r,[r[0]+e.dx,r[1]+e.dz])
  for(const u of [-2.4,2.4])k.caja(ducto,u,0,y+h,3.6,1.15,2.6,'#8c918a')
 }
}

const plazaMaloka=[
 [-4507.87,4965.45],[-4509.18,4967.96],[-4516.57,4980.67],[-4528.79,5001.69],[-4530.93,5005.37],
 [-4543.06,5026.25],[-4545.43,5030.33],[-4556.02,5048.55],[-4528.73,5064.18],[-4496.29,5082.81],
 [-4448.05,4999.71],
]

const anilloDomo=[
 [-4521.15,5058.23],[-4520.37,5053.91],[-4518.28,5050.02],[-4515.08,5046.97],[-4511.11,5045.03],
 [-4506.73,5044.42],[-4502.4,5045.18],[-4498.12,5047.55],[-4495.34,5050.42],[-4493.2,5055.79],
 [-4493.14,5060.66],[-4494.75,5065.28],[-4497.86,5069.07],[-4502.07,5071.58],[-4506.88,5072.52],
 [-4511.71,5071.75],[-4515.59,5069.69],[-4518.65,5066.53],[-4520.56,5062.59],
]

const basePrisma=[
 [-4512.29,5002.03],[-4497.61,5010.56],[-4481.66,4983.65],[-4496.66,4975.14],
]

function* domo(k,p,n){
 const c=centro(anilloDomo),y=k.fijo(c,.13)
 k.losa(p,y-.4,1.28,'#a5a69f')
 const lados=[12,20,36][n],capas=[4,7,10][n],rad=14.05,alto=10.6
 const aristas='#8e9693'
 const envolvente=['#a1a8a6','#b4b9b4','#a5afac','#99a3a3','#abb1ab']
 function q(i,j){
  const a=Math.PI*2*(i+j*.5)/lados,b=j/capas*Math.PI/2
  return [[c[0]+rad*Math.cos(a)*Math.cos(b),c[1]+rad*Math.sin(a)*Math.cos(b)],y+1.03+alto*Math.sin(b)]
 }
 function tri(a,b,c,t){
  k.cara([a,c,b].map(([p,y])=>k.pt(p,y)),envolvente[t%envolvente.length])
 }
 for(let j=0;j<capas;j++){
  for(let i=0;i<lados;i++){
   const a=q(i,j),b=q(i+1,j),c=q(i,j+1),d=q(i+1,j+1)
   tri(a,b,c,i+j*2)
   if(j<capas-1)tri(c,b,d,i*2+j)
   if(n===2){
    k.rod(a[0],b[0],a[1]+.018,b[1]+.018,.021,aristas,4)
    k.rod(a[0],c[0],a[1]+.018,c[1]+.018,.021,aristas,4)
   }
   if(i%14===13)yield
  }
  yield
 }
}

const ePrisma=eje(basePrisma[0],basePrisma[1])
const anchoPrisma=ePrisma.largo
const largoPrisma=Math.hypot(basePrisma[1][0]-basePrisma[2][0],basePrisma[1][1]-basePrisma[2][1])
function* prisma(k,n){
 const y=k.fijo(centro(basePrisma),.24)
 const a=(u,v)=>[desde(ePrisma,u,v),y+.95+10.8*(1-v/largoPrisma)]
 const ancho=n===2?10:n===1?5:2,largo=n===2?15:n===1?7:3
 k.losa(basePrisma,y-.32,.58,'#9b9c95')
 function cara(p,c,invertir=false){
  const r=invertir?p.slice().reverse():p
  k.cara(r.map(([x,y])=>k.pt(x,y)),c)
 }
 function marco(a,b,r=.064,c='#778b8b'){k.rod(a[0],b[0],a[1],b[1],r,c,4)}
 for(let i=0;i<ancho;i++){
  const u=i*anchoPrisma/ancho,U=(i+1)*anchoPrisma/ancho
  for(let j=0;j<largo;j++){
   const v=j*largoPrisma/largo,V=(j+1)*largoPrisma/largo
   const p=[a(u,v),a(U,v),a(U,V),a(u,V)]
   cara(p,vidrio[(i+j*2)%5])
   if(n){
    marco(p[0],p[1])
    marco(p[0],p[3],.048)
   }
  }
  const frente=[a(u,0),a(U,0),[desde(ePrisma,U),y+.22],[desde(ePrisma,u),y+.22]]
  cara(frente,vidrio[i%5],true)
  if(n){
   marco(frente[0],frente[3])
   for(const t of [.24,.5,.74]){
    const nivel=mezcla(y+.22,frente[0][1],t)
    marco([frente[0][0],nivel],[frente[1][0],nivel],.056)
   }
  }
  yield
 }
 for(let j=0;j<largo;j++){
  const v=j*largoPrisma/largo,V=(j+1)*largoPrisma/largo
  for(const [u,inv] of [[0,false],[anchoPrisma,true]]){
   const a0=a(u,v),a1=a(u,V),p=[a0,a1,[a1[0],y+.22],[a0[0],y+.22]]
   cara(p,vidrio[(j+2)%5],inv)
   if(n){
    marco(p[0],p[3])
    for(const t of [.25,.5,.75])marco([p[0][0],mezcla(y+.22,p[0][1],t)],[p[1][0],mezcla(y+.22,p[1][1],t)],.048)
    if(n===2&&j%2===0)marco(p[2],p[0],.046,'#637a7e')
   }
  }
  yield
 }
}

function banco(k,e,u,v,n){
 const y=k.fijo(desde(e,u,v),.17)
 for(const a of [-.66,.66])k.caja(e,u+a,v,y,.13,.44,.42,grafito)
 for(const v0 of n===2?[-.17,0,.17]:[0])k.caja(e,u,v+v0,y+.44,1.86,.095,n===2?.135:.47,'#795f47')
 k.caja(e,u,v-.19,y+.68,1.86,.23,.072,'#8a6e50')
 for(const a of [-.66,.66])k.caja(e,u+a,v-.2,y+.51,.08,.23,.08,grafito)
}
function luz(k,e,u,v,n,color=grafito){
 const q=desde(e,u,v),y=k.fijo(q,.14)
 k.rod(q,q,y,y+6.15,.073,color)
 for(const s of [-1,1]){
  const brazo=desde(e,u+s*.87,v)
  k.rod(q,brazo,y+5.65,y+6.17,.045,color)
  k.caja(e,u+s*1.07,v,y+6.09,.53,.145,.3,color)
  if(n===2)k.caja(e,u+s*1.1,v,y+6.07,.36,.025,.20,'#d6d6c8')
 }
}
function jardin(k,e,u,v,w,d,n){
 const y=k.fijo(desde(e,u,v),.17)
 k.caja(e,u,v,y,w,.34,d,'#877d6e')
 k.caja(e,u,v,y+.34,w-.32,.09,d-.32,'#636951')
 if(n===0)return
 const pasos=Math.ceil(w/1.06)
 for(let i=0;i<pasos;i++){
  const x=u+(i+.5-pasos/2)*w/pasos
  k.caja(e,x,v+Math.sin(i*3.6)*d*.17,y+.43,w/pasos*.79,.17+Math.sin(i*2.7)**2*.26,d*.33,
   ['#657550','#51614c','#738154'][i%3])
 }
}
const bordeMaloka=eje([-4503.2,4969.9],[-4547.7,5047.5])
const paseoMaloka=eje([-4501,5106.8],[-4540,5177])
function* maloka(k,id,n){
 if(id==='-18_20'){
  k.piso(plazaMaloka,q=>k.fijo(q,.175),'#b8b8ad','paving')
  k.andén(bordeMaloka,3,86,4,5.9,'#a38671',.22)
  k.andén(bordeMaloka,3,86,1.05,.22,'#b8aea0',.24,'solid')
  k.andén(bordeMaloka,5,83,13.8,2.6,'#aca99f',.21)
  for(const u of [11,31,52,75]){
   jardin(k,bordeMaloka,u,8.2,10.1,3.35,n)
   if(n)banco(k,bordeMaloka,u+3.1,6.6,n)
   if(n&&u%3!==1)luz(k,bordeMaloka,u-2.4,3.7,n)
   yield
  }
  const entrada=eje([-4512.7,4975.1],[-4503.7,4980.3])
  const y=k.fijo(desde(entrada,4.9,0),.12)
  k.caja(entrada,4.95,-1.96,y,9.9,.6,3.05,'#969991','paving')
  for(let i=0;i<4;i++)k.caja(entrada,4.95,1.2-i*.4,y,9.9,.15*(i+1),.42,'#96978d')
  for(const u of [1.15,8.75]){
   const q=desde(entrada,u,1.41),r=desde(entrada,u,-.52)
   k.rod(q,r,y+.74,y+1.35,.043,grafito)
   for(const [p,h] of [[q,.74],[r,1.35]])k.rod(p,p,y+.14,y+h,.037,grafito)
  }
 }
 if(id==='-17_20'){
  const e=eje([-4449.7,4998.4],[-4486,5061.9])
  k.andén(e,1,66,-2.35,2.2,'#ac9c89',.21)
  for(const u of [10,29,53]){
   jardin(k,e,u,.9,6,1.75,n)
   if(n)banco(k,e,u,-.4,n)
   yield
  }
 }
 if(id==='-17_21'){
  k.andén(paseoMaloka,5,29,-1.2,2.5,'#b6a290',.22)
  for(const u of [7,14,21,28]){
   const q=desde(paseoMaloka,u,-.55),y=k.fijo(q,.17)
   if(n)k.rod(q,q,y,y+.62,.23,'#777769',6)
   if(n===2)k.rod(q,q,y+.47,y+.5,.236,'#d8d3b8',6)
  }
  if(n)luz(k,paseoMaloka,20,-1.9,n)
  yield
 }
}

const letras={
 A:[[0,0,.5,1],[.5,1,1,0],[.22,.42,.78,.42]],
 B:[[0,0,0,1],[0,1,.7,1],[.7,1,1,.8],[1,.8,.7,.52],[0,.52,.7,.52],[.7,.52,1,.25],[1,.25,.72,0],[.72,0,0,0]],
 D:[[0,0,0,1],[0,1,.65,1],[.65,1,1,.76],[1,.76,1,.22],[1,.22,.65,0],[.65,0,0,0]],
 E:[[0,0,0,1],[0,1,1,1],[0,.5,.78,.5],[0,0,1,0]],
 G:[[1,1,.28,1],[.28,1,0,.75],[0,.75,0,.25],[0,.25,.28,0],[.28,0,1,0],[1,0,1,.45],[1,.45,.56,.45]],
 I:[[.5,0,.5,1],[.12,0,.88,0],[.12,1,.88,1]],
 K:[[0,0,0,1],[0,.43,1,1],[0,.43,1,0]],
 L:[[0,1,0,0],[0,0,1,0]],
 M:[[0,0,0,1],[0,1,.5,.45],[.5,.45,1,1],[1,1,1,0]],
 N:[[0,0,0,1],[0,1,1,0],[1,0,1,1]],
 U:[[0,1,0,.23],[0,.23,.24,0],[.24,0,.76,0],[.76,0,1,.23],[1,.23,1,1]],
 O:[[.2,0,0,.22],[0,.22,0,.78],[0,.78,.2,1],[.2,1,.8,1],[.8,1,1,.78],[1,.78,1,.22],[1,.22,.8,0],[.8,0,.2,0]],
 R:[[0,0,0,1],[0,1,.7,1],[.7,1,1,.72],[1,.72,.7,.51],[.7,.51,0,.51],[.46,.51,1,0]],
 T:[[0,1,1,1],[.5,1,.5,0]],
 1:[[.18,.76,.55,1],[.55,1,.55,0],[.19,0,.88,0]],
 2:[[0,.82,.24,1],[.24,1,.79,1],[.79,1,1,.78],[1,.78,0,0],[0,0,1,0]],
 3:[[0,1,1,1],[1,1,.6,.52],[.6,.52,1,.36],[1,.36,.82,0],[.82,0,0,0]],
 4:[[.72,0,.72,1],[.72,1,0,.31],[0,.31,1,.31]],
 5:[[1,1,0,1],[0,1,0,.58],[0,.58,.73,.58],[.73,.58,1,.39],[1,.39,1,.21],[1,.21,.74,0],[.74,0,0,0]]
}
function letrero(k,e,u,v,y,palabra,h,color){
 const w=h*.65,espacio=w*.38
 for(const [i,l] of [...palabra].entries()){
  const x=u+(i-(palabra.length-1)*.5)*(w+espacio)-w*.5
  for(const [a,b,c,d] of letras[l]??[]){
   k.rod(desde(e,x+a*w,v),desde(e,x+c*w,v),y+b*h,y+d*h,h*.058,color,4)
  }
 }
}

const ejeAndén26=eje([-2897.1,5363.0],[-2806.7,5415.2])
const ejeCalle44=eje([-2610.8,5004.6],[-2491.7,5073.1])
const ejeCra59=eje([-2733.9,5063.9],[-2693.6,4994.3])
const tramosReja59=[[6,24],[35,57],[67,76]]
const retiroReja59=-6.35

function* campus(k,id,n){
 if(id==='-10_20'){
  k.andén(ejeCalle44,1,129,-1.8,2.15,'#a6a190',.18)
  for(const u of [15,44,73,106,124]){
   jardin(k,ejeCalle44,u,3.4,6.8,2.45,n)
   if(n)banco(k,ejeCalle44,u+3,-.65,n)
   yield
  }
 }
 if(id==='-11_20'){
  k.andén(ejeCra59,1,79,-1.6,2.4,'#a49989',.18)
  for(const [inicio,fin] of tramosReja59){
   for(let u=inicio;u<fin;u+=3.6){
    const w=Math.min(3.6,fin-u),centro=u+w*.5
    const y=k.fijo(desde(ejeCra59,centro,retiroReja59),-.04)
    k.caja(ejeCra59,centro,retiroReja59,y,w,.43,.27,'#825c49','brick')
    for(const h of [.53,1.27,1.53])k.caja(ejeCra59,centro,retiroReja59,y+h,w,.055,.066,'#bdc0b6')
    const postes=n===2?7:n===1?4:2
    for(let i=0;i<postes;i++)k.caja(ejeCra59,u+w*i/postes,retiroReja59,y+.43,.055,1.2,.055,'#909b95')
    yield
   }
  }
  if(n)for(const u of [12,38,65]){
   luz(k,ejeCra59,u,-3.2,n)
   yield
  }
 }
 if(id==='-11_22'){
  k.andén(ejeAndén26,10,66,4,2.7,'#a9a18c',.17)
  for(const u of [17,42,63]){
   if(n)luz(k,ejeAndén26,u,4.2,n)
   yield
  }
 }
}

export function murosInstitucionales(id,rect){
 if(id!=='-11_20')return
 const giro=Math.atan2(ejeCra59.dz,ejeCra59.dx)
 for(const [a,b] of tramosReja59)rect(...desde(ejeCra59,(a+b)*.5,retiroReja59),b-a,.27,giro)
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasDistritoCAN.includes(t.id))return
 const k=herramientas(b,altura,T)
 const predios=new Map(d[1].map(([id,,,p])=>[id,p]))
 for(const [id,h,tipo] of edificios[t.id]??[]){
  const p=predios.get(id)
  if(!p)continue
  if(tipo==='prisma'){
   yield* prisma(k,n)
  }else if(tipo==='domo')yield* domo(k,p,n)
  else yield* institucional(k,p,h,tipo,n)
 }
 yield* maloka(k,t.id,n)
 yield* campus(k,t.id,n)
}
