// El dibujo conserva todos los predios en el índice físico de la ciudad.
const predios={
 '7_26':[
  [336897063,'mercado',[1728,6665],6.2],
  [117424429,'mercado',[1728,6665],6],
  [218910692,'ladrillo',[1753,6661],4.3],
  [587356606,'panaderia',[1903,6655],9.6],
  [187656887,'casa',[1903,6662],9.3],
  [823387540,'ocre',[1900,6648],6.5]
 ],
 '7_27':[
  [517936911,'casa',[1886,6892],8.8],
  [1377895393,'verde',[1886,6892],6.5],
  [1922863545,'ocre',[1894,6882],9.0],
  [1367475170,'vino',[1870,6904],8.8],
  [581118403,'ladrillo',[1887,6923],15.1]
 ],
 '7_28':[
  [2056797619,'esquina',[1797,6958],6.4],
  [99086090,'vino',[1817,6947],6.35],
  [987559531,'ocre',[1804,6978],6.5],
  [2113095220,'ladrillo',[1794,6946],17.2]
 ],
 '7_30':[
  [2220606980,'comercio',[1712,7674],6.9],
  [2220607023,'azul',[1711,7647],10],
  [2220607024,'comercio',[1709,7637],6.8],
  [2220607022,'comercio',[1712,7656],6.2]
 ],
 '7_31':[
  [2220611160,'iglesia',[1749,7913],13.8],
  [2220611163,'comercio',[1761,7947],7.1],
  [2220611145,'comercio',[1749,7858],7.1]
 ],
 '7_32':[
  [2220615170,'oficina',[1758,8019],30.8],
  [2220615219,'oficina',[1830,8035],23.2],
  [2220615206,'comercio',[1787,8167],7.25],
  [2220615226,'azul',[1794,8184],9.7],
  [2220615225,'comercio',[1793,8193],7.2]
 ],
 '8_30':[
  [1401916803,'campus',[2127,7625],15.2]
 ],
 '9_30':[[727821128,'tadeo',[2177,7627],24.2]],
 '9_31':[[1981496714,'casa',[2327,7959],3.7]],
 '9_32':[[1025452866,'casa',[2334,7961],3.55],[1594672655,'comercio',[2252,7989],9.4]]
}
export const celdasNieves=Object.keys(predios)
export function sustituye(id,sector){return predios[sector]?.some(([pid])=>id===pid)??false}

const tonos={
 casa:['#e5ded0','#af9c86','#50595b'], verde:['#a7b3a1','#627f6e','#33463e'],
 vino:['#a76d60','#e6d1af','#574242'], ocre:['#bf9b5c','#e6d9bf','#513d32'],
 esquina:['#c49d52','#e6d7b8','#654339'], ladrillo:['#af7c60','#a98165','#555252'],
 comercio:['#c2b6a2','#595450','#524b49'], azul:['#5e7193','#e4cfac','#3f4855'],
 panaderia:['#e3dfd5','#4e6d57','#404947'], oficina:['#bfbcb2','#ddd9cd','#475454'],
 mercado:['#b06d56','#614836','#4a6560'],
 iglesia:['#826b5e','#dabc82','#4d352c'], campus:['#a76750','#d8c3a8','#57564e'],
 tadeo:['#cdc8bb','#b0ada4','#42555d']
}
const distancia=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
function borde(a,q){
 const l=distancia(a,q)
 return {a,l,x:(q[0]-a[0])/l,z:(q[1]-a[1])/l}
}
const punto=(e,u,v=0)=>[e.a[0]+e.x*u+e.z*v,e.a[1]+e.z*u-e.x*v]
const vidrio='#43545a', hierro='#373b37'
function utiles(b,altura,T){
 const pos=([x,z],y)=>[x,y-altura(x,z),z]
 const suelo=(p,extra=0)=>altura(...p)+extra
 function plano(m,p,y,c){
  const tris=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[])
  for(const ids of tris){
   const q=ids.map(i=>p[i])
   if(area(q)>0)q.reverse()
   b.face(m,q.map(a=>pos(a,y(a))),c,q.flatMap(([x,z])=>[(x%100)/2,(z%100)/2]))
  }
 }
 function cara(e,q,v,c,m='solid'){
  const p=area(q)>0?[...q].reverse():q
  b.face(m,p.map(([u,y])=>pos(punto(e,u,v),y)),c,p.flatMap(([u,y])=>[u*.52,y*.52]))
 }
 function banda(e,a,d,y,h,c,v=.018,m='solid'){
  if(d>a&&h>0)cara(e,[[a,y],[d,y],[d,y+h],[a,y+h]],v,c,m)
 }
 function caja(e,u,v,y,w,h,d,c,m='solid'){
  const p=punto(e,u,v)
  b.box(m,c,p[0],y+h/2-altura(...p),p[1],w,h,d,Math.atan2(e.z,e.x))
 }
 function terreno(e,u,v,extra){return suelo(punto(e,u,v),extra)}
 function barra(c,p,q,y,h,r=.042){
  b.rod('solid',c,pos(p,y),pos(q,h),r,r,5)
 }
 return {pos,suelo,plano,cara,banda,caja,terreno,barra}
}
function fachada(edges,calle){
 return edges.filter(e=>e.l>=3).reduce((mejor,e)=>{
  const [x,z]=punto(e,e.l/2)
  const frente=(calle[0]-x)*e.z-(calle[1]-z)*e.x
  const score=distancia([x,z],calle)-Math.min(e.l,32)*.35+(frente<0?55:0)
  return !mejor||score<mejor.score?{e,score}:mejor
 },null)?.e
}
function arco(k,e,u,y,r,h,v,c,n){
 const base=y+h-r
 k.banda(e,u-r,u+r,y,h-r,c,v)
 const lados=n===2?12:6
 for(let i=0;i<lados;i++){
  const a=i*Math.PI/lados,b=(i+1)*Math.PI/lados
  const arco=(t,size)=>[u+size*Math.cos(t),base+size*Math.sin(t)]
  k.cara(e,[[u,base],arco(a,r),arco(b,r)],v,c)
  k.cara(e,[arco(a,r+.15),arco(b,r+.15),arco(b,r),arco(a,r)],v+.013,'#d0ae75')
 }
}
function iglesia(k,e,y,n){
 const l=e.l
 for(let i=0;i<19;i++)k.banda(e,0,l,y+i*.73,.27,'#b5976d',.034)
 const r=Math.min(2.2,l*.14)
 arco(k,e,l/2,y+.14,r,6.25,.068,'#382d25',n)
 const m=l/2
 const fronton=[[m-5.7,y+7.3],[m+5.7,y+7.3],[m,y+13.25]]
 k.cara(e,fronton,.065,'#ac7357')
 for(let i=0;i<fronton.length;i++){
  const [u,a]=fronton[i],[v,b]=fronton[(i+1)%fronton.length]
  k.barra('#d6b982',punto(e,u,.092),punto(e,v,.092),a,b,.104)
 }
 const pasosVidrio=n===2?18:10
 const rosa=(j,f=1)=>[m+1.49*f*Math.cos(j*2*Math.PI/pasosVidrio),y+9.6+1.49*f*Math.sin(j*2*Math.PI/pasosVidrio)]
 for(let j=0;j<pasosVidrio;j++){
  k.cara(e,[[m,y+9.6],rosa(j),rosa(j+1)],.12,j%2?'#5c4e43':'#514941')
  k.cara(e,[rosa(j),rosa(j+1),rosa(j+1,1.13),rosa(j,1.13)],.13,'#d3b882')
  if(n&&j%2===0){
   const [u,h]=rosa(j,.94)
   k.barra('#a38c6e',punto(e,m,.14),punto(e,u,.14),y+9.6,h,.043)
  }
 }
 if(n)for(const u of [l*.16,l*.84])arco(k,e,u,y+.2,r*.55,4.45,.055,'#4c342a',n)
 if(n===2){
  for(const u of [m-r+.31,m-r+.78,m-.04,m+r-.78,m+r-.31])k.banda(e,u,u+.085,y+.33,3.65,'#786052',.092)
  k.banda(e,m-r,m+r,y+1.22,.07,'#786052',.091)
 }
 const ancho=Math.min(5.2,l*.27)
 for(const u of [ancho*.55,l-ancho*.55]){
  k.caja(e,u,-ancho*.5,y+12,ancho,12,ancho,'#9e5d4b')
  k.caja(e,u,-ancho*.5,y+23.4,ancho*1.09,.65,ancho*1.09,'#d6ba87')
  for(let i=0;i<7;i++)k.caja(e,u,-ancho*.5,y+13+i*1.45,ancho*1.018,.38,ancho*1.018,'#ddc092')
  arco(k,e,u,y+18.1,ancho*.24,3.7,.09,'#513d32',n)
  const pasos=n===2?12:8
  for(let i=0;i<pasos;i++){
   const q=(j,f)=>punto(e,u+Math.cos(j*2*Math.PI/pasos)*ancho*f,-ancho*.5+Math.sin(j*2*Math.PI/pasos)*ancho*f)
   k.plano('solid',[q(i,.48),q(i+1,.48),q(i,.004)],p=>y+24.05+(1-distancia(p,punto(e,u,-ancho*.5))/(ancho*.48))*3.2,'#62625b')
  }
  const p=punto(e,u,-ancho*.5)
  k.barra(hierro,p,p,y+27,y+28.7)
  k.barra(hierro,punto(e,u-.48,-ancho*.5),punto(e,u+.48,-ancho*.5),y+28.1,y+28.1)
 }
}
function local(k,e,u,w,y,n,i,estilo){
 const tintes=['#724c45','#465849','#b08646','#586674','#715a47']
 const c=tintes[i%tintes.length]
 const hueco=u+w*.13, fin=u+w*.88
 k.banda(e,hueco,fin,y+.16,2.48,'#504c45',.037)
 if(i%3===1){
  k.banda(e,hueco,fin,y+.28,2.13,'#73706a',.054)
  if(n===2)for(let h=.43;h<2.4;h+=.21)k.banda(e,hueco,fin,y+h,.022,'#53514c',.059)
 }else{
  k.banda(e,hueco+.11,fin-.1,y+.4,2.01,vidrio,.057,'glass')
  if(n)for(const f of [.32,.65])k.banda(e,u+w*f,u+w*f+.06,y+.24,2.25,'#beb7a7',.068)
 }
 k.banda(e,hueco,fin,y+2.67,.52,c,.066)
 if(n===2){
  for(let h=0;h<3;h++)k.banda(e,hueco+.22,fin-.23-w*.08*h,y+2.8+h*.095,.035,'#ded5bc',.074)
  if(['esquina','verde','vino','panaderia'].includes(estilo)){
   k.caja(e,(hueco+fin)/2,.33,y+2.61,fin-hueco,.14,.64,c)
   for(let j=0;j<5;j++){
    const a=hueco+(fin-hueco)*j/5
    k.banda(e,a,a+(fin-hueco)*.095,y+2.6,.14,'#e3d6b4',.662)
   }
  }
 }
}
const letras={
 A:['741','123','369','456'], C:['321','14','47','789'], E:['321','14','47','789','45'],
 G:['321','14','47','789','95','56'], I:['123','25','58','789'], J:['123','36','69','987'],
 L:['14','47','789'], M:['741','15','53','369'], N:['741','19','963'], O:['123','369','987','741'],
 P:['741','123','36','654'], R:['741','123','36','654','49'], S:['321','14','456','69','987'],
 T:['123','25','58'], U:['147','789','963'], V:['14','48','86','63'], Z:['123','37','789']
}
function nombre(k,e,texto,u,y,h,v,c){
 const avance=h*.73
 const origen=u-texto.length*avance*.5
 const puntoLetra=(n,i)=>{
  const j=Number(n)-1
  return [origen+i*avance+j%3*h*.265,y+(2-Math.floor(j/3))*.5*h]
 }
 for(const [i,letra] of [...texto].entries())for(const trazo of letras[letra]??[]){
  for(let j=1;j<trazo.length;j++){
   const [a,h0]=puntoLetra(trazo[j-1],i),[b,h1]=puntoLetra(trazo[j],i)
   k.barra(c,punto(e,a,v),punto(e,b,v),h0,h1,h*.051)
  }
 }
}
function mercado(k,e,y,n,mural){
 const w=e.l
 k.banda(e,.16,w-.16,y+2.66,2.03,mural?'#dbaa76':'#ded6c6',.042)
 if(mural){
  const colores=['#a9c595','#d6aa72','#bd7967','#434f4b','#cfce89','#805c77']
  const s=n===2?20:10
  for(let i=0;i<s;i++){
   const u=w*i/s,h=.38+.72*Math.sin(i*2.01)**2
   k.cara(e,[[u,y+2.68],[u+w/s*.98,y+2.68],[u+w/s*.63,y+2.88+h],[u+w/s*.35,y+2.99+h]],
    .056,colores[i%colores.length])
  }
  k.banda(e,w*.11,w*.88,y+.21,2.43,'#43443a',.041)
  k.caja(e,w*.50,.50,y+2.42,w*.83,.20,1.01,'#683c36')
  if(n&&w>9)nombre(k,e,'LA PERSEVERANCIA',w*.53,y+4.02,Math.min(.42,w*.036),.077,'#49372f')
 }
 for(let u=.4;u<w-.3;u+=1.66){
  k.banda(e,u,u+1.4,y+4.82,1.01,'#475d55',.043)
  if(n)k.banda(e,u+.66,u+.72,y+4.82,1.01,'#738079',.065)
 }
}
function* edificio(k,p,estilo,calle,h,n){
 const q=area(p)>0?p:[...p].reverse()
 const edges=q.map((a,i)=>borde(a,q[(i+1)%q.length])).filter(e=>e.l>.09)
 const f=fachada(edges,calle)
 const y=k.terreno(f,f.l/2,0,.14)
 const [pared,moldura,cristal]=tonos[estilo]
 const techo=y+h
 k.plano('cement',p,()=>techo,moldura)
 for(const e of edges){
  const d=e.l, esFrente=e===f
  const partes=Math.ceil(d/6)
  for(let i=0;i<partes;i++){
   const a=punto(e,d*i/partes),b=punto(e,d*(i+1)/partes)
   k.cara(e,[[d*i/partes,k.suelo(a,-.27)],[d*(i+1)/partes,k.suelo(b,-.27)],[d*(i+1)/partes,techo],[d*i/partes,techo]],
    0,pared,estilo==='ladrillo'||estilo==='iglesia'?'brick':'cement')
  }
  yield
  if(d<2.2)continue
  k.banda(e,0,d,techo-.36,.30,moldura,.048)
  if(esFrente&&estilo==='iglesia'){iglesia(k,e,y,n);yield;continue}
  if(estilo==='mercado'){mercado(k,e,y,n,esFrente);yield;continue}
  if(estilo==='iglesia'){
   k.banda(e,0,d,y+.1,1.28,'#9b9180',.037,'cement')
   for(let u=2.6;u<d-1;u+=5.4){
    k.banda(e,u-1.1,u+1.1,y+.3,h-1.3,'#ab785a',.048)
    arco(k,e,u,y+4.8,.72,4.5,.066,'#483d33',n)
   }
   yield
   continue
  }
  const moderno=['oficina','tadeo','azul','campus'].includes(estilo)
  const servicios=['comercio','azul','panaderia','verde','vino','esquina','oficina'].includes(estilo)
  const piso=moderno?3.45:3.05
  for(let v=3.58;v<h-1.7;v+=piso){
   if(moderno){
    const a=estilo==='tadeo'?d*.09:.38, fin=estilo==='tadeo'?d*.86:d-.38
    k.banda(e,a,fin,y+v,estilo==='oficina'?1.92:2.22,cristal,.027,'glass')
    if(n)for(let u=a+1.9;u<fin;u+=n===2?1.9:3.8)k.banda(e,u,u+.088,y+v,2.22,moldura,.053)
    k.banda(e,a,fin,y+v+2.24,.17,moldura,.049)
   }else{
    const partes=Math.max(1,Math.round(d/(n===2?2.8:3.8))), w=d/partes
    for(let i=0;i<partes;i++){
     const u=i*w+w*.22
     k.banda(e,u,u+w*.56,y+v-.07,1.72,moldura,.056)
     k.banda(e,u+.12,u+w*.56-.10,y+v+.02,1.52,cristal,.07)
     if(n===2)k.banda(e,u+w*.26,u+w*.26+.05,y+v+.03,1.45,moldura,.089)
    }
   }
   yield
  }
  if(esFrente||estilo==='esquina')for(let i=0,s=Math.max(1,Math.round(d/(moderno?5.4:3.9)));i<s;i++){
   const w=d/s,u=i*w, pisoLocal=k.terreno(e,u+w*.5,.018,.12)
   if(servicios&&w>2.5)local(k,e,u,w,pisoLocal,n,i,estilo)
   else{
    k.banda(e,u+w*.18,u+w*.77,pisoLocal+.13,2.49,moldura,.037)
    k.banda(e,u+w*.22,u+w*.72,pisoLocal+.20,2.32,n?cristal:'#53504a',.061)
    if(n)k.banda(e,u+w*.47,u+w*.47+.055,pisoLocal+.3,2.15,moldura,.077)
   }
   if(i%5===4)yield
  }
  if(estilo==='tadeo'&&d>14){
   k.banda(e,0,d,y+2.31,.93,'#d3cdbd',.083)
   k.banda(e,d*.36,d*.83,y+.32,.83,'#918e83',.092)
   if(n===2)for(let u=d*.37;u<d*.82;u+=.26)k.banda(e,u,u+.035,y+.32,.83,'#c1bdaf',.108)
  }
  if(estilo==='esquina'||estilo==='panaderia'){
   k.banda(e,0,d,y+.58,.36,moldura,.052)
   k.caja(e,d/2,.105,y+3.18,d,.16,.23,estilo==='esquina'?'#e4d3b7':'#4d6c52')
   if(estilo==='esquina')k.cara(e,[[0,techo-.3],[d,techo-.3],[d-.55,techo+1.28],[.55,techo+1.28]],.021,'#995547')
  }
 }
}
function* glorieta(k,d,n){
 const p=d[2].find(([t,p])=>t===1&&p[0][0]>2240&&p[0][0]<2250&&p[0][1]>8050&&p[0][1]<8056)?.[1]
 if(!p)return
 const centro=[2236.3,8060.6]
 for(const [i,a] of p.entries()){
  const e=borde(a,p[(i+1)%p.length])
  const ancho=.39
  const adentro=q=>{const r=distancia(q,centro);return q.map((v,j)=>v+(centro[j]-v)*ancho/r)}
  const b=p[(i+1)%p.length]
  k.plano('paving',[a,b,adentro(b),adentro(a)],q=>k.suelo(q,.26),'#a8a49a')
  if(n&&i%3===0)yield
 }
 if(n){
  const e=borde(punto(borde([2233,8060],[2240,8060]),1),[2238,8060])
  const y=k.terreno(e,e.l/2,0,.17)
  k.caja(e,e.l/2,0,y,2.5,.53,1.35,'#79776a')
  k.caja(e,e.l/2,0,y+.53,1.58,.41,.81,'#a19c8d')
 }
}
function* antejardinMercado(k,n){
 const e=borde([1737,6657.1],[1756.6,6653.35])
 for(let a=0;a<e.l-.45;a+=4.55){
  const w=Math.min(3.77,e.l-a)
  const u=a+w/2
  const y=k.terreno(e,u,0,.17)
  k.caja(e,u,0,y,w,.38,.87,'#a66b56')
  k.caja(e,u,0,y+.36,w+.05,.10,.96,'#9e7461')
  k.caja(e,u,0,y+.46,w-.13,.045,.67,'#656348')
  if(n)for(let i=0;i<(n===2?9:5);i++){
   const s=a+.25+i*(w-.52)/(n===2?8:4)
   const v=(i%3-1)*.19
   const altura=.18+(i*3%5)*.047
   const p=punto(e,s,v)
   for(const lado of [-1,1])k.barra(i%2?'#6d8052':'#869461',p,punto(e,s+lado*.14,v+lado*.07),y+.49,y+.49+altura,.037)
  }
  yield
 }
}
export function* dibujar(b,t,n,d,altura,T){
 const k=utiles(b,altura,T)
 const porId=new Map(d[1].map(([id,,,p])=>[id,p]))
 for(const [id,estilo,calle,h] of predios[t.id]??[]){
  const p=porId.get(id)
  if(p)yield* edificio(k,p,estilo,calle,h,n)
 }
 if(t.id==='9_32')yield* glorieta(k,d,n)
 if(t.id==='7_26')yield* antejardinMercado(k,n)
}
