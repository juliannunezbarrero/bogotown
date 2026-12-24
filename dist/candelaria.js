// Predios de la ciudad en la proyección X/Z. Se conserva su huella física.
const predios={
 '6_35':[
  [2220389909,'lievano',14.8],[2220389922,'lievano',14.8],[2220389923,'lievano',14.8],
  [2220389924,'lievano',14.8],[2220389925,'lievano',14.8],[2220389926,'lievano',14.8],[2220389927,'lievano',14.8]
 ],
 '6_36':[[2220394049,'lievano',14.8],[2220394054,'lievano',14.8]],
 '7_35':[
  [2220627457,'catedral',19],[2220627464,'justicia',23],[2220627516,'florero',8.3],
  [2220627456,'cabildo',8.8]
 ],
 '7_36':[[2220631552,'capitolio',16.5],[2220631558,'cardenalicio',17.6],[2220631559,'sagrario',10.2]],
 '7_37':[[2220635650,'agustin',12.3]],
 '8_35':[
  // El Centro Cultural García Márquez pasó a salmona.js.
  [2220852741,'moneda',7.5],[2220852781,'blaa',23],
  [2220852782,'blaa',23],[2220852783,'blaa',23],[2220852784,'blaa',24]
 ],
 '8_36':[[2220856850,'botero',7.7],[2220856852,'botero',6.3],[2220856853,'botero',8]],
 // La ermita, la plazoleta y las casas del Chorro están en chorro.js.
 '9_34':[[1369760737,'mercado',7.4]]
}
export const reemplazosCandelaria=Object.fromEntries(
 Object.entries(predios).map(([sector,lista])=>[sector,lista.map(([id])=>id)])
)
export function sustituye(id,sector){
 return reemplazosCandelaria[sector]?.includes(id)??false
}

const cantera='#c5b492', junta='#938467', cal='#e0d7bf', noche='#34332f', nogal='#654239'
const teja='#ac694f', hierro='#3e4742', vidrio='#405357', verdeFlorero='#3d5e48'
const estilos={
 lievano:['#ddc38c','#c9b59a',null,4.5],
 catedral:['#d3c7ad','#ae9c7c',null,4.5],
 justicia:['#b0a48d','#b9aa8c',null,8.5],
 florero:['#ede2c9','#6d6752',teja,3.4],
 cabildo:['#e4dccc','#b7ad97',teja,3.7],
 capitolio:['#dec599','#c4ab83',null,4.2,'piedra'],
 cardenalicio:['#cdbf9f','#a99a7d',null,4.2],
 sagrario:['#ece6d4','#ad9975',teja,3.9],
 agustin:['#e1d8c0','#9a8c72',teja,4.2],
 moneda:['#efe5d0','#a49577',teja,4.1],
 blaa:['#bd8f76','#96857b',null,5.1,'brick'],
 botero:['#eee8d8','#746751',teja,4.0],
 mercado:['#e2d7b9','#ab624b',null,5.2],
 ermita:['#eee3c9','#635a49',teja,3.4],
 casa:[cal,'#726a4d',teja,3.1]
}

const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
function arista(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
 return {a,l,ux:dx/l,uz:dz/l,nx:dz/l,nz:-dx/l}
}
function plano(e,u,v=0){
 return [e.a[0]+e.ux*u+e.nx*v,e.a[1]+e.uz*u+e.nz*v]
}
function utilidades(b,altura,T,n){
 const punto=([x,z],y)=>[x,y-altura(x,z),z]
 function cara(p,ys,m,c){
  const vertices=p.map((a,i)=>punto(a,ys[i]))
  const uv=p.flatMap(([x,z],i)=>i<2?[(i?Math.hypot(x-p[0][0],z-p[0][1]):0)/2,ys[i]/2]:[
   (i===2&&p.length===4?Math.hypot(x-p[0][0],z-p[0][1]):0)/2,ys[i]/2
  ])
  // 'piedra' usa el concreto de las fachadas de fotos, sin chorreos verdosos; 'cement' queda liso.
  b.face(m==='cement'?'solid':m==='piedra'?'concretoFoto':m,vertices,c,uv)
 }
 function fachada(e,a,c,y,h,material,color,s=0){
  if(c<=a)return
  const [p,q]=[plano(e,a,s),plano(e,c,s)]
  cara([q,p,p,q],[y,y,y+h,y+h],material,color)
 }
 function superficie(p,y,m,c){
  const triangulos=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const ids of triangulos){
   const tri=ids.map(i=>p[i])
   if(area(tri)>0)tri.reverse()
   b.face(m==='piedra'?'concretoFoto':m,tri.map(q=>punto(q,y(q))),c,tri.flatMap(([x,z])=>[(x%200)/2,(z%200)/2]))
  }
 }
 function caja(e,u,v,y,w,h,d,m,c){
  const p=[plano(e,u-w/2,v-d/2),plano(e,u+w/2,v-d/2),plano(e,u+w/2,v+d/2),plano(e,u-w/2,v+d/2)]
  if(area(p)<0)p.reverse()
  for(let i=0;i<4;i++)fachada(arista(p[i],p[(i+1)%4]),0,Math.hypot(p[(i+1)%4][0]-p[i][0],p[(i+1)%4][1]-p[i][1]),y,h,m,c)
  superficie(p,()=>y+h,m,c)
  // El juego no dibuja el revés: lo que vuela necesita su cara de abajo.
  if(n===2&&d>=.3&&w>=.5&&y-altura(...plano(e,u,v))>1.8)cara([p[0],p[1],p[2],p[3]],[y,y,y,y],m,c)
 }
 function cilindro(x,z,perfiles,m,c,caras=12){
  const aro=r=>Array.from({length:caras},(_,i)=>{
   const a=i*2*Math.PI/caras
   return [x+Math.cos(a)*r,z+Math.sin(a)*r]
  })
  for(let j=1;j<perfiles.length;j++){
   const [y,r]=perfiles[j-1], [t,s]=perfiles[j]
   const a=aro(r),d=aro(s)
   for(let i=0;i<caras;i++){
    const k=(i+1)%caras
    if(s<.004)cara([a[k],a[i],d[i]],[y,y,t],m,c)
    else cara([a[k],a[i],d[i],d[k]],[y,y,t,t],m,c)
   }
  }
 }
 return {b,altura,punto,cara,fachada,superficie,caja,cilindro}
}

function ventana(k,e,u,y,w,h,marco,n,s=.075,redondo=false,color=vidrio){
 const a=u-w/2,b=u+w/2
 k.fachada(e,a-.11,b+.11,y-.09,h+.22,'cement',marco,s)
 k.fachada(e,a,b,y,h,color===vidrio?'glass':'solid',color,s+.017)
 if(redondo){
  for(let i=0;i<8;i++){
   const q=-1+(i+.5)/4, t=Math.sqrt(1-q*q)
   k.fachada(e,u+q*w/2-w/16,u+q*w/2+w/16,y+h,h*.21*t,'solid',color,s+.019)
  }
 }
 if(n<2)return
 k.fachada(e,u-.036,u+.036,y,h,'solid',marco,s+.035)
 k.fachada(e,a,b,y+h*.55,.047,'solid',marco,s+.04)
 k.caja(e,u,s+.045,y-.15,w+.32,.10,.13,'cement',marco)
}
function columna(k,e,u,s,y,h,r,color=cantera){
 const [x,z]=plano(e,u,s)
 k.caja(e,u,s,y,r*2.55,.22,r*2.45,'cement',color)
 k.cilindro(x,z,[[y+.22,r*1.22],[y+.47,r],[y+h-.43,r*.79],[y+h-.24,r],[y+h,r*1.3]],'cement',color,10)
}
function cornisa(k,e,y,w,color,s=.06,ancho=e.l,u=e.l/2){
 k.caja(e,u,s,y,ancho,w,.36,'cement',color)
}
function fronton(k,e,u,y,w,h,m,c,s=.14){
 const p=[plano(e,u+w/2,s),plano(e,u-w/2,s),plano(e,u,s)]
 k.cara(p,[y,y,y+h],m,c)
}
function faldon(k,e,u,v,y,w,d,h,color=teja,material='clay'){
 const a=plano(e,u-w/2,v-d/2),b=plano(e,u+w/2,v-d/2)
 const c=plano(e,u+w/2,v+d/2),d0=plano(e,u-w/2,v+d/2)
 const f=plano(e,u-w*.36,v),g=plano(e,u+w*.36,v)
 for(const [p,alturas] of [
  [[a,b,g,f],[y,y,y+h,y+h]],[[b,c,g],[y,y,y+h]],[[c,d0,f,g],[y,y,y+h,y+h]],[[d0,a,f],[y,y,y+h]]
 ]){
  if(area(p)>0){p.reverse();alturas.reverse()}
  k.cara(p,alturas,material,color)
 }
}
function* cuerpo(k,p,tipo,h,n,color){
 const [pared,marco,tejado,modulo,material='cement']=estilos[tipo]
 const edges=p.map((a,i)=>arista(a,p[(i+1)%p.length])).filter(e=>e.l>.06)
 const eje=edges.reduce((a,e)=>e.l>a.l?e:a)
 const terreno=e=>k.altura(...plano(e,e.l/2))
 const base=edges.reduce((s,e)=>s+terreno(e)*e.l,0)/edges.reduce((s,e)=>s+e.l,0)
 const nivel=base+h
 const mostaza=tipo==='lievano'
 const tejido=tipo==='casa'||tipo==='botero'||tipo==='moneda'||tipo==='florero'||tipo==='cabildo'
 for(const e of edges){
  // Los vanos van a nivel, sin enterrarse donde el lado sube.
  const suelo=Math.max(base,terreno(e),extremos(k,e)[1]-.45)
  // El basamento sigue el terreno y la cornisa conserva su cota.
  const tramos=Math.ceil(e.l/4)
  for(let i=0;i<tramos;i++){
   const a=plano(e,e.l*i/tramos),d=plano(e,e.l*(i+1)/tramos)
   k.cara([d,a,a,d],[k.altura(...d)-.24,k.altura(...a)-.24,nivel,nivel],material,color??pared)
  }
  cornisa(k,e,nivel-.32,.36,marco)
  // Balcón corrido de madera verde en las dos fachadas de la esquina de la
  // Carrera 7 con Calle 11; se prolonga 0,9 m para doblar la esquina.
  const balconFlorero=tipo==='florero'&&e.l>8&&(e.nx<-.85||e.nz>.85)&&plano(e,e.l/2)[1]>8888
  if(n&&balconFlorero){
   const y=suelo+.68+h/2-.53,v=.55
   // Solo el extremo de la esquina se prolonga para doblarla.
   const esquina=[1768,8905.5],alInicio=Math.hypot(e.a[0]-esquina[0],e.a[1]-esquina[1])<3
   const u0=alInicio?-1.1:0,u1=alInicio?e.l:e.l+1.1,largo=u1-u0,um=(u0+u1)/2
   k.caja(e,um,v,y,largo,.16,1.1,'cement','#4f3b2a')
   if(n===2){
    for(let i=0;i<Math.floor(e.l/1.1);i++)k.caja(e,.5+i*1.1,.3,y-.3,.1,.3,.6,'solid','#4a3524')
    const barrotes=Math.floor(largo/.16)
    for(let i=0;i<barrotes;i++){
     const u=u0+(i+.5)*largo/barrotes
     k.fachada(e,u-.03,u+.03,y+.16,.86,'solid',verdeFlorero,v+.52)
    }
    k.caja(e,um,v+.5,y+1.02,largo,.09,.12,'solid',verdeFlorero)
    k.caja(e,um,v+.5,y+.16,largo,.07,.1,'solid',verdeFlorero)
    const postes=Math.round(largo/3)
    for(let i=0;i<=postes;i++)k.caja(e,u0+i*largo/postes,v+.48,y+.16,.11,.95,.11,'solid',verdeFlorero)
   }else{
    k.fachada(e,u0,u1,y+.16,.9,'solid',verdeFlorero,v+.52)
   }
  }
  if(n&&e.l>2){
   if(n===2&&(tejido||tipo==='ermita'||tipo==='sagrario')){
    const vigas=Math.ceil(e.l/.76)
    for(let i=0;i<vigas;i++){
     const u=(i+.5)*e.l/vigas
     if(i&&i%16===0)yield
     if(e.l>8)k.caja(e,u,.16,nivel-.23,.095,.115,.48,'solid',nogal)
    }
   }
   const crujias=Math.max(1,Math.round(e.l/modulo))
   const paso=e.l/crujias
   const pisos=tejido&&h>6.1||tipo==='capitolio'?2:mostaza?3:tipo==='blaa'?5:tipo==='justicia'?3:Math.max(1,Math.floor(h/4.4))
   for(let i=0;i<crujias;i++){
    if(i&&i%3===0)yield
    const u=(i+.5)*paso
    if((tipo==='catedral'||tipo==='cardenalicio'||tipo==='sagrario')&&e.nx<-.85)continue
    if(tipo==='justicia'&&e.nz>.8)continue
    if(tipo==='capitolio'&&e.nz<-.7&&e.a[1]<9032)continue
    for(let j=0;j<pisos;j++){
     const piso=h/pisos,y=suelo+.68+j*piso
     const alto=Math.min(tipo==='capitolio'?2.9:piso*.57,nivel-y-.51)
     const ancho=Math.min(tipo==='blaa'?3.15:tipo==='capitolio'?1.5:2.3,paso*.51)
     if(alto<.3)continue
     if(tipo==='botero'&&e.nz<-.7&&e.l>25&&Math.abs(u-e.l*.53)<5.4)continue
     // En la Casa del Florero las ventanas del balcón son puertas de madera.
     const puerta=balconFlorero&&j===1
     ventana(k,e,u,puerta?y-.35:y,ancho,puerta?alto+.35:alto,marco,n,.064,mostaza&&j===2,
      tipo==='blaa'?vidrio:tipo==='florero'?(j===0||puerta?verdeFlorero:'#465050'):j===0&&tejido?nogal:'#465050')
     if(n===2&&tipo==='botero'&&j===0){
      for(let a=-2;a<=2;a++)k.fachada(e,u+a*ancho*.21-.019,u+a*ancho*.21+.019,y-.08,alto+.16,'solid',hierro,.128)
      for(let a=0;a<4;a++)k.fachada(e,u-ancho*.56,u+ancho*.56,y+a*alto/3,.047,'solid',hierro,.136)
     }
     if(n===2&&j===1&&(tipo==='florero'&&!balconFlorero||mostaza)){
      k.caja(e,u,.32,y-.18,ancho+.48,.17,.62,'cement',marco)
      k.fachada(e,u-ancho*.65,u+ancho*.65,y+.57,.09,'solid',hierro,.66)
      for(let a=-2;a<=2;a++)k.fachada(e,u+a*ancho*.29-.025,u+a*ancho*.29+.025,y,.59,'solid',hierro,.65)
     }
    }
    if(mostaza){
     const f=Math.min(paso*.14,.52)
     k.fachada(e,i*paso+.09,i*paso+f+.09,base+2.9,h-3.4,'cement','#e9dac1',.12)
     k.fachada(e,u-paso*.45,u+paso*.45,base+3.55,.26,'cement','#a99376',.18)
    }
   }
  }
  yield
 }
 k.superficie(p,()=>nivel,tejado?'clay':'cement',tejado??'#85847c')
 if(tejado){
  // Una cubierta por crujía usando su tramo más largo. El borde sigue la planta.
  const local=p.map(([x,z])=>[(x-eje.a[0])*eje.ux+(z-eje.a[1])*eje.uz,(x-eje.a[0])*eje.nx+(z-eje.a[1])*eje.nz])
  const u0=Math.min(...local.map(a=>a[0])),u1=Math.max(...local.map(a=>a[0]))
  const v0=Math.min(...local.map(a=>a[1])),v1=Math.max(...local.map(a=>a[1]))
  const alturaTeja=q=>{
   const v=(q[0]-eje.a[0])*eje.nx+(q[1]-eje.a[1])*eje.nz
   const u=(q[0]-eje.a[0])*eje.ux+(q[1]-eje.a[1])*eje.uz
   return nivel+.22+Math.min(2.7,Math.max(0,Math.min(v-v0,v1-v,u-u0,u1-u))*.45)
  }
  // Paneles interpolados entre la cornisa y cumbreras desplazadas al interior.
  const medio=plano(eje,(u0+u1)/2,(v0+v1)/2)
  for(const e of edges){
   const a=e.a,d=plano(e,e.l)
   const buscar=q=>[q[0]*.8+medio[0]*.2,q[1]*.8+medio[1]*.2]
   const m=buscar(a),v=buscar(d)
   const p=[a,m,v,d],ys=p.map(alturaTeja)
   if(area(p)>0){p.reverse();ys.reverse()}
   k.cara(p,ys,'clay',tejado)
  }
  const interior=p.map(q=>[q[0]*.8+medio[0]*.2,q[1]*.8+medio[1]*.2])
  k.superficie(interior,alturaTeja,'clay',tejado)
 }
 yield
}

// Cota más baja y más alta del suelo a lo largo de una fachada.
function extremos(k,e,a=0,c=e.l,s=0){
 const h=[];for(let i=0;i<=12;i++)h.push(k.altura(...plano(e,a+(c-a)*i/12,s)))
 return [Math.min(...h),Math.max(...h)]
}
function gradas(k,e,u,w,y,cantidad,s=.2){
 // La primera baja hasta el suelo: en ladera quedaba en el aire por un lado.
 const pie=Math.min(y,extremos(k,e,u-w/2,u+w/2,s+.52*cantidad)[0]-.2)
 for(let i=0;i<cantidad;i++){
  const d=.52*(cantidad-i),b=i?y+.17*i:pie
  k.caja(e,u,s+d/2,b,w-.27*i,y+.17*(i+1)-b,d,'cement','#a59a83')
 }
}
// Cara lateral de una caja alineada con e: arista con la normal hacia ±u.
function lado(e,a,s,d,dir){
 const p=plano(e,a,s+d/2),q=plano(e,a,s-d/2),f=arista(p,q)
 return (f.nx*e.ux+f.nz*e.uz)*dir>0?f:arista(q,p)
}
// Disco vertical sobre la fachada (reloj, óculo).
function disco(k,e,u,y,r,s,color,lados=16){
 for(let i=0;i<lados;i++){
  const a=i*2*Math.PI/lados,b=(i+1)*2*Math.PI/lados
  k.cara([plano(e,u+Math.cos(b)*r,s),plano(e,u+Math.cos(a)*r,s),plano(e,u,s)],
   [y+Math.sin(b)*r,y+Math.sin(a)*r,y],'solid',color)
 }
}
function reloj(k,e,u,y,r,s,n){
 disco(k,e,u,y,r+.22,s,'#8f8470')
 disco(k,e,u,y,r,s+.03,'#ebe6d6')
 if(n<2)return
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,c=Math.cos(a)*r*.82,d=Math.sin(a)*r*.82
  k.fachada(e,u+c-.05,u+c+.05,y+d-.11,.22,'solid','#2b2b28',s+.05)
 }
 // Agujas en las diez y diez.
 const aguja=(ang,l,g)=>{
  const c=Math.cos(ang),d=Math.sin(ang),px=-d*g,py=c*g
  k.cara([plano(e,u+px,s+.07),plano(e,u-px,s+.07),plano(e,u-px+c*l,s+.07),plano(e,u+px+c*l,s+.07)],
   [y+py,y-py,y-py+d*l,y+py+d*l],'solid','#232320')
 }
 aguja(Math.PI*.82,r*.55,.07)
 aguja(Math.PI*.33,r*.8,.05)
}
// Hiladas de sillería pintadas como juntas finas, sin cruzar los vanos.
// n=1 solo hiladas cada 1,24 m; n=2 hiladas de 0,62 m con llagas alternas.
function sillares(k,e,u0,u1,y0,y1,s,n,huecos=[],color='#b0a289'){
 if(!n)return
 const alto=n===2?.62:1.24
 for(let i=1;y0+i*alto<y1-.1;i++){
  const yy=y0+i*alto
  let tramos=[[u0,u1]]
  for(const [a,b,c,d] of huecos)if(yy>c-.05&&yy-alto<d+.05)
   tramos=tramos.flatMap(([p,q])=>b<=p||a>=q?[[p,q]]:[[p,Math.max(p,a)],[Math.min(q,b),q]].filter(([m,o])=>o-m>.3))
  for(const [p,q] of tramos){
   k.fachada(e,p,q,yy,.04,'solid',color,s)
   if(n===2)for(let v=p+((i%2)?.62:1.24);v<q-.3;v+=1.24)k.fachada(e,v,v+.035,yy-alto,alto,'solid',color,s)
  }
 }
}
function* catedral(k,n){
 // Fachada neoclásica de Petrés: cuerpo central de dos órdenes con frontón y
 // dos torres de tres cuerpos con campanario y cupulín. Reloj en la torre norte.
 const e=arista([1765.5,8954.2],[1768.1,8916.7]), u=e.l/2
 const y=k.altura(...plano(e,u))+.43
 const sillar='#cdb488',claro='#dcc89e',moldura='#bea67c',oscuro='#958872',cupula='#a99f8c'
 gradas(k,e,u,e.l+1.5,y-.43,4,.1)
 // Cuerpo central.
 const ancho=17.7
 k.caja(e,u,-.55,y,ancho,21.4,1.1,'cement',sillar)
 for(const [h,w,d,s,c] of [[10.2,ancho+.3,.95,.05,moldura],[10.75,ancho+.5,.45,.12,claro],
  [20.6,ancho+.3,.95,.05,moldura],[21.1,ancho+.6,.5,.12,claro],[.0,ancho+.2,.6,.02,oscuro]])
  k.caja(e,u,s,y+h,w,h?.5:.62,d,'cement',c)
 fronton(k,e,u,y+21.6,ancho+.6,4.3,'cement',sillar,.2)
 if(n){
  // Cornisas inclinadas del frontón.
  for(const lado0 of [-1,1]){
   const p=plano(e,u+lado0*(ancho/2+.4),.5),q=plano(e,u,.5)
   k.b.rod('solid',claro,k.punto(p,y+21.55),k.punto(q,y+26.05),.2,.2,5)
  }
  disco(k,e,u,y+23.1,.85,.24,oscuro,12)
  // Primer orden: puerta de medio punto entre columnas pareadas.
  k.caja(e,u,.1,y+.6,6.2,8.9,.42,'cement',claro)
  ventana(k,e,u,y+.75,3.9,6.4,oscuro,n,.33,true,'#4d3a2e')
  for(const f of [-1,1]){
   columna(k,e,u+f*3.75,.52,y+.62,9.55,.42,claro)
   k.caja(e,u+f*5.05,.12,y+.62,.85,9.55,.35,'cement',claro)
   k.caja(e,u+f*8.25,.05,y+.62,.95,9.55,.5,'cement',claro)
   // Hornacinas de los entrepaños laterales.
   ventana(k,e,u+f*6.6,y+3.4,1.05,2.6,moldura,n,.12,true,'#6f6553')
  }
  // Segundo orden: ventana central y columnas jónicas.
  k.caja(e,u,.08,y+11.55,4.4,7.4,.34,'cement',claro)
  ventana(k,e,u,y+12.6,2.4,4.3,moldura,n,.28,true,'#7d725f')
  if(n===2){
   const im=plano(e,u,.5)
   k.b.rod('solid','#e3dccb',k.punto(im,y+13),k.punto(im,y+15.1),.3,.17,6)
   k.b.rod('solid','#e3dccb',k.punto(im,y+15.1),k.punto(im,y+15.45),.12,.12,6)
  }
  for(const f of [-1,1]){
   for(const g of [3.3,4.4])k.caja(e,u+f*g,.12,y+11.3,.75,9.1,.32,'cement',claro)
   k.caja(e,u+f*8.25,.05,y+11.3,.85,9.1,.45,'cement',claro)
   ventana(k,e,u+f*6.6,y+13.6,1.05,2.6,moldura,n,.12,true,'#6f6553')
  }
  sillares(k,e,u-ancho/2,u+ancho/2,y+.6,y+21.4,.01,n,[[u-3.3,u+3.3,y,y+9.6],[u-2.4,u+2.4,y+11.4,y+17.6],[u-5.6,u-2.6,y,y+20.6],[u+2.6,u+5.6,y,y+20.6],[u-8.8,u-7.6,y,y+21],[u+7.6,u+8.8,y,y+21],[u-7.2,u-6,y+3,y+6.4],[u+6,u+7.2,y+3,y+6.4],[u-7.2,u-6,y+13.2,y+16.6],[u+6,u+7.2,y+13.2,y+16.6]])
  if(n===2){
   // Dentículos bajo las dos cornisas del cuerpo central.
   for(const h of [10.05,20.45])for(let i=0;i<34;i++)k.caja(e,u-ancho/2+.3+i*(ancho-.6)/33,.55,y+h,.18,.16,.2,'cement',claro)
  }
 }
 yield
 // Torres. La norte (u creciente) lleva el reloj.
 for(const lado0 of [-1,1]){
  const a=u+lado0*13.1,s0=-3.15,w=8.5,d=7.4
  k.caja(e,a,s0,y,w,21.4,d,'cement',sillar)
  for(const [h,dw,c] of [[10.2,.4,moldura],[10.75,.7,claro],[20.6,.4,moldura],[21.1,.9,claro]])
   k.caja(e,a,s0,y+h,w+dw,.5,d+dw,'cement',c)
  // Campanario retranqueado con vanos de medio punto en sus cuatro caras.
  k.caja(e,a,s0,y+21.6,w-.9,.7,d-.9,'cement',moldura)
  k.caja(e,a,s0,y+22.3,w-1.6,9.1,d-1.6,'cement',sillar)
  k.caja(e,a,s0,y+31.3,w-1.1,.55,d-1.1,'cement',moldura)
  k.caja(e,a,s0,y+31.85,w-.9,.35,d-.9,'cement',claro)
  const [x,z]=plano(e,a,s0)
  // Altura total de la torre: unos 45 m hasta la cruz (estimado; la guía da 45 a 52 m).
  k.cilindro(x,z,[[y+32.2,3.05],[y+33.6,3.05],[y+33.65,2.95],[y+35,2.75],[y+36.4,2.15],[y+37.5,1.3],[y+38,.62]],'cement',cupula,n?12:8)
  k.cilindro(x,z,[[y+37.9,.72],[y+39.6,.66],[y+39.75,.85],[y+40.1,.4],[y+42.2,.12],[y+42.5,.05]],'cement',claro,8)
  k.b.rod('solid',hierro,k.punto([x,z],y+42.3),k.punto([x,z],y+44.8),.07)
  k.b.rod('solid',hierro,k.punto(plano(e,a-.55,s0),y+44.05),k.punto(plano(e,a+.55,s0),y+44.05),.06)
  if(n){
   const frente=s0+d/2
   // Pilastras de esquina en los dos primeros cuerpos.
   for(const f of [-1,1]){
    k.caja(e,a+f*(w/2-.5),frente+.12,y+.62,1.0,9.55,.3,'cement',claro)
    k.caja(e,a+f*(w/2-.5),frente+.12,y+11.3,1.0,9.3,.3,'cement',claro)
   }
   // Puerta lateral, ventana alta y, en la norte, el reloj.
   k.caja(e,a,frente+.08,y+.6,3.6,6.9,.3,'cement',claro)
   ventana(k,e,a,y+.75,2.55,5.4,oscuro,n,frente+.26,true,'#4d3a2e')
   ventana(k,e,a,y+7.8,1.3,1.6,moldura,n,frente+.1,false,'#444945')
   ventana(k,e,a,y+12.4,1.6,3.0,moldura,n,frente+.1,true,'#444945')
   sillares(k,e,a-w/2,a+w/2,y+.6,y+21.4,frente+.01,n,[[a-w/2,a-w/2+1,y,y+21],[a+w/2-1,a+w/2,y,y+21],[a-1.9,a+1.9,y,y+7.6],[a-.9,a+.9,y+7.6,y+9.6],[a-1.1,a+1.1,y+12.2,y+16],[a-1.6,a+1.6,y+16.4,y+19.6],[a-5,a+5,y+10,y+11.3]])
   disco(k,e,a,y+18,.75,frente+.08,oscuro,12)
   // Vanos del campanario y columnillas pareadas en cada cara.
   const caras=[[e,a,frente-.8+.01]]
   for(const dir of [-1,1])caras.push([lado(e,a+dir*(w/2-.8),s0,d-1.6,dir),(d-1.6)/2,.01])
   if(lado0>0)reloj(k,e,a,y+23.75,.95,frente-.8+.03,n)
   else disco(k,e,a,y+23.75,.7,frente-.8+.03,moldura,12)
   for(const [f,c,s] of caras){
    ventana(k,f,c,y+25.2,2.2,4.1,moldura,n,s,true,noche)
    for(const g of [-1,1])columna(k,f,c+g*2.25,s+.25,y+22.3,8.9,.24,claro)
   }
   if(n===2){
    // Balaustrada sobre la cornisa del segundo cuerpo.
    for(let i=0;i<15;i++){
     const b=a-w/2+.35+i*(w-.7)/14
     k.b.rod('solid',claro,k.punto(plano(e,b,frente+.2),y+21.6),k.punto(plano(e,b,frente+.2),y+22.35),.07,.11,5)
    }
    k.caja(e,a,frente+.2,y+22.35,w,.14,.3,'cement',claro)
    // Pináculos en las esquinas del campanario.
    for(const f of [-1,1])for(const g of [-1,1]){
     const p=plano(e,a+f*(w/2-.75),s0+g*(d/2-.75))
     k.cilindro(p[0],p[1],[[y+32.2,.32],[y+33,.26],[y+33.9,.03]],'cement',claro,6)
    }
   }
  }
  yield
 }
 // Cúpula sobre el crucero, separada de las torres de la Carrera Séptima.
 k.cilindro(1828,8939,[[y+17.8,7.5],[y+22,7.5],[y+24.45,6.45],[y+27.3,4.6],[y+29.65,2.4],[y+30.1,.55]],'cement','#8b9085',16)
 k.cilindro(1828,8939,[[y+30,1],[y+31.9,.84],[y+32.9,.07]],'cement',claro,10)
 yield
}
function* lievano(k,n){
 const e=arista([1645.8,8904.7],[1640,9010.6])
 const y=k.altura(...plano(e,e.l/2))
 // Las crujías y la cubierta son continuas a través de las dos celdas catastrales.
 const w=e.l-1.0
 const basamento=y+3.52
 k.caja(e,e.l/2,-.58,y-.34,w,14.99,1.42,'cement','#d8bb89')
 k.caja(e,e.l/2,.12,basamento,w,.29,.46,'cement','#ae9776')
 k.caja(e,e.l/2,-.16,y+13.63,w,.44,.73,'cement','#e7d4ac')
 k.caja(e,e.l/2,-.21,y+14.41,w,.43,.9,'cement','#d2bf9a')
 faldon(k,e,e.l/2,-4.1,y+14.7,w,9.25,2.35,'#686a60','solid')
 for(const u of [5.65,e.l-5.65]){
  k.caja(e,u,-3.9,y+14.35,10.6,1.9,9.4,'cement','#777166')
  faldon(k,e,u,-3.9,y+16.2,11.1,9.9,2,'#555850','solid')
  if(n)for(const a of [-2.75,0,2.75])ventana(k,e,u+a,y+14.7,1.18,1.13,cantera,n,.82,true,noche)
 }
 if(n)for(let i=0;i<24;i++){
  const u=(i+.5)*e.l/24
  // Portales: arcos de medio punto sobre pilares en la planta baja.
  ventana(k,e,u,y+.3,2.45,2.45,'#cdb894',n,.23,true,'#3f3a36')
  k.caja(e,u-1.74,.2,y+.13,.61,3.41,.55,'cement','#d7c49e')
  for(const yy of [y+4.82,y+8.98]){
   ventana(k,e,u,yy,1.46,2.58,'#e7d5b9',n,.253,true,'#495253')
   k.caja(e,u,.24,yy-.12,1.78,.15,.25,'cement','#c8aa82')
  }
  k.caja(e,u-1.7,.18,y+3.95,.39,9.5,.39,'cement','#e4c494')
  if(i%3===2)yield
 }
}
// Ventana con marco de piedra en relieve; el vidrio queda hundido en el muro.
function vano(k,e,u,y,w,h,s,n,marco,fondo='#3d4140',remate=false){
 k.fachada(e,u-w/2,u+w/2,y,h,'solid',fondo,s+.01)
 if(!n)return
 const m=.24,d=.16
 k.caja(e,u-w/2-m/2,s+d/2,y-m,m,h+2*m,d,'cement',marco)
 k.caja(e,u+w/2+m/2,s+d/2,y-m,m,h+2*m,d,'cement',marco)
 k.caja(e,u,s+d/2,y+h,w,m,d,'cement',marco)
 k.caja(e,u,s+.14,y-m-.12,w+.9,.14,.28,'cement',marco)
 if(n===2){
  k.fachada(e,u-.035,u+.035,y,h,'solid','#5a5c57',s+.03)
  if(remate){
   k.caja(e,u,s+.2,y+h+m,w+.8,.16,.38,'cement',marco)
   fronton(k,e,u,y+h+m+.16,w+.8,.75,'cement',marco,s+.32)
  }
 }
}
function* capitolio(k,n){
 // Alas de piedra gris con almohadillado y pilastras; entre ellas, la doble
 // columnata jónica que cierra el patio Núñez frente a la plaza.
 const e=arista([1657.8,9024.1],[1746,9029.5]), u=e.l/2
 // La plaza sube cuatro metros de la Octava a la Séptima: las ventanas libran la esquina alta y el basamento baja en la otra.
 const [bajo,alto]=extremos(k,e),y=Math.max(k.altura(...plano(e,u))+.66,alto-.8),pie=Math.min(y-.5,bajo-.3)
 const gris='#dec599',columna0='#d3ba90',moldura='#c4ab83',oscura='#5e574c'
 const c0=30.5,c1=56.3,cm=(c0+c1)/2
 const escalones=Math.max(5,Math.ceil((y-extremos(k,e,c0,c1,3)[0])/.17));gradas(k,e,cm,c1-c0+5,y-.17*escalones+.17,escalones,.9)
 for(const [a0,a1] of [[0,c0],[c1,e.l]]){
  const m=(a0+a1)/2,w=a1-a0
  // Paramento de sillería gris (textura de bloques) y basamento almohadillado.
  k.caja(e,m,.2,pie,w,y+15.2-pie,.4,'piedra',gris)
  k.caja(e,m,.42,pie,w+.1,y+4.4-pie,.44,'piedra','#cdb387')
  k.caja(e,m,.45,y+4.35,w+.2,.42,.6,'cement',moldura)
  k.caja(e,m,.42,y+12.3,w+.2,1.5,.7,'cement',moldura)
  k.caja(e,m,.55,y+13.8,w+.6,.5,1.0,'cement','#cfb78f')
  k.caja(e,m,.35,y+14.3,w,.9,.5,'cement',moldura)
  // Cinco ventanas iguales por piso hacia la esquina y, junto al pórtico, un paño ciego saliente
  // (ficha del IDPC 003106013001, abril de 2017).
  const desde=q=>a0?e.l-q:q
  for(const q of [3.3,6.5,9.7,12.9,16.1]){
   const a=desde(q)
   vano(k,e,a,y+.95,1.5,2.75,.64,n,moldura)
   vano(k,e,a,y+6.7,1.5,2.9,.4,n,moldura)
   if(n){k.caja(e,a,.62,y+9.95,2.2,.22,.45,'cement',moldura);k.caja(e,a,.72,y+3.95,2.2,.2,.3,'cement',moldura)}
   yield
  }
  k.caja(e,desde(22),.5,pie,8,y+12.3-pie,.55,'piedra',gris)
  if(n===2)for(let i=0;i<Math.floor(w/.42);i++){
   const b=a0+.2+i*.42,p=plano(e,b,.5)
   // Balaustrada con jarrones cada catorce balaustres.
   if(i%14===7)k.cilindro(p[0],p[1],[[y+16.15,.18],[y+16.5,.34],[y+16.95,.22],[y+17.2,.05]],'cement',moldura,6)
   k.b.rod('solid',moldura,k.punto(p,y+15.2),k.punto(p,y+15.95),.07,.1,5)
  }
  k.caja(e,m,.5,y+15.95,w,.2,.36,'cement',moldura)
  yield
 }
 // Machones con pilastras pareadas a los lados del pórtico y columnata jónica
 // de seis columnas de frente por tres de fondo (guía A5: 18 columnas).
 for(const [a,f] of [[c0-2,-1],[c1+2,1]]){
  k.caja(e,a,.7,pie,4.2,y+15.3-pie,1.4,'piedra',gris)
  vano(k,e,a-f*.2,y+6.9,1.6,3.1,1.42,n,moldura,'#2a2723')
  vano(k,e,a-f*.2,y+1,1.6,3,1.42,n,moldura)
 }
 const cols=6,pasoC=(c1-c0)/cols
 for(let i=0;i<cols;i++){
  const a=c0+(i+.5)*pasoC
  for(const s of [1.45,-2.7,-6.85])if(s>0||n){
   columna(k,e,a,s,y+.16,12.1,.62,s>0?columna0:'#bfa680')
   k.caja(e,a,s,y+.1,1.75,.5,1.75,'cement',moldura)
   if(n){
    k.caja(e,a,s,y+11.75,1.7,.32,1.7,'cement',moldura)
    if(n===2&&s>0)for(const f of [-1,1])k.b.rod('solid',moldura,k.punto(plano(e,a+f*.72,s-.75),y+11.62),k.punto(plano(e,a+f*.72,s+.75),y+11.62),.2,.2,8)
   }
  }
  yield
 }
 const largo=c1-c0+8.4
 k.caja(e,cm,-2.6,y+12.25,largo,1.4,8.9,'cement','#c9b08a')
 k.caja(e,cm,-.6,y+13.65,largo,1.25,4.7,'piedra',gris)
 k.caja(e,cm,-.55,y+14.9,largo+.6,.5,5.2,'cement','#cfb78f')
 k.caja(e,cm,-.6,y+15.4,largo,.75,4.6,'piedra',gris)
 if(n){
  // Cielo raso entre las dos filas de columnas.
  const cielo=[plano(e,c0,-7.4),plano(e,c1,-7.4),plano(e,c1,1.9),plano(e,c0,1.9)]
  k.cara(cielo,[y+12.24,y+12.24,y+12.24,y+12.24],'solid','#6f6c66')
  for(let i=0;i<Math.floor(largo/1.1);i++)k.caja(e,c0-2.4+.55+i*1.1,1.97,y+13.55,.32,.1,.12,'cement','#a29f97')
 }
 yield
}
// Inscripción tallada: cada letra son trazos rectos en un cuadro de 4 de ancho por 6 de alto, como en la lápida.
const trazosLetra={
 A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,3.4,4.6],[3.4,4.6,2.8,3.2],[0,3.2,2.8,3.2],[2.8,3.2,3.8,1.7],[3.8,1.7,3,0],[0,0,3,0]],
 C:[[4,5,2.8,6],[2.8,6,1,5.6],[1,5.6,0,3],[0,3,1,.4],[1,.4,2.8,0],[2.8,0,4,1]],D:[[0,0,0,6],[0,6,2.4,6],[2.4,6,4,4],[4,4,4,2],[4,2,2.4,0],[0,0,2.4,0]],
 E:[[0,0,0,6],[0,6,3.4,6],[0,3.1,2.8,3.1],[0,0,3.4,0]],H:[[0,0,0,6],[4,0,4,6],[0,3.1,4,3.1]],I:[[2,0,2,6]],L:[[0,0,0,6],[0,0,3.4,0]],
 M:[[0,0,.4,6],[.4,6,2,1.4],[2,1.4,3.6,6],[3.6,6,4,0]],N:[[0,0,0,6],[0,6,4,0],[4,0,4,6]],
 O:[[2,6,.4,4.8],[.4,4.8,0,3],[0,3,.4,1.2],[.4,1.2,2,0],[2,0,3.6,1.2],[3.6,1.2,4,3],[4,3,3.6,4.8],[3.6,4.8,2,6]],P:[[0,0,0,6],[0,6,3,6],[3,6,3.8,4.6],[3.8,4.6,3,3.1],[0,3.1,3,3.1]],
 R:[[0,0,0,6],[0,6,3,6],[3,6,3.8,4.6],[3.8,4.6,3,3.1],[0,3.1,3,3.1],[1.8,3.1,4,0]],S:[[3.6,5.2,2.2,6],[2.2,6,.5,5.2],[.5,5.2,.6,3.8],[.6,3.8,3.4,2.4],[3.4,2.4,3.6,1],[3.6,1,2,0],[2,0,.2,.9]],
 T:[[0,6,4,6],[2,0,2,6]],U:[[0,6,0,1.6],[0,1.6,1,.1],[1,.1,3,.1],[3,.1,4,1.6],[4,1.6,4,6]],V:[[0,6,2,0],[2,0,4,6]],Y:[[0,6,2,3],[4,6,2,3],[2,3,2,0]],',':[[1.2,.6,.7,-1]]
}
// Texto centrado en u, leído de izquierda a derecha por quien mira la fachada. `px` es un sexto del alto.
function inscripcion(k,e,u,y,texto,px,color,s){
 const paso=5.6*px,inicio=u+(texto.length*paso-1.6*px)/2,g=.42*px
 for(let i=0;i<texto.length;i++)for(const [a,b,c,d] of trazosLetra[texto[i]]??[]){
  const l=Math.hypot(c-a,d-b),nx=-(d-b)/l*g,ny=(c-a)/l*g
  const q=[[a,b,-1],[c,d,-1],[c,d,1],[a,b,1]].map(([x,z,t])=>k.punto(plano(e,inicio-i*paso-x*px-t*nx,s),y+z*px+t*ny))
  k.b.face('solid',q,color,[0,0,1,0,1,1,0,1])
 }
}
// Fuste salomónico aproximado: anillos que engordan y adelgazan.
function salomonica(k,e,u,s,y,h,r,color,n){
 const [x,z]=plano(e,u,s)
 const perfil=[[y,r*1.35],[y+.18,r*1.35],[y+.2,r]]
 const vueltas=n===2?6:0
 for(let i=1;i<=vueltas;i++)perfil.push([y+.2+(h-.6)*(i-.5)/vueltas,r*1.28],[y+.2+(h-.6)*i/vueltas,r*.92])
 perfil.push([y+h-.4,r],[y+h-.2,r*1.45],[y+h,r*1.55])
 k.cilindro(x,z,perfil,'cement',color,8)
}
function* sagrario(k,n){
 // Capilla del Sagrario: muro encalado y portada barroca de piedra en dos
 // cuerpos, con columnas salomónicas, hornacina y remate.
 const e=arista([1763.7,8981.2],[1764.6,8966.7]),u=e.l/2
 const y=k.altura(...plano(e,u))
 const piedra='#b8a587',oscura='#968466',cal='#ece6d4'
 // Hastial encalado con cornisa de piedra.
 fronton(k,e,u,y+10.2,e.l+.4,2.4,'cement',cal,.08)
 k.caja(e,u,.12,y+9.95,e.l+.5,.3,.36,'cement',piedra)
 for(const f of [-1,1]){
  const p=plano(e,u+f*(e.l/2+.2),.25),q=plano(e,u,.25)
  k.b.rod('solid',piedra,k.punto(p,y+10.25),k.punto(q,y+12.62),.13,.13,4)
 }
 // Portada: basamento, primer cuerpo con puerta y columnas pareadas.
 k.caja(e,u,.2,y-.2,7.2,10.2,.4,'cement',piedra)
 k.caja(e,u,.45,y-.2,7.6,.9,.5,'cement',oscura)
 ventana(k,e,u,y+.15,2.5,4.3,oscura,n,.42,true,'#3f2f25')
 k.caja(e,u,.55,y+5.2,7.8,.62,.7,'cement',oscura)
 k.caja(e,u,.6,y+9.6,6.6,.5,.8,'cement',oscura)
 if(n){
  for(const f of [-1,1]){
   for(const g of [2.0,2.85]){
    k.caja(e,u+f*g,.7,y+.7,.7,.9,.7,'cement',oscura)
    salomonica(k,e,u+f*g,.72,y+1.6,3.6,.19,piedra,n)
   }
   // Segundo cuerpo: columnas menores a los lados de la hornacina.
   salomonica(k,e,u+f*1.45,.7,y+5.82,3.78,.15,piedra,n)
   k.caja(e,u+f*2.6,.45,y+5.82,1.2,3.78,.25,'cement',piedra)
   // Pináculos sobre el entablamento.
   const p=plano(e,u+f*3.4,.6)
   k.cilindro(p[0],p[1],[[y+5.82,.28],[y+6.35,.22],[y+7.3,.02]],'cement',piedra,6)
  }
  ventana(k,e,u,y+6.15,1.35,2.6,oscura,n,.42,true,'#5c5244')
  // Remate curvo de la portada con óculo y cruz.
  fronton(k,e,u,y+10.1,4.2,1.6,'cement',piedra,.5)
  disco(k,e,u,y+10.7,.42,.53,'#4f4a42',10)
  const c=plano(e,u,.5)
  k.b.rod('solid',hierro,k.punto(c,y+11.6),k.punto(c,y+12.8),.05)
  k.b.rod('solid',hierro,k.punto(plano(e,u-.3,.5),y+12.4),k.punto(plano(e,u+.3,.5),y+12.4),.05)
  if(n===2){
   // Imagen en la hornacina y molduras del primer cuerpo.
   const im=plano(e,u,.5)
   k.b.rod('solid','#cfc6b3',k.punto(im,y+6.3),k.punto(im,y+7.9),.18,.12,6)
   k.b.rod('solid','#cfc6b3',k.punto(im,y+7.9),k.punto(im,y+8.2),.09,.09,6)
   for(const f of [-1,1])k.caja(e,u+f*1.4,.56,y+4.5,.3,.3,.4,'cement',oscura)
  }
  // Ventanas altas de los lados de la capilla.
  for(const f of [-1,1])vano(k,e,u+f*5.3,y+5.6,1.15,1.6,0,n,piedra,'#47423b')
 }
 yield
}
function* arzobispal(k,n){
 // Palacio Arzobispal (guía A4, ficha IDPC): bloque neocolonial de 4 pisos
 // enchapado en piedra, portada central de piedra de dos pisos con remate
 // escultórico y torre en la esquina de la Calle 10 con pináculos.
 const e=arista([1761.1,9019.3],[1763.7,8981.2]),u=e.l/2
 const y=k.altura(...plano(e,u))
 const piedra='#c4b493',oscura='#a08f70',bronce='#4c4a3b',claro='#d6c8a8',vidrio0='#3e3a36'
 k.caja(e,u,.18,y-.3,e.l,4.6,.36,'cement','#b6a584')
 k.caja(e,u,.3,y+4.3,e.l+.1,.4,.6,'cement',oscura)
 k.caja(e,u,.3,y+16.5,e.l+.2,.8,.7,'cement',piedra)
 const ejes=9,paso=e.l/ejes
 for(let i=0;i<ejes;i++){
  const a=(i+.5)*paso
  if(i!==4){
   vano(k,e,a,y+1.2,1.4,2.35,.36,n,oscura,vidrio0)
   vano(k,e,a,y+5.4,1.5,2.75,0,n,oscura,vidrio0,true)
   vano(k,e,a,y+9.4,1.45,2.5,0,n,oscura,vidrio0)
   if(n===2){
    for(let r=-2;r<=2;r++)k.fachada(e,a+r*.27-.02,a+r*.27+.02,y+1.2,2.35,'solid',hierro,.52)
    k.fachada(e,a-.75,a+.75,y+2.35,.05,'solid',hierro,.53)
   }
  }
  vano(k,e,a,y+13.3,1.4,2.2,0,n,oscura,vidrio0)
  if(i%3===2)yield
 }
 if(n){
  sillares(k,e,0,e.l,y+4.7,y+16.5,.01,n,[],'#ad9c7d')
  for(const yy of [.9,1.9,2.9,3.9])k.fachada(e,0,e.l,y+yy,.07,'solid',oscura,.37)
 }
 // Portada central de dos pisos.
 k.caja(e,u,.35,y-.3,6.4,9.0,.7,'cement',claro)
 k.caja(e,u,.55,y+8.7,7.0,.5,.9,'cement',oscura)
 k.fachada(e,u-1.9,u+1.9,y,5.2,'solid',bronce,.72)
 if(n){
  for(let i=0;i<9;i++){
   const t=Math.PI*(i+.5)/9,c=Math.cos(t)*2.15,d=Math.sin(t)*1.55
   k.caja(e,u+c,.78,y+5.1+d,.55,.55,.14,'cement',oscura)
  }
  k.fachada(e,u-1.9,u+1.9,y+5.2,1.3,'solid','#3a3a33',.73)
  for(const f of [-1,1]){
   k.caja(e,u+f*2.65,.85,y,.8,8.7,.3,'cement',oscura)
   const p=plano(e,u+f*3.1,.7)
   k.cilindro(p[0],p[1],[[y+9.2,.3],[y+9.7,.24],[y+10.9,.03]],'cement',claro,6)
  }
  if(n===2){
   for(const f of [-1,1])for(let j=0;j<4;j++)k.caja(e,u+f*.95,.76,y+.5+j*1.15,1.2,.85,.06,'cement','#5e5a46')
   k.fachada(e,u-.03,u+.03,y,5.2,'solid','#2e2c24',.8)
  }
  vano(k,e,u,y+6.1,1.7,2.4,.7,n,oscura,vidrio0)
  // Remate escultórico: escudo sobre frontón curvo.
  fronton(k,e,u,y+9.2,4.4,1.5,'cement',claro,.55)
  disco(k,e,u,y+10.2,.75,.62,oscura,12)
  disco(k,e,u,y+10.2,.55,.65,'#8f6b3a',12)
 }
 // Torre de la esquina (Calle 10): un piso más con tres arcos rebajados y pináculos.
 const t0=.2,t1=8.6,tm=(t0+t1)/2,ty=y+17.3
 k.caja(e,tm,-4,ty,t1-t0,4.4,8.4,'cement','#cdbf9f')
 k.caja(e,tm,-4,ty+4.4,t1-t0+.5,.45,8.9,'cement',piedra)
 if(n)for(let i=0;i<3;i++)ventana(k,e,t0+(i+.5)*(t1-t0)/3,ty+.7,1.8,2.4,oscura,n,.21,true,vidrio0)
 for(const f of [t0+.3,t1-.3])for(const g of [.1,-8])
  {const p=plano(e,f,g);k.cilindro(p[0],p[1],[[ty+4.85,.35],[ty+5.3,.28],[ty+6.6,.03]],'cement',piedra,6)}
 yield
}
function* justicia(k,n){
 // Tres masas cerradas de piedra crema (guía A6 y foto h06): dos alas de 26 m
 // con un gran vano hundido de dos pilares, y al centro el baldaquino de
 // unos 19 x 19 m, pasante, con la lápida de Santander sobre el vano.
 const e=arista([1745.6,8898.6],[1661.7,8893]), u=e.l/2
 const y=k.altura(...plano(e,u))+.8,pie=Math.min(y-1.1,extremos(k,e)[0]-.3) // el basamento baja hasta la Octava
 const piedra='#cfbd98',claro='#dccdab',junta='#ab9b7b',vidrio0='#2e3437',bronce='#6b5434'
 const ala=26.2,frente=3
 for(const [a0,a1] of [[0,ala],[e.l-ala,e.l]]){
  const m=(a0+a1)/2,w=a1-a0
  // Paramento de 3 m de espesor delante del muro del predio; el vano queda hundido.
  const v0=a0+w*.2,v1=a1-w*.2,tope=y+11.2
  k.caja(e,(a0+v0)/2,frente/2,pie,v0-a0,y+22.2-pie,frente,'cement',piedra)
  k.caja(e,(v1+a1)/2,frente/2,pie,a1-v1,y+22.2-pie,frente,'cement',piedra)
  k.caja(e,m,frente/2,tope,v1-v0,11,frente,'cement',piedra)
  k.caja(e,m,frente/2,pie,v1-v0,y+1-pie,frente,'cement',piedra)
  // Dintel claro, ático y cornisa.
  k.caja(e,m,frente+.05,tope+.6,w-1,3.2,.2,'cement',claro)
  k.caja(e,m,frente/2+.2,y+22.2,w+.6,.55,frente+.8,'cement',claro)
  k.caja(e,m,frente/2+.1,y+21.6,w+.3,.6,frente+.4,'cement','#cbbd9e')
  // Dos pilares dentro del vano y la fachada de vidrio y bronce al fondo.
  for(const f of [1/3,2/3])k.caja(e,v0+(v1-v0)*f,frente*.55,y+1,1.2,10.2,1.2,'cement',claro)
  k.fachada(e,v0,v1,y+1,10.2,'solid',vidrio0,.03)
  if(n){
   for(const yy of [4.3,7.7])k.caja(e,(v0+v1)/2,.6,y+yy,v1-v0,.45,1.2,'cement',bronce)
   for(let i=1;i<8;i++)k.fachada(e,v0+i*(v1-v0)/8-.06,v0+i*(v1-v0)/8+.06,y+1,10.2,'solid',bronce,.06)
   sillares(k,e,a0,a1,y+1,y+21.6,frente+.01,n,[[v0,v1,y,tope],[a0+.5,a1-.5,tope+.5,tope+3.9]],junta)
  }
  yield
 }
 // Fondo visible por los huecos entre el baldaquino y las alas.
 const b0=u-9.3,b1=u+9.3
 for(const [a0,a1] of [[ala,b0],[b1,e.l-ala]]){
  k.fachada(e,a0,a1,pie,y+20-pie,'solid','#cbbd9e',-6)
  if(n)for(const yy of [1.5,5.5,9.5,13.5,17.5])vano(k,e,(a0+a1)/2,y+yy,2.6,2.2,-6,n,claro,vidrio0)
 }
 // Baldaquino pasante.
 const bf=4.5,bp=-14.5,bd=bf-bp,bm=(bf+bp)/2
 for(const f of [-1,1])k.caja(e,u+f*7.9,bm,pie,2.8,y+23-pie,bd,'cement',piedra)
 k.caja(e,u,bm,y+12.3,13,10.7,bd,'cement',piedra)
 k.caja(e,u,bm,y+23,19.4,.6,bd+.8,'cement',claro)
 k.caja(e,u,bm,pie,13,y-pie,bd,'cement','#b7aa8c')
 // Puente interior a media altura y fondo del pasaje.
 k.caja(e,u,bm,y+5.6,13,.9,2.4,'cement',bronce)
 k.fachada(e,u-6.5,u+6.5,y,12.3,'glass',vidrio0,bp+.05)
 const cielo=[plano(e,u-6.5,bp),plano(e,u+6.5,bp),plano(e,u+6.5,bf),plano(e,u-6.5,bf)]
 k.cara(cielo,[y+12.3,y+12.3,y+12.3,y+12.3],'solid','#a99c80')
 const [cx,cz]=plano(e,u,bm)
 k.cilindro(cx,cz,[[y+23.6,6.2],[y+24.6,5.6],[y+25.6,4],[y+26.2,1.6],[y+26.35,.05]],'cement','#cfc6b2',n?16:10)
 if(n){
  sillares(k,e,u-9.3,u+9.3,y,y+23,bf+.01,n,[[u-6.5,u+6.5,y,y+12.3],[u-3.2,u+3.2,y+13.2,y+15.3]],junta)
  // Lápida rescatada del palacio anterior, con la frase de Santander.
  k.caja(e,u,bf+.05,y+13.3,6.2,1.9,.12,'cement','#c2b391')
  let linea=y+14.82
  for(const t of ['COLOMBIANOS, LAS ARMAS','OS HAN DADO INDEPENDENCIA,','LAS LEYES OS DARAN','LIBERTAD']){
   inscripcion(k,e,u,linea,t,.04,'#5e5546',bf+.12)
   linea-=.36
  }
 }
 const escalones=Math.max(6,Math.ceil((y-extremos(k,e,u-9.7,u+9.7,bf+2)[0])/.17));gradas(k,e,u,19.4,y-.17*escalones+.07,escalones,bf)
 yield
}
function portal(k,n,tipo,a,b){
 const e=arista(a,b),u=e.l/2
 const y=k.altura(...plano(e,u))
 const [pared,marco]=estilos[tipo]
 const w=tipo==='ermita'?Math.min(3,e.l*.63):Math.min(4.8,e.l*.67)
 k.caja(e,u,.06,y-.24,w+.85,4.2,.38,'cement',marco)
 ventana(k,e,u,y+.14,w,2.9,tipo==='sagrario'?cantera:marco,n,.27,true,nogal)
 if(tipo==='ermita'||tipo==='sagrario'||tipo==='agustin'){
  const h=tipo==='ermita'?4.75:tipo==='agustin'?12:10
  fronton(k,e,u,y+h,w+3.12,1.88,'cement',pared,.16)
  k.caja(e,u,.02,y+h,w+3.25,.16,.4,'cement',marco)
  const top=plano(e,u,.06)
  k.b.rod('solid',hierro,k.punto(top,y+h+1.61),k.punto(top,y+h+2.62),.055)
  k.b.rod('solid',hierro,k.punto(plano(e,u-.28,.06),y+h+2.28),k.punto(plano(e,u+.28,.06),y+h+2.28),.055)
 }
}
// La Plaza de Armas de la Casa de Nariño es piso duro: sin el prado de los
// datos (x 1664-1688, z 9229-9255) ni sus dos árboles.
const pradoNarino=([x,z])=>x>1662&&x<1689.5&&z>9227&&z<9257
export function arboladoOnce(id,d){
 if(id!=='7_37')return
 d[2]=d[2].filter(([t,r])=>!(t<=2&&r.every(pradoNarino)))
 d[3]=d[3].filter(a=>!pradoNarino(a))
}
function* mercado(k,n){
 const e=arista([2407.3,8586.4],[2424.2,8586.2]),u=e.l/2
 const y=k.altura(...plano(e,u))
 fronton(k,e,u,y+6.72,e.l,2,'cement','#dcc8a7',.16)
 faldon(k,e,u,-10.3,y+7.32,e.l+1.2,20.4,2.5,'#837962')
 if(n)for(let i=-1;i<=1;i++)ventana(k,e,u+i*4.1,y+.74,2.8,4.7,'#b27255',n,.18,true,hierro)
 yield
}
function botero(k,n){
 const e=arista([2037.9,8937],[2074.5,8940.5]),u=e.l*.53
 const y=k.altura(...plano(e,u))
 k.caja(e,u,.04,y-.3,9.4,7.67,.42,'cement','#c9b99e')
 k.caja(e,u,.23,y+3.89,5.95,.23,.42,'cement','#dacbb4')
 k.caja(e,u,.28,y+4.29,6.34,.29,.35,'cement','#d4c4ac')
 ventana(k,e,u,y+.1,3.0,3.83,'#a99a80',n,.35,false,noche)
 ventana(k,e,u,y+4.86,2.15,2.07,'#bdad91',n,.33)
 if(n)for(let i=0;i<2;i++)k.caja(e,u+2.22+i*.48,.28,y+1.53,.36,.23,.13,'solid','#777465')
}
function* losasPlaza(k,n){
 // Manual IDPC 2024, pp. 22-27: retícula de lajas de arenisca de 85 cm con
 // cintas de adoquín de arcilla de 27 cm cada ~2,2 m (módulos H y E).
 // Las UV son locales a la plaza (antes x%200 estiraba los paños en z=9000).
 const e=arista([1652.8,9009.1],[1660.8,8902.9])
 // La textura de losa es cálida: el tinte frío la deja en arenisca gris.
 const gris=['#c0c3c3','#babec0','#c5c4be','#b6bbbe','#c3bfb6']
 const y=([x,z])=>k.altura(x,z)+.11
 const losa=(u0,v0,u1,v1,alto,m,c,rep)=>{
  const q=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]
  // La normal debe quedar hacia arriba: mismo sentido que superficie().
  if(area(q.map(([u,v])=>plano(e,u,v)))>0)q.reverse()
  const p=q.map(([u,v])=>plano(e,u,v))
  const uv=q.flatMap(([u,v])=>[u/rep,-v/rep])
  k.b.face(m,p.map(a=>k.punto(a,y(a)+alto)),c,uv)
 }
 const paso=4.7,fondo=4.85,largoU=paso*22,largoV=fondo*22
 for(let j=0;j<22;j++){
  const a=paso*j
  for(let i=0;i<22;i++){
   const v=-fondo*i
   const h=(Math.imul(j*31+i*17,2654435761)>>>0)%gris.length
   losa(a,v,a+paso,v-fondo,0,'paving',gris[h],5.1)
  }
  yield
 }
 if(!n)return
 // Cintas de adoquín terracota apagado: transversales cada 2,24 m y
 // longitudinales cada 1,97 m, partidas por paño para seguir el terreno.
 const ancho=.27,adoquin='#9c857c'
 for(let c=1;c*2.24<largoU-.3;c++){
  const a=c*2.24
  for(let t=0;t<22;t++)losa(a-ancho/2,-fondo*t,a+ancho/2,-fondo*(t+1),.02,'paving',adoquin,1.2)
  if(c%6===0)yield
 }
 for(let c=1;c*1.97<largoV-.3;c++){
  const v=-c*1.97
  for(let t=0;t<22;t++)losa(paso*t,v+ancho/2,paso*(t+1),v-ancho/2,.024,'paving',adoquin,1.2)
  if(c%6===0)yield
 }
 // Marco perimetral de adoquín.
 for(const [u0,v0,u1,v1] of [[0,0,.8,-largoV],[largoU-.8,0,largoU,-largoV],[0,0,largoU,-.8],[0,-largoV+.8,largoU,-largoV]])
  for(let i=0;i<22;i++){const f=u1-u0>1,p=q=>f?u0+(u1-u0)*q/22:u0,r=q=>f?v0:v0+(v1-v0)*q/22;losa(p(i),r(i),f?p(i+1):u1,f?v1:r(i+1),.03,'paving',adoquin,1.2)} // por tramos: de una sola pieza no seguía el terreno
 yield
}

export function* dibujar(b,t,n,d,altura,T){
 const lista=predios[t.id]
 if(!lista)return
 const k=utilidades(b,altura,T,n)
 const fichas=new Map(d[1].map(p=>[p[0],p[3]]))
 for(const [id,tipo,h,color] of lista){
  const p=fichas.get(id)
  if(!p)continue
  yield* cuerpo(k,area(p)>0?p:p.slice().reverse(),tipo,h,n,color)
 }
 switch(t.id){
 case '6_35':
  yield* lievano(k,n)
  break
 case '7_35':
  yield* losasPlaza(k,n)
  yield* catedral(k,n)
  yield* justicia(k,n)
  break
 case '7_36':
  yield* capitolio(k,n)
  yield* sagrario(k,n)
  yield* arzobispal(k,n)
  break
 case '7_37':
  portal(k,n,'agustin',[1736.8,9417.5],[1714.1,9418.7])
  break
 case '8_35':
  portal(k,n,'moneda',[1994.7,8933.1],[2037.9,8937])
  break
 case '8_36':
  botero(k,n)
  break
 case '9_34':
  yield* mercado(k,n)
  break
 }
 yield
}
