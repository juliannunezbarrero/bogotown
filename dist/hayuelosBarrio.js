// Entorno del Centro Comercial Hayuelos: Jumbo con easy y Smart Fit al sur de
// la calle 20, el conjunto Portal de Modelia I al otro lado de la carrera 82 y
// Bosques de Hayuelos sobre la avenida Ferrocarril, al occidente de la
// avenida Ciudad de Cali. Todo se describe en el marco local del centro
// comercial (u paralelo a Ferrocarril, v paralelo a la carrera 82), en el que
// estas manzanas también son ortogonales.
import {L,local,marco,materialMarca,taller,perfilLosa,desplazamientoJumbo,galponesJumbo,predioJumbo,zonasDespejadas} from './hayuelos.js'
// La manzana de Jumbo cambia la colisión catastral por la trasladada.
export {huellasHayuelos} from './hayuelos.js'
export {predioJumbo}

export const predioPortal=2207364664
export const prediosBosques=[2206082572,2206082573,2206082574,2206082575,2206082576,2206082577]
// Porto Hayuelos: torres de diez pisos del catastro; se omiten los volúmenes
// menores de 50 m², que son casetas.
export const prediosPorto={'-28_23':[2206512641,2206512642,2206512644,2206512645,2206512646,2206512647,2206512648,2206512649,2206512650,2206512651,2206512652,2206512653,2206512654,2206512655,2206512656,2206512657,2206512658,2206512659,2206512660],
 '-28_24':[2206516736,2206516737,2206516738,2206516739,2206516740,2206516741,2206516742,2206516743]}
export const celdaJumbo='-28_22',celdaPortal='-26_21',celdaBosques='-29_20',celdaGalpones='-27_22'
export const celdasBarrio=[celdaJumbo,celdaPortal,celdaBosques,...Object.keys(prediosPorto),celdaGalpones]
export function sustituye(id,sector){
 if(sector===celdaJumbo)return id===predioJumbo
 if(sector===celdaGalpones)return galponesJumbo.includes(id)
 if(sector===celdaPortal)return id===predioPortal
 if(sector===celdaBosques)return prediosBosques.includes(id)
 if(prediosPorto[sector])return prediosPorto[sector].includes(id)
 return false
}

const ladrilloJumbo='#d29a73',concretoClaro='#dcd8cf',granate='#6e2230',blanco='#eeede8'
const ladrilloConjunto='#c9764f',reja='#1d1f20'
const N=[0,-1],Sur=[0,1],E=[1,0],W=[-1,0]

// Ventana con marco claro y alféizar; el vidrio refleja el entorno.
function ventana(k,n,u0,v0,u1,v1,y0,y1,normal,marco='#f2f1ec'){
 const [nu,nv]=normal,d=.05
 k.paño('glass','#4f6466',u0+nu*d,v0+nv*d,u1+nu*d,v1+nv*d,y0,y1,normal)
 if(n===2){
  const e=.08
  k.paño('solid',marco,u0+nu*(d+.02),v0+nv*(d+.02),u1+nu*(d+.02),v1+nv*(d+.02),y0-e,y0,normal)
  k.paño('solid',marco,u0+nu*(d+.02),v0+nv*(d+.02),u1+nu*(d+.02),v1+nv*(d+.02),y1,y1+e,normal)
 }
}
// Reja negra de barrotes sobre muro bajo de ladrillo, entre dos puntos.
// Un barrote es una sola cara: el material sólido se ve por ambos lados.
function* rejaSobreMuro(k,n,u0,v0,u1,v1,normal,{base=.5,alto=2.1,color=ladrilloConjunto}={}){
 const l=Math.hypot(u1-u0,v1-v0),du=(u1-u0)/l,dv=(v1-v0)/l,[nu,nv]=normal
 const tramo=n===2?6:n?12:24
 for(let t=0;t<l-.01;t+=tramo){
  const a=t,b=Math.min(l,t+tramo),pu=s=>u0+du*s,pv=s=>v0+dv*s
  const y=Math.max(k.suelo(pu(a),pv(a)),k.suelo(pu(b),pv(b)))
  k.caja('brick',color,Math.min(pu(a),pu(b))-Math.abs(nu)*.15,Math.min(pv(a),pv(b))-Math.abs(nv)*.15,Math.max(pu(a),pu(b))+Math.abs(nu)*.15,Math.max(pv(a),pv(b))+Math.abs(nv)*.15,'suelo',y+base)
  for(const h of [y+base+.12,y+alto-.08])k.paño('steel',reja,pu(a),pv(a),pu(b),pv(b),h,h+.06,normal)
  if(n){
   const paso=n===2?.4:1.2
   for(let s=a+paso/2;s<b;s+=paso)k.cara('solid',reja,[k.P(pu(s)-du*.02,pv(s)-dv*.02,y+base),k.P(pu(s)+du*.02,pv(s)+dv*.02,y+base),k.P(pu(s)+du*.02,pv(s)+dv*.02,y+alto),k.P(pu(s)-du*.02,pv(s)-dv*.02,y+alto)],null,[nu,0,nv])
  }
  yield
 }
}

// ── Jumbo y easy (Cencosud), Smart Fit ──────────────────────────────────────
// Fotos de calle de marzo de 2025 desde la calle 19A
// y la calle 20 (TzgT81OnDtxartlFFwAtZQ): ladrillo claro con pilastras de
// concreto, franja alta de ventanas, torre con los discos de Jumbo y easy,
// pérgola curva blanca en la entrada y aviso de Smart Fit en la cara norte.
// Satélite 2026: cubierta blanca plana con claraboyas y galería de locales al
// occidente.
function* jumbo(k,n,q,y0){
 const H=11.2
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length],l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  const nu=-(v1-v0)/l,nv=(u1-u0)/l,normal=[nu,nv]
  k.paño('brick',ladrilloJumbo,u0,v0,u1,v1,'suelo',y0+H,normal)
  // Zócalo y dos bandas de concreto claro.
  k.paño('cement',concretoClaro,u0+nu*.04,v0+nv*.04,u1+nu*.04,v1+nv*.04,'suelo',y0+.6,normal)
  if(n)for(const h of [4.2,6.9])k.paño('solid',concretoClaro,u0+nu*.05,v0+nv*.05,u1+nu*.05,v1+nv*.05,y0+h,y0+h+.3,normal)
  k.paño('solid','#d6d2c8',u0+nu*.1,v0+nv*.1,u1+nu*.1,v1+nv*.1,y0+H,y0+H+.35,normal)
  // Franja alta de ventanas y pilastras cada 7,5 m en los frentes largos.
  if(l>12){
   const du=(u1-u0)/l,dv=(v1-v0)/l
   for(let t=1;t<l-1;t+=7.5){
    const a=t+.6,b=Math.min(t+6.9,l-.6)
    if(b-a>1)ventana(k,n,u0+du*a,v0+dv*a,u0+du*b,v0+dv*b,y0+8.2,y0+9.9,normal,'#c9c6bd')
    if(n)k.caja('cement',concretoClaro,u0+du*t+nu*.01-.3,v0+dv*t+nv*.01-.3,u0+du*t+nu*.35+.3,v0+dv*t+nv*.35+.3,'suelo',y0+H+.1,{tapa:false})
   }
  }
  if(i%3===2)yield
 }
 k.losa('cement','#e6e4de',q,y0+H)
 // Claraboyas lineales sobre la cubierta blanca.
 if(n)for(let u=8;u<86;u+=n===2?9:18)k.caja('glass','#8fa9ad',u,248,u+1.6,376,y0+H,y0+H+.7)
 yield
 // Torre suroccidental con los discos de Jumbo y easy hacia la calle 19A.
 k.caja('brick',ladrilloJumbo,1.9,377,21,390.9,'suelo',y0+15.2)
 k.caja('solid','#d6d2c8',1.7,376.8,21.2,391.1,y0+15.2,y0+15.6)
 if(n)for(const h of [11.6,12.8,14])k.paño('solid',concretoClaro,1.9,390.95,4.6,390.95,y0+h,y0+h+.28,Sur)
 k.rotulo('jumbo',8.2,390.9,0,1,y0+10.4,3.4)
 k.rotulo('easy',15,390.9,0,1,y0+10.4,3.4)
 // Pérgola curva blanca sobre la entrada, delante de la torre de los discos:
 // (calle 19A, marzo de 2025) y satélite, u 22 a
 // 38 ya trasladada. Antes quedaba unos 25 m al oriente, frente a ladrillo
 // ciego. Las puertas vidriadas están en la base de la torre.
 const ua=1.5,ub=14.5,va=391,arco=[[0,0],[1.5,1.1],[3,1.5],[4.5,1.1],[5.8,0]]
 for(let j=0;j<arco.length-1;j++){
  const [a,ha]=arco[j],[c,hc]=arco[j+1]
  k.cara('solid','#f4f4f1',[k.P(ua,va+a,y0+3.4+ha),k.P(ub,va+a,y0+3.4+ha),k.P(ub,va+c,y0+3.4+hc),k.P(ua,va+c,y0+3.4+hc)],null,[0,1,0])
  k.cara('solid','#d9dad6',[k.P(ua,va+a,y0+3.4+ha),k.P(ub,va+a,y0+3.4+ha),k.P(ub,va+c,y0+3.4+hc),k.P(ua,va+c,y0+3.4+hc)].map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,0])
 }
 if(n)for(let u=ua;u<=ub;u+=n===2?2:4)k.caja('steel','#e9ebec',u-.08,va+5.6,u+.08,va+5.9,'suelo',y0+3.4,{tapa:false})
 ventana(k,n,3,390.95,13,390.95,y0+.15,y0+3.2,Sur,'#d9dad6')
 yield
 // Galería de locales al occidente con alero continuo.
 for(const [u,va,vb] of [[-9,283,353.6],[-.8,234,281.6]]){
  k.caja('solid','#efeeea',u-3.6,va,u,vb,y0+3.3,y0+3.7,{fondo:true})
  if(n)for(let v=va+.5;v<vb-2;v+=n===2?4.5:9)ventana(k,n,u,v,u,v+3.6,y0+.15,y0+3,W,'#d9dad6')
  if(n)for(let v=va+1;v<vb;v+=n===2?6:12)k.caja('steel','#b9bec0',u-3.5,v-.07,u-3.36,v+.07,'suelo',y0+3.3,{tapa:false})
 }
 yield
 // Smart Fit: panel gris azulado en lo alto de la cara norte.
 k.paño('solid','#57616c',3,233.05,15.4,233.05,y0+8.6,y0+10.3,N)
 k.rotulo('smartfit',9.2,233.03,0,-1,y0+8.9,1.15)
 // Acceso de servicio cubierto desde la calle 20 (OSM 69421836) en la cara
 // norte y descanso de concreto frente a la entrada sur.
 k.paño('solid','#1b1c1e',83.6,233.82,87.4,233.82,'suelo',k.suelo(85.5,233.9,3.6),N)
 k.paño('solid','#e3b622',83.4,233.8,87.6,233.8,k.suelo(85.5,233.9,3.6),k.suelo(85.5,233.9,3.9),N)
 k.caja('cement','#cfcac1',1.5,391,14.5,393.8,'suelo',y0+.02)
 yield
}

// Galpones de un piso al oriente de Jumbo, con el mismo traslado catastral.
function* galpon(k,n,q,y0,pisos){
 const H=pisos*3.6+.6
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length],l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  const normal=[-(v1-v0)/l,(u1-u0)/l]
  k.paño('cement','#c9c5bb',u0,v0,u1,v1,'suelo',y0+H,normal)
  if(n)k.paño('solid','#8d8a83',u0+normal[0]*.04,v0+normal[1]*.04,u1+normal[0]*.04,v1+normal[1]*.04,'suelo',y0+.5,normal)
  // Canal metálico bajo el borde de la cubierta.
  if(n===2)k.paño('steel','#7f8385',u0+normal[0]*.06,v0+normal[1]*.06,u1+normal[0]*.06,v1+normal[1]*.06,y0+H-.3,y0+H+.05,normal)
 }
 k.losa('steel','#9ba0a3',q,y0+H)
 yield
}

// ── Portal de Modelia I (Cra. 82 n.º 21-82) ─────────────────────────────────
// Fotos de calle de marzo de 2025 desde la carrera 82,
// la calle 21 (portería) y la avenida Ferrocarril (_DYocyVhFCfbc893ObyxmQ):
// barras de seis pisos en ladrillo con bahías granate, franjas blancas de
// escalera, reja negra sobre muro bajo y jardín. Satélite 2026: cuatro hileras
// escalonadas paralelas a la carrera 82, cubiertas grises y parqueo con
// cubiertas azules en la esquina suroccidental.
export const hilerasPortal=[[220,-20,44],[243,-20,60],[267,-20,70],[291,-12,70]]
const pisoPortal=2.55,pisosPortal=6
function* unidad(k,n,ua,va,y0,par){
 const fondo=11,largo=14,H=pisoPortal*pisosPortal+.5,ub=ua+fondo,vb=va+largo
 k.caja('brick',ladrilloConjunto,ua,va,ub,vb,'suelo',y0+H,{tapa:false})
 // Cubierta a dos aguas en teja gris oscura, cumbrera paralela a v.
 const cu=(ua+ub)/2,yc=y0+H+1.5
 for(const [a,s] of [[ua-.3,-1],[ub+.3,1]])k.cara('solid','#56595b',[k.P(a,va-.3,y0+H),k.P(a,vb+.3,y0+H),k.P(cu,vb+.3,yc),k.P(cu,va-.3,yc)],null,[s*.5,1,0])
 for(const [v,s] of [[va,-1],[vb,1]])k.cara('brick',ladrilloConjunto,[k.P(ua,v,y0+H),k.P(ub,v,y0+H),k.P(cu,v,yc)],null,[0,0,s])
 // Fachadas largas: franja blanca de escalera, bahías granate y ladrillo.
 for(const [f,normal] of [[ua,W],[ub,E]]){
  const s=normal[0],off=f+s*.03
  const desde=par?0:largo-2.4
  k.caja('solid',blanco,Math.min(f,f+s*.35),va+desde,Math.max(f,f+s*.35),va+desde+2.4,'suelo',y0+H+.3)
  for(const [a,b] of par?[[2.4,5.6],[12.8,14]]:[[0,1.2],[8.4,11.6]])
   k.paño('solid',granate,off,va+a,off,va+b,'suelo',y0+H,normal)
  if(n===2)for(let h=y0+.8;h<y0+H;h+=.7)k.paño('solid','#cfcdc6',f+s*.37,va+desde,f+s*.37,va+desde+2.4,h,h+.05,normal)
  if(n)for(let p=0;p<pisosPortal;p++){
   const y=y0+.9+p*pisoPortal
   const ladr=par?[[6.4,8.1],[10,11.7]]:[[2.3,4],[5.9,7.6]]
   for(const [a,b] of ladr)ventana(k,n,f,va+a,f,va+b,y,y+1.35,normal)
   const g=par?[3.4,4.6]:[9.4,10.6]
   ventana(k,n,f,va+g[0],f,va+g[1],y+.1,y+1.3,normal)
   if(n===2)ventana(k,n,f+s*.35,va+desde+.8,f+s*.35,va+desde+1.6,y+.6,y+1.3,normal,blanco)
   if(p%3===2)yield
  }
 }
 // Testeros con dos ventanas por piso.
 if(n)for(const [v,normal] of [[va,N],[vb,Sur]])for(let p=0;p<pisosPortal;p++){
  const y=y0+.9+p*pisoPortal
  for(const a of [2.6,6.8])ventana(k,n,ua+a,v,ua+a+1.4,v,y,y+1.2,normal)
 }
 yield
}
function* portalModelia(k,n){
 for(const [j,[ua,va,vb]] of hilerasPortal.entries()){
  // Las unidades se escalonan 1,6 m como en la vista satelital.
  for(let v=va,i=0;v<vb-6;v+=14,i++){
   const u=ua+(i%2)*1.6,y=k.suelo(u+5.5,v+7)
   yield* unidad(k,n,u,v,y,(i+j)%2===0)
  }
 }
 // Jardín interior, senderos de adoquín y parqueo con cubiertas azules.
 const r=(u,v,d)=>k.suelo(u,v,d)
 for(const [a,b] of [[232.5,242],[256,265.5],[280,289.5]])
  k.losa('pavers','#c56a4e',[[a+3.2,-18],[a+3.2,72],[a+5.2,72],[a+5.2,-18]],(u,v)=>r(u,v,.08))
 yield
 for(let v=50;v<75;v+=5.2){
  k.caja('steel','#2f63b4',217,v,241,v+4.8,r(229,v+2.4,2.6),r(229,v+2.4,2.75),{fondo:true})
  if(n)for(const u of [217.3,240.6])k.caja('steel','#9da3a6',u-.06,v+2.34,u+.06,v+2.46,'suelo',r(229,v+2.4,2.6),{tapa:false})
 }
 yield
 // Reja perimetral sobre muro bajo: carrera 82, Ferrocarril y calle 21.
 yield* rejaSobreMuro(k,n,215.6,78,215.6,-23.5,W)
 yield* rejaSobreMuro(k,n,215.6,-23.5,310,-23.5,N)
 yield* rejaSobreMuro(k,n,215.6,78,249.4,78,Sur)
 yield* rejaSobreMuro(k,n,264,78,310,78,Sur)
 // Portería sobre la calle 21: pórtico granate, rampa vehicular con flechas,
 // talanquera, paso peatonal con escalones y marquesina curva.
 const y=r(256,78,0)
 for(const u of [249.4,264])k.caja('solid',granate,u-.35,77.6,u+.35,78.4,'suelo',y+4.4)
 k.caja('solid',granate,249,77.4,264.4,78.6,y+3.6,y+4.4,{fondo:true})
 k.paño('solid','#f1efe8',252.6,78.62,256.6,78.62,y+3.7,y+4.3,Sur)
 k.losa('cement','#a9a59c',[[256.4,70],[256.4,84],[263.6,84],[263.6,70]],(u,v)=>r(u,v,.1))
 if(n)for(const v of [73,80])for(const u of [258,261.4])
  k.losa('paint','#e7b81d',[[u,v],[u+.8,v+1.4],[u+.5,v+1.4],[u+.5,v+2.6],[u-.5,v+2.6],[u-.5,v+1.4],[u-.8,v+1.4]].map(([a,b])=>[a,b]),(uu,vv)=>r(uu,vv,.13))
 k.caja('solid','#d9d6cf',256,77.7,256.4,78.3,'suelo',y+1.1)
 k.caja('solid','#e8e6e0',256.3,77.92,263.4,78.08,y+.95,y+1.07)
 if(n)for(let u=256.8;u<263;u+=1.4)k.caja('solid','#c4262e',u,77.91,u+.6,78.09,y+.96,y+1.06,{tapa:false})
 // Caseta de vigilancia y paso peatonal.
 k.caja('brick',ladrilloConjunto,250.2,72,253.6,76.4,'suelo',y+2.8)
 ventana(k,n,250.6,76.4,253.2,76.4,y+1,y+2.3,Sur)
 const arco=[[0,0],[1,.45],[2,.6],[3,.45],[4,0]]
 for(let j=0;j<arco.length-1;j++){
  const [a,ha]=arco[j],[c,hc]=arco[j+1]
  k.cara('solid','#e9ece9',[k.P(250+a,77,y+2.9+ha),k.P(250+c,77,y+2.9+hc),k.P(250+c,81,y+2.9+hc),k.P(250+a,81,y+2.9+ha)],null,[0,1,0])
  k.cara('solid','#cfd3d1',[k.P(250+a,77,y+2.9+ha),k.P(250+c,77,y+2.9+hc),k.P(250+c,81,y+2.9+hc),k.P(250+a,81,y+2.9+ha)].map(q=>[q[0],q[1]-.05,q[2]]),null,[0,-1,0])
 }
 for(let i=0;i<3;i++)k.caja('cement','#bcb8ae',250.2,78.6+i*.35,254,81,'suelo',y+.17*(3-i))
 yield
}

// ── Bosques de Hayuelos ─────────────────────────────────────────────────────
// Fotos de calle de marzo de 2025 sobre la avenida Ferrocarril
// (pano 4.66684,-74.13166): bloques de ladrillo de seis y siete pisos con
// balcones, muro de ladrillo y reja negra en el lindero norte.
function* bloque(k,n,q,y0,pisos,acento=null){
 const H=pisos*2.6+.4
 for(let i=0;i<q.length;i++){
  const [u0,v0]=q[i],[u1,v1]=q[(i+1)%q.length],l=Math.hypot(u1-u0,v1-v0)
  if(l<.05)continue
  const nu=-(v1-v0)/l,nv=(u1-u0)/l,normal=[nu,nv]
  k.paño('brick',ladrilloConjunto,u0,v0,u1,v1,'suelo',y0+H,normal)
  // Porto Hayuelos: el primer cuarto de cada frente largo va en gris oscuro,
  // con balcones vidriados, como en fotos de calle de septiembre de 2025.
  if(acento&&l>8){
   const du=(u1-u0)/l,dv=(v1-v0)/l,b=l*.26
   k.paño('solid',acento,u0+nu*.04,v0+nv*.04,u0+du*b+nu*.04,v0+dv*b+nv*.04,y0+2.6,y0+H+.6,normal)
   if(n)for(let p=1;p<pisos;p++)k.paño('glass','#9fb5b8',u0+du*.4+nu*.08,v0+dv*.4+nv*.08,u0+du*(b-.4)+nu*.08,v0+dv*(b-.4)+nv*.08,y0+p*2.6+.15,y0+p*2.6+1.1,normal)
  }
  k.paño('solid','#b8b2a6',u0+nu*.06,v0+nv*.06,u1+nu*.06,v1+nv*.06,y0+H-.25,y0+H+.1,normal)
  if(n&&l>2.8){
   const du=(u1-u0)/l,dv=(v1-v0)/l,c=Math.floor((l-.8)/3.1)
   const t0=(l-c*3.1)/2
   for(let j=0;j<c;j++){
    const a=t0+j*3.1+.75,b=a+1.5
    for(let p=0;p<pisos;p++){
     const y=y0+.9+p*2.6
     ventana(k,n,u0+du*a,v0+dv*a,u0+du*b,v0+dv*b,y,y+1.3,normal)
    }
   }
  }
  if(i%2===1)yield
 }
 k.losa('cement','#8c8a85',q,y0+H)
 yield
}
const linderoBosques=[[-367.8,-19.7],[-290.5,-18.2]]
function* bosques(k,n,d){
 for(const p of d[1]){
  if(!prediosBosques.includes(p[0]))continue
  let q=p[3].map(([x,z])=>local(x,z))
  const area=q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)
  if(area>0)q=q.reverse()
  const c=q.reduce((s,a)=>[s[0]+a[0]/q.length,s[1]+a[1]/q.length],[0,0])
  yield* bloque(k,n,q,k.suelo(...c),p[1])
 }
 const [[a,b],[c,e]]=linderoBosques
 yield* rejaSobreMuro(k,n,a,b,c,e,N,{base:1.1,alto:2.4})
}
export function murosInstitucionales(celda,guardar){
 if(celda!==celdaBosques)return
 // La reja del lindero norte es sólida; el resto del predio ya lo es.
 const [[a,b],[c,e]]=linderoBosques,l=Math.hypot(c-a,e-b)
 for(let t=0;t<l;t+=10){
  const s=Math.min(10,l-t),m=t+s/2
  const u=a+(c-a)*m/l,v=b+(e-b)*m/l
  const [x,z]=L(u,v)
  guardar(x,z,s,.3,Math.atan2(.3180,.9481)+Math.atan2(e-b,c-a))
 }
}

// Huella catastral en el marco local, con el interior a la izquierda.
function anillo(ring){
 let q=ring.map(([x,z])=>local(x,z))
 const area=q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)
 return area>0?q.reverse():q
}
const marcoJumbo=marco(L(...desplazamientoJumbo),.9481,.3180)
export const nivelJumbo=altura=>Math.max(altura(...L(50+desplazamientoJumbo[0],310+desplazamientoJumbo[1])),perfilLosa(altura).plaza(13.5))
// Huella trasladada de Jumbo en el marco local, para despejar el arbolado.
const huellaJumbo=[[13.5,358.3],[13.7,286.3],[21.7,286.4],[21.8,237.6],[41.8,237.7],[41.9,227.6],[66.8,228.3],[66.8,230.9],[73.7,230.9],
 [73.7,238.4],[132,238.5],[131.9,283.2],[152.6,283.2],[152.5,310.7],[126.1,310.5],[126.1,334.6],[150.1,334.6],[150,368.6],[111.4,368.5],
 [111.3,394.7],[24.2,395],[22,379.6],[21.5,378.4],[21.5,358.4]]
const dentro=([u,v],q)=>{
 let s=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,e]=q[j]
  if((b>v)!==(e>v)&&u<(c-a)*(v-b)/(e-b)+a)s=!s
 }
 return s
}
// Árboles del inventario que quedarían bajo la plataforma o dentro de Jumbo.
export function arboladoOnce(celda,d){
 if(celda!==celdaJumbo&&celda!==celdaGalpones)return
 const zonas=zonasDespejadas.slice(-2)
 d[3]=d[3].filter(a=>{
  const p=local(a[0],a[1])
  return !zonas.some(([u0,u1,v0,v1])=>p[0]>u0&&p[0]<u1&&p[1]>v0&&p[1]<v1)&&!dentro(p,huellaJumbo)
 })
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasBarrio.includes(t.id))return
 materialMarca(mats,T)
 const k=taller(b,altura,T)
 // La manzana de Jumbo se dibuja con un marco trasladado: las cifras de
 // jumbo() siguen en coordenadas del catastro y caen sobre la huella de OSM.
 const [du,dv]=desplazamientoJumbo,kj=taller(b,altura,T,marcoJumbo)
 if(t.id===celdaJumbo){
  const casa=d[1].find(([id])=>id===predioJumbo)
  if(!casa)return
  // El piso de Jumbo sube hasta la plaza alta donde esta lo exige.
  yield* jumbo(kj,n,anillo(casa[3]),nivelJumbo(altura))
 }
 if(t.id===celdaGalpones)for(const p of d[1]){
  if(!galponesJumbo.includes(p[0]))continue
  const q=anillo(p[3]),c=q.reduce((s,a)=>[s[0]+a[0]/q.length,s[1]+a[1]/q.length],[0,0])
  yield* galpon(kj,n,q,altura(...L(c[0]+du,c[1]+dv)),p[1])
 }
 if(t.id===celdaPortal)yield* portalModelia(k,n)
 if(t.id===celdaBosques)yield* bosques(k,n,d)
 if(prediosPorto[t.id])for(const p of d[1]){
  if(!prediosPorto[t.id].includes(p[0]))continue
  let q=p[3].map(([x,z])=>local(x,z))
  const area=q.reduce((s,a,i)=>s+a[0]*q[(i+1)%q.length][1]-a[1]*q[(i+1)%q.length][0],0)
  if(area>0)q=q.reverse()
  const c=q.reduce((s,a)=>[s[0]+a[0]/q.length,s[1]+a[1]/q.length],[0,0])
  yield* bloque(k,n,q,k.suelo(...c),p[1],'#5f6365')
 }
}
