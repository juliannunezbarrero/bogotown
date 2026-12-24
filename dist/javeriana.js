// Campus central. Las huellas de base son los polígonos catastrales del sector.
const ladrillo='#b57c60', claro='#d19b73', concreto='#c4c2b7', aluminio='#b4b7ad'
const sombra='#262f33', vidrio='#6c858d', marfil='#e3ded0', cubierta='#c6c5ba'
const paletas={
 aulas:['brick',ladrillo,vidrio,concreto,2.7,.62],
 historico:['brick','#a96b52','#4e5d60','#b78365',2.45,.55],
 hospital:['brick','#bd8865','#5c7580','#d9bc9c',2.85,.92],
 clinicas:['brick','#c78f6c','#567480','#dcc6ad',2.6,.74],
 biblioteca:['cement','#c5b7a4','#617377','#d9cdb8',3.15,.69],
 ciencia:['brick','#9d6649','#546368','#be8a67',1.45,.70],
 ingenieria:['steel','#a99c85','#6e8890','#c1ad8f',2.65,.96],
 oficinas:['brick','#c89565','#6f8587','#e0c6a1',2.65,.65],
 atico:['brick','#cb9555','#64868f','#e5dfd2',3.7,.61],
 hoyos:['brick','#bd8b47','#5d6965','#c1a26f',2.3,.36],
 baron:['cement','#b8b6ad','#6c909b','#d3d5cf',2.85,.88],
 giraldo:['brick','#a66f59','#75848e','#c49273',3.6,.63],
 artes:['cement','#aaa9a3','#91a4a3','#d3d9d4',2.25,.69],
 deportivo:['cement','#c0beb0','#8a9a96','#c8c9bc',5.0,.65],
 castro:['cement','#a6a6a1','#525b61','#bcbab3',3.5,.83],
 laboratorio:['cement','#c7c1b3','#5b6970','#e0dcce',3.25,.70],
 capilla:['brick','#a87559','#554a3d','#b99a79',3,.21],
 casona:['cement','#d8c3a0','#535650','#ad8f6c',2.75,.40],
 plataforma:['brick','#a77456','#666c66','#b89878',3.35,.36]
}
const predios={
 '5_20':[
  [1178420618,'historico',15,'Jesús Emilio Ramírez 53/54'],
  [1217052651,'laboratorio',8,'Unidad de Biología Comparativa'],
  [324597700,'aulas',6,'Anexo norte de Ciencias']
 ],
 '5_21':[
  [1871504001,'historico',10,'Félix Restrepo histórico'],
  [57708656,'aulas',19,'Ángel Valtierra y Carlos Ortiz'],
  [139032919,'laboratorio',6,'Servicios de Ciencias Básicas'],
  [807676150,'ciencia',63,'Facultad de Ciencias'],
  [1071320320,'plataforma',8,'Plataforma Ciencias'],
  [1065380706,'plataforma',6,'Plataforma occidental de Ciencias'],
  [60297945,'historico',15,'Pablo VI y sector de la capilla'],
  [716611149,'historico',7,'Artes ala oriental'],
  [1511468064,'historico',8,'Artes ala oriental'],
  [1558659428,'historico',6,'Talleres ala oriental'],
  [1598245704,'aulas',17,'Aulas del acceso de la calle 42'],
  [2084075622,'aulas',16,'Aulas del acceso de la calle 42'],
  [1221737911,'oficinas',12,'Juniorado y Bienestar'],
  [1034002843,'aulas',6,'La Conejera'],
  [990199075,'biblioteca',6,'Auditorio Alejandro Novoa'],
  [1706717651,'plataforma',3.4,'Central de Vigilancia'],
  [1679967879,'casona',7,'Catalán y entorno'],
  [493275023,'casona',6,'Quindío y entorno'],
  [2136394825,'casona',9,'Casas del ala oriental'],
  [1387674174,'aulas',12,'Aulas del ala oriental'],
  [307179239,'hospital',29,'Hospital Universitario San Ignacio'],
  [823794088,'clinicas',20,'Odontología y José del Carmen Acosta'],
  [1718445872,'oficinas',26,'Lorenzo Uribe'],
  [646188533,'oficinas',10,'Lorenzo Uribe, zócalo']
 ],
 '5_22':[
  [2220086797,'biblioteca',19,'Biblioteca y Emilio Arango'],
  [2220086792,'historico',7,'Carlos Arbeláez Camacho'],
  [2220086793,'aulas',5.2,'Leopoldo Rother'],
  [2220086796,'aulas',4.8,'Anexo de Arquitectura'],
  [2220086795,'hoyos',15,'Jorge Hoyos, caja baja norte'],
  [2220086794,'hoyos',23.0,'Jorge Hoyos, caja central'],
  [2220086799,'hoyos',21.8,'Jorge Hoyos, caja sur'],
  [2220086798,'hoyos',19.5,'Jorge Hoyos, extremo sur'],
  [2220086787,'aulas',7.4,'Talleres de Arquitectura'],
  [2220086785,'ingenieria',74,'José Gabriel Maldonado, laboratorios'],
  [2220086786,'aulas',6.6,'Julio Carrizosa'],
  [2220086784,'capilla',5.7,'Capilla del entorno de Carrizosa'],
  [2220086790,'aulas',7.8,'Talleres de Diseño Industrial'],
  [2220086789,'aulas',6.4,'Talleres de Diseño Industrial'],
  [2220086788,'aulas',5.5,'Talleres de Diseño Industrial'],
  [2220086800,'giraldo',23,'Gabriel Giraldo, auditorio y capilla'],
  [2220086804,'giraldo',24.5,'Gabriel Giraldo'],
  [2220086803,'atico',22,'Centro Ático'],
  [2220086802,'atico',14.2,'Centro Ático, ala'],
  [2220086801,'casona',6.6,'Casa Navarro'],
  [2220086805,'artes',8.2,'Gerardo Arango, basamento'],
  [2220086806,'artes',9.2,'Gerardo Arango, basamento sur'],
  [2220086853,'casona',7.2,'Vicerrectoría de Extensión']
 ],
 '6_21':[
  [1946242845,'laboratorio',5,'Anexo de servicio'],
  [1907818461,'historico',24,'José Rafael Arboleda'],
  [1931788112,'castro',25,'Don Guillermo Castro, ala norte'],
  [1086934541,'castro',23,'Don Guillermo Castro, ala sur']
 ],
 '6_22':[
  [1394661807,'oficinas',20,'José Gabriel Maldonado, oficinas'],
  [1991102853,'baron',31,'Fernando Barón'],
  [1486000343,'deportivo',14,'Centro Javeriano de Formación Deportiva'],
  [1828492603,'aulas',21,'Pedro Arrupe'],
  [1352069836,'oficinas',22,'Manuel Briceño Jáuregui'],
  [1727380609,'artes',12,'Gerardo Arango, caja norte'],
  [1870484254,'artes',16,'Gerardo Arango, caja superior'],
  [1575233265,'artes',12,'Gerardo Arango, caja este'],
  [1422380541,'artes',8,'Gerardo Arango, escalonamiento'],
  [1326575446,'artes',13,'Gerardo Arango, caja sur']
 ]
}
const reemplazos=Object.fromEntries(Object.entries(predios).map(([sector,lista])=>[sector,new Map(lista.map(p=>[p[0],p]))]))
export function sustituye(id,sector,n){return reemplazos[sector]?.has(id)??false}

function area(p){
 return p.reduce((a,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-u*z},0)
}
function centro(p){
 return p.reduce(([x,z],[u,v])=>[x+u/p.length,z+v/p.length],[0,0])
}
function recta(x,z,w,d,a){
 const u=Math.cos(a),v=Math.sin(a)
 return [[-.5,-.5],[-.5,.5],[.5,.5],[.5,-.5]].map(([i,j])=>[x+i*w*u-j*d*v,z+i*w*v+j*d*u])
}
function plana(b,T,p,y,m,c){
 const q=p.map(([x,z])=>[x,typeof y==='function'?y(x,z):y,z])
 const tris=T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[])
 for(let [i,j,k] of tris){
  if(area([p[i],p[j],p[k]])>0)[j,k]=[k,j]
  const v=[q[i],q[j],q[k]]
  b.face(m,v,c,v.flatMap(([x,,z])=>[x/3.5,z/3.5]))
 }
}
function paño(b,m,c,a,z0,z1,y0,y1,e=0){
 const [x,z,u,v]=a
 const f=(q,y)=>[x+u*q-v*e,typeof y==='function'?y(q):y,z+v*q+u*e]
 const p=[f(z0,y0),f(z1,y0),f(z1,y1),f(z0,y1)]
 b.face(m,p,c,p.flatMap(([,y],i)=>[(i===0||i===3?z0:z1)/2,y/2]))
}
function aristas(p){
 return p.map(([x,z],i)=>{
  const [a,b]=p[(i+1)%p.length],l=Math.hypot(a-x,b-z)
  return [x,z,(a-x)/l,(b-z)/l,l]
 }).filter(a=>a[4]>.1)
}
function* edificio(b,T,altura,poligono,estilo,H,n){
 const p=area(poligono)<0?poligono:[...poligono].reverse()
 const caras=aristas(p), [x,z]=centro(p)
 const base=altura(x,z)
 const techo=Math.max(base+H,...p.map(([x,z])=>altura(x,z)+2.8)),[m,c,g,a,ancho,ratio]=paletas[estilo]
 const superior=estilo==='ciencia'?'#6e6c64':estilo==='ingenieria'?'#a9a698':cubierta
 plana(b,T,p,techo,'cement',superior)
 yield
 const esTorre=estilo==='ingenieria', esCiencia=estilo==='ciencia', esHoyos=estilo==='hoyos'
 const esHospital=estilo==='hospital', esAtico=estilo==='atico', esArtes=estilo==='artes'
 const niveles=Math.max(1,Math.round(H/(esTorre?4.6:esCiencia?5.72:esHospital?3.05:3.2)))
 const lmax=Math.max(...caras.map(c=>c[4]))
 for(const cara of caras){
  const [ax,az,u,v,l]=cara
  const ladoLargo=l>lmax*.67
  const cimiento=q=>altura(ax+u*q,az+v*q)-.6
  const tramos=Math.max(1,Math.ceil(l/3.5))
  for(let i=0;i<tramos;i++)paño(b,m,c,cara,l*i/tramos,l*(i+1)/tramos,cimiento,techo)
  paño(b,'cement',a,cara,0,l,techo-.35,techo+.35,.03)
  if(esAtico&&ladoLargo)paño(b,'cement',marfil,cara,0,l,techo-1.1,techo+.52,.16)
  if(esTorre||esArtes){
   const zocalo=esTorre?12.6:H*.36
   paño(b,'glass',g,cara,.04,l-.04,base+zocalo,techo-.45,.026)
   paño(b,'cement',esTorre?'#b59a79':'#878782',cara,0,l,Math.min(base+zocalo-.05,Math.min(cimiento(0),cimiento(l))),base+zocalo,.025)
  }
  if(esCiencia)paño(b,'solid','#4d4036',cara,.04,l-.04,base+2.9,techo-1.1,.025)
  // Aletas de concreto de la biblioteca: caras occidentales hacia la Séptima.
  if(estilo==='biblioteca'&&H>18&&n&&v>.35&&l>8){
   const cantidad=Math.max(2,Math.floor(l/3.6))
   for(let k=0;k<cantidad;k++){
    const q=(k+.5)*l/cantidad
    paño(b,'cement','#e0d9c8',cara,q-.22,q+.22,base+2.1,techo-.65,.26)
   }
   yield
  }
  if(esHoyos){
   paño(b,'glass','#4d5957',cara,0,l,base+.70,base+Math.min(8.2,H*.45),.037)
   if(l>4)paño(b,'glass','#404f52',cara,.4,l-.4,techo-3.7,techo-2.25,.034)
  }
  if(n&&l>=2.0){
   const columnas=Math.max(1,Math.round(l/ancho)), modulo=l/columnas
   for(let f=0;f<niveles;f++){
    const y=base+H*f/niveles, paso=H/niveles
    const y1=y+paso*.24, y2=y+paso*.82
    if(esHospital||estilo==='baron'||esTorre||estilo==='castro'){
     if(!esTorre&&f>=1)paño(b,'glass',g,cara,.25,l-.25,y1,y2,.04)
     paño(b,'cement',a,cara,0,l,y+paso*.05,y+paso*.20,esHospital||estilo==='baron'?.22:.065)
    }
    // Juntas discretas del revestimiento horizontal, sobre el zócalo vidriado.
    if(esHoyos&&f>=3){
     if(n===2&&l>2.5)paño(b,'cement','#9b7a51',cara,.08,l-.08,y+paso*.50,y+paso*.62,.16)
     yield
     continue
    }
    if(esCiencia){
     // Segunda piel cobriza. Vidrio retranqueado y pliegues que cambian
     // de profundidad según el panel, sin instanciar cada perforación.
     const piezas=Math.max(1,Math.round(l/(n===2?1.35:2.7))),w=l/piezas
     const z0=y+.13,z1=y+paso-.07
     paño(b,'glass','#415151',cara,.08,l-.08,z0+.35,z1-.22,.053)
     paño(b,'steel','#73482f',cara,0,l,z0-.14,z0+.13,.28)
     const punto=(q,h,d)=>[ax+u*q-v*d,h,az+v*q+u*d]
     for(let k=0;k<piezas;k++){
      const q=k*w,frente=(k+2*f)%5,pliegue=frente<2?.38:.23
      const banda=(a,h)=>paño(b,'solid','#a26948',cara,q+.035,q+w-.035,a,h,.18)
      banda(z0,z0+paso*.17)
      banda(z1-paso*.14,z1)
      if(n===1)continue
      const d=q+w*(frente<2?.55:.33)
      b.face('solid',[punto(q,z0,.19),punto(d,z0,pliegue),punto(d,z1,pliegue),punto(q,z1,.19)],'#996042')
      b.face('solid',[punto(d,z0,pliegue),punto(d+.08,z0,.17),punto(d+.08,z1,.17),punto(d,z1,pliegue)],'#704a36')
      for(const h of [.33,.51,.69])paño(b,'steel','#ab7252',cara,d,q+w,y+h*paso,y+h*paso+.115,.245)
      if(k%10===9)yield
     }
     yield
     continue
    }
    if(n===1){
     if(!esTorre&&!esArtes&&!esHoyos&&ratio>.38&&f>=1)paño(b,'glass',g,cara,.25,l-.25,y1,y2,.045)
     continue
    }
    for(let k=0;k<columnas;k++){
     const t=k*modulo, margen=(1-ratio)*modulo*.5
     if(!esTorre&&!esArtes&&!esHoyos&&!(f>=1&&(esHospital||estilo==='baron'||estilo==='castro'))){
      const puerta=f===0&&ladoLargo&&k===Math.floor(columnas/2)&&!['capilla','deportivo','plataforma'].includes(estilo)
      const suelo=puerta?altura(ax+u*(t+modulo*.5),az+v*(t+modulo*.5))+.08:y1
      const color=puerta?sombra:(k*7+f*11)%9===0?'#94a5a6':g
      paño(b,'glass',color,cara,t+margen,t+modulo-margen,Math.min(suelo,y2-.35),y2,.042)
      if(puerta||ratio>.5)paño(b,'cement',a,cara,t+modulo*.5-.035,t+modulo*.5+.035,Math.min(suelo,y2-.35),y2,.069)
      if(f>0&&ratio>.48)paño(b,'cement',a,cara,t+margen,t+modulo-margen,y1-.09,y1+.02,.11)
     }
     if(esHospital||estilo==='baron'||esTorre||esArtes||esHoyos){
      const w=esTorre?.19:esHoyos?.10:.135
      if(!esHoyos||f<3)paño(b,esTorre?'steel':'cement',a,cara,t+.04,Math.min(l,t+w+.04),y,Math.min(techo,y+paso),.13)
     }
    }
    yield
   }
  }
  if(esTorre&&l>4){
   const perfiles=Math.ceil(l/(n===2?1.28:2.55))
   for(let k=0;k<=perfiles;k++){
    const q=l*k/perfiles, w=k%3===0?.21:.09
    paño(b,'steel',k%3===0?'#c1a887':'#9f9587',cara,Math.max(0,q-w),Math.min(l,q+w),base+11.9,techo+.65,.19)
   }
  }

  yield
 }
 if(n===0)return
 if(esTorre){
  const t=caras.reduce((a,b)=>a[4]>b[4]?a:b),l=t[4]
  const angle=Math.atan2(t[3],t[2])
  b.box('grass','#87916b',x+2,techo+.08,z,l*.45,.15,7.4,angle)
  if(n===2)for(let k=0;k<8;k++)b.box('cement',marfil,x+2+Math.cos(angle)*(k-3.5)*1.7,techo+.34,z+Math.sin(angle)*(k-3.5)*1.7,.21,.17,7.6,angle)
 }else if(esCiencia||esAtico||esHospital||esArtes||estilo==='biblioteca'){
  const mayor=caras.reduce((a,b)=>a[4]>b[4]?a:b)
  const angle=Math.atan2(mayor[3],mayor[2])
  for(let k=-1;k<=1;k++){
   const s=k*(esHospital?6:3.1)
   b.box('cement',k===0?marfil:concreto,x+Math.cos(angle)*s,techo+.48,z+Math.sin(angle)*s,2.15,.95,2.1,angle)
  }
 }
 yield
}

// Modelos trazados de volúmenes que quedaron unidos en la simplificación urbana.
const cuerpos={
 2220086785:[['ingenieria',74,[[1382.4,5483.6],[1420.5,5475.6],[1430.7,5487.1],[1385.2,5496.7]]]],
 2220086794:[['hoyos',21.9,[[1264.1,5464.1],[1279.2,5457.3],[1299.2,5540.2],[1283.5,5543.7]]]],
 2220086795:[],2220086798:[],2220086799:[],
 2220086797:[
  ['biblioteca',19.5,[[1268.1,5363.1],[1262.7,5347.4],[1287.4,5338.5],[1295.4,5359.5],[1299.4,5381.5],[1293.9,5383.0],[1295.4,5390.6],[1282.6,5393.1],[1277.4,5384.6],[1271.5,5386.0]]],
  ['oficinas',21.3,[[1250.8,5400.8],[1280.7,5394.2],[1283.7,5394.7],[1282.2,5385.5],[1298.1,5382.7],[1303.7,5406.8],[1292.1,5409.3],[1290.1,5431.0],[1293.4,5446.0],[1263.0,5459.1]]],
  ['oficinas',15.5,[[1295.7,5390.1],[1300.2,5391.0],[1311.7,5442.5],[1300.3,5445.5],[1297.7,5434.8],[1298.6,5434.7],[1292.1,5407.5],[1298.0,5405.8]]]
 ]
}
const complementos={
 '5_21':[
  ['capilla',17.4,[[1263.1,5219.0],[1275.5,5216.6],[1279.0,5223.9],[1277.4,5230.1],[1283.1,5236.7],[1277.1,5240.5],[1264.2,5237.7]]],
  ['biblioteca',5.5,recta(1255,5174,19.5,10.2,-.2)],
  ['laboratorio',12.5,[[1402.4,5306.7],[1417.9,5303.4],[1421.6,5319.8],[1407.5,5323.4]]]
 ],
 '5_22':[
  ['artes',19.4,[[1387.0,5545.8],[1405.6,5541.4],[1410.2,5559.7],[1391.2,5565.3]]],
  ['artes',16.6,[[1392.8,5569.9],[1407.1,5566.6],[1411.4,5582.9],[1397.4,5586.5]]],
  ['artes',9.5,[[1383.9,5573.1],[1392.8,5570.9],[1397.6,5588.5],[1388.3,5590.8]]],
  ['artes',4.6,recta(1379.5,5552.7,7,9,-.22)]
 ]
}
function superficie(b,T,altura,p,m,c,offset=.08){
 // Retícula topográfica sobre cada huella rectangular. Evita el puente entre cotas.
 const [a,d,,f]=p
 const u=Math.ceil(Math.hypot(f[0]-a[0],f[1]-a[1])/3)
 const v=Math.ceil(Math.hypot(d[0]-a[0],d[1]-a[1])/3)
 const q=(h,k)=>[a[0]+(f[0]-a[0])*h/u+(d[0]-a[0])*k/v,a[1]+(f[1]-a[1])*h/u+(d[1]-a[1])*k/v]
 for(let i=0;i<u;i++){
  for(let j=0;j<v;j++)plana(b,T,[q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j)],(x,z)=>altura(x,z)+offset,m,c)
 }
}
const plazas={
 '5_21':[
  // Atrio de Ciencias, borde de Pablo VI y explanada de Urgencias.
  [1225.7,5181.8,10,15,-.15,'paving',marfil],
  [1259.8,5289.6,10,21,-.12,'pavers','#aa846c'],
  [1254.6,5348.8,14,21,-.18,'pavers','#bf987f'],
  [1302.4,5352.3,12,27,-.21,'paving','#c8c5b6'],
  [1307.5,5379.7,10,28,-.20,'paving','#d1cabc'],
  [1322.5,5319.3,10.8,11,-.20,'paving','#ccc7bc']
 ],
 '5_22':[
  [1300.7,5469.1,15,14,-.22,'pavers','#bf9c85'],
  [1351.5,5498.6,15,13,-.21,'paving','#cbc9bd'],
  [1373.9,5513,13,18,-.21,'pavers','#bc937c'],
  [1364.8,5546.4,13,14,-.21,'paving','#bfbeb4'],
  [1344.4,5604.5,13,20,-.2,'pavers','#b8937c']
 ],
 '6_22':[
  [1530,5471,9,16,-.19,'paving','#b8b7ac'],
  [1518,5520,9,13,-.22,'paving','#beb9a8']
 ]
}
const escaleras={
 '5_21':[[1229,5187,1239,5185.7,8.4],[1248,5346.8,1257.2,5344.8,9.2],[1306,5372.9,1315,5371.1,8.6]],
 '5_22':[[1344.5,5507.6,1355.4,5505.1,6.2],[1369,5514,1380.6,5511.3,8.0],[1371.4,5554.8,1385.2,5551.1,7.1],[1364.5,5570,1374.9,5567.2,7.5]]
}
function* escalera(b,altura,[ax,az,bx,bz,w],n){
 const a=Math.atan2(bz-az,bx-ax), L=Math.hypot(bx-ax,bz-az)
 const h0=altura(ax,az),h1=altura(bx,bz),N=Math.max(3,Math.ceil(Math.abs(h1-h0)/.165))
 for(let i=0;i<N;i++){
  const k=(i+.5)/N,x=ax+(bx-ax)*k,z=az+(bz-az)*k
  const y=Math.max(altura(x,z),h0+(h1-h0)*(h1>h0?(i+1)/N:i/N))+.045
  b.box('cement',i%4===0?'#c1b8a8':'#b3aa9b',x,y-.09,z,L/N+.015,.18,w,a)
  if(i%6===5)yield
 }
 if(n===2){
  const u=-Math.sin(a),v=Math.cos(a)
  for(const s of [-1,1]){
   const q=w*s*.47
   const A=[ax+u*q,altura(ax+u*q,az+v*q)+.98,az+v*q]
   const B=[bx+u*q,altura(bx+u*q,bz+v*q)+.98,bz+v*q]
   b.rod('steel',aluminio,A,B,.035)
   for(let i=0;i<4;i++){
    const k=i/3,x=A[0]+(B[0]-A[0])*k,z=A[2]+(B[2]-A[2])*k
    b.rod('steel',aluminio,[x,altura(x,z),z],[x,A[1]+(B[1]-A[1])*k,z],.029)
   }
  }
 }
 yield
}
function* canchas(b,T,altura,n){
 const a=-.223
 const [x,z]=[1478.65,5441.85],w=52.2,L=91.9
 const u=Math.cos(a),v=Math.sin(a)
 const local=(x0,z0)=>[x+x0*u-z0*v,z+x0*v+z0*u]
 const rect=(x0,z0,w0,d0)=>{const [r,s]=local(x0,z0);return recta(r,s,w0,d0,a)}
 for(let k=0;k<10;k++){
  superficie(b,T,altura,rect(0,(k-4.5)*L/10,w,L/10),'grass',k%2===0?'#71894f':'#829856',.11)
  yield
 }
 if(!n)return
 const marcar=(H,K,W,D)=>superficie(b,T,altura,rect(H,K,W,D),'paint','#e2e0cc',.125)
 marcar(0,0,w-2,.13)
 for(const s of [-1,1]){
  marcar(s*(w-2)*.5,0,.13,L-2.1)
  marcar(0,s*(L-2.1)*.5,w-2,.13)
  marcar(0,s*(L*.5-12),23,.13)
  for(const q of [-1,1])marcar(q*11.5,s*(L*.5-6.5),.13,10.9)
  const postes=[-3.5,3.5].map(q=>local(q,s*(L*.5-1.05)))
  const copa=postes.map(([u,v])=>[u,altura(u,v)+2.44,v])
  for(let k=0;k<2;k++){
   const [x,z]=postes[k];b.rod('steel',marfil,[x,altura(x,z),z],copa[k],.055)
  }
  b.rod('steel',marfil,copa[0],copa[1],.055)
  yield
 }
 const círculo=Array.from({length:25},(_,k)=>local(Math.cos(k*Math.PI/12)*7.2,Math.sin(k*Math.PI/12)*7.2))
 for(let k=0;k<24;k++){
  const [x,z]=círculo[k],[u,v]=círculo[k+1]
  superficie(b,T,altura,recta((x+u)*.5,(z+v)*.5,Math.hypot(u-x,v-z)+.04,.13,Math.atan2(v-z,u-x)),'paint','#e2e0cc',.128)
 }
 for(const [x,z] of [[1509.4,5414],[1519,5455]]){
  superficie(b,T,altura,recta(x,z,14,27,a),'paving','#578ca4',.11)
  superficie(b,T,altura,recta(x,z,7,8,a),'paint','#a77c60',.128)
 }
 yield
}
function* cubiertaDeportiva(b,T,altura,n){
 const x=1571,z=5437,a=-.228,base=altura(x,z)+14
 const u=Math.cos(a),v=Math.sin(a),p=(i,j,h)=>[x+i*u-j*v,base+h,z+i*v+j*u]
 for(let i=0;i<5;i++){
  const s=(i-2.5)*6.8,t=s+6.8
  const c=i%2===0?'#ddddcf':'#cfcec2'
  b.face('solid',[p(s,-24,.15),p(s,24,.15),p((s+t)/2,24,2.55),p((s+t)/2,-24,2.55)],c)
  b.face('solid',[p((s+t)/2,-24,2.55),p((s+t)/2,24,2.55),p(t,24,.15),p(t,-24,.15)],marfil)
  yield
 }
 if(n)for(const j of [-24,24])for(let i=-2;i<=2;i++)b.rod('steel',aluminio,p(i*6.8-3.4,j,0),p(i*6.8,j,2.55),.075)
}
const jardines={
 '5_21':[[1227,5175,4,1.2],[1255,5341,2.7,1],[1294,5336,2.8,1.8],[1303.5,5387,2.3,1.6]],
 '5_22':[[1318,5450,3.8,1.4],[1349,5501,2.8,1.5],[1378,5516,3.1,1.6],[1363.3,5542,2.4,1.35],[1337,5612,2.8,1.8]],
 '6_22':[[1530,5473,4.3,1.4],[1518,5527,3.4,1.5]]
}
function* jardin(b,T,altura,[x,z,w,d],n,censo){
 const y=altura(x,z)
 b.box('brick','#a7836b',x,y+.19,z,w,.38,d,-.23)
 plana(b,T,recta(x,z,w-.23,d-.23,-.23),y+.405,'grass','#6d8249')
 if(n===2){
  b.box('solid','#58673d',x,y+.58,z,w-.29,.35,d-.38,-.23)
  for(let j=0;j<3;j++)b.box('solid',j===1?'#849356':'#78884d',x+(j-1)*w*.19,y+.81,z,.49,.22,d*.49,-.23)
  if(w>3.0&&!censo.some(([ax,az])=>Math.hypot(ax-x,az-z)<3.5)){
   b.rod('trunk','#78604b',[x,y+.35,z],[x,y+2.3,z],.085)
   for(let j=0;j<3;j++){
    const a=j*2.09
    b.rod('solid',j%2?'#718649':'#526b39',[x,y+1.7,z],[x+.58*Math.cos(a),y+2.55,z+.58*Math.sin(a)],.59,.34,7)
   }
  }
 }
 yield
}
// Mobiliario sobre plazoletas existentes, fuera de las gradas y de la vía.
// Solo en detalle cercano; cada apoyo sigue la cota local del terreno.
const bancas={
 '5_21':[[1307.1,5385.0,-.20]],
 '5_22':[[1303.2,5473.3,-.22],[1354.4,5495.0,-.21],[1370.2,5549.0,-.21]]
}
function* banca(b,altura,[x,z,a]){
 const u=Math.cos(a),v=Math.sin(a),y=altura(x,z)
 // Asiento de madera y dos apoyos discretos.
 b.box('solid','#85654d',x,y+.48,z,2.15,.13,.52,a)
 for(const s of [-.75,.75]){
  const X=x+u*s,Z=z+v*s
  const suelo=altura(X,Z)
  b.box('cement','#8d8b80',X,(suelo+y+.42)*.5,Z,.17,Math.max(.08,y+.42-suelo),.42,a)
 }
 yield
}
function loteRelativo(lote,altura){
 // El modelado usa cotas absolutas para resolver cubiertas, muros y gradas.
 // ciudad.js vuelve a aplicar el MDT a cada vértice antes de publicar el sector.
 const relativos=Array.from({length:4},()=>[0,0,0]), tri=relativos.slice(0,3)
 const cache=new Float64Array(1536)
 cache.fill(NaN,0,512)
 const loteLocal={
  face(m,p,c,uv,norms){
   const q=p.length===4?relativos:tri
   for(let i=0;i<p.length;i++){
    const [x,y,z]=p[i], k=(((x*109)|0)^((z*239)|0))&511
    if(cache[k]!==x||cache[k+512]!==z){
     cache[k]=x;cache[k+512]=z;cache[k+1024]=altura(x,z)
    }
    q[i][0]=x;q[i][1]=y-cache[k+1024];q[i][2]=z
   }
   lote.face(m,q,c,uv,norms)
  },
  box:lote.box,
  rod:lote.rod
 }
 return loteLocal
}
export function* dibujar(lote,t,n,d,altura,T,mats){
 const id=t.id, detalle=reemplazos[id]
 if(!detalle)return
 const b=loteRelativo(lote,altura)
 for(const [clave,,,huella] of d[1]){
  const modelo=detalle.get(clave)
  if(!modelo)continue
  const [,estilo,h]=modelo
  for(const [tipo,alto,planta] of cuerpos[clave]??[[estilo,h,huella]])yield* edificio(b,T,altura,planta,tipo,alto,n)
 }
 for(const [tipo,h,huella] of complementos[id]??[])yield* edificio(b,T,altura,huella,tipo,h,n)
 for(const [x,z,w,l,a,m,c] of plazas[id]??[]){
  superficie(b,T,altura,recta(x,z,w,l,a),m,c)
  yield
 }
 for(const p of escaleras[id]??[])yield* escalera(b,altura,p,n)
 for(const p of jardines[id]??[])yield* jardin(b,T,altura,p,n,d[3]??[])
 if(n===2)for(const p of bancas[id]??[])yield* banca(b,altura,p)
 if(id==='5_21'){yield* urgencias(b,altura,n);yield* accesoPrincipal(b,altura,n)}
 if(id==='6_22'){
  yield* canchas(b,T,altura,n)
  yield* cubiertaDeportiva(b,T,altura,n)
 }
}

// Monumento de acceso interpretado a partir de la entrada de la Biblioteca.
// El escudo es esquemático; la localización precisa no es un levantamiento.
// Trazos en la cara de piedra. Coordenadas locales en una caja de 6 × 9.
const glifos={
 A:['003960','1252'], C:['6849190802114061'], D:['000939586762513000'],
 E:['69090060','0454'], F:['000969','0454'], H:['0009','0464','6069'],
 I:['3039','1959','1050'], J:['1969','5951401002'],
 N:['00096069'], O:['1949586762514010010819'],
 P:['0009495866554404'], R:['0009495866554404','3460'],
 S:['68491908062544436261401001'],T:['0969','3930'],
 U:['090210406269'],V:['093069']
}
const muroPUJ=[1245,5366,7.7,.48,Math.PI/2-.20]
export function murosInstitucionales(id,rect){
 if(id==='5_21')rect(...muroPUJ)
 for(const [x,z,a] of bancas[id]??[])rect(x,z,2.15,.52,a)
}
function* rotulo(b,[x,z,u,v],texto,q,y,escala){
 const h=escala*.49,w=escala*.45
 const punto=(d,t)=>[x+d*u-v*.035,y+t,z+d*v+u*.035]
 for(const letra of texto){
  for(const linea of glifos[letra]??[]){
   for(let i=2;i<linea.length;i+=2){
    const a=q+linea[i-2]*w,c=linea[i-1]*h,d=q+linea[i]*w,f=linea[i+1]*h
    const r=.72*w/Math.hypot(d-a,f-c),l=(d-a)*r,m=(f-c)*r
    b.face('solid',[punto(a+m-l*.5,c-l-m*.5),punto(d+m+l*.5,f-l+m*.5),
     punto(d-m+l*.5,f+l+m*.5),punto(a-m-l*.5,c+l-m*.5)],'#283e58')
   }
  }
  q+=escala*4
  yield
 }
}
function* accesoPrincipal(b,altura,n){
 const [x,z,ancho,fondo,ang]=muroPUJ,y=altura(x,z)
 // Muro bajo y jardinera sobre el borde de la plazoleta, deja libre la escalera.
 b.box('cement','#dedbd0',x,y+.58,z,ancho,1.16,fondo,ang)
 if(!n)return
 const u=Math.cos(ang),v=Math.sin(ang),cara=[x-u*3.85,z-v*3.85,u,v,7.7]
 // Cara exterior hacia el oeste, algo adelantada respecto al espesor del muro.
 cara[0]-=v*.25;cara[1]+=u*.25
 yield* rotulo(b,cara,'PONTIFICIA UNIVERSIDAD',1.65,y+.73,.065)
 yield* rotulo(b,cara,'JAVERIANA',1.65,y+.235,.097)
 if(n===2){
  // Campo oval, cruz y llaves: síntesis geométrica de la descripción institucional.
  const punto=(q,h)=>[cara[0]+u*q-v*.05,h,cara[1]+v*q+u*.05]
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,c=(i+1)*Math.PI/8
   b.rod('solid','#283e58',punto(.78+Math.cos(a)*.32,y+.61+Math.sin(a)*.37),punto(.78+Math.cos(c)*.32,y+.61+Math.sin(c)*.37),.025)
  }
  b.rod('solid','#283e58',punto(.78,y+.98),punto(.78,y+1.13),.025)
  b.rod('solid','#283e58',punto(.70,y+1.06),punto(.86,y+1.06),.025)
  yield* rotulo(b,cara,'IHS',.55,y+.49,.055)
  for(const [q1,q2] of [[.48,1.08],[1.08,.48]])
   b.rod('solid','#283e58',punto(q1,y+.99),punto(q2,y+1.18),.022)
  yield
 }
}

const letras={
 U:['101','101','101','101','111'],
 R:['110','101','110','101','101'],
 G:['111','100','101','101','111'],
 E:['111','100','110','100','111'],
 N:['101','111','111','111','101'],
 C:['111','100','100','100','111'],
 I:['111','010','010','010','111'],
 A:['010','101','111','101','101'],
 S:['111','100','111','001','111']
}
function* urgencias(b,altura,n){
 const x=1322.4,z=5322.9,y=altura(x,z),a=-.196
 const u=Math.cos(a),v=Math.sin(a)
 b.box('cement','#d7d6cc',x,y+3.2,z,9.7,.47,5.85,a)
 for(const s of [-1,1]){
  const X=x+4.17*s*u+v*2.1,Z=z+4.17*s*v-u*2.1, suelo=altura(X,Z)
  b.rod('steel','#b8bbb3',[X,suelo,Z],[X,y+3.14,Z],.12)
 }
 if(n){
  const frente=[x+4.85*u+v*2.95,z+4.85*v-u*2.95,-u,-v,9.7]
  let q=3.17
  for(const l of 'URGENCIAS'){
   letras[l].forEach((fila,f)=>[...fila].forEach((celda,k)=>{
    if(celda==='1')paño(b,'solid','#ae3439',frente,q+k*.092,q+(k+1)*.092,y+3.34+(3-f)*.09,y+3.43+(3-f)*.09,.01)
   }))
   q+=.37
  }
 }
 yield
}
