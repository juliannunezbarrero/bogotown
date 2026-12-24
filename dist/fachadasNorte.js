import {catalogo,filas,tramos,exclusiones} from './norteDatos.js'

// Material del shader, acabado, ritmo, paño, contraste y relieve.
const estilos={
 ladrillo:[1,1,3.05,0xa46550,0x66372a,'marcos'],
 balcones:[0,0,3.48,0x995845,0xdbc9ac,'balcones'],
 cristal:[2,2,1.72,0x638193,0xb2c0bf,'aletas'],
 piedra:[4,3,2.88,0xc5bcaa,0x7a7167,'marcos'],
 bandas:[2,3,2.32,0x526975,0xdedcd3,'franjas'],
 comercio:[3,1,3.7,0xcebdac,0x3a5556,'vitrina'],
 casa:[5,0,3.12,0xb27558,0x643b32,'cornisa'],
 industrial:[6,3,4.6,0x999a99,0x565963,'celosia'],
 institucional:[4,0,3.41,0xae704f,0xe0d7c1,'portico'],
 torre:[2,2,2.62,0x738b9b,0x323f44,'aletas']
}
const predios=new Map()
for(const [id,frente,k,eje] of filas){
 const h=catalogo[k]
 const [piel,acabado,paso,color,acento,detalle]=estilos[h.tipo]
 const azar=(Math.imul(id,0x517cc1b7)>>>24)/255-.5
 predios.set(id,{frente,eje,piel,acabado,modulo:paso*(1+.16*azar),color,acento,detalle,
  intensidad:h.hito?1:1+.39*azar,...h})
}
export const perfilNorte=id=>predios.get(id)
const porVia=new Map()
for(const [ruta,vias,eje,a,b,ambiente,min,max] of tramos)for(const nombre of vias){
 if(!porVia.has(nombre))porVia.set(nombre,[])
 porVia.get(nombre).push({ruta,eje,a,b,ambiente,min,max})
}
export function entornoNorteVia(nombre,x,z){
 for(const t of porVia.get(nombre)??[]){
  const q=t.eje==='x'?x:z
  if(q<t.a||q>t.b||t.min!=null&&x<t.min||t.max!=null&&x>t.max)continue
  if(exclusiones[t.ruta]?.some(([a,b,r])=>(x-a)**2+(z-b)**2<(r+3)**2))continue
  return t.ambiente
 }
}

// Las piezas se expresan sobre la arista real del predio. Las plantas altas
// se alinean con el techo, la planta baja hereda la pendiente del acceso.
export function vestirNorte(f,{id,cara,punto,pieza,panel,cornisa,L,n,paso,plantas,alto,entrada,acceso,locales}){
 if(L<3.3)return
 const {detalle,acento:c,hito}=f
 const metal=0x2b3539,base=.16+paso,ancho=L/n
 const cinta=(y,h,d,color=c)=>pieza(L/2,y,L-.06,h,d,color,0,true)
 const vertical=(s,w,d,y=base,fin=alto,color=c)=>pieza(s,(y+fin)*.5,w,fin-y,d,color,0,true)
 // En la 81 las diagonales forman una V de dos plantas por crujía.
 // Se construyen como prismas para que aparezcan también en las sombras.
 const barra=(a,y,b,h,w,d,e,tono)=>{
  const l=Math.hypot(b-a,h-y),u=(h-y)*w/(2*l),v=(a-b)*w/(2*l)
  const pts=[[a-u,y-v],[a+u,y+v],[b+u,h+v],[b-u,h-v]]
  const frente=pts.map(([s,t])=>punto(s,t,d)),fondo=pts.map(([s,t])=>punto(s,t,e))
  cara(frente.slice().reverse(),tono)
  cara(fondo,tono)
  for(let j=0;j<4;j++){
   const k=(j+1)%4
   cara([frente[j],frente[k],fondo[k],fondo[j]],tono)
  }
 }
 // Calle 127 con 52A. Dos balcones por módulo, antepecho continuo y
 // baranda de cuatro hilos. Los planos oscuros dan profundidad a la logia.
 if(id===1155321583){
  const m=Math.max(1,Math.round(L/12.5)),w=L/m
  for(let j=1;j<plantas;j++){
   const y=.16+j*paso
   cinta(y+.09,.49,.35)
   for(let k=0;k<m;k++){
    const s=(k+.52)*w,l=w*.449
    panel(s-l/2,s+l/2,y+.34,y+paso-.18,.354,0x404448)
    for(let a=-1;a<=1;a++){
     const centro=s+a*l/3
     panel(centro-l*.154,centro+l*.154,y+.35,y+paso-.45,.37,a===0?0x6f7b82:0x59646b)
    }
    pieza(s,y+.09,l+.32,.5,1.36,c,0,true)
    for(let a=0;a<4;a++)pieza(s,y+.56+a*.195,l,.042,1.32,c,1.264,true)
    for(let a=-2;a<=2;a++)pieza(s+a*l/4,y+.75,.046,.87,1.31,c,1.25,true)
    for(const a of [-1,1])pieza(s+a*l/2,y+paso*.5,.17,paso,1.21,0x99745d,0,true)
   }
  }
  for(let i=0;i<=m;i++)vertical(.33+i*(L-.66)/m,.64,1.01,.21,alto,0xb48b69)
  cinta(alto-.15,.3,1.45)
  return
 }
 if(id===1698208490){
  for(let j=1;j<plantas;j++){
   const y=.16+j*paso
   pieza(.56*L,y+.13,.87*L,.85,.46,c,0,true)
   pieza(.41*L,y+.69,.098*L,.46,.46,c,0,true)
   panel(.375*L,.956*L,y+.57,y+paso-.34,.318,0x707377)
   for(let k=0;k<=5;k++)vertical((.375+k*.116)*L,.067,.36,y+.58,y+paso-.33,0x494747)
  }
  vertical(.114*L,.166*L,1.05,.39,alto-.61,0xb8795e)
  cinta(alto-.37,.68,1.35)
  for(let s=.19;s<L;s+=.36)vertical(s,.038,.21,alto,alto+.76,metal)
  cinta(alto+.76,.055,.24,metal)
  return
 }
 if(id===759592110){
  // Frente blanco con celosía metálica, vitrina roja y terraza.
  const a=.12*L,e=.79*L
  pieza(.5*L,base-.38,L,.92,.72,0xe3e2dd,0,true)
  pieza(.5*L,base-.44,L-.29,.66,.82,0xb31f2e,.72,true)
  panel(a,e,base+.3,alto-.34,.39,0x333f49)
  for(let y=base+.44;y<alto-.24;y+=.265)pieza((a+e)/2,y,e-a,.075,.703,0xbfc2c4,.395,true)
  for(const s of [a,e])vertical(s,.152,.724,base,alto,0xe3e2dd)
  cinta(base+.96,.048,.842,metal)
  for(let s=.15;s<L;s+=1.35)vertical(s,.04,.823,base+.05,base+.97,metal)
  return
 }
 if(id===1850989635){
  const w=.36*L,s=L*.78
  for(let j=1;j<plantas;j++){
   const y=.16+j*paso
   pieza(s,y+.21,w,.72,.49,c,0,true)
   panel(s-w/2,s+w/2,y+.575,y+paso-.15,.47,0x859297)
   pieza(s,y+.65,w,.056,.54,metal,.48,true)
   for(const k of [-1,0,1])vertical(s+k*w*.49,.055,.54,y+.57,y+paso-.15,metal)
   for(let i=0;i<=6;i++)pieza(s+w*(i/6-.5),y+.822,.04,.51,.54,metal,.48,true)
   pieza(s,y+1.07,w,.049,.55,metal,.48,true)
  }
  vertical(.57*L,.41,.67,.2,alto,0x935138)
  cinta(base-.39,.64,.84,0x9a5843)
  return
 }
 if(id===265130075||id===1332542490){
  // Ladrillo horizontal de borde a borde, sin interrumpir el giro del vidrio.
  const grosor=id===265130075?1.14:1.42
  for(let j=1;j<=plantas;j++){
   const y=.16+j*paso
   cinta(y-.24,grosor,.189,c)
   cinta(y-grosor/2-.27,.061,.23,metal)
   for(let k=-2;k<=2;k++)panel(.02,L-.02,y-.25+k*.19,y-.236+k*.19,.191,0xb3876c)
  }
  vertical(L-.43,.84,.39,.18,alto)
  return
 }
 if(id===652071043){
  const m=Math.max(2,Math.round(L/6.8))
  for(let j=1;j<plantas;j++){
   const y=.16+j*paso
   for(let k=0;k<m;k++){
    const a=k*L/m,e=(k+1)*L/m
    pieza((a+e)/2,y+.076,e-a-.07,.26,.67,c,0,true)
    pieza((a+e)/2,y+paso-.145,e-a-.07,.165,.63,0xd5d4cf,0,true)
    vertical(a+.14,.205,.626,y,y+paso)
    vertical(e-.14,.205,.626,y,y+paso)
   }
  }
  cinta(base-.27,.3,.92,metal)
  return
 }
 if(id===1388254033){
  const altura=.16+paso*2,m=Math.max(1,Math.round(L/10.7)),w=L/m
  for(let j=0;j<m;j++){
   const s=w*(j+.5)
   for(const k of [-1,1]){
    barra(s+k*.19,.17,s+k*w*.331,altura,.85,.86,.09,c)
    for(let piso=2;piso+2<=plantas;piso+=2){
     const y=.16+paso*piso
     barra(s+k*.13,y,s+k*w*.32,y+2*paso,.31,.057,.015,0x8c9c99)
    }
   }
  }
  cinta(altura,.34,1.04,0x504d48)
  cinta(altura+.18,.068,1.06,0xccc4b3)
  for(let j=2;j<plantas;j++)cinta(.16+paso*j+.4,.074,.116,metal)
  return
 }
 if(id===115338984){
  for(const s of [.86,L-.86])vertical(s,1.68,.35,.13,alto,0xe5e2d9)
  cinta(alto-.14,.23,.42)
  return
 }
 if(id===1141023855){
  const w=L/4
  for(let j=0;j<4;j++){
   const s=(j+.5)*w,r=.36*w
   const y=base+.52,h=alto-.56
   panel(s-r,s+r,y,h,.228,0x374044)
   for(const k of [-1,-.5,0,.5,1])vertical(s+k*r,Math.abs(k)===1?.13:.044,.282,y,h,c)
   for(const t of [y,(y+h)*.5,h])pieza(s,t,2*r+.18,.104,.29,c,0,true)
   const arranque=base-1.39
   if(j<2){
    for(const k of [-1,1])vertical(s+k*r,.145,.385,.19,arranque,c)
    for(let i=0;i<16;i++){
     const a=i*Math.PI/16,b=a+Math.PI/16
     barra(s+r*Math.cos(a),arranque+r*Math.sin(a),s+r*Math.cos(b),arranque+r*Math.sin(b),.16,.39,.035,c)
    }
    pieza(s,arranque+r,.25,.29,.44,c,0,true)
   }else{
    for(const k of [-1,1])vertical(s+k*r,.13,.34,.17,base-.4,c)
    pieza(s,base-.4,r*2+.17,.21,.38,c,0,true)
   }
  }
  cinta(alto-.11,.14,.48)
  cinta(alto-.31,.082,.36)
  return
 }
 if(id===1262457440){
  for(const k of [-1,1])vertical(L/2+k*(L/2-.34),.6,.92,.19,alto,0x96988b)
  for(let j=1;j<plantas;j++){
   const y=.16+paso*j
   const m=j===1?1:2,w=(L-1.4)/m
   for(let i=0;i<m;i++){
    const s=.7+w*(i+.5),l=w-(j===1?.1:1.48)
    pieza(s,y,l,.235,1.31,0xc2c0b6,0,true)
    pieza(s,y+.52,l,.86,1.32,c,1.19,true)
    pieza(s,y+1,l,.066,1.35,metal,1.17,true)
    for(const k of [-1,1])pieza(s+k*(l/2-.04),y+.53,.092,.91,1.31,c,0,true)
   }
  }
  cinta(alto-.16,.22,1.51,0xd0cfc6)
  cinta(alto-.04,.09,1.53,metal)
  return
 }
 if(!locales&&(detalle==='portico'||detalle==='vitrina')){
  const tienda=detalle==='vitrina',d=tienda?.78:1.06
  cinta(base-.26,tienda?.4:.24,d)
  cinta(base-.52,.065,d+.025,metal)
  for(let s=.21;s<L-.1;s+=tienda?1.26:2.3){
   panel(s,s+.036,base-.435,base-.085,d+.006,metal)
   if(!tienda)pieza(s,base-.58,.075,.08,d-.12,metal,0,true)
  }
  if(acceso&&!tienda)for(const lado of [-1,1]){
   const s=entrada+lado*(.42*ancho+.28)
   if(s>.2&&s<L-.2)vertical(s,.3,.74,.17,base-.39)
  }
 }
 if(detalle==='cornisa'||plantas===1){
  cinta(alto-.17,.19,.45)
  cinta(alto-.37,.074,.34,metal)
 if(!locales&&plantas>1)for(let j=0;j<n;j++){
   const s=(j+.5)*ancho
   pieza(s,base+.59,ancho*.81,.105,.29,c,0,true)
   for(const k of [-1,1])vertical(s+k*ancho*.378,.105,.134,base+.6,alto-.33)
  }
  return
 }
 if(detalle==='balcones'){
  const w=Math.min(L*.45,ancho*1.62,5.4),dos=L>10&&hito
  for(let j=1;j<plantas;j++){
   const y=.16+paso*j
   for(const lado of dos?[-1,1]:[f.color%2?1:-1]){
    const s=L/2+lado*(L/2-w/2-.15)
    pieza(s,y,w,.18,1.04,c,0,true)
    pieza(s,y+.99,w,.055,1.015,metal,.952,true)
    const m=hito?5:3
    for(let k=0;k<=m;k++)pieza(s+w*.97*(k/m-.5),y+.532,.047,.9,1,metal,.95,true)
    panel(s-w*.485,s+w*.485,y+.14,y+.92,.945,0x648087,[0,-7,0,-6,3,-6,3,-7])
    for(const l of [-1,1])pieza(s+l*w*.486,y+.99,.048,.055,.99,metal,0,true)
    if(hito&&j%3===1){
     pieza(s-.1*w,y+.27,w*.49,.33,.85,0x9a5e42,.44,true)
     pieza(s-.1*w,y+.57,w*.52,.36,.88,0x415831,.42,true)
    }
   }
  }
  return
 }
 if(detalle==='aletas'||detalle==='celosia'){
  const tam=detalle==='celosia'?1.08:f.modulo
  const m=Math.min(hito?24:12,Math.max(2,Math.round(L/tam)))
  for(let j=0;j<=m;j++){
   const s=.16+(L-.32)*j/m
   vertical(s,j%3?.093:.155,j%3?.345:.48)
   if(hito)vertical(s+.084,.037,.265,base,alto,metal)
  }
  cinta(alto-.18,.23,.49)
  if(!hito)return
 }
 if(detalle==='franjas'||detalle==='aletas'||detalle==='vitrina'){
  for(let j=1;j<=plantas;j++){
   const y=.16+paso*j
   cinta(y+.064,.249,.264)
   cornisa(.04,L-.04,y-.121,.053,.29,metal)
   if(hito)cinta(y+.182,.054,.34,0xe2ded1)
  }
  return
 }
 const m=Math.min(hito?12:7,Math.max(1,Math.round(L/(2*f.modulo))))
 for(let j=0;j<=m;j++){
  const s=.17+(L-.34)*j/m
  vertical(s,.24,.239)
  if(hito)vertical(s+.1,.036,.28,base,alto,metal)
 }
 for(let j=1;j<=plantas;j+=hito?1:2){
  const y=.16+j*paso
  cinta(y+.046,.208,.256)
  if(hito)cornisa(.06,L-.06,y-.1,.05,.304,metal)
 }
}
