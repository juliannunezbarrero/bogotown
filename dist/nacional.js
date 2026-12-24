// Plantas del catastro y OpenStreetMap, proyectadas a metros de la ciudad.
// Los demás edificios del campus van en campusNacional.js, que usa estas herramientas.
const edificios=[
 ["Auditorio León de Greiff","-3_22",2217489923,15,"auditorio"],
 ["Pabellón 3","-6_26",2216400434,12,"boveda",[[-1429.1,6651.2],[-1333.7,6624.2],[-1342.4,6593.2],[-1342.9,6591.3],[-1350.5,6564.1],[-1452.9,6593.1],[-1438.0,6646.5]]],
 ["Pabellones 18–23","-6_26",2216400434,15,"pabellon",[[-1377.8,6339.8],[-1379.0,6342.1],[-1440.6,6456.3],[-1486.5,6431.0],[-1424.1,6315.2]]],
 ["Pabellón 17","-6_26",2216400434,12,"pabellon",[[-1440.6,6456.3],[-1429.9,6462.2],[-1436.0,6472.9],[-1449.8,6497.5],[-1458.7,6513.2],[-1468.6,6507.7],[-1515.0,6481.9],[-1501.5,6457.8],[-1486.5,6431.0]]],
 ["Pabellones 10–16","-6_26",2216400434,14,"boveda",[[-1515.0,6481.9],[-1581.4,6601.9],[-1539.3,6625.2],[-1538.5,6625.7],[-1535.8,6627.2],[-1468.6,6507.7]]],
 ["Pabellón 1","-6_26",2216400434,13,"boveda",[[-1335.2,6646.4],[-1319.0,6654.9],[-1316.8,6656.0],[-1296.9,6666.4],[-1312.4,6695.5],[-1331.6,6730.4],[-1335.2,6737.0],[-1372.8,6717.5],[-1370.8,6713.9],[-1367.2,6707.0],[-1359.7,6692.7]]],
 ["Hilton Corferias","-6_26",2216400434,55,"hilton",[[-1284.3,6608.5],[-1248.8,6650.0],[-1276.3,6673.7],[-1294.0,6705.6],[-1312.4,6695.5],[-1296.9,6666.4],[-1293.3,6660.4],[-1279.6,6648.4],[-1284.0,6643.3],[-1301.4,6623.2]]],
 ["Administración Corferias","-6_26",2216400434,8,"pabellon",[[-1331.6,6730.4],[-1302.1,6747.5],[-1268.9,6686.8],[-1248.8,6650.0],[-1284.3,6608.5],[-1301.4,6623.2],[-1284.0,6643.3],[-1293.3,6660.4],[-1296.9,6666.4],[-1312.4,6695.5]]],
 ["Pabellón 4","-6_26",2216400436,10,"pabellon"],
 ["Pabellón 6","-5_26",2216773122,12,"boveda",[[-1325.0,6522.9],[-1299.3,6515.7],[-1297.5,6515.2],[-1266.0,6506.4],[-1292.9,6409.9],[-1352.0,6426.5]]],
 ["Pabellón 8","-5_26",2216773129,9,"pabellon"],
 ["Pabellón 5","-5_26",2216773124,7,"pabellon",[[-1360.6,6497.5],[-1345.0,6506.3],[-1349.7,6514.4],[-1352.1,6518.6],[-1361.8,6513.1],[-1367.6,6509.8]]],
 ["Pabellón 5A","-5_26",2216773123,7,"pabellon",[[-1375.0,6505.5],[-1384.3,6500.2],[-1394.1,6494.6],[-1373.4,6458.9],[-1354.4,6469.8],[-1357.6,6475.4]]],
 ["Pabellón 7","-5_26",2216773128,9,"pabellon"],
 ["Ágora Bogotá","-6_27",2216404487,50,"agora",[[-1631.3,6747.2],[-1614.0,6756.9],[-1557.1,6788.5],[-1516.4,6716.4],[-1571.4,6685.8],[-1590.6,6675.1]]],
 ["Hotel Esmeralda","-6_26",2216400388,10,"hotel"],
 ["Hotel Santafé Real","-7_26",2216019470,17,"hotel"],
 ["Hotel Platinum","-7_26",2216019578,16,"hotel"],
 ["Hotel Ferrovial","-7_27",2216023576,14,"hotel"],
 ["Hotel La Estación","-7_27",2216023565,12,"hotel"],
]
const plazaChe=[[-810.8,5625.7],[-815.2,5632.2],[-838.6,5666.0],[-840.5,5668.8],[-843.3,5666.9],[-875.2,5645.3],[-893.2,5633.1],[-889.1,5627.2],[-863.4,5589.9],[-840.0,5605.8],[-821.3,5618.5]]
const cubierta26=[[-845.2,5987.9],[-846.4,5981.8],[-832.1,5979.0],[-826.7,5977.9],[-820.9,5976.8],[-810.7,5974.8],[-800.0,5972.6],[-798.8,5978.8],[-819.8,5982.9]]

const porteria26=2217498161
const acero='#444945'
const vidrio='#405456'
const blanco='#ddd9cd'
const yeso='#cac6b8'
const sueloFeria='#98958b'
const celdasSuelo=['-2_22','-3_22','-3_23','-3_24','-5_26','-6_26','-6_27','-7_26']
export const celdasNacional=[...new Set([...celdasSuelo,...edificios.map(p=>p[1])])]
export const reemplazosNacional=Object.fromEntries(celdasNacional.map(id=>[
 id,[...new Set(edificios.filter(p=>p[1]===id).map(p=>p[2]))]
]))
reemplazosNacional['-3_24'].push(porteria26)

export function sustituye(predio,id){
 return reemplazosNacional[id]?.includes(predio)??false
}

export const area=p=>p.reduce((s,[x,z],i)=>{
 const [u,v]=p[(i+1)%p.length]
 return s+x*v-z*u
},0)
export const horario=p=>area(p)>0?p:p.slice().reverse()
export const centro=p=>p.reduce(([u,v],[x,z])=>[u+x/p.length,v+z/p.length],[0,0])
const mezcla=(a,b,t)=>a+(b-a)*t
export const entre=(a,b,t)=>[mezcla(a[0],b[0],t),mezcla(a[1],b[1],t)]
export function borde(a,q){
 const largo=Math.hypot(q[0]-a[0],q[1]-a[1])
 return {a,q,largo,ux:(q[0]-a[0])/largo,uz:(q[1]-a[1])/largo}
}
export function desde(e,u,v=0){
 return [e.a[0]+u*e.ux+v*e.uz,e.a[1]+u*e.uz-v*e.ux]
}
export function recta(e,u,v,w,d){
 return [desde(e,u-w/2,v-d/2),desde(e,u+w/2,v-d/2),desde(e,u+w/2,v+d/2),desde(e,u-w/2,v+d/2)]
}

const eje26=borde([-845.8,5984.8],[-799.4,5975.7])
// Pabellones de la portería de la Calle 45 (604 y 605 de OSM), a los dos lados de la plazoleta. El eje
// va del cuerpo cerrado, afuera, al marco en voladizo que mira al centro.
const pabellones45=[borde([-543.3,5520.4],[-540.9,5532.1]),borde([-530.9,5575],[-534.2,5563.5])]
export const plazoleta45=[[-572,5524],[-557,5510],[-546.5,5518],[-536,5545],[-529,5562.5],[-531,5578],[-548,5590],[-562,5579],[-568.5,5552]]
const ejeArco=borde([-1264,6595],[-1234,6614])
const pilares26=[3,10,17,32,39,44]
const caseta26=recta(eje26,5,-1.5,7.0,5.3)

export function huellasNacional(id){
 if(id===porteria26)return [
  caseta26,...pilares26.map(u=>recta(eje26,u,1.8,.52,.52)),
  ...pilares26.map(u=>recta(eje26,u,-2.25,.48,.48))
 ]
 const pisos=edificios.filter(p=>p[2]===id&&p[5])
 return pisos.length?pisos.map(p=>p[5]):undefined
}

export function murosInstitucionales(id,rect){
 if(id==='-5_26'){
  const giro=Math.atan2(ejeArco.uz,ejeArco.ux)
  for(const u of [0,ejeArco.largo])rect(...desde(ejeArco,u),2.7,3.25,giro)
 }
 if(id==='-2_22')for(const e of pabellones45){
  const giro=Math.atan2(e.uz,e.ux)
  rect(...desde(e,2.4),4.8,6.4,giro)
  for(const v of [-2.6,2.6])rect(...desde(e,11,v),.36,.36,giro)
 }
}

export function herramientas(b,altura,T){
 const punto=([x,z],y)=>[x,y-altura(x,z),z]
 function paño(e,u,v,y,h,c,m='solid',salida=0){
  if(v-u<.015||h<=0)return
  const a=desde(e,u,salida),q=desde(e,v,salida)
  b.face(m,[punto(q,y),punto(a,y),punto(a,y+h),punto(q,y+h)],c,
   [0,0,(v-u)*.5,0,(v-u)*.5,h*.5,0,h*.5])
 }
 function piso(p,c,elevar,m='solid',inferior=false){
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const f of tris){
   const q=f.map(i=>p[i])
   if((area(q)>0)!==inferior)q.reverse()
   b.face(m,q.map(pt=>punto(pt,elevar(pt))),c,q.flatMap(([x,z])=>[x*.6,z*.6]))
  }
 }
 function prisma(p,y,h,c,techo=c,m='solid'){
  const q=horario(p)
  for(let i=0;i<q.length;i++){
   const e=borde(q[i],q[(i+1)%q.length])
   paño(e,0,e.largo,y,h,c,m)
  }
  piso(q,techo,()=>y+h)
  piso(q,c,()=>y,'solid',true)
 }
 function rod(a,q,y,g,r,c){
  b.rod('solid',c,punto(a,y),punto(q,g),r)
 }
 return {b,altura,punto,paño,piso,prisma,rod}
}

const estilos={
 blanco:{muro:blanco,techo:'#b0aaa0',vano:3.5,piso:3.7},
 pabellon:{muro:'#bbbbb2',techo:'#869092',vano:4.6,piso:4.4},
 boveda:{muro:'#cdcbc0',techo:'#88989b',vano:5.2,piso:4.1},
 hotel:{muro:'#b98670',techo:'#858079',vano:2.9,piso:3.15}
}

function* fachada(k,e,y,h,t,n){
 const {muro,vano,piso}=estilos[t]
 const L=e.largo
 k.paño(e,0,L,y,h,muro)
 if(n===0||L<1.8)return
 const filas=Math.max(1,Math.round(h/piso)),alturaPiso=h/filas
 const vanos=Math.max(1,Math.round(L/vano)),modulo=L/vanos
 for(let i=0;i<filas;i++){
  const yy=y+i*alturaPiso,planta=i===0
  for(let j=0;j<vanos;j++){
   const l=j*modulo,entrada=planta&&j===Math.floor(vanos/2)&&L>9
   const margen=modulo*(entrada?.10:t==='hotel'?.17:.12)
   const base=yy+(entrada?.12:alturaPiso*.33)
   const alto=alturaPiso*(entrada?.70:t==='hotel'?.51:.33)
   if((t==='pabellon'||t==='boveda')&&!entrada&&planta)continue
   k.paño(e,l+margen,l+modulo-margen,base,alto,entrada?'#444841':vidrio,'glass',.025)
   if(n===2){
    k.paño(e,l+margen-.08,l+modulo-margen+.08,base-.12,.12,yeso,'solid',.09)
    k.paño(e,l+.5*modulo-.028,l+.5*modulo+.028,base,alto,acero,'solid',.061)
   }
  }
  if(t==='boveda')k.paño(e,0,L,yy+alturaPiso*.83,.17,yeso,'solid',.065)
  yield
 }
 k.paño(e,0,L,y+h-.22,.23,estilos[t].techo,'solid',.038)
}
export function recortar(p,e,lim,signo){
 const proy=q=>(q[0]-e.a[0])*e.uz-(q[1]-e.a[1])*e.ux
 const lados=[]
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],v=proy(a)-lim,w=proy(b)-lim
  if(signo*v>=0)lados.push(a)
  if(v*w<0)lados.push(entre(a,b,v/(v-w)))
 }
 return lados
}
function* boveda(k,p,y,n){
 const e=p.map((a,i)=>borde(a,p[(i+1)%p.length])).reduce((a,q)=>a.largo>q.largo?a:q)
 const proy=([x,z])=>(x-e.a[0])*e.uz-(z-e.a[1])*e.ux
 const ds=p.map(proy),min=Math.min(...ds),max=Math.max(...ds)
 if(max-min<1)return
 const subir=v=>3.6*Math.sin(Math.PI*Math.min(1,Math.max(0,(v-min)/(max-min))))
 const pasos=n?12:5
 for(let i=0;i<pasos;i++){
  const a=mezcla(min,max,i/pasos),q=mezcla(min,max,(i+1)/pasos)
  const f=recortar(recortar(p,e,a,1),e,q,-1)
  if(f.length<3)continue
  k.piso(f,i%2?'#839397':'#8c9b9c',pt=>y+subir(proy(pt)))
  yield
 }
 for(let i=0;i<p.length;i++){
  const e=borde(p[i],p[(i+1)%p.length])
  const N=Math.ceil(e.largo/4)
  for(let j=0;j<N;j++){
   const a=desde(e,e.largo*j/N),q=desde(e,e.largo*(j+1)/N)
   const h1=subir(proy(a)),h2=subir(proy(q))
   if(Math.max(h1,h2)<.02)continue
   k.b.face('solid',[k.punto(q,y-.02),k.punto(a,y-.02),k.punto(a,y+h1),k.punto(q,y+h2)],'#a2a8a4')
  }
  yield
 }
}

function* acristalado(k,p,y,h,t,n){
 const agora=t==='agora'
 const c=centro(p)
 const pisos=agora?[[0,7,.90],[7,12,.986],[19,11,.945],[30,12,1],[42,8,.95]]:[[0,6,1],[6,h-6,.96]]
 for(const [base,alto,escala] of pisos){
  const q=p.map(a=>entre(c,a,escala))
  const zocalo=agora&&base===0?'#6a787a':'#8a9494'
  k.prisma(q,y+base,alto,zocalo,base+alto>=h?'#a8afad':'#747d7c')
  if(n===0)continue
  for(let i=0;i<q.length;i++){
   yield
   const e=borde(q[i],q[(i+1)%q.length]),L=e.largo
   if(L<.8)continue
   const columnas=Math.max(1,Math.round(L/(agora?3.7:3.15)))
   const filas=Math.max(1,Math.round(alto/(agora?3.4:3.3)))
   const ancho=L/columnas,inter=alto/filas
   for(let j=0;j<filas;j++){
    const yy=y+base+j*inter
    for(let u=0;u<columnas;u++){
     const l=u*ancho,transparente=!agora||base===0||((u+i+j)%5<2)
     const color=transparente?['#485f65','#587078','#3e5156'][(i+j+u)%3]:['#a7bec1','#9aafb2','#8e9ea0'][(i+j+u)%3]
     const margen=agora?.052:ancho*.13
     k.paño(e,l+margen,l+ancho-margen,yy+.18,inter-(agora?.35:.56),color,
      transparente?'glass':'solid',.032)
     if(n===2&&agora&&!transparente&&base){
      for(let s=1;s<4;s++)k.paño(e,l+.08,l+ancho-.08,yy+s*inter/4,.033,'#768e92','solid',.071)
     }
    }
    if(n===2)k.paño(e,.02,L-.02,yy+.09,.065,'#bdc6c3','solid',.08)
    yield
   }
  }
 }
 // El lobby queda detrás del voladizo, con un alero oscuro a escala peatonal.
 if(n){
  const caras=p.map((a,i)=>borde(a,p[(i+1)%p.length]))
  const vista=agora?[-1535,6649]:[-1215,6645]
  const puntuacion=e=>{
   const [x,z]=desde(e,e.largo/2)
   return e.largo*((vista[0]-x)*e.uz-(vista[1]-z)*e.ux)/Math.max(1,Math.hypot(vista[0]-x,vista[1]-z))
  }
  const frente=caras.sort((a,b)=>puntuacion(b)-puntuacion(a))[0]
  if(frente){
   const u=frente.largo*.48
   k.prisma(recta(frente,u,.8,Math.min(frente.largo*.62,30),2.8),y+4.5,.27,'#394446')
   if(n===2)rotulo(k,frente,agora?'AGORA':'HILTON',u,y+5.25,agora?.96:.74,1.01,'#f3efe2')
  }
 }
}

const letras={
 A:['01110','10001','10001','11111','10001','10001','10001'],
 B:['11110','10001','10001','11110','10001','10001','11110'],
 C:['01111','10000','10000','10000','10000','10000','01111'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 F:['11111','10000','10000','11110','10000','10000','10000'],
 G:['01111','10000','10000','10111','10001','10001','01111'],
 H:['10001','10001','10001','11111','10001','10001','10001'],
 I:['11111','00100','00100','00100','00100','00100','11111'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 N:['10001','11001','11001','10101','10011','10011','10001'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 P:['11110','10001','10001','11110','10000','10000','10000'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 S:['01111','10000','10000','01110','00001','00001','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 U:['10001','10001','10001','10001','10001','10001','01110'],
 V:['10001','10001','10001','10001','10001','01010','00100'],
 K:['10001','10010','10100','11000','10100','10010','10001'],
 M:['10001','11011','10101','10101','10001','10001','10001'],
 X:['10001','10001','01010','00100','01010','10001','10001'],
 Y:['10001','10001','01010','00100','00100','00100','00100'],
 Z:['11111','00001','00010','00100','01000','10000','11111'],
 '.':['00000','00000','00000','00000','00000','01100','01100'],
 0:['01110','10001','10001','10001','10001','10001','01110'],
 1:['00100','01100','00100','00100','00100','00100','01110'],
 2:['01110','10001','00001','00110','01000','10000','11111'],
 3:['11110','00001','00001','01110','00001','00001','11110'],
 4:['00010','00110','01010','10010','11111','00010','00010'],
 5:['11111','10000','11110','00001','00001','10001','01110'],
 6:['01110','10000','10000','11110','10001','10001','01110'],
 7:['11111','00001','00010','00100','01000','01000','01000'],
 8:['01110','10001','10001','01110','10001','10001','01110'],
 9:['01110','10001','10001','01111','00001','00001','01110']
}
export function rotulo(k,e,txt,u,y,alto,salida,c){
 const s=alto/7
 let desplazamiento=u-txt.length*3*s
 for(const char of txt){
  const mascara=letras[char]
  if(mascara)for(let i=0;i<7;i++){
   for(const t of mascara[i].matchAll(/1+/g)){
    const x=desplazamiento+t.index*s
    // Desde afuera, u crece hacia la izquierda: escribir de atrás hacia adelante.
    k.paño(e,2*u-x-t[0].length*s,2*u-x,y+(6-i)*s,s,c,'solid',salida)
   }
  }
  desplazamiento+=s*6
 }
}

function figura(k,e,u,y,w,h,pol,c,s=.065){
 const a=pol.map(([x,z])=>[u+x*w,y+z*h])
 const caras=k.T.ShapeUtils.triangulateShape(a.map(([x,z])=>new k.T.Vector2(x,z)),[])
 for(let ids of caras){
  if(area(ids.map(i=>a[i]))>0)ids=ids.slice().reverse()
  k.b.face('solid',ids.map(i=>k.punto(desde(e,a[i][0],s),a[i][1])),c)
 }
}
function* auditorio(k,p,y,n){
 const eje=borde([-824.1,5615.1],[-849.9,5597.5])
 for(let i=0;i<p.length;i++){
  const e=borde(p[i],p[(i+1)%p.length])
  const L=e.largo
  const H=12.8+Math.max(0,4.2-0.067*Math.hypot(e.a[0]+818,e.a[1]-5558))
  k.paño(e,0,L,y,H,blanco)
  if(n&&L>5){
   k.paño(e,.05,L-.05,y+.16,.62,'#aaa59a','solid',.05)
   if(Math.abs(e.a[1]-5610)<19&&e.ux<-.30){
    k.paño(e,.65,L-.65,y+.45,3.2,'#353c3b','solid',.05)
    for(let x=1.18;x<L-1.7;x+=1.65)k.paño(e,x+.095,x+1.58,y+1.23,2.28,'#788285','glass',.065)
    for(let x=1.2;x<L;x+=1.65)k.paño(e,x,x+.08,y+.25,3.55,acero,'solid',.085)
    k.prisma(recta(e,L*.5,1.3,L-.12,3.1),y+3.73,.34,blanco,'#bcb9ac')
   }
   if(n===2)k.paño(e,.10,L-.10,y+8.4,.14,'#b5b1a5','solid',.082)
  }
  yield
 }
 // Las cubiertas del auditorio ascienden hacia la sala posterior.
 const c=centro(p)
 const techo=pt=>y+13.1+Math.max(0,4.0-.067*Math.hypot(pt[0]+818,pt[1]-5558))
 for(let i=0;i<p.length;i++){
  const a=p[i],q=p[(i+1)%p.length]
  const cara=[c,q,a]
  if(area(cara)>0)cara.reverse()
  k.b.face('solid',cara.map(pt=>k.punto(pt,techo(pt))),i%3?'#7c3a34':'#74342f')
  const e=borde(a,q)
  k.paño(e,0,e.largo,y+12.8,.45,blanco)
  const bajo=[k.punto(q,y+13.15),k.punto(a,y+13.15),k.punto(a,techo(a)),k.punto(q,techo(q))]
  if(techo(a)>y+13.26||techo(q)>y+13.26)k.b.face('solid',bajo,blanco)
 }
 if(n){
  // Retrato del Che del muro de la plaza, calcado en manchas de una foto de 2013: boina, melena, rostro y cuello.
  const pl=desde(eje,eje.largo*.52,.05)
  const frente=p.map((a,i)=>borde(a,p[(i+1)%p.length])).reduce((a,q)=>{
   const d=e=>Math.hypot(...centro([e.a,e.q]).map((v,i)=>v-pl[i]))
   return d(q)<d(a)?q:a
  })
  const ancho=frente.largo*.147,alto=frente.largo*.2,u=frente.largo*.484-ancho/2
  k.paño(frente,.26,frente.largo-.26,y+4.62,8.1,'#ddd8cb','solid',.029)
  k.paño(frente,.22,frente.largo-.22,y+4.49,.13,'#a8a296','solid',.077)
  for(const v of [.65,frente.largo*.5,frente.largo-.65])k.paño(frente,v,v+.033,y+4.64,7.8,'#bdb8ad','solid',.075)
  figura(k,frente,u,y+4.63,ancho,alto,[[1.000,.282],[.864,.312],[.806,.329],[.811,.346],[.882,.346],[.891,.379],[.932,.395],[.939,.434],[.912,.449],[.924,.496],[.973,.501],[.988,.527],[.924,.507],[.900,.529],[.924,.596],[.948,.635],[.939,.657],[.982,.657],[.879,.683],[.836,.702],[.821,.741],[.838,.807],[.815,.880],[.750,.941],[.636,.988],[.508,1.000],[.364,.982],[.227,.939],[.121,.869],[.073,.785],[.064,.724],[.076,.679],[.008,.629],[.033,.585],[.033,.484],[.061,.395],[.121,.340],[.194,.329],[.188,.256],[.091,.184],[.012,.092],[.006,.000],[.697,.000],[.703,.078],[.755,.117],[.848,.167],[.952,.228],[.924,.248],[.879,.237],[.891,.256]],'#1d2024',.085)
  figura(k,frente,u,y+4.63,ancho,alto,[[.727,.816],[.652,.841],[.545,.847],[.409,.839],[.303,.810],[.273,.785],[.276,.752],[.333,.761],[.424,.749],[.500,.745],[.482,.724],[.488,.663],[.476,.618],[.482,.579],[.461,.551],[.485,.527],[.588,.507],[.594,.498],[.462,.509],[.467,.479],[.558,.471],[.500,.460],[.424,.449],[.415,.431],[.447,.406],[.530,.391],[.591,.409],[.639,.434],[.697,.490],[.727,.562],[.755,.618],[.755,.685],[.739,.752]],blanco,.1)
  if(n===2){
   figura(k,frente,u,y+4.63,ancho,alto,[[.439,.694],[.386,.700],[.348,.687],[.303,.680],[.268,.654],[.285,.618],[.336,.594],[.345,.551],[.329,.538],[.364,.531],[.439,.556],[.427,.585],[.452,.618]],blanco,.1)
   figura(k,frente,u,y+4.63,ancho,alto,[[.727,.735],[.682,.749],[.568,.745],[.542,.724],[.553,.705],[.629,.694],[.670,.676],[.712,.683],[.703,.707]],'#1d2024',.12)
   figura(k,frente,u,y+4.63,ancho,alto,[[.567,.609],[.515,.611],[.476,.605],[.476,.589],[.545,.591]],'#1d2024',.12)
   figura(k,frente,u,y+4.63,ancho,alto,[[.606,.278],[.553,.278],[.500,.256],[.470,.271],[.445,.210],[.508,.228]],blanco,.1)
   figura(k,frente,u,y+4.63,ancho,alto,[[.841,.200],[.780,.217],[.750,.161],[.795,.164]],blanco,.1)
   figura(k,frente,u,y+4.63,ancho,alto,[[.542,.943],[.535,.930],[.516,.929],[.531,.920],[.526,.907],[.542,.914],[.558,.907],[.554,.920],[.568,.929],[.550,.930]],'#a8323a',.12)
  }
 }
}

function* edificio(k,n,p,h,t){
 p=horario(p)
 const medio=centro(p),y=k.altura(...medio)+.16
 // Zócalo con base siguiendo el terreno. El cuerpo superior conserva la rasante.
 for(let i=0;i<p.length;i++){
  const e=borde(p[i],p[(i+1)%p.length]),pasos=Math.ceil(e.largo/6)
  for(let j=0;j<pasos;j++){
   const a=desde(e,e.largo*j/pasos),q=desde(e,e.largo*(j+1)/pasos)
   k.b.face('solid',[[q[0],-.26,q[1]],[a[0],-.26,a[1]],k.punto(a,y+.16),k.punto(q,y+.16)],'#88877e')
  }
  yield
 }
 if(t==='auditorio'){yield* auditorio(k,p,y,n);return}
 if(t==='agora'||t==='hilton'){yield* acristalado(k,p,y,h,t,n);return}
 const paredes=p.map((a,i)=>borde(a,p[(i+1)%p.length]))
 for(const e of paredes){yield* fachada(k,e,y,h,t,n);yield}
 const {techo}=estilos[t]
 if(t==='boveda')yield* boveda(k,p,y+h,n)
 else k.piso(p,techo,()=>y+h)
 if(!n)return
 const frente=paredes.filter(e=>e.ux>-.2).sort((a,b)=>b.largo-a.largo)[0]
 if(frente&&frente.largo>9&&(t==='hotel'||t==='boveda'||t==='pabellon')){
  const u=frente.largo*.5
  const cartel=t==='hotel'?'HOTEL':'PABELLON'
  k.prisma(recta(frente,u,.84,Math.min(frente.largo*.65,12),2.1),y+3.1,.19,acero)
  if(n===2)rotulo(k,frente,cartel,u,y+3.72,.55,.07,t==='hotel'?'#eee0c7':'#242b2b')
 }
}

function* pavimento(k,p,elevacion,c,paso=12,m='paving'){
 const caras=k.T.ShapeUtils.triangulateShape(p.map(([x,z])=>new k.T.Vector2(x,z)),[])
 function* tri(a,q,r){
  const d=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1])
  if(Math.max(d(a,q),d(q,r),d(r,a))>paso){
   const p=entre(a,q,.5),t=entre(q,r,.5),s=entre(r,a,.5)
   yield* tri(a,p,s);yield* tri(p,q,t);yield* tri(s,t,r);yield* tri(p,t,s)
   return
  }
  const vertices=area([a,q,r])<0?[a,q,r]:[a,r,q]
  k.b.face(m,vertices.map(([x,z])=>[x,elevacion,z]),c,vertices.flatMap(([x,z])=>[x*.5,z*.5]))
 }
 for(const [i,j,l] of caras){
  yield* tri(p[i],p[j],p[l])
  yield
 }
}

function* adoquinado(k,p,e,TAM,colores,n,rojo=false){
 // Cortar las losas a la huella de la plazoleta para dejar libres las aceras.
 if(n===0){yield* pavimento(k,p,.15,colores[2],12,rojo?'pavers':'paving');return}
 const d1=([x,z])=>(x-e.a[0])*e.ux+(z-e.a[1])*e.uz
 const d2=([x,z])=>(x-e.a[0])*e.uz-(z-e.a[1])*e.ux
 const normal=borde(e.a,desde(e,0,1))
 const u=p.map(d1),v=p.map(d2)
 const paso=n===1?TAM*2:TAM
 const desdeI=Math.floor(Math.min(...u)/paso),hastaI=Math.ceil(Math.max(...u)/paso)
 const desdeJ=Math.floor(Math.min(...v)/paso),hastaJ=Math.ceil(Math.max(...v)/paso)
 const base=rojo?'#80736b':'#777972'
 // La junta de fondo recibe sombra y evita que aflore el terreno entre piezas.
 yield* pavimento(k,p,.15,base,11,'solid')
 for(let i=desdeI;i<hastaI;i++){
  // La cuadrícula principal es continua, con bandas grises cada cuatro metros.
  const u0=i*paso
  const f=recortar(recortar(p,normal,-u0-.022,-1),normal,-u0-paso+.022,1)
  if(f.length<3)continue
  for(let j=desdeJ;j<hastaJ;j++){
   const v0=j*paso
   const losa=recortar(recortar(f,e,v0+.022,1),e,v0+paso-.022,-1)
   if(losa.length<3||Math.abs(area(losa))<.045)continue
   const semilla=((i*9653161)^(j*13763125))>>>0
   const banda=rojo?(i%7===0||j%6===0):(j%8===0)
   const c=banda?colores[0]:colores[1+(semilla%(colores.length-1))]
   k.piso(losa,c,q=>k.altura(...q)+.174+(semilla%4)*.003)
  }
  yield
 }
}
// El centro y los dos bordes se validan contra las colisiones de cada celda.
export const paseoBiblioteca={ancho:6.1,puntos:[[-837,5888],[-846,5836],[-855,5785],[-858,5768],[-867,5704],[-861,5686],[-857,5671],[-855,5659]]}
export const paseoFeria={ancho:5,puntos:[[-1430,6657],[-1396,6645.8],[-1360,6635.6],[-1331,6630],[-1324,6626],[-1334,6589],[-1337,6555],[-1325,6539]]}
function* sendero(k,p,ancho,c){
 const bordes=[[],[]]
 for(let i=0;i<p.length;i++){
  const e=borde(p[Math.max(0,i-1)],p[Math.min(p.length-1,i+1)])
  const [x,z]=p[i]
  for(let j=0;j<2;j++){
   const d=ancho*(j-.5)
   bordes[j].push([x+e.uz*d,z-e.ux*d])
  }
 }
 for(let i=1;i<p.length;i++){
  yield* pavimento(k,[bordes[0][i-1],bordes[0][i],bordes[1][i],bordes[1][i-1]],.125,c)
 }
}
function baranda(k,e,desdeU,hastaU,n,h=1.8){
 const tramos=Math.ceil((hastaU-desdeU)/(n===2?.63:2.2))
 for(let j=0;j<=tramos;j++){
  const p=desde(e,mezcla(desdeU,hastaU,j/tramos)),y=k.altura(...p)
  k.rod(p,p,y,y+h,.036,acero)
 }
 const a=desde(e,desdeU),q=desde(e,hastaU)
 for(const altura of [.2,h]){
  k.rod(a,q,k.altura(...a)+altura,k.altura(...q)+altura,.035,acero)
 }
}
function* portal26(k,n){
 const e=eje26,c=desde(e,e.largo/2)
 const y=k.altura(...c)+.13,h=3.55
 k.prisma(cubierta26,y+h,.35,blanco,'#aca99d')
 for(const u of pilares26){
  k.prisma(recta(e,u,1.8,.52,.52),y-.4,h+.4,blanco)
  k.prisma(recta(e,u,-2.25,.48,.48),y-.4,h+.4,blanco)
  yield
 }
 k.prisma(caseta26,y-.15,2.8,blanco)
 k.paño(e,1,5.4,y+.68,1.35,'#475651','glass',1.21)
 if(n){
  for(const [a,q] of [[0,14],[35,46]])baranda(k,borde(desde(e,0,-2.4),desde(e,e.largo,-2.4)),a,q,n)
  yield* pavimento(k,[[-853,5994],[-800,5986],[-797,5997],[-849,6004]],.18,'#9d8768')
  if(n===2){
   const aviso=borde(e.q,e.a),salida=3.30
   k.prisma(recta(aviso,aviso.largo*.51,salida,9.6,.09),y+h+.017,.32,blanco)
   rotulo(k,aviso,'UNIVERSIDAD NACIONAL',aviso.largo*.51,y+h+.045,.267,salida+.053,acero)
   yield
  }
 }
}
// Dos cuerpos blancos con un marco abierto en voladizo sobre dos columnas (Leopoldo Rother, 1939-1940).
function* portal45(k,n){
 yield* pavimento(k,plazoleta45,.17,'#b5ada0')
 for(const e of pabellones45){
  const L=e.largo,y=k.altura(...desde(e,L/2))+.17
  k.prisma(recta(e,2.4,0,4.8,6.4),y-.4,4.9,blanco,'#bdb9ae')
  // Losa del marco, dos vigas largas, testero y parales: el centro queda abierto.
  k.prisma(recta(e,(L+4.2)/2,0,L-4.2,6),y+3.1,.32,blanco)
  for(const v of [-2.82,2.82]){
   k.prisma(recta(e,(L+3.4)/2,v,L-3.4,.36),y+5.35,.45,blanco)
   k.prisma(recta(e,L-.2,v,.4,.36),y+3.4,1.98,blanco)
   k.prisma(recta(e,4.6,v,.4,.36),y+3.4,1.98,blanco)
   k.prisma(recta(e,L-.8,v*.92,.3,.3),y-.4,3.52,blanco)
  }
  k.prisma(recta(e,L-.2,0,.4,5.3),y+5.35,.45,blanco)
  k.prisma(recta(e,4.7,0,.4,5.3),y+5.35,.45,blanco)
  yield
  if(n){
   const frente=borde(desde(e,4.8,-3.2),desde(e,4.8,3.2)),cara=borde(frente.q,frente.a)
   for(const f of [frente,cara])k.paño(f,2.4,3.5,y+.05,2.15,'#2f3432','solid',.03)
   yield
  }
 }
}
function* arco(k,n){
 const centro=desde(ejeArco,ejeArco.largo*.5)
 const y=k.altura(...centro)+.12,L=ejeArco.largo
 const pasos=n===2?34:n?22:10
 const arco=(t,interior,lado)=>{
  const elev=22.5*(1-(2*t-1)**2)+((interior?-1:1)*1.14)
  const retraccion=interior?1.25*(1-2*t):0
  return k.punto(desde(ejeArco,L*t+retraccion,lado*1.48),y+Math.max(-.24,elev))
 }
 for(let i=0;i<pasos;i++){
  const a=i/pasos,q=(i+1)/pasos
  const p=[arco(a,false,1),arco(a,true,1),arco(q,true,1),arco(q,false,1)]
  const r=[arco(a,false,-1),arco(a,true,-1),arco(q,true,-1),arco(q,false,-1)]
  k.b.face('solid',p.slice().reverse(),'#d6d3c8')
  k.b.face('solid',r,'#bbb9ae')
  k.b.face('solid',[r[0],r[3],p[3],p[0]],'#c0bdb2')
  k.b.face('solid',[p[2],r[2],r[1],p[1]],'#aaa79b')
  if(n===2&&i%3===0){
   const linea=t=>desde(ejeArco,L*t+1.25*(1-2*t),-1.493)
   k.rod(desde(ejeArco,L*a,-1.493),linea(a),y+22.5*(1-(2*a-1)**2)+1.14,y+Math.max(-.15,22.5*(1-(2*a-1)**2)-1.14),.015,'#a3a096')
  }
  yield
 }
 for(const u of [0,L])k.prisma(recta(ejeArco,u,0,2.7,3.25),y-.28,1.47,'#bbb7aa')
}
function* banderas(k,n){
 const eje=borde([-1267,6574],[-1301,6558])
 const paletas=[['#ebba35','#28578b','#ad3b39'],['#d6dbd2','#315d83','#d6dbd2'],['#b84539','#eece5d','#b84539'],['#196955','#d3ddd2','#ad4940']]
 for(let j=0;j<7;j++){
  const a=desde(eje,j*4.25),y=k.altura(...a)
  k.rod(a,a,y,y+8.45,.054,'#a6aeab')
  const ancho=1.86,h=1.12
  for(let f=0;f<3;f++){
   const z=y+8.2-f*h/3
   const paleta=paletas[j%paletas.length]
   for(let i=0;i<(n===2?6:3);i++){
    const N=n===2?6:3
    const punto=t=>[a[0]+ancho*t,a[1]+Math.sin(t*5+j*.8)*.16*t]
    const p=punto(i/N),q=punto((i+1)/N)
    const cara=[k.punto(p,z),k.punto(q,z),k.punto(q,z-h/3),k.punto(p,z-h/3)]
    k.b.face('solid',cara,paleta[f])
    k.b.face('solid',cara.slice().reverse(),paleta[f])
   }
  }
  yield
 }
}
function banca(k,e,u,v){
 const p=desde(e,u,v), y=k.altura(...p)
 k.prisma(recta(e,u,v,2.8,.53),y+.43,.13,'#666156','#8b7760')
 for(const w of [-.93,.93])k.prisma(recta(e,u+w,v,.23,.39),y-.06,.50,'#7b7d73')
}

function* lateralFeria(k,n){
 const e=borde([-1280,6581],[-1230,6557])
 const p=desde(e,e.largo*.5)
 const y=k.altura(...p)+.16
 const L=e.largo
 k.prisma(recta(e,L*.5,0,L,6.5),y+3.78,.47,'#49524f','#68716b')
 const entrada=L*.50
 for(let u=1;u<L;u+=3.35){
  k.prisma(recta(e,u,-2.73,.30,.36),y-.08,3.86,'#4c5350')
  k.prisma(recta(e,u,2.73,.30,.36),y-.08,3.86,'#4c5350')
  if(Math.abs(u-entrada)>7.7){
   for(const cara of [e,borde(e.q,e.a)]){
    const v=cara===e?u:L-u
    k.paño(cara,v+.17,v+2.99,y+.74,2.62,'#616e68','glass',2.68)
    k.paño(cara,v+.17,v+2.99,y+.07,.70,'#515851','solid',2.69)
   }
  }
  yield
 }
 if(n===2){
  const cara=borde(e.q,e.a),u=L*.54
  k.prisma(recta(cara,u,3.31,13.05,.16),y+3.20,1.06,'#383f3b')
  rotulo(k,cara,'CORFERIAS',u,y+3.42,.66,3.405,'#dedfd2')
  yield
 }
 const paseo=borde([-1285,6617],[-1268,6578])
 for(let j=0;j<5;j++){
  banca(k,paseo,2+j*5.6,4.4)
  yield
 }
 const cf=borde([-1257,6630],[-1236,6618])
 for(let j=0;j<6;j++){
  const p=desde(cf,2+j*3.6),a=k.altura(...p)
  k.rod(p,p,a-.05,a+.79,.087,'#575b54')
 }
}
function* espacio(k,id,n){
 if(id==='-3_22'){
  yield* adoquinado(k,plazaChe,borde([-893.2,5633.1],[-840.5,5668.8]),.94,['#a59a8e','#a58877','#a27c69','#967965','#ab8e7a','#9f7a68'],n,true)
  const e=borde([-881,5628],[-845,5653])
  if(n)for(let j=0;j<4;j++){
   banca(k,e,4+j*8,-.25)
   yield
  }
  yield* sendero(k,[[-788,5602],[-803,5609],[-821,5618]],5,'#aba194')
 }
 if(id==='-3_23'){
  yield* sendero(k,paseoBiblioteca.puntos,paseoBiblioteca.ancho,'#a8a18d')
  yield* sendero(k,[[-896,5811],[-866,5825],[-845,5835],[-831,5833]],3.1,'#a59e8d')
 }
 if(id==='-3_24'){
  yield* portal26(k,n)
  yield* sendero(k,[[-822,5975],[-825,5954],[-831,5921],[-834,5904],[-837,5888]],5.3,'#ada38f')
 }
 if(id==='-2_22'){
  yield* portal45(k,n)
  yield* sendero(k,[[-583,5556],[-590,5559],[-667,5573],[-675,5575],[-736,5585],[-788,5602]],5.3,'#a39a8f')
 }
 if(id==='-5_26'){
  // Explanada en la boca oriental. El borde acompaña la acera de la Cra. 37.
  const plaza=[[-1299,6608],[-1275,6556],[-1239,6560],[-1209,6580],[-1228,6619],[-1240,6642]]
  yield* adoquinado(k,plaza,borde([-1299,6608],[-1240,6642]),1.24,['#8b8d83','#a7a49b',sueloFeria,'#a49f94','#aea899'],n)
  if(n)yield* lateralFeria(k,n)
  yield* arco(k,n)
  yield* banderas(k,n)
 }
 if(id==='-6_26'){
  // El camino de la feria acompaña la implantación de los pabellones.
  yield* sendero(k,paseoFeria.puntos,paseoFeria.ancho,'#aba294')
 }
 if(id==='-6_27'){
  yield* pavimento(k,[[-1605,6678],[-1589,6665],[-1543,6645],[-1506,6688],[-1514,6717],[-1570,6685],[-1590,6675]],.18,'#a8a49b')
  if(n){
   const e=borde([-1581,6677],[-1519,6691])
   for(let j=0;j<4;j++){
    banca(k,e,6+j*14,3.6)
    yield
   }
  }
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasNacional.includes(t.id))return
 const k={...herramientas(b,altura,T),T}
 const predios=new Map(d[1].map(p=>[p[0],p[3]]))
 for(const [,id,predio,h,tipo,huella] of edificios){
  if(id!==t.id)continue
  const p=huella??predios.get(predio)
  if(p)yield* edificio(k,n,p,h,tipo)
 }
 yield* espacio(k,t.id,n)
}
