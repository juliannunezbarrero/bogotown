// Calle 93, entre la avenida 15 y la 14A. Perfiles vistos en fotos de calle
// (febrero de 2025) desde los panoramas de 1498, 1485 y 1480 Cl. 93.
const oscuro=0x2e3337, aluminio=0xa7aaa7, gris=0x8f9290
const vidrio=[0x36434c,0x43535c,0x455058,0x515653,0x3a4950,0x636a63]
const piedra=[0xb8a18c,0xc4ad96,0xbca38c,0xb29a86,0xcbb298]

function elementos({L,P,b,face}){
 const panel=(mat,c,a,e,y,h,d=0,rep=3.5)=>{
  if(e-a>.001&&h>.001)face(mat,c,a,y,e-a,h,d,rep)
 }
 const franja=(c,a,e,y,h,d=.065,g=.12,mat='solid')=>{
  if(e-a<=.001||h<=.001)return
  const o=d+g*.5,r=d-g*.5
  panel(mat,c,a,e,y,h,o)
  if(g<.12)return
  const A=P(a,y,o),B=P(a,y+h,o),C=P(e,y+h,o),D=P(e,y,o)
  const E=P(a,y,r),F=P(a,y+h,r),G=P(e,y+h,r),I=P(e,y,r)
  b.face(mat,[B,F,G,C],c)
  b.face(mat,[E,A,D,I],c)
  if(g<.35)return
  b.face(mat,[E,F,B,A],c)
  b.face(mat,[D,C,G,I],c)
 }
 const muro=(c,a,e,y,h,d=0)=>panel('cement',c,a,e,y,h,d)
 // El paño se recorta donde entra el vidrio. Los cuatro cantos del vano
 // cierran la separación entre el plano del muro y el marco remetido.
 const vano=({a=0,e=L,y,H,i,j,s,t,fondo=-.17,ancho=1.45,marco=aluminio,
             color=gris,m=0,centro=0,g=0,parteluz=.036,hojas=0,faja=t,abatible=-1,lámina=0})=>{
  muro(color,a,e,y,s-y,g)
  muro(color,a,e,t,H-t,g)
  muro(color,a,i,s,t-s,g)
  muro(color,j,e,s,t-s,g)
  const tapar=(pts,c)=>b.face('cement',pts,c)
  const A=P(i,s,g),B=P(i,t,g),C=P(j,t,g),D=P(j,s,g)
  const E=P(i,s,fondo),F=P(i,t,fondo),G=P(j,t,fondo),I=P(j,s,fondo)
  tapar([A,B,F,E],color)
  tapar([I,G,C,D],color)
  tapar([F,B,C,G],oscuro)
  tapar([A,E,I,D],marco)
  if(lámina){
   panel('solid',lámina,i,j,s,t-s,fondo)
   return
  }
  const n=hojas||Math.max(1,Math.round((j-i)/ancho))
  const w=(j-i)/n
  for(let k=0;k<n;k++){
   const x=i+k*w
   const colorVidrio=vidrio[(k+m)%vidrio.length]
   if(k===abatible){
    const borde=fondo+.105
    panel('solid',oscuro,x,x+w,s,faja-s,fondo-.035)
    b.face('glass',[P(x,s,borde),P(x,faja,fondo),P(x+w,faja,fondo),P(x+w,s,borde)],colorVidrio)
   }else panel('glass',colorVidrio,x,x+w,s,faja-s,fondo)
   if(k)franja(marco,x-parteluz*.5,x+parteluz*.5,s,faja-s,fondo+.031,.056,'steel')
  }
  panel('glass',vidrio[(m+1)%vidrio.length],i,j,faja,t-faja,fondo)
  if(faja<t)franja(marco,i,j,faja-.024,.048,fondo+.038,.06,'steel')
  if(centro)franja(marco,i,j,s+(t-s)*centro,.038,fondo+.039,.058,'steel')
  franja(marco,i,j,s,.054,fondo+.066,.12,'steel')
  franja(marco,i,j,t-.059,.059,fondo+.059,.1,'steel')
 }
 // La veta vertical aprovecha el cemento existente con UV estiradas y
 // variación de color en las piezas, todas sobre el mismo plano.
 const aplacado=(a,e,y,h,d=0)=>{
  const n=Math.max(1,Math.round((e-a)/1.57))
  if(h<=.001)return
  for(let k=0;k<n;k++){
   const x=a+k*(e-a)/n,z=a+(k+1)*(e-a)/n
   b.face('cement',[P(x,y,d),P(x,y+h,d),P(z,y+h,d),P(z,y,d)],
    piedra[(k+1)%piedra.length],[x/.51,y/5.3,x/.51,(y+h)/5.3,z/.51,(y+h)/5.3,z/.51,y/5.3])
  }
 }
 const local=({a,e,y,H,dintel,color,marco,fondo,k,puerta,galeria=false})=>{
  const i=a+Math.min(.24,(e-a)*.13),j=e-Math.min(.24,(e-a)*.13)
  const s=puerta?.19:galeria?.4:.44,t=dintel,faja=t-(puerta?.57:.43)
  vano({a,e,y,H,i,j,s,t,color,marco,fondo,ancho:galeria?1.66:1.34,m:k,
   g:.043,faja,hojas:puerta?2:0,parteluz:puerta?.076:.046})
  if(puerta){
   const c=(i+j)/2
   for(const x of [c-.19,c+.15])franja(0xbbb7a9,x,x+.033,1.01,.34,fondo+.122,.065,'steel')
   franja(0x918b7e,i,j,y,.083,(fondo+.12)*.5,.12-fondo)
   franja(0xf1dcbc,i+(j-i)*.2,j-(j-i)*.2,t-.148,.036,.005,.066,'warm')
  }else{
   franja(0x4a4843,i,j,s-.083,.097,(fondo+.047)*.5,.047-fondo)
   franja(galeria?0xb6a58f:0x797c76,i+.052,j-.052,s+.11,.061,fondo+.029,.056)
  }
 }
 return {panel,franja,vano,aplacado,local}
}

function materas(ctx,{a,e,separacion,d=.73,clara=false}){
 const {box,face}=ctx
 const n=Math.max(1,Math.round((e-a)/separacion))
 const color=clara?0xb1ada2:0x858681
 for(let k=0;k<n;k++){
  const s=a+(k+.5)*(e-a)/n
  box(color,s,.27,d,.63,.36,.58,'cement')
  if(!clara)for(const x of [-.22,-.11,0,.11,.22])face('cement',0x71736e,s+x,.12,.016,.28,d+.292)
  box(0x5d5346,s,.462,d,.54,.034,.47)
  box(k%2?0x515d3d:0x4d5a3f,s,.54,d,.44,.14,.38)
 }
}

function sombrilla({b,box,P},s,y){
 const contorno=(altura,radio)=>[[-1,1],[-1,-1],[1,-1],[1,1]].map(([x,z])=>P(s+x*radio,altura,.32+z*radio))
 const plaza=contorno(y+1.48,.71),centro=contorno(y+1.68,.034)
 box(0xa8a092,s,y+.75,.32,.041,1.55,.041,'steel')
 for(let k=0;k<plaza.length;k++){
  const j=(k+1)%plaza.length
  b.face('solid',[plaza[k],plaza[j],centro[j],centro[k]],k%2?0xf2efe5:0xddd9d0)
 }
 b.face('solid',centro,0xf2efe5)
}

function centro93(ctx){
 const {lo,hi,L,midX,Y,P,ang,sign}=ctx
 const {panel,franja,vano,aplacado,local}=elementos(ctx)
 for(let f=lo;f<hi;f++){
  const y=Y(f),H=Y(f+1)
  if(f===0){
   const n=Math.max(1,Math.round(L/5.1)),paso=L/n,dintel=3.04
   for(let k=0;k<n;k++){
    const a=k*paso,e=(k+1)*paso
    const puerta=n>1&&(k===1||k===n-2)
    local({a,e,y,H:3.21,dintel,puerta,galeria:true,color:0x76706a,
     marco:0x505456,fondo:puerta?-.67:k%2?-.39:-.28,k})
   }
   aplacado(0,L,3.21,H-3.21,.043)
   franja(0xaba49a,.045,L-.045,3.16,.095,.29,.68)
   franja(0xc5b7a8,.04,L-.04,3.255,.184,.29,.68,'cement')
   if(L>25){
    sign('14-20','#b4a999','#252621',...P(L*.36,3.53,.065),.98,.23,ang+Math.PI,'bold',.66)
    materas(ctx,{a:L*.42,e:L*.63,separacion:1.85})
    for(const s of [L*.24,L*.74]){
     franja(0x292b2a,s-.126,s+.126,2.075,.425,.097,.11)
     franja(0xa59b88,s-.093,s+.093,2.12,.337,.163,.027)
     franja(0x353736,s-.071,s+.071,2.15,.277,.188,.029)
     franja(0xc8bca0,s-.043,s+.043,2.189,.198,.209,.022,'warm')
    }
   }
   continue
  }
  if(f<3){
   // Huecos puntuales en la piedra del basamento, con escaparate y antepecho.
   const isla=midX>145&&midX<166&&L>7&&f===1
   const escaparate=midX<128&&L>28&&f===1
   if(!isla&&!escaparate){
    aplacado(0,L,y,H-y)
    continue
   }
   const i=isla?.48:1.48,j=isla?L-.62:9.31,s=y+(isla?1.22:1.1),t=y+(isla?1.99:2.98)
   aplacado(0,L,y,s-y)
   aplacado(0,L,t,H-t)
   aplacado(0,i,s,t-s)
   aplacado(j,L,s,t-s)
   vano({a:i,e:j,y:s,H:t,i,j,s,t,marco:0x404245,fondo:-.26,ancho:1.36,m:2})
   franja(0x97816b,i,j,s-.105,.189,.191,.54)
   if(isla){
    franja(0x626254,i+.21,j-.21,s+.085,.16,-.045,.28)
    if(midX>159)sombrilla(ctx,j-1.14,s+.25)
   }
   continue
  }
  if(f===7){
   aplacado(0,L,y,H-y)
   continue
  }
  if(midX<128&&L>25){
   const a=L*.57,e=L*.61
   vano({a:0,e:a,y,H,i:.17,j:a-.15,s:y+.61,t:y+1.655,color:0xe3e1d5,
    marco:0x393e42,fondo:-.245,ancho:1.33,m:f+1,parteluz:.026,abatible:f-2})
   if(f%2) vano({a,e,y,H,i:a+.24,j:e-.24,s:y+1.4,t:y+1.79,color:piedra[0],fondo:-.18,ancho:1.6})
   else aplacado(a,e,y,H-y)
   vano({a:e,e:L,y,H,i:e+.17,j:L-.2,s:y+.61,t:y+1.655,color:0xd8d5ca,
    marco:0x393e42,fondo:-.245,ancho:1.33,m:f+1,parteluz:.026,abatible:f+1})
   continue
  }
  const ala=midX>147&&midX<155
  const j=ala?L*.28:L-(L<12?.56:.2)
  vano({y,H,i:.17,j,s:y+.61,t:y+1.655,color:0xe3e1d5,
    marco:0x393e42,fondo:-.245,ancho:1.33,m:f+1,parteluz:.026})
  if(!ala&&L<8)panel('cement',[piedra[1],piedra[3],piedra[3],piedra[1]],L-.35,L,y,H-y,.014)
 }
}

function retornoCentro(ctx){
 const {L,lo,hi,Y}=ctx
 const {aplacado,franja,panel}=elementos(ctx)
 for(let f=lo;f<hi;f++){
  const y=Y(f),H=Y(f+1)
  if(!f){
   panel('cement',0x76706a,0,L,y,3.21-y,.043)
   aplacado(0,L,3.21,H-3.21,.043)
   franja(0xc5b7a8,.04,L-.04,3.255,.184,.11,.22,'cement')
  }else if(f<3||f===7)aplacado(0,L,y,H-y)
  else panel('cement',0xdad7cc,0,L,y,H-y)
 }
}

function esquina19007(ctx){
 const {L,lo,hi,Y,P,b,ang,midZ}=ctx
 const calle=Math.cos(ang)>.96&&midZ<24
 const avenida=Math.sin(ang)<-.96&&L>8&&(lo>0||midZ<23)
 if(!calle&&!avenida)return false
 const {panel,franja,vano,local}=elementos(ctx)
 const claro=0xc4c6c3,antracita=0x34383b,marco=0xe5e6e0,zocalo=0x242525,madera=0x976648
 if(lo){
  for(let f=lo;f<hi;f++){
   const y=Y(f),H=Y(f+1)
   panel('cement',avenida?antracita:claro,0,L,y,H-y)
   if(calle){
    const paso=L/3
    for(let k=0;k<3;k++){
     const c=(k+.5)*paso,w=k===1?.61:.93
     const s=y+(k===1?1.03:.82),t=H-(k===1?.79:.62)
     franja(marco,c-w,c+w,s,t-s,.035,.095,'steel')
     panel('glass',vidrio[(f+k)%vidrio.length],c-w+.052,c+w-.052,s+.056,t-s-.112,.089)
     if(k!==1)panel('steel',marco,c-.022,c+.022,s+.05,t-s-.10,.092)
    }
   }else{
    // Ak 15, vista oriental a 17 m de la 93. Un vano aislado al
    // sur de una banda continua. Los travesaños alternan por hoja.
    const i=midZ<23?L*.26:.69,j=L-.08,s=y+.62,t=H-.39
    const n=Math.round((j-i)/(midZ<23?1.35:2.45)),paso=(j-i)/n
    panel('steel',marco,i,j,s,t-s,.054)
    for(let k=0;k<n;k++){
     const a=i+k*paso+.032,e=i+(k+1)*paso-.032
     panel('glass',vidrio[(f+k)%vidrio.length],a,e,s+.053,t-s-.106,.072)
     if(midZ<23&&k%2===0)panel('steel',marco,a,e,t-.62,.052,.099)
    }
    if(midZ<23){
     panel('steel',marco,.64,1.85,y+1.01,1.48,.055)
     panel('glass',vidrio[f%6],.691,1.799,y+1.06,1.38,.073)
     panel('steel',marco,1.22,1.27,y+1.05,1.42,.092)
    }
    panel('steel',marco,i,j,s-.038,.064,.17)
   }
  }
  return true
 }
 const y=Y(0),H=Y(1)
 if(calle){
  const finLocal=L*.35,finJardin=L*.68
  local({a:0,e:finLocal,y,H,dintel:2.97,color:zocalo,marco:madera,fondo:-.23,k:2,puerta:true})
  franja(madera,.28,finLocal-.28,3.06,.26,.039,.064)
  franja(zocalo,.17,finLocal-.17,.16,.35,.042,.075)
  vano({a:finLocal,e:finJardin,y,H,i:finLocal+.18,j:finJardin-.18,s:.13,t:3.13,
   color:claro,marco,fondo:-1.47,hojas:3,m:3})
  // El muro bajo y la reja quedan dentro de la huella. El lindero existente hace de colisión.
  const a=finLocal+.22,e=finJardin-.22,cota=.89,frente=-.06,fondo=-1.39
  panel('cement',0x95958b,a,e,y,cota-y,frente)
  b.face('solid',[P(a,cota,frente),P(a,cota,fondo),P(e,cota,fondo),P(e,cota,frente)],0x56523e)
  for(const h of [cota+.062,cota+.86])franja(zocalo,a,e,h,.052,-.12,.066,'steel')
  const n=Math.ceil((e-a)/.27)
  for(let k=0;k<=n;k++){
   const x=a+(e-a)*k/n
   franja(zocalo,x-.017,x+.017,cota+.04,.87,-.11,.059,'steel')
  }
  for(let k=0;k<8;k++){
   const x=a+(k+.5)*(e-a)/8,d=-.48-(k%3)*.23,h=.77+(k%4)*.14
   for(const [i,deriva] of [[-1,-.21],[0,.035],[1,.23]]){
    b.face('solid',[P(x+i*.042,cota,d),P(x+deriva,cota+h-Math.abs(i)*.23,d+.08*i),
     P(x+deriva+.051,cota+h-Math.abs(i)*.23,d+.08*i),P(x+i*.042+.065,cota,d)],i===0?0x6f7d43:0x515f3b)
   }
  }
  const i=finJardin+.21,j=L-.53,s=.13,t=2.16,prof=-2.27
  vano({a:finJardin,e:L,y,H,i,j,s,t,color:claro,marco,fondo:prof,lámina:0x34383b})
  for(let h=.36;h<t-.1;h+=.24)franja(0x6c7070,i+.08,j-.08,h,.028,prof+.018,.028,'steel')
  b.face('cement',[P(i,.30,-.015),P(i,.13,prof),P(j,.13,prof),P(j,.30,-.015)],0x858580)
  franja(antracita,i-.04,j+.04,t,.18,-.054,.095)
 }else{
  // 9273 Ak 15, febrero de 2025. Las huellas de las gradas
  // terminan antes de la franja de circulación del andén.
  const cota=.95
  for(let k=0;k<5;k++){
   const fondo=2.32-k*.31
   const h=.29+(k+1)*.132,fin=k===4?0:fondo-.31
   panel('cement',0x736e61,.05,L-.05,h-.132,.132,fondo)
   b.face('cement',[P(.05,h,fondo),P(.05,h,fin),P(L-.05,h,fin),P(L-.05,h,fondo)],0x928d83)
   for(const x of [.05,L-.05]){
    const lado=[P(x,.29,fondo),P(x,h,fondo),P(x,h,fin),P(x,.29,fin)]
    b.face('cement',x<1?lado.reverse():lado,0x736e61)
   }
  }
  const cortes=[0,L*.319,L*.602,L]
  for(let k=0;k<3;k++){
   const a=cortes[k],e=cortes[k+1],c=(a+e)/2
   vano({a,e,y,H,i:a+.165,j:e-.165,s:cota,t:3.32,color:k?zocalo:claro,marco:k?zocalo:marco,
    fondo:-.38,hojas:k===2?4:3,m:k+1})
   franja(k===2?madera:antracita,a+.04,e-.04,3.31,.46,.12,.25)
   if(k===1){
    ctx.sign('FÍGARO','#161b21','#f6f5ef',...P(c,3.545,.264),e-a-.16,.424,ang+Math.PI,'bold',.81)
    for(let i=0;i<10;i++)panel('steel',i%3===0?0xb54236:i%3===1?0xe7e3d7:0x394780,a+.09,a+.206,1.64+i*.123,.123,.049)
   }else if(k===2){
    panel('solid',0xe49639,a+.24,e-.24,.96,.77,.067)
    franja(0x412f22,a+.2,e-.2,1.71,.07,.153,.37)
    panel('solid',0x57743a,a+.12,e-.12,3.39,.31,.258)
   }else{
    panel('solid',0xb82936,a+.11,c+.36,3.37,.33,.261)
    panel('solid',0x26375e,c+.36,e-.11,3.37,.33,.261)
   }
  }
 }
 return true
}

function costadoSur(ctx){
 const {id,L,lo,hi,Y,P,ang,sign}=ctx
 const {franja,vano,local}=elementos(ctx)
 const balcones=id===19009
 const borde=balcones?0x797d7c:0x90928f
 for(let f=lo;f<hi;f++){
  const y=Y(f),H=Y(f+1)
  if(f===0){
   const n=Math.max(1,Math.round(L/3.65)),paso=L/n
   const dintel=Math.min(H-.28,3.23)
   for(let k=0;k<n;k++){
    const a=k*paso,e=(k+1)*paso
    if(id===19008&&k===n-1){
     const i=a+.25,j=e-.25,s=.17,t=dintel
     vano({a,e,y,H,i,j,s,t,color:0x3a3834,marco:0xb4b4ad,fondo:-.37,lámina:0xc7c8bf})
     for(let h=s+.16;h<t-.08;h+=.15)franja(0x454648,i+.035,j-.035,h,.065,-.351,.025)
     continue
    }
    const puerta=k===Math.floor(n/2)
    local({a,e,y,H,dintel,puerta,color:0x5e605e,
     marco:0x666d69,fondo:puerta?-.74:balcones?-.45:-.27,k:k+1})
   }
   const proyeccion=balcones?.91:.51
   franja(balcones?0x6e655a:0x888d89,
    !balcones&&n>1?.12:paso*.18,!balcones&&n>1?L-.12:L-paso*.18,
    dintel+.065,.168,proyeccion*.5,proyeccion+.12)
   if(id===19008&&L>7){
    sign('CALLE 93','#414548','#d7d7cf',...P(L*.5,3.65,.05),1.62,.29,ang+Math.PI,'normal',.8)
    materas(ctx,{a:.33,e:paso*.87,separacion:1.29,clara:true})
   }
   continue
  }
  const a=.56,e=L-(balcones?1.05:.58)
  const s=y+(balcones?.31:.75),t=H-(balcones?.25:.19)
  vano({y,H,i:a,j:e,s,t,color:borde,marco:0x989e9e,
   fondo:balcones?-.37:-.12,ancho:1.75,m:f,centro:balcones?.27:.78})
  if(balcones){
   // Las losas salen hacia la 93. La baranda comienza después del testero.
   const rig=e-.12
   franja(0x795741,a,rig,y+.058,.208,.55,1.49)
   for(let k=0;k<4;k++){
    const x=a+.13+(rig-a-.28)*k/3
    franja(0x8d9292,x,x+.04,y+.26,.97,1.238,.052,'steel')
   }
   for(let h of [.47,.72,1.22])franja(0x9a9e9c,a+.04,rig,y+h,.042,1.24,.058,'steel')
  }else{
   franja(0xc0c2bb,a-.022,e+.022,s-.081,.091,.118,.302,'steel')
   franja(0x838682,.14,L-.14,y+.27,.035,.032,.065)
  }
 }
}

export function frente93Amarilla(ctx){
 const {id,lo,L,ang,midX,midZ}=ctx
 if(id===19007)return esquina19007(ctx)
 if(midX<104||midX>174||L<2.1)return false
 const sentido=Math.cos(ang)
 if(id===17001){
  if(midZ< -23||midZ> -12.7)return false
  if(Math.abs(sentido)<.08&&midX>139&&midX<171){
   retornoCentro(ctx)
   return true
  }
  if(sentido>-.96)return false
  // El ala occidental a nivel de calle ya tiene un frente hecho a medida.
  if(lo===0&&midX<128)return false
  centro93(ctx)
 }else{
  if((id!==19008&&id!==19009)||sentido<.96||midZ<14||midZ>24)return false
  costadoSur(ctx)
 }
 return true
}
