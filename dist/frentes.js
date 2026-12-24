// El contorno y las alturas provienen del catastro. Los perfiles se modelan por frente de calle.
// La dimensión s sigue el borde catastral y el vuelo mira hacia el espacio público.
const perfiles={
 // Carrera 16
 12001:'aletas',13004:'bastidor',13005:'ladrillo',12022:'arcilla',12021:'portal',
 12019:'grafito',13025:'reticula',13009:'cristal',13010:'arcilla',13024:'franjas',12024:'piedra',
 // Carrera 17
 12023:'espejo',12011:'curvo',12025:'concreto',12008:'portal',12007:'arcilla',12006:'reja',12005:'grafito',
 12004:'reja',9001:'franjas',9021:'portal',9020:'arcilla',9018:'concreto',9017:'ladrillo',9024:'bastidor',9014:'cafe',
 // 93 y 93B
 12003:'plata',12002:'bronce',14014:'grafito',10011:'reticula',14008:'portal',14009:'arista',14010:'cristal',
 14011:'cafe',11004:'grafito',11005:'pub',11001:'notaria',11002:'piedra',11003:'espejo',11007:'arcilla',11006:'cafe',
 13013:'cafe',13014:'reja',
 // Avenida 15
 13015:'mosaico',13016:'mural',13017:'mural',13022:'franjas',13023:'vitrina',13021:'arcilla',13020:'cafe',
 16006:'fagron',16019:'rojo',16005:'mural',16004:'arista',17001:'centro'
}
const antracita=0x25292c,hueso=0xe2ded3,metal=0x858886
export function frente({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign}){
 const tipo=perfiles[id]
 if(!tipo||L<5.6)return false
 const t=(...val)=>val.includes(tipo),H=Y(hi),c=L*.5,acera=Math.abs(Math.sin(ang))>.8
 const base=t('franjas','piedra','centro','notaria')?0xc3ab90:t('aletas','grafito','espejo','bastidor','vitrina')?0x46484a:t('ladrillo','arcilla','portal','concreto','bronce')?0xad7556:hueso
 const marco=(s,y,o,w,h,d,color=antracita)=>box(color,s,y,o,w,h,d)
 const vidrio=(s,y,w,h,o,col=0x475662)=>face('glass',col,s-w/2,y,w,h,o)
 const aviso=(txt,s,y,o,w,h,bg='#232728',fg='#f6efe2',sz=.55)=>{
   marco(s,y,o-.075,w+.08,h+.055,.115)
   sign(txt,bg,fg,...P(s,y,o),w,h,ang+Math.PI,'bold',sz)
 }
 const listones=(s,y,w,h,o,clr,n=16)=>{
   marco(s,y,o,w,h,.084,0x2d3335)
   for(let k=0;k<n;k++)marco(s,y-h*.5+(k+.5)*h/n,o+.093,w,h/n*.63,.13,clr)
 }
 const banda=(a,h,n,y=.125,tinte=0x505e6b)=>{
   vidrio(c,a,L-.075,h,y,tinte)
   for(let i=0;i<=n;i++)marco(L*i/n,a+h/2,y+.046,.066,h,.085,i%3?0x41484b:0x787c7d)
   marco(c,a+h,y+.055,L,.12,.16)
 }
 // El volumen detrás de Pasandú tiene franjas de piedra y dos ejes verticales en sombra.
 if(id===13024&&midX<13&&Math.sin(ang)<-.94){
  if(!lo){
   banda(.39,3.15,Math.ceil(L/1.67),.18,0x344552)
   marco(c,3.698,.609,L,.35,1.325,0xb5b6ad)
   for(let x=.27;x<L;x+=5.17)marco(x,1.96,.36,.461,3.676,.774,0xcecbc1)
   for(let j=0;j<3;j++)marco(4.18,.397+j*.123,1.758-j*.315,7.84,.123,3.63-.63*j,0xacaea8)
   return true
  }
  const z=Y(lo)
  for(let f=lo;f<hi;f++){
   const y=Y(f),dh=Y(f+1)-y
   banda(y+.992,dh-.992,Math.ceil(L/1.884),.247,0x405475)
   marco(c,y+.492,.334,L,.99,.702,0xc3bfb4)
   marco(c,y+.981,.661,L,.071,.217,0x898b86)
  }
  for(let x of [.662,2.349,L-.79])marco(x,(z+H)*.5,.735,1.297,H-z,1.478,0xd9d6cb)
  if(L<13){
   marco(7.11,(z+H)*.5,.711,1.766,H-z,1.426,0x202831)
   for(let k=0;k<9;k++)marco(6.3+k*.2,(z+H)*.5,1.499,.061,H-z,.177,0x343635)
  }
  return true
 }
 const n=Math.ceil(L/1.57)
 if(!lo){
  const residencial=t('concreto','curvo','arcilla','ladrillo','portal','grafito','franjas','arista','bastidor','reja')
  const shop=t('notaria','cafe','centro','pub','fagron','mosaico','vitrina')
  if(t('mural')){
   face('cement',0xbeb9aa,0,.18,L,3.7,.037,3)
   for(let i=0;i<L;i+=2.8)marco(i,2,.09,.066,3.6,.22)
   return true
  }
  if(t('reja')){
   marco(c,.61,.45,L,.83,.85,0x8b5b45)
   for(let x=.08;x<L;x+=.17)marco(x,1.98,.61,.04,2,.04)
   for(let y of [1.21,2.78])marco(c,y,.61,L,.066,.074)
  }
  banda(.31,3.16,n,.13,shop?0x685d4f:0x495055)
  marco(c,.285,.18,L,.25,.32,0x53524e)
  marco(c,3.68,.24,L,.45,.51,base)
  const cnt=Math.max(2,Math.round(L/(shop?5.75:4.6)))
  for(let i=0;i<=cnt;i++){
   let x=L*i/cnt
   marco(x,1.99,.235,t('espejo')?.125:.43,3.75,.46,t('piedra')?0xd0a36c:base)
   if(t('piedra','bastidor','centro'))for(let y=.7;y<3.7;y+=.54)marco(x,y,.47,.43,.019,.02,0x82725d)
  }
  if(t('bastidor','franjas','rojo')){
   for(let i=0;i<cnt;i++){
    if(i===1||i===cnt-1)continue
    listones((i+.5)*L/cnt,1.73,L/cnt-.49,1.99,.28,t('franjas')?0x716f66:0xb8b7b1,13)
    for(let y of [.58,2.86])marco((i+.5)*L/cnt,y,.32,L/cnt-.37,.31,.42,0xd5caba)
   }
  }
  const puerta=L*(cnt>=3?1.5:.5)/cnt,dw=Math.min(2.65,L/cnt-.38)
  marco(puerta,1.86,.29,dw,3.26,.14)
  for(let k of [-1,1]){
   vidrio(puerta+dw*.245*k,.36,dw*.469,2.75,.37,0x394044)
   box(0xaba79a,puerta+.119*k,1.47,.436,.037,.79,.052,'steel')
  }
  if(!t('notaria','reja','rojo','vitrina','pub','bastidor','mosaico')&&L>9){
   const r=shop?.97:1.47
   marco(puerta,3.25,r*.5,dw+1.26,.16,r+.51,t('portal','concreto')?0x634839:0x414342)
   for(let k of [-1,1])box(0xffdf92,puerta+.71*k,3.16,r*.8,.16,.03,.14,'warm')
   for(let k=0;k<2;k++)marco(puerta,.21+.089*k,.44,dw+.95,.096,1.74-k*.58,0x8c8378)
  }
  if(residencial&&L>11&&cnt>=3){
   const g=L-L/cnt*.5,w=Math.min(5.72,L/cnt-.38)
   listones(g,1.67,w,2.83,.32,t('arcilla','portal')?0x734e38:0x525555,19)
   for(let k of [-1,1])marco(g+k*w*.48,1.68,.49,.096,2.94,.09)
   marco(g,3.11,.49,w+.3,.135,.45)
  }
  if(t('aletas')&&acera&&L>10)aviso('MISTU    NAILS & WELLNESS',c+4.5,3.02,.58,6.24,.53)
  if(t('notaria')&&!acera&&midX<60){
   for(let j=.2;j<L;j+=.22)marco(j,1.77,.52,.03,2.25,.033)
  }
  if(t('fagron')&&acera){
   aviso('Fagron',c+1.28,3.22,.61,5.5,.84,'#684531','#fff',.66)
   aviso('DHL',c-3.19,3.22,.61,3.17,.84,'#edc344','#aa1e17',.72)
  }
  if(t('centro')&&acera&&midZ> -110&&L>12)aviso(midZ< -65?'CENTRO 93':'AV Villas',c,3.28,.62,7.7,.76,midZ< -65?'#255a99':'#99201b')
  if(id===14011&&!acera)aviso('DUNKIN’',c,3.19,.63,4.7,.73,'#ffefe2','#e86318')
  if(id===13022&&acera&&L>18){
   aviso('BBVA',c+4,3.21,.57,5.7,.82,'#15386a','#fff',.69)
   aviso('D1',c+12,3.17,.56,2.53,1,'#ba2824','#fff',.74)
  }
  if(t('cafe'))for(let i=1;i<cnt;i++){
   let x=(i+.5)*L/cnt
   marco(x,3.08,.94,L/cnt-.22,.13,1.84,0x294136)
   marco(x,2.94,1.79,L/cnt-.23,.27,.11,0x304f43)
  }
 }
 if(t('mosaico')){
   // La crujía de vidrio levantada sobre el zócalo catastral queda visible entre los paneles.
   for(let k=0;k<4;k++)banda(3.86+k*3.26,3.23,n,.105)
   for(let y of [3.78,10.32,13.54,16.83])marco(c,y,.24,L,.5,.62,0x96958f)
   if(acera){
    const pal=[0x163482,0x1d419d,0x112d78,0xf2c24a,0xefc44e,0xb13832,0x153079]
    const m=Math.round(L/1.1)
    for(let i=0;i<m;i++)for(let k=0;k<5;k++){
     let y=3.96+k*1.22,x=i*L/m,w=L/m,j=(i*37+k*53+i*k*3)%23
     let p=[P(x,y,.59),P(x,y+1.2,.59),P(x+w-.018,y+(i%2?0:1.2),.6),P(x+w-.018,y+(i%2?1.2:0),.6)]
     if(j!==3)b.face('solid',p.slice(0,3),pal[j%7])
     if(j!==7)b.face('solid',[p[2],p[3],p[i%2?1:0]],pal[(2*j+k+1)%7])
    }
   }
 }
 for(let f=Math.max(lo,1);f<hi;f++){
  let y=Y(f),h=Y(f+1)-y
  if(t('aletas','espejo','cristal','rojo','piedra','plata','reticula','fagron','vitrina','bronce','curvo')){
   const ancho=t('piedra')?.76:t('curvo')?.9:t('plata','reticula')?.47:.18
   const tono=t('plata','reticula','curvo')?0xe7e6e0:t('piedra')?0x868c90:t('rojo')?0xb13d33:0x474c4f
   banda(y+ancho,h-ancho,n,.14,0x47617c)
   marco(c,y+ancho*.5,.28,L,ancho,.58,tono)
   if(t('aletas'))for(let j=1;j<n;j+=3)marco((j+.5)*L/n,y+h/2,.27,.52,h-.14,.2,0xd9c73d)
   if(t('piedra','plata')){
    for(let k=0;k<6;k++)marco(c,y+.025+k*ancho/6,.58,L,.036,.08,0xb6b7b6)
    for(let k of [0,L])marco(k,y+h/2,.34,1.07,h,.79,0xe8e4dc)
   }
   if(t('curvo','reticula'))for(let j=0;j<=n;j+=3)marco(j*L/n,y+h/2,.39,.39,h,.6,hueso)
   if(t('bronce'))for(let k of [.06,.43])marco(c,y+k,.27,L,.255,.34,0x76654f)
  }else if(t('franjas','centro','arista','grafito')){
   const dh=t('centro')?1.81:t('arista')?.69:1.09
   banda(y+dh,h-dh,n,.135)
   face(t('franjas')&&id===13024?'brick':'cement',base,0,y,L,dh,.36,3.2)
   marco(c,y+dh,.26,L,.061,.37,0x78796e)
   for(let j of [0,L])marco(j,y+h/2,.18,.43,h,.43,base)
  }else{
   const count=Math.max(1,Math.round(L/4.15)),w=L/count
   for(let k=0;k<count;k++){
    let s=(k+.5)*w,vuelo=t('bastidor','concreto')&&k%3!==1
    vidrio(s,y+(vuelo?.19:.81),w*(vuelo?.93:.72),vuelo?h-.35:h-1.21,.091,0x42515a)
    marco(s,y+h*.53,.16,.063,h-.81,.073)
    marco(s,y+h-.47,.16,w*.74,.06,.088)
    if(vuelo){
     marco(s,y+.15,.68,w+.1,.31,1.41,t('bastidor')?0xe2d7bc:0xa8a5a0)
     vidrio(s,y+.33,w-.1,.89,1.32,0x8d9993)
     marco(s,y+1.25,1.36,w,.045,.068,metal)
     for(let j of [-.48,0,.48])marco(s+j*w,y+.79,1.36,.04,.93,.037,metal)
     if((k+f)%3===0){
      marco(s+.69,y+.54,1.01,1.16,.45,.38,0x786053)
      for(let j=0;j<6;j++)marco(s+.2+j*.18,y+.8+.07*(j%2),1,.21,.26+j*.03,.34,0x516439)
     }
    }
   }
   if(t('bastidor')){
    for(let s of [.46,L-.46])marco(s,y+h/2,.68,.89,h,1.49,0x37383b)
    if(f===hi-1)marco(c,H-.24,.69,L,.53,1.48,0x38393a)
    if(L>10){
     marco(c,y+h/2,.6,4.49,h,1.19,0x303637)
     vidrio(c,y+.21,4.34,h-.37,1.22)
     marco(c,y+h/2,1.25,.062,h,.08)
    }
   }
  }
 }
 return true
}

// Pinta sobre la textura compartida del aviso. Las medidas del diseño son
// centésimas de su altura, de modo que un círculo se conserva al cambiar de plano.
export function grafica(m,fondo,trazar){
 const material=m?.material,mapa=material?.map
 if(!mapa||mapa.userData.rotulado)return
 const c=mapa.image,g=c.getContext('2d'),w=100*m.geometry.parameters.width/m.geometry.parameters.height
 g.save()
 g.setTransform(c.width/w,0,0,c.height/100,0,0)
 g.clearRect(0,0,w,100)
 if(fondo){g.fillStyle=fondo;g.fillRect(0,0,w,100)}
 else{material.alphaTest=.4;material.needsUpdate=true}
 g.textAlign='center';g.textBaseline='middle'
 function texto(t,x,y,size,color,ancho=w*.93,estilo='bold',tipo='Arial'){
  g.fillStyle=color;g.font=estilo+' '+size+'px '+tipo
  g.fillText(t,x,y,ancho)
 }
 function disco(x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()
 }
 trazar(g,w,texto,disco)
 g.restore();mapa.needsUpdate=true;mapa.userData.rotulado=true
}
