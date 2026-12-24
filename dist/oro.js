// Eje Ambiental y acceso al cerro. El Banco de la República y la plazoleta del Rosario están en avenidaJimenez.js. Los predios conservan la huella de colisión
// del catastro. Las superficies abiertas siguen el MDT y el viario existente.
const predios={
 '7_33':[
  [2220619297,'San Francisco','francisco',13.5]
 ],
 '9_32':[[170680316,'Las Aguas','aguas',8.25],[414675104,'Dependencias de Las Aguas','quinta',4.2]],
 '10_32':[[367161470,'Claustro de Las Aguas','claustro',7.7]],
 '9_33':[[1984659464,'Templete de Bolívar','templete',7.7]],
 '11_31':[
  [1644023242,'Quinta de Bolívar','quinta',4.05],
  [1504465058,'Dependencias de la Quinta','quinta',3.55],
  [1576472406,'Quinta de Bolívar','quinta',4.15],
  [2134824157,'Pabellón de la Quinta','quinta',3.2],
  [610978754,'Estación inferior de Monserrate','estacion',9.6],
  [2121795231,'Funicular de Monserrate','estacion',5.3]
 ],
 '12_31':[[844372699,'Edificio auxiliar de Monserrate','estacion',6.4]]
}
export const reemplazosOro=Object.fromEntries(Object.entries(predios).map(([id,datos])=>[id,datos.map(p=>p[0])]))
export const celdasOro=['7_33','8_33','9_32','9_33','10_32','11_31','12_31']
export function sustituye(id,celda){
 return reemplazosOro[celda]?.includes(id)??false
}

const paletas={
 francisco:['#a99578','#c7b99a','#263e39','#886453'],
 veracruz:['#e1d6bf','#aaa092','#61574e','#886759'],
 tercera:['#b7a28a','#8e7b65','#50443b','#806255'],
 palacio:['#bfbab0','#969085','#4d4e49','#77766d'],
 banco:['#b0a89a','#77776e','#293a43','#807a71'],
 aguas:['#f2eee6','#d5cec1','#5f3e2a','#976d57'],
 claustro:['#ddd2bb','#a68b64','#655144','#9f6850'],
 quinta:['#f1e8ce','#bdae90','#3f4d3e','#aa654c'],
 estacion:['#f4f0e4','#B7967c','#394945','#826957']
}
const colorHierro='#555652', vidrio='#344345', arcilla='#995f4c', losa='#a7a298'
const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
const centro=p=>p.reduce(([x,z],[u,v])=>[x+u/p.length,z+v/p.length],[0,0])
const borde=(a,b)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
 return {l,p:(u,v=0)=>[a[0]+(dx*u+dz*v)/l,a[1]+(dz*u-dx*v)/l]}
}
const vuelta=(x,z,w,d,a=0)=>{
 const c=Math.cos(a),s=Math.sin(a)
 return [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c])
}
const circulo=(x,z,r,n)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),z+r*Math.sin(i*2*Math.PI/n)])

function taller(b,altura,T){
 const punto=([x,z],y)=>[x,y-altura(x,z),z]
 const cara=(m,c,pts,uv)=>b.face(m,pts.map(([p,y])=>punto(p,y)),c,uv)
 const horizontal=(p,y,m,c,envés=false)=>{
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const t of tris){
   const q=t.map(i=>p[i])
   if((area(q)>0)!==envés)q.reverse()
   cara(m,c,q.map(a=>[a,typeof y==='function'?y(a):y]),q.flatMap(([x,z])=>[(x%128)*.35,(z%128)*.35]))
  }
 }
 const paño=(e,a,f,y,h,m,c,s=0)=>{
  if(f-a<.004||h<.004)return
  const p=e.p(a,s),q=e.p(f,s)
  cara(m,c,[[q,y],[p,y],[p,y+h],[q,y+h]],[0,0,(f-a)*.35,0,(f-a)*.35,h*.35,0,h*.35])
 }
 const volumen=(p,y,h,m,c,techo=c)=>{
  const q=area(p)>0?p:p.slice().reverse()
  for(let i=0;i<q.length;i++){
   const e=borde(q[i],q[(i+1)%q.length])
   paño(e,0,e.l,y,h,m,c)
  }
  horizontal(q,y+h,m,techo)
 }
 const barra=(p,y,q,h,r,c=colorHierro)=>b.rod('solid',c,punto(p,y),punto(q,h),r,r,6)
 const caja=(e,u,v,y,w,h,d,m,c)=>volumen([e.p(u-w/2,v-d/2),e.p(u+w/2,v-d/2),e.p(u+w/2,v+d/2),e.p(u-w/2,v+d/2)],y,h,m,c)
 function arco(e,u,y,w,h,s,m,c){
  const radio=w*.5,base=y+h-radio
  paño(e,u-radio,u+radio,y,h-radio,m,c,s)
  const pts=Array.from({length:11},(_,i)=>[e.p(u+Math.cos(i*Math.PI/10)*radio,s),base+Math.sin(i*Math.PI/10)*radio])
  for(let i=1;i<pts.length;i++)cara(m,c,[[e.p(u,s),base],pts[i],pts[i-1]])
 }
 function bóveda(e,u,y,w,h,s,guarda,col,contorno){
  arco(e,u,y,w+guarda*2,h+guarda,s,'solid',contorno)
  arco(e,u,y,w,h,s+.018,'solid',col)
 }
 function cubierta(p,y,alto,c=arcilla){
  const lado=p.reduce((a,b,i)=>Math.hypot(b[0]-p[(i+1)%p.length][0],b[1]-p[(i+1)%p.length][1])>
   Math.hypot(a[0]-a[2][0],a[1]-a[2][1])?[b[0],b[1],p[(i+1)%p.length]]:a,[p[0][0],p[0][1],p[1]])
  const A=[lado[0],lado[1]],B=lado[2],e=borde(A,B)
  const ancho=Math.max(...p.map(([x,z])=>Math.abs((x-A[0])*(B[1]-A[1])-(z-A[1])*(B[0]-A[0]))/e.l))
  function cota([x,z]){
   const d=Math.abs((x-A[0])*(B[1]-A[1])-(z-A[1])*(B[0]-A[0]))/e.l
   return y+alto*Math.max(0,1-Math.abs(d-ancho*.5)/Math.max(ancho*.5,.05))
  }
  // Cada triángulo se parte en la cumbrera para obtener dos faldones continuos.
  const d=a=>((a[0]-A[0])*(B[1]-A[1])-(a[1]-A[1])*(B[0]-A[0]))/e.l
  const medio=d(centro(p))<0?-ancho*.5:ancho*.5
  const tris=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const ids of tris)for(const lado of [-1,1]){
   const tri=ids.map(i=>p[i]),recorte=[]
   for(let i=0;i<3;i++){
    const a=tri[i],q=tri[(i+1)%3],da=d(a)-medio,dq=d(q)-medio
    if(da*lado>=0)recorte.push(a)
    if(da*dq<0)recorte.push([a[0]+(q[0]-a[0])*da/(da-dq),a[1]+(q[1]-a[1])*da/(da-dq)])
   }
   if(recorte.length>=3&&Math.abs(area(recorte))>.002)horizontal(recorte,cota,'clay',c)
  }
  for(let i=0;i<p.length;i++){
   const a=p[i],q=p[(i+1)%p.length],da=d(a)-medio,dq=d(q)-medio
   const partes=da*dq<0?[a,[a[0]+(q[0]-a[0])*da/(da-dq),a[1]+(q[1]-a[1])*da/(da-dq)],q]:[a,q]
   for(let j=1;j<partes.length;j++)cara('cement','#b5a38b',[[partes[j],y],[partes[j-1],y],[partes[j-1],cota(partes[j-1])],[partes[j],cota(partes[j])]])
  }
 }
 return {altura,cara,horizontal,volumen,paño,barra,caja,bóveda,cubierta}
}

const glifos={
 A:'061642 4323',B:'0616444200 0444',C:'46060040',D:'062643412000',E:'46060040 0333',F:'460600 0333',G:'460600404332',I:'2620',L:'060040',M:'0006234640',N:'00064046',O:'06364640300006',P:'0006364404',Q:'06364640300006 2140',R:'0006364404 1340',S:'460603434000',T:'0646 2620',U:'0600304046',V:'062046',Y:'062346 2320'
}
function rotulo(k,e,u,y,s,t,color='#ded8cb',salida=.09){
 for(let i=0;i<t.length;i++)for(const trazo of (glifos[t[i]]??'').split(' ')){
  for(let j=2;j<trazo.length;j+=2){
   const a=u+(t.length-1-i)*s*5-s*Number(trazo[j-2]),b=u+(t.length-1-i)*s*5-s*Number(trazo[j])
   k.barra(e.p(a,salida),y+s*Number(trazo[j-1]),e.p(b,salida),y+s*Number(trazo[j+1]),s*.3,color)
  }
 }
}

const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length])).filter(e=>e.l>.045)
function fachadaPrincipal(p,tipo){
 const vista=tipo==='francisco'?[1810,8447]:['veracruz','tercera','palacio'].includes(tipo)?[1820,8398]:
  tipo==='aguas'?[2354,8079]:tipo==='estacion'?[2950,7741]:tipo==='quinta'?[2754,7871]:null
 const edges=lados(p)
 if(!vista)return edges.reduce((a,b)=>a.l>b.l?a:b)
 return edges.reduce((a,b)=>{
  const coste=e=>Math.hypot(...e.p(e.l/2,4).map((d,i)=>d-vista[i]))-Math.min(e.l,25)*.34
  return coste(a)<coste(b)?a:b
 })
}
function pórticoFrancisco(k,e,y,h,n){
 const u=e.l*.70,w=3.42,pico=.92
 const inicio=u-3.05,fin=u+3.05
 k.paño(e,inicio,fin,y,h-.20,'solid','#b2836f',.05)
 k.cara('brick','#bc9a81',[[e.p(fin,.035),y+h-.2],[e.p(inicio,.035),y+h-.2],[e.p(u,.035),y+h+pico]])
 k.caja(e,u,.10,y+h-.29,6.38,.22,.59,'solid','#b2a18b')
 for(const signo of [-1,1]){
  k.caja(e,u+signo*2.19,.19,y, .36,5.74,.42,'solid','#c6b599')
  k.caja(e,u+signo*2.19,.25,y+3.62,.64,.3,.57,'solid','#e1d4b8')
 }
 k.cara('solid','#cab997',[[e.p(u+2.7,.26),y+5.58],[e.p(u-2.7,.26),y+5.58],[e.p(u,.26),y+7.06]])
 k.cara('solid','#897969',[[e.p(u+2.1,.29),y+5.75],[e.p(u-2.1,.29),y+5.75],[e.p(u,.29),y+6.77]])
 k.bóveda(e,u,y,3.45,5.50,.15,.34,'#253e34','#d5c9ac')
 k.paño(e,u-2.49,u+2.49,y+5.47,.26,'solid','#d5c9ac',.34)
 if(n)for(let j=0;j<7;j++){
  const jx=(j-3)*w/8
  for(let a=.58;a<4.33;a+=.59)k.paño(e,u+jx-.018,u+jx+.018,y+a,.043,'solid','#a29476',.176)
 }
 for(let v=2;v<e.l-1;v+=4.1){
  if(Math.abs(v-u)<4.2)continue
  const i=(v/4.1)|0
  k.caja(e,v,.088,y-.15,.60,h-.17,.18,'solid','#966151')
  k.bóveda(e,v+1.45,y+h*(i%3===0?.41:.68),i%3===0?1.15:.92,i%3===0?1.72:1.03,.047,.11,'#38382f','#806d56')
  if(n===2)for(let a=1.33;a<h-1;a+=.52)k.paño(e,v+.30,Math.min(e.l,v+3.78),y+a,.025,'solid','#887861',.044)
 }
 k.paño(e,0,inicio,y-.31,1.30,'solid','#776b5b',.085)
 k.paño(e,fin,e.l,y-.31,1.30,'solid','#776b5b',.085)
}
function* cuerpo(k,p,h,tipo,n,nombre){
 const [cx,cz]=centro(p),base=tipo==='francisco'?k.altura(1794,8442)+.16:k.altura(cx,cz)+.16
 const [muro,moldura,puerta,techo]=paletas[tipo]
 const esTemplo=['francisco','veracruz','tercera','aguas'].includes(tipo)
 const colonial=['aguas','quinta','claustro','estacion'].includes(tipo)
 const contemporaneo=tipo==='banco'
 const frente=fachadaPrincipal(p,tipo)
 for(const e of lados(p)){
  const esFrente=e.p(0).every((v,i)=>v===frente.p(0)[i])
  for(let i=0,div=Math.ceil(e.l/5);i<div;i++){
   const a=e.l*i/div,b=e.l*(i+1)/div,pt=e.p(a),q=e.p(b),bajoA=k.altura(...pt)-.24,bajoB=k.altura(...q)-.24
   k.cara(colonial||esTemplo?'solid':'cement',muro,[[q,bajoB],[pt,bajoA],[pt,base+h],[q,base+h]],[a*.35,0,b*.35,0,b*.35,h*.35,a*.35,h*.35])
  }
  if(e.l<.5)continue
  const perfil=(y,a,c=moldura,s=.08)=>k.paño(e,0,e.l,base+y,a,'solid',c,s)
  perfil(h-.29,.34,moldura)
  if(n){
   perfil(.04,colonial?.41:.65,moldura)
   if(tipo==='palacio'||tipo==='banco')for(let y=4.3;y<h-1;y+=tipo==='banco'?3.18:3.86)perfil(y,.15,moldura,.049)
  }
  if(esFrente&&tipo==='francisco'){
   pórticoFrancisco(k,e,base,h,n)
  }else if(esFrente&&esTemplo){
   const u=e.l*.5,w=Math.min(3.15,e.l*.47)
   k.bóveda(e,u,base+.04,w,Math.min(h*.48,4.8),.11,.19,puerta,moldura)
   const nivel=base+h*.56
   k.bóveda(e,u,nivel,Math.min(1.7,w),Math.min(h*.23,2.4),.105,.135,vidrio,moldura)
   for(const signo of [-1,1]){
    const x=u+signo*Math.min(w*.94,e.l*.39)
    k.caja(e,x,.13,base+.03,.45,h*.82,.39,'cement',moldura)
    if(n)for(const y of [.16,h*.49,h*.79])k.caja(e,x,.31,base+y,.66,.18,.47,'solid',moldura)
   }
   if(n){
    for(let i=0;i<4;i++)k.paño(e,u-w*.35+i*w*.23,u-w*.335+i*w*.23,base+.15,Math.min(h*.35,3.2),'solid','#695548',.151)
    k.caja(e,u,.29,base+h*.84,e.l*.9,.29,.62,'solid',moldura)
    if(tipo==='aguas'){
     for(const s of [-1,1]){
      k.caja(e,u+s*2.03,.27,base+.04,.58,2.98,.62,'solid',muro)
      k.caja(e,u+s*2.03,.47,base+2.90,.82,.18,.77,'solid',moldura)
      const p=e.p(u+s*2.31,.94),y=k.altura(...p)+.11
      k.volumen(vuelta(p[0],p[1],.64,.62),y,.31,'brick','#a47860')
      k.volumen(circulo(p[0],p[1],.29,7),y+.26,.26,'grass','#6b814b')
     }
     for(let j=0;j<4;j++)k.caja(e,u,.32+j*.37,base-.69,4.7,.70-j*.15,1.37-j*.21,'paving','#a79d8e')
    }
   }
  }else if(e.l>2&&(!esTemplo||n)){
   const cuenta=Math.max(1,Math.round(e.l/(tipo==='banco'?2.48:colonial?3.65:3.04)))
   const modulo=e.l/cuenta,pisos=tipo==='banco'?13:tipo==='palacio'?4:tipo==='claustro'?2:1
   for(let i=0;i<cuenta;i++){
    const u=(i+.5)*modulo,ancho=Math.min(1.8,modulo*(contemporaneo?.76:.49))
    for(let j=0;j<pisos;j++){
     const y=base+.65+j*(h-.8)/pisos,al=Math.min(colonial?1.5:2.29,(h-.8)/pisos*.72)
     if(tipo==='quinta'&&i%3===1&&esFrente)k.bóveda(e,u,base+.03,ancho,2.18,.071,.11,puerta,moldura)
     else if(tipo==='palacio'&&n===2)k.bóveda(e,u,y,ancho,al+.15,.057,.10,vidrio,moldura)
     else{
      k.paño(e,u-ancho/2,u+ancho/2,y,al,'solid',moldura,.041)
      k.paño(e,u-ancho/2+.07,u+ancho/2-.07,y+.06,al-.13,colonial?'solid':'glass',colonial?puerta:vidrio,.057)
     }
     if(n){
      k.paño(e,u-.024,u+.024,y+.12,al-.19,'solid',puerta,.068)
      if(n===2&&!contemporaneo)k.caja(e,u,.13,y-.05,ancho+.18,.077,.23,'solid',moldura)
     }
    }
    if(n&&colonial&&modulo>1.6){
     k.paño(e,u-ancho*.32,u+ancho*.32,base+1.43,.055,'solid',moldura,.09)
     if(tipo==='quinta'&&e.l>6){
      k.paño(e,i*modulo,(i+1)*modulo,base+.06,.41,'solid','#ad6e59',.097)
      if(n===2)for(let a=-.45;a<=.46;a+=.225)k.paño(e,u+a*ancho-.016,u+a*ancho+.016,base+.71,1.34,'solid','#736557',.109)
     }
    }
    // Cada vano del palacio lleva cuatro arcos y sus molduras.
    if(tipo==='palacio'&&n===2||(i+1)%4===0)yield
   }
  }
  yield
 }
 k.horizontal(p,base+h,'cement',techo)
 if(colonial||esTemplo)k.cubierta(p,base+h,esTemplo?2.7:tipo==='estacion'?1.42:1.9,techo)
 if(esTemplo){
  const e=frente,u=e.l*.5,w=Math.min(e.l*.72,tipo==='francisco'?7.4:6.1)
  const pt=e.p(u,-1.05),torre=tipo==='francisco'?6.2:tipo==='tercera'?3.4:2.5
  if(tipo==='francisco'||tipo==='tercera'){
   const x=u+w*.31
   const [tx,tz]=e.p(x,-1.5)
   k.caja(e,x,-1.5,base+h-.24,w*.41,torre+.24,w*.42,'cement',moldura)
   k.bóveda(e,x,base+h+torre*.32,w*.24,torre*.50,w*.21-1.48,.11,puerta,muro)
   k.cubierta(vuelta(tx,tz,w*.39,w*.4,Math.atan2(e.p(1)[1]-e.p(0)[1],e.p(1)[0]-e.p(0)[0])),base+h+torre,.91,techo)
  }
  if(tipo==='aguas'){
   // Espadaña sobre la portada occidental, visible desde la plazoleta.
   for(const [ancho,dy,alto] of [[10.9,-.14,1.1],[7.82,.94,1.99],[3.1,2.9,1.69]]){
    k.caja(e,u,.02,base+h+dy,ancho,alto,.69,'solid',muro)
    k.caja(e,u,.05,base+h+dy+alto-.1,ancho+.21,.16,.91,'solid',moldura)
   }
   for(const a of [-2.51,0,2.51])k.bóveda(e,u+a,base+h+1.13,1.07,1.48,.39,.095,'#474136',moldura)
   k.bóveda(e,u,base+h+3.05,.89,1.23,.39,.09,'#474136',moldura)
   k.paño(e,u-1.53,u+1.53,base+.1,2.36,'solid','#412a20',.155)
   if(n===2)for(const a of [-1.36,-.91,-.45,0,.45,.91,1.36]){
    k.paño(e,u+a-.022,u+a+.022,base+.11,2.32,'solid','#37231d',.172)
    for(let j=0;j<4;j++)k.caja(e,u+a,.184,base+.32+j*.55,.047,.048,.043,'solid','#aa885a')
   }
   yield
  }
  const nivel=base+h+(tipo==='francisco'?3.2:tipo==='aguas'?4.55:2.1)
  k.barra(pt,nivel,pt,nivel+1.25,.045,puerta)
  k.barra(e.p(u-.44,-1.05),nivel+.85,e.p(u+.44,-1.05),nivel+.85,.04,puerta)
 }
 if(nombre.startsWith('Edificio auxiliar'))portal(k,patio,base,n)
 else if(tipo==='estacion'&&frente.l>8){
  const u=frente.l*.50
  k.caja(frente,u,1.10,base+2.56,Math.min(10.1,frente.l*.81),.24,2.59,'solid','#76655a')
  k.paño(frente,u-1.72,u+1.72,base+.02,2.54,'solid','#3a4b48',.095)
  for(const a of [-1.74,0,1.74])k.caja(frente,u+a,.114,base+.05,.105,2.55,.18,'solid','#838985')
  for(const a of [-2.92,2.92]){
   const pt=frente.p(u+a,2.27)
   k.barra(pt,k.altura(...pt)+.12,pt,base+2.63,.054,'#64615c')
  }
  if(n===2){
   k.caja(frente,frente.l*.50,.04,base+2.86,frente.l*.71,.53,.24,'solid','#4d514c')
   rotulo(k,frente,frente.l*.5-2.2,base+2.94,.068,nombre.includes('Funicular')?'FUNICULAR':'MONSERRATE','#f1e1bd',.18)
  }
 }
}

function estrado(k,x,z,radios,cotas,c,niveles=16){
 const y=k.altura(x,z)
 for(let i=0;i<radios.length;i++){
  k.volumen(circulo(x,z,radios[i],niveles),y+cotas[i][0],cotas[i][1],'cement',c[i])
 }
}
function banca(k,e,u,v,n){
 const p=e.p(u,v),y=k.altura(...p)+.17
 for(const a of [-.73,.73])k.caja(e,u+a,v,y,.16,.43,.50,'solid',colorHierro)
 for(let i=0;i<(n===2?5:2);i++)k.caja(e,u,v-.24+i*(n===2?.117:.44),y+.43,2.08,.064,n===2?.105:.17,'solid','#957055')
 if(n)for(let a=0;a<3;a++)k.caja(e,u,v-.22,y+.56+a*.10,2.08,.078,.071,'solid','#8b674c')
}
function farol(k,p,n,doble=false){
 const y=k.altura(...p)+.14,h=doble?5.25:3.55
 k.barra(p,y,p,y+h,.065)
 for(const a of doble?[-1,1]:[1]){
  const q=[p[0]+a*.66,p[1]+.19]
  k.barra(p,y+h-.36,q,y+h,.037)
  k.volumen(vuelta(q[0],q[1],.34,.27),y+h-.13,.15,'solid','#d1c6a1')
  if(n===2)k.volumen(vuelta(q[0],q[1],.40,.30),y+h+.02,.065,'solid',colorHierro)
 }
}
function baranda(k,A,B,altura,n){
 const e=borde(A,B),pasos=Math.ceil(e.l/(n===2?.28:n?.92:2.5))
 for(let i=0;i<pasos;i++){
  const a=e.p(e.l*i/pasos),b=e.p(e.l*(i+1)/pasos),y=k.altura(...a)+.12,yy=k.altura(...b)+.12
  k.barra(a,y,a,y+altura,.024)
  k.barra(a,y+altura,b,yy+altura,.030)
  if(n)k.barra(a,y+altura*.28,b,yy+altura*.28,.018)
 }
}
function* palma(k,x,z,h,n){
 const y=k.altura(x,z)+.13,a=[x,z],b=[x+.40,z-.29]
 k.barra(a,y,b,y+h,.168,'#887e6c')
 if(n===2)for(let j=1;j<h-.5;j+=.42){
  const p=[x+.4*j/h,z-.29*j/h]
  k.barra(p,y+j,p,y+j+.032,.174,'#645f56')
 }
 for(let i=0;i<(n===2?17:9);i++){
  const t=i*2.399,dx=Math.cos(t),dz=Math.sin(t),l=2.1+i%5*.26
  const punto=(u,v)=>[[b[0]+l*dx*u+v*dz,b[1]+l*dz*u-v*dx],
   y+h+u*(2.52+i%4*.14)-(3.1+i%5*.34)*u*u-Math.abs(v)*.53]
  const tramos=n===2?6:3
  for(let j=0;j<tramos;j++){
   const u=j/tramos,v=(j+1)/tramos
   for(const lado of [-1,1]){
    const ancho=lado*(.065+.295*Math.sin(Math.PI*u))
    const q=[punto(u,0),punto(v,0),punto(Math.min(1,v+.055),ancho*.65),punto(u+.04,ancho)]
    k.cara('solid',['#536941','#526c3f','#6f813e','#7e8b50'][(i+j)%4],q)
   }
  }
 }
 yield
}
function* museo(k,n){
 const p=[[1893,8369.2],[1958.7,8372.1],[1956.8,8416.3],[1891.7,8413.8]]
 const y=k.altura(1914,8394)+.42
 const superior=p.map(a=>a.slice())
 const frente=borde(superior[3],superior[0]),L=frente.l
 const planta=p.map(([x,z],i)=>[x+(i===0||i===3?4.55:-1.7),z+(i<2?2.3:-2.3)])
 k.volumen(planta,y,4.28,'glass','#354341')
 for(const e of lados(planta)){
  if(n)for(let i=1;i<e.l-1;i+=1.55)k.paño(e,i,i+.063,y,4.28,'solid','#62625a',.032)
  k.paño(e,.13,e.l-.13,y, .29,'solid','#868580',.045)
  yield
 }
 k.volumen(superior,y+4.28,13.22,'solid','#e5e0d2','#b8b3a8')
 k.horizontal(superior,y+4.28,'solid','#d0c9b9',true)
 const e=frente
 k.paño(e,1.18,L-1.07,y+7.32,.80,'solid','#353a38',.052)
 k.caja(e,L*.50,1.49,y+4.31,L, .63,3.54,'solid','#dad4c6')
 k.caja(e,L*.25,2.37,y+3.86,L*.49,.47,2.57,'solid','#d5cfc0')
 for(let u=0;u<L;u+=3){
  for(let v=-4.7;v<20.8;v+=3.2){
   const q=[e.p(u,v),e.p(Math.min(L,u+3),v),e.p(Math.min(L,u+3),v+3.2),e.p(u,v+3.2)]
   k.horizontal(q,p=>k.altura(...p)+.239,'paving',v<11?'#c5b0a3':'#b5aba0')
  }
 }
 if(n){
  for(const arista of lados(superior)){
   for(let i=.95;i<arista.l-.35;i+=1.41)for(const [a,b] of [[5.12,7.30],[8.15,17.46]])k.paño(arista,i,i+.019,y+a,b-a,'solid','#beb9ad',.065)
   for(let t=5.66;t<17.45;t+=.65)if(t<7.32||t>8.16)k.paño(arista,0,arista.l,y+t,.013,'solid','#c0bbb0',.065)
   yield
  }
  rotulo(k,e,L*.74,y+11.65,.123,'MUSEO','#333532',.069)
  rotulo(k,e,L*.716,y+10.57,.120,'DEL ORO','#333532',.069)
  for(const u of [15.6,34.2])banca(k,e,u,5.45,n)
  for(const [u,h] of [[10.1,8.9],[23.4,12.5]]){
   const p=e.p(u,6.35),anillo=circulo(...p,1.08,14)
   k.horizontal(anillo,q=>k.altura(...q)+.254,'solid','#695d4b')
   for(let i=0;i<anillo.length;i++)baranda(k,anillo[i],anillo[(i+1)%anillo.length],.92,n)
   yield* palma(k,...p,h,n)
  }
 }
}
function* santander(k,n){
 estrado(k,1848.1,8403.7,[3.5,2.46,1.3],[[.02,.19],[.21,.23],[.44,1.41]],['#b4a89a','#a59988','#95836f'],12)
 const y=k.altura(1848.1,8403.7)+1.85,tono='#554a39'
 k.volumen(vuelta(1848.1,8403.7,.91,.76),y,.14,'solid',tono)
 for(const x of [1847.91,1848.29])k.barra([x,8403.7],y+.12,[x,8403.69],y+1.16,.094,tono)
 k.barra([1848.1,8403.7],y+1.08,[1848.12,8403.68],y+1.80,.229,tono)
 k.barra([1848.12,8403.68],y+1.76,[1848.12,8403.68],y+2.10,.109,tono)
 k.barra([1848.17,8403.64],y+1.65,[1848.54,8403.65],y+1.18,.076,tono)
 yield
 const e=borde([1819,8366],[1875,8368.8])
 if(n)for(let u=7;u<53;u+=11.25){
  banca(k,e,u,-5.7,n)
  if(u%2<1.6)farol(k,e.p(u,-5.6),n)
 }
}
function* templete(k,p,n){
 const [x,z]=centro(p),base=k.altura(x,z)+.13
 const anillo=circulo(x,z,3.08,8),marfil='#d6cbb8',piedra='#b1a382',oscuro='#756e61'
 estrado(k,x,z,[5.11,4.12,3.83],[[.04,.17],[.21,1.40],[1.61,.25]],[losa,piedra,marfil],24)
 if(n)for(let f=0;f<5;f++){
  const hilada=circulo(x,z,4.12+(f%2)*.016,24)
  for(const e of lados(hilada)){
   k.paño(e,0,e.l,base+.12+f*.255,.027,'solid','#928470',.029)
   if(n===2)k.paño(e,e.l*(f%2?.12:.61),e.l*(f%2?.12:.61)+.037,base+.138+f*.255,.235,'solid','#8f806b',.04)
  }
 }
 for(const a of anillo){
  k.volumen(circulo(...a,.36,8),base+1.72,.22,'cement',piedra)
  k.barra(a,base+1.89,a,base+5.23,.209,marfil)
  k.volumen(circulo(...a,.39,8),base+5.22,.25,'cement',marfil)
 }
 const vivo='#554b38'
 k.volumen(vuelta(x,z,.88,.88),base+1.75,.47,'cement',piedra)
 k.barra([x,z],base+2.23,[x,z],base+3.21,.142,vivo)
 k.barra([x,z],base+3.17,[x,z],base+3.63,.219,vivo)
 k.barra([x,z],base+3.63,[x,z],base+3.86,.105,vivo)
 k.volumen(circulo(x,z,3.58,24),base+5.43,.25,'cement',marfil)
 k.volumen(circulo(x,z,3.79,24),base+5.68,.26,'cement',piedra)
 for(let j=0;j<9;j++){
  const radio=3.51*Math.cos(j*Math.PI/18),r2=3.51*Math.cos((j+1)*Math.PI/18)
  const a=circulo(x,z,radio,24),b=circulo(x,z,r2,24),y=base+5.94+2.57*Math.sin(j*Math.PI/18),h=base+5.94+2.57*Math.sin((j+1)*Math.PI/18)
  for(let i=0;i<24;i++){
   const l=(i+1)%24
   k.cara('solid',(i+j)%3?'#77735e':'#777861',[[a[l],y],[a[i],y],[b[i],h],[b[l],h]])
   if(n===2)k.barra(a[i],y,a[l],y,.022,'#686451')
  }
  yield
 }
 k.barra([x,z],base+8.46,[x+.07,z],base+9,.093,oscuro)
 const e=borde([x-14,z+9],[x+13,z+12])
 for(let a=0;a<e.l;a+=3.8)for(let v=-7;v<17;v+=3.6){
  const q=[e.p(a,v),e.p(a+3.8,v),e.p(a+3.8,v+3.6),e.p(a,v+3.6)]
  k.horizontal(q,a=>k.altura(...a)+.145,'paving','#b2aa9d')
 }
 if(n){
  banca(k,e,4,0,n)
  banca(k,e,18,0,n)
  farol(k,[x-13,z+11],n)
 }
}

function* quinta(k,n){
 const senderos=[
  [[2764.5,7860],[2751,7859],[2748.2,7850],[2750.1,7839],[2764.1,7833.2]],
  [[2770,7865],[2784.2,7870.6],[2801.5,7860.5],[2811.6,7855.6]],
  [[2764.1,7833.2],[2776.3,7826.7],[2785.3,7818],[2794.2,7807.3]]
 ]
 for(const senda of senderos){
  for(let i=1;i<senda.length;i++){
   const e=borde(senda[i-1],senda[i])
   const p=[e.p(0,-.77),e.p(e.l,-.77),e.p(e.l,.77),e.p(0,.77)]
   k.horizontal(p,a=>k.altura(...a)+.116,'pavers','#b4987b')
   if(n)for(let u=1.3;u<e.l;u+=3){
    const [x,z]=e.p(u,.93)
    k.horizontal(circulo(x,z,.45,8),a=>k.altura(...a)+.134,'grass','#6a804c')
   }
  }
  yield
 }
 const e=borde([2767,7871],[2778,7865])
 if(n)banca(k,e,3,-1.8,n)
}
// Pórtico del patio inferior, vista desde la carrera 1 (enero de 2026).
const patio=borde([2970.4,7732.9],[2959.6,7723.3])
function portal(k,e,y,n){
 const u=e.l*.5,verde='#1c3632',piedra='#c5ab81'
 k.paño(e,0,e.l,y-.92,1.69,'solid',verde,.24)
 k.paño(e,u-3.13,u+3.13,y-.3,3.7,'solid','#f5f1e6',.255)
 k.paño(e,u-1.26,u+1.26,y-.25,2.85,'solid','#372b23',.27)
 const piso=k.altura(...e.p(u,1.7))
 k.caja(e,u,1.57,piso-.74,6.63,.81,3.42,'cement',piedra)
 const l=u-3.41,r=u+3.41,z=y+3.14
 k.caja(e,u,1.71,z-.17,6.82,.20,3.62,'solid','#5c4936')
 k.cubierta([e.p(l,0),e.p(l,3.58),e.p(r,3.58),e.p(r,0)],z,.94,'#a66349')
 for(let j=0;j<4;j++){
  const a=u-2.91+1.94*j
  k.caja(e,a,3.02,piso,.32,z-piso,.32,'solid',piedra)
  if(!n)continue
  k.caja(e,a,3.02,y+1.98,.50,.17,.50,'solid','#e2cdaa')
  k.caja(e,a,3.02,piso,.47,.4,.47,'solid',piedra)
  if(j===3)break
  for(let i=0;i<10;i++){
   const pt=h=>[e.p(a+.97-.97*Math.cos(h),3.19),y+2.07+.9*Math.sin(h)]
   const b=pt(i*Math.PI/10),c=pt((i+1)*Math.PI/10)
   k.cara('solid','#efe8d8',[c,b,[b[0],z],[c[0],z]])
  }
 }
 if(n)for(const a of [u-4.65,u,u+4.65]){
  k.paño(e,a-1,a+1,y+4.14,1.56,'solid',verde,.21)
  for(let j=-4;j<=4;j++)k.paño(e,a+j*.21-.021,a+j*.21+.021,y+4.1,1.63,'solid','#121919',.255)
  for(let j=0;j<4;j++)k.paño(e,a-1,a+1,y+4.13+j*.51,.043,'solid','#121919',.26)
  k.caja(e,a,.27,y+5.72,2.3,.12,.61,'clay','#a16448')
 }
}
// El pórtico, los cables y las cabinas del patio son de monserrateEstaciones.js, y el portón del camino, de monserrateSendero.js.
export function murosInstitucionales(id,rect){
 if(id==='12_31')for(let j=0;j<4;j++)rect(...patio.p(patio.l/2-2.91+1.94*j,3.02),.36,.36)
 if(id==='8_33'){
  // El perímetro de la planta baja queda detrás de la cubierta pública.
  const p=[[1897.55,8371.5],[1957,8374.4],[1955.1,8414],[1896.25,8411.5]]
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length]
   rect((a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(b[0]-a[0],b[1]-a[1]),.26,Math.atan2(b[1]-a[1],b[0]-a[0]))
  }
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasOro.includes(t.id))return
 const k=taller(b,altura,T)
 for(const [id,nombre,tipo,h] of predios[t.id]??[]){
  const lote=d[1].find(p=>p[0]===id)
  if(!lote)continue
  const p=area(lote[3])>0?lote[3]:lote[3].slice().reverse()
  if(tipo==='templete')yield* templete(k,p,n)
  else yield* cuerpo(k,p,h,tipo,n,nombre)
 }
 if(t.id==='7_33')yield* santander(k,n)
 if(t.id==='8_33')yield* museo(k,n)
 if(t.id==='11_31')yield* quinta(k,n)
}
