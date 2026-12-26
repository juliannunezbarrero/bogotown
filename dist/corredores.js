import {fachadas,perfiles,calles} from './corredoresDatos.js'

// El uso catastral sigue determinando las alturas, puertas y colisiones.
// El acabado sólo define el ritmo, la piel y el relieve de la fachada.
// material, acabado, módulo, color de fondo, acento, recurso en primer plano
const familias={
 ladrillo:[1,1,3.36,0xa9634b,0x673d31,'marcos'],
 balcones:[0,0,3.72,0xb5785e,0xe2d7c4,'balcones'],
 cristal:[2,2,1.66,0x547382,0x9faeb2,'aletas'],
 piedra:[4,3,2.68,0xbfb9aa,0x73695e,'marcos'],
 bandas:[2,3,2.19,0x647480,0xcececa,'franjas'],
 comercio:[3,1,3.78,0xd0c6b4,0x30545c,'vitrina'],
 casa:[5,1,2.94,0xa96b4d,0x60443a,'cornisa'],
 industrial:[6,3,4.65,0x989d9d,0x434f58,'celosia'],
 institucional:[4,0,3.18,0xa17257,0xcfc9b9,'portico'],
 torre:[2,2,2.54,0x657885,0x313e48,'marcos']
}
const porPredio=new Map()
for(const [id,frente,k,eje] of fachadas){
 const p=perfiles[k], [piel,acabado,modulo,color,acento,detalle]=familias[p.tipo]
 const variacion=(Math.imul(id,0x9e3779b1)>>>24)/255-.5
 porPredio.set(id,{frente,eje,piel,acabado,modulo:modulo*(1+.2*variacion),color,acento,detalle,
  intensidad:p.color===undefined?1+.34*variacion:1,...p})
}
export const perfilCorredor=id=>porPredio.get(id)

const porVia=new Map()
for(const [vias,eje,min,max,calle,izq,der,guia] of calles)for(const via of vias){
 if(!porVia.has(via))porVia.set(via,[])
 porVia.get(via).push({eje,min,max,calle,izq,der,guia})
}
function tramoVia(via,x,z){
 const tramos=porVia.get(via)
 if(tramos)for(const t of tramos){
  const d=t.eje==='x'?x:z
  if(d>=t.min&&d<=t.max)return t
 }
}

export const ambiente=(via,x,z)=>tramoVia(via,x,z)?.calle

// Emparejar cada sardinel con una calzada paralela por su cara interior.
// Las dos calzadas pueden tener sentidos opuestos. La normal del borde
// apunta al andén y determina el costado geográfico sin usar el sentido.
export function ejesAnden(vias){
 const ejes=[]
 for(const [ancho,,via,r] of vias){
  if(!porVia.has(via))continue
  for(let k=1;k<r.length;k++){
   const [x,z]=r[k-1],[X,Z]=r[k],l=Math.hypot(X-x,Z-z)
   if(l>.02)ejes.push({x,z,u:(X-x)/l,v:(Z-z)/l,l,w:ancho/100,via})
  }
 }
 return ejes
}
export function acabadoAnden(ejes,x,z,u,v){
 let mejor=1.12,perfil
 for(const e of ejes){
  const dx=e.x-x,dz=e.z-z
  if(Math.abs(e.u*u+e.v*v)<.965)continue
  const t=Math.max(0,Math.min(e.l,-dx*e.u-dz*e.v))
  const a=dx+t*e.u,b=dz+t*e.v
  const error=Math.abs(a*v-b*u-e.w)+Math.abs(a*u+b*v)*.38
  if(error>=mejor)continue
  const tramo=tramoVia(e.via,x,z)
  if(!tramo||tramo.izq===undefined)continue
  const izq=tramo.eje==='x'?u>0:v>0
  perfil={tipo:izq?tramo.izq:tramo.der,guia:tramo.guia,via:e.via}
  mejor=error
 }
 // Cuando dos calzadas de la misma vía dejan un separador estrecho,
 // la guía va en los andenes exteriores. Evitar duplicarla en la isla.
 if(perfil?.guia&&ejes.some(e=>{
  if(e.via!==perfil.via||Math.abs(e.u*u+e.v*v)<.965)return false
  const dx=e.x-x,dz=e.z-z,d=dz*u-dx*v-e.w,t=-dx*e.u-dz*e.v
  return d>-.32&&d<5.14&&t>=-1&&t<=e.l+1
 }))perfil.guia=false
 return perfil
}

export function sendaCaracas(eje,x,z,u,v){
 if(z<1350||z>2785||x< -305||x>158)return
 const tramo=tramoVia('Avenida Caracas',x,z)
 if(tramo?.izq===undefined)return
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[c,d]=eje[i]
  if(z>b+3||z<d-3)continue
  const dx=c-a,dz=d-b,l=Math.hypot(dx,dz)
  if(Math.abs(u*dx+v*dz)<.92*l)continue
  const distancia=((x-a)*dz-(z-b)*dx)/l
  if(Math.abs(distancia)>26||Math.abs(distancia)<9)continue
  return {tipo:distancia>0?tramo.izq:tramo.der}
 }
}

// La profundidad de las piezas se mide desde el plano del edificio. Los
// recercos se interrumpen sobre el paso de la puerta, sin cerrar su hueco.
function singular(rasgo,{pieza,panel,L,n,paso,plantas,alto,entrada,acceso},c){
 const primer=.16+paso,m=.16+.82*paso,ancho=L/n
 const grafito=0x303638,aluminio=0x9b9a91,caliza=0xe0d5c2
 const barra=(s,y,w,h,d,tono,fondo=0)=>pieza(s,y,w,h,d,tono,fondo,true)
 const eje=acceso?entrada:L/2
 if(rasgo==='zócalo'||rasgo==='jambas'){
  const altura=m-.38
  for(let i=0;i<=n;i++){
   const s=.14+(L-.28)*i/n
   if(acceso&&Math.abs(s-entrada)<Math.min(1.15,ancho*.43))continue
   if(rasgo==='jambas'){
    barra(s,.38+altura/2,.22,altura,.22,c)
    barra(s+.065,.38+altura/2,.032,altura,.244,aluminio,.22)
    barra(s,.49,.26,.22,.258,grafito)
   }else{
    const w=Math.min(.75,ancho*.27)
    const a=Math.max(.025,s-w),b=Math.min(L-.025,s+w)
    if(acceso&&entrada>a-1.1&&entrada<b+1.1)continue
    barra((a+b)/2,.53,b-a,.48,.125,c)
    barra((a+b)/2,.79,b-a,.044,.151,grafito)
   }
  }
 }
 if(plantas<2)return
 if(rasgo==='lamas'){
  const w=Math.min(3.45,L*.33),s=eje>L*.5?.16:L-.16-w
  const k=Math.ceil(w/.24),h=alto-primer-.19
  for(let i=0;i<k;i++){
   const a=s+(i+.5)*w/k
   barra(a,primer+h/2,.092,h,.53,c,.116)
   panel(a-.045,a+.045,primer,primer+h,.535,i%3===0?aluminio:grafito)
  }
  for(let f=1;f<plantas;f++)barra(s+w/2,.16+f*paso,w,.08,.49,grafito)
 }else if(rasgo==='antepecho'||rasgo==='reticula'){
  const reticula=rasgo==='reticula'
  for(let f=1;f<plantas;f++){
   const y=.16+paso*f+(reticula?.29:.62)
   barra(L/2,y,L-.08,reticula?.124:.31,.32,c)
   barra(L/2,y+(reticula?.08:.18),L-.07,.04,.378,reticula?grafito:caliza)
  }
  if(reticula)for(let i=0;i<=n;i+=Math.max(1,Math.ceil(n/13))){
   barra(.1+(L-.2)*i/n,(primer+alto)/2,.102,alto-primer,.356,c)
  }
 }
}

// Remates a la altura de los primeros pisos. Usar el módulo ya dibujado
// del vidrio o del balcón, sin superponer un segundo hueco a la ventana.
function remates(p,{pieza,panel,L,n,plantas,paso,alto,entrada,acceso}){
 const w=L/n,y=.16+paso,metal=0x393e42
 if(plantas>1&&(p.tipo==='ladrillo'||p.tipo==='casa'||p.tipo==='balcones')){
  // Bajante contra el extremo libre de la fachada con abrazaderas.
  const s=acceso&&entrada<L*.5?L-.23:.23
  pieza(s,(alto+.39)/2,.092,alto-.39,.156,0x5a5149,.045,true)
  for(let f=1;f<Math.min(plantas,6);f++)pieza(s,.16+f*paso-.28,.132,.061,.181,metal,.02)
  if(p.tipo==='balcones')return
  for(let j=0;j<n;j+=Math.max(1,Math.ceil(n/6))){
   const m=(j+.5)*w
   pieza(m,y+.68,w*.76,.078,.241,0xb6a28a,0,true)
   panel(m-w*.364,m+w*.364,y+.59,y+.634,.127,0x554034)
  }
 }else if(plantas>1&&(p.tipo==='cristal'||p.tipo==='bandas'||p.tipo==='torre')){
  // Visera modular con canto y ménsulas a la altura del primer forjado.
  const avance=p.tipo==='torre'?.62:.49
  pieza(L/2,y+.17,L-.08,.085,avance,0x747a7b,0,true)
  panel(.04,L-.04,y+.145,y+.204,avance+.009,0xbcc3bd)
  const k=Math.max(2,Math.min(10,Math.round(L/3)))
  for(let j=0;j<=k;j++)pieza(.18+j*(L-.36)/k,y+.043,.068,.168,avance-.046,metal)
 }else if(p.tipo==='comercio'&&p.detalle==='vitrina'){
  for(let i=1;i<n;i+=Math.max(1,Math.ceil(n/9))){
   const s=i*w
   if(acceso&&Math.abs(s-entrada)<1.1)continue
   pieza(s,(y-.19)/2,.095,y-.87,.145,metal,0,true)
   pieza(s,.485,.174,.286,.18,0x79726a,0,true)
  }
 }
}

// Tejado del cuerpo oriental de la casa de la 69. Los faldones se
// limitan a los primeros seis metros de la huella en forma de escalera.
function cubierta69({cara,punto,pieza,L,alto}){
 const l=-.25,r=L+.25,frente=.49,centro=-2.86,fondo=-5.92
 const h=alto+.18,y=h+1.46
 const paño=(a,b,c,d,tono)=>{cara([a,b,c,d],tono);cara([d,c,b,a],tono)}
 const P=(s,t,z)=>punto(s,t,z)
 for(const [d,c] of [[frente,0x9e503a],[fondo,0x84442f]]){
  paño(P(l,h,d),P(r,h,d),P(r,y,centro),P(l,y,centro),c)
  for(let i=0;i<=60;i++){
   const s=l+.04+(r-l-.08)*i/60
   paño(P(s-.026,h+.012,d),P(s+.026,h+.012,d),P(s+.026,y+.015,centro),P(s-.026,y+.015,centro),i%3?0xbc684b:0xb46043)
  }
 }
 for(const s of [0,L]){
  paño(P(s,h,frente),P(s,y,centro),P(s,alto-.06,centro),P(s,alto-.06,frente),0x92503d)
  paño(P(s,h,fondo),P(s,y,centro),P(s,alto-.06,centro),P(s,alto-.06,fondo),0x92503d)
 }
 pieza(L/2,h-.082,L+.5,.174,.52,0x4c4138,.25,true)
 pieza(L/2,y+.032,L+.56,.114,centro+.081,0xb55d3e,centro-.081,true)
}

// Trabajo en coordenadas locales de la arista. Los salientes comparten el
// lote y el ajuste a la pendiente de edificios.js. El portal queda libre.
export function relieveFrente(p,{id,cara,punto,pieza,panel,cornisa,L,n,paso,plantas,alto,entrada,acceso,estilo,serie}){
 if(L<3.2)return
 const {detalle,hito}=p
 const c=!hito&&detalle==='marcos'?0x766e65:p.acento
 const suelo=.16+paso,ancho=L/n,metal=0x31383e
 const vanos=hito?14:7,salto=Math.max(1,Math.ceil(n/vanos))
 const faja=(y,h,d,tono=c)=>pieza(L/2,y,L-.08,h,d,tono,0,true)
 if(id===596096139) cubierta69({cara,punto,pieza,L,alto})
 if(id!==1334472761)remates(p,{pieza,panel,L,n,plantas,paso,alto,entrada,acceso})
 if(hito&&p.rasgo)singular(p.rasgo,{pieza,panel,L,n,paso,plantas,alto,entrada,acceso},c)
 if(id===1334472761){
  // Costado de Panamericana sobre la 15. El local sobre la 72 tiene
  // su propio letrero en la capa de comercios de la ciudad.
  const blanco=0xe7e6dc,naranja=0xeb712d
  const y=suelo+.23
  faja(y,1.52,.48,0x203549)
  faja(y-.76,.128,.60,naranja)
  faja(y+.79,.12,.56,metal)
  for(let j=0;j<=n;j++){
   const s=.155+(L-.31)*j/n
   pieza(s,(suelo-.49)/2,.245,suelo-.53,.334,metal,0,true)
   pieza(s,(alto+y+.85)/2,.145,alto-y-.85,.23,blanco,0,true)
  }
  const texto='PANAMERICANA',r=.142
  const letras={P:[30,17,17,30,16,16,16],A:[14,17,17,31,17,17,17],N:[17,25,25,21,19,19,17],
   M:[17,27,21,21,17,17,17],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],
   I:[31,4,4,4,4,4,31],C:[15,16,16,16,16,16,15]}
  for(let k=0;k<texto.length;k++)for(let j=0;j<7;j++){
   const fila=letras[texto[k]][j]
   for(let i=0;i<5;i++)if(fila&(16>>i)){
    const a=L/2+(texto.length*3-k*6-i)*r,h=y+(3.5-j)*r
    let m=i+1
    while(m<5&&(fila&(16>>m)))m++
    panel(a-(m-i)*r,a,h-r,h,.503,blanco)
    i=m-1
   }
  }
  return
 }
 if(!hito&&detalle==='balcones'){
  // Mantener los balcones existentes. Pasamanos en la posición del vidrio.
  if(acceso)for(let j=0;j<n;j++){
   const inicio=Math.round(entrada/ancho-.5)
   if((j-inicio+12+estilo)%3!==0)continue
   const s=(j+.5)*ancho,d=.626+.099*(serie%4)
   for(let f=1;f<Math.min(plantas,10);f++){
    pieza(s,.16+paso*(f+.038)+1.026,ancho*(serie%2?.858:.947),.05,d,metal,d-.071,true)
   }
  }
  return
 }
 if(detalle==='vitrina'||detalle==='portico'){
  const d=detalle==='vitrina'?.67:.91
  faja(suelo-.34,.24,d)
  faja(suelo-.51,.088,d-.07,metal)
  // Los paños del letrero se separan por juntas de sombra.
  if(detalle==='vitrina'){
   for(let j=0;j<n;j+=salto){
    const a=j*ancho+.08,e=Math.min(L,(j+salto)*ancho)-.08
    panel(a,e,suelo-.403,suelo-.26,d+.01,j%2?0xe4d0a8:0xb2c0b8)
   }
  }else if(acceso&&L>6){
   for(const q of [-1,1]){
    const s=entrada+q*(ancho*.42+.18)
    if(s>.22&&s<L-.22)pieza(s,(suelo-.23)/2,.29,suelo-.72,.65,c,0,true)
   }
  }
 }
 if(detalle==='cornisa'||plantas===1){
  faja(alto-.21,.23,.39)
  cornisa(.03,L-.03,alto-.43,.09,.25,metal)
  if(plantas===1)return
 }
 if(detalle==='aletas'||detalle==='celosia'){
  const doble=detalle==='celosia'
  const k=Math.min(vanos,Math.max(2,Math.round(L/(doble?1.3:p.modulo))))
  for(let i=0;i<=k;i++){
   const s=.19+(L-.38)*i/k
   pieza(s,(alto+suelo)*.5,doble?.19:.107,alto-suelo,.439,c,0,true)
   if(doble||hito)pieza(s+.083,(alto+suelo)*.5,.044,alto-suelo,.33,metal,.15)
  }
 }else if(detalle==='franjas'){
  for(let f=1;f<plantas;f++){
   const y=.16+paso*f
   faja(y+.084,.31,.254)
   if(hito)faja(y-.106,.063,.286,metal)
  }
 }else if(detalle==='balcones'){
  // Baranda continua y pasamanos oscuro sobre losas dobles en los extremos.
  const w=Math.min(L*.44,ancho*1.8,5.8)
  for(let f=1;f<plantas;f++){
   const y=.16+paso*f, s=f%2&&L>9?L-w*.5-.17:w*.5+.17
   pieza(s,y,.98*w,.192,1.01,c,0,true)
   pieza(s,y+1.046,.98*w,.058,1.01,metal,.93,true)
   panel(s-.49*w,s+.49*w,y+.085,y+1.02,.97,0x60767a,[0,-7,0,-6,4,-6,4,-7])
   for(const q of [-1,1])pieza(s+q*.48*w,y+.56,.064,.94,.99,metal,0,true)
  }
 }else if(detalle==='marcos'||detalle==='portico'){
  // Machones de dos pisos y dinteles con un pequeño vierteaguas.
  const pasoX=Math.max(salto,Math.round(n/Math.max(1,Math.round(L/6))))
  for(let i=0;i<n;i+=pasoX){
   const a=i*ancho+.14,e=Math.min(n,i+pasoX)*ancho-.14
   if(e-a<1.05)continue
   for(const s of [a,e])pieza(s,(alto+suelo)/2,.165,alto-suelo,.208,c,0,true)
   for(let f=1;f<=plantas;f+=hito?2:3){
    pieza((a+e)/2,.16+paso*f+.07,e-a,.17,.227,c,0,true)
   }
  }
 }
}

// Alcorque circular prefabricado con labio de concreto y tierra interior.
export function anillo(b,x,z,y,r,ladrillo){
 const p=(i,d,h)=>[x+d*Math.cos(i*Math.PI/6),y+h,z+d*Math.sin(i*Math.PI/6)]
 for(let i=0;i<12;i++){
  const j=i+1
  b.face('solid',[p(i,r,-.03),p(i,r,.16),p(j,r,.16),p(j,r,-.03)],ladrillo?0x8b4937:0x948c7d)
  b.face('solid',[p(i,r,.16),p(i,r-.072,.16),p(j,r-.072,.16),p(j,r,.16)],ladrillo?0xbc7857:0xccc4b4)
  b.face('solid',[[x,y+.134,z],p(j,r-.072,.16),p(i,r-.072,.16)],0x544334)
 }
}

export function amoblar(b,estilo,x,z,nx,nz,y,via){
 const angulo=Math.atan2(-nx,nz)
 const P=(s,h,d=0)=>[x+s*nz+d*nx,y+h,z-s*nx+d*nz]
 const caja=(c,s,h,d,w,a,l)=>b.box('solid',c,...P(s,h,d),w,a,l,angulo)
 const metal=0x424a4a,madera=0x926441
 const semilla=Math.abs(Math.round(x*3+z*7))
 const esquina85=via==='Avenida Carrera 7'&&x>1199&&z>815&&z<928||
  via==='Avenida Calle 85'&&x>1090&&x<1180&&(z<873||z>888)
 if(esquina85){
  // Bolardos bajos de concreto con collar y testa biselada.
  for(const s of [-.72,.72]){
   const eje=h=>P(s,h)
   b.rod('solid',0x888478,eje(-.037),eje(.08),.158,.139,10)
   b.rod('solid',0xafa99d,eje(.08),eje(.55),.139,.116,10)
   b.rod('solid',0x615e55,eje(.55),eje(.588),.102,.102,10)
   b.rod('solid',0xbeb9ac,eje(.588),eje(.653),.118,.105,10)
   b.rod('solid',0xd2cbba,eje(.653),eje(.673),.105,.001,10)
  }
 }else if(via==='Avenida Calle 100'&&estilo==='avenida'&&semilla%3===0){
  // Jardinera de concreto con solera, borde claro y matas de hojas largas.
  caja(0x817d71,0,.215,0,1.42,.445,.48)
  caja(0xc8c2b4,0,.433,0,1.47,.069,.505)
  caja(0x503b30,0,.472,0,1.33,.018,.393)
  for(let i=-1;i<=1;i++)for(let j=0;j<9;j++){
   const a=j*2.4+i,s=i*.435,h=.73+.2*Math.sin(j*2)**2
   const u=Math.cos(a),v=Math.sin(a)
   b.face('solid',[P(s,.475),P(s+.12*u-.05*v,.65,.12*v+.05*u),
    P(s+.23*u,h,.23*v),P(s+.12*u+.05*v,.65,.12*v-.05*u)],j%2?0x50673c:0x738653)
  }
 }else if((via==='Avenida Carrera 15'||via==='Avenida Carrera 30')&&estilo==='comercio'&&semilla%3===1){
  // Dos arcos de acero doblado, anclados al andén.
  for(const s of [-.39,.39]){
   let a=P(s-.238,-.024)
   for(let i=0;i<=6;i++){
    const t=Math.PI*i/6,c=P(s-.238*Math.cos(t),.56+.238*Math.sin(t))
    b.rod('solid',metal,a,c,.026,.026,5)
    a=c
   }
   b.rod('solid',metal,a,P(s+.238,-.024),.026,.026,5)
  }
 }else if(estilo==='jardin'||estilo==='residencial'&&semilla%2){
  for(const s of [-.51,.51]){
   caja(metal,s,.194,0,.09,.4,.38)
   caja(metal,s,.60,-.16,.06,.48,.063)
  }
  for(let i=-1;i<=1;i++)caja(madera,0,.423,i*.133,1.43,.047,.117)
  for(const h of [.62,.77])caja(0xa37653,0,h,-.135,1.43,.116,.05)
 }else if(estilo==='comercio'&&semilla%3){
  // Caneca de dos bocas, soporte central y techo de lámina.
  caja(metal,0,.52,0,.083,1.09,.08)
  for(const s of [-.228,.228]){
   caja(s<0?0x53645c:0x777f7e,s,.506,0,.35,.538,.366)
   caja(0x252d2d,s,.778,0,.31,.036,.30)
   caja(0xc5c7b9,s,.64,.186,.11,.074,.013)
  }
  caja(metal,0,1.02,0,.944,.058,.44)
 }else{
  for(const s of [-.72,.72]){
   b.rod('solid',metal,P(s,-.042),P(s,.72),.086,.071,7)
   b.rod('solid',0xe7bb4a,P(s,.72),P(s,.794),.071,.073,7)
   b.rod('solid',metal,P(s,.794),P(s,.85),.073,.001,7)
  }
 }
}

// Remates de calle: donde una vía con carros termina justo sobre un camino peatonal (sendas 6 y 8 de la celda).
// Cada uno: extremo x,z, rumbo de salida u,v y semiancho w. El contorno del asfalto le da la vuelta a esa punta.
const cercaDe=(x,z,r,d)=>{
 for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],u=r[k][0]-a,v=r[k][1]-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  if((x-a-t*u)**2+(z-b-t*v)**2<d*d)return true
 }
 return false
}
export function rematesPeatonales(vias,zonas,X,Z){
 const sendas=zonas.filter(q=>q[0]===6||q[0]===8),lista=[]
 if(!sendas.length)return lista
 for(const via of vias)if(!via[6])for(const fin of [0,1]){
  const r=via[3],n=r.length-1,[x,z]=r[fin?n:0],w=via[0]/100
  // En el límite de la celda la calle sigue en la vecina.
  if(Math.min(x-X,X+256-x,z-Z,Z+256-z)<.25)continue
  if(!sendas.some(q=>cercaDe(x,z,q[1],1))||vias.some(o=>o!==via&&cercaDe(x,z,o[3],o[0]/100+.2)))continue
  let k=fin?n-1:1
  while(r[k]&&Math.hypot(x-r[k][0],z-r[k][1])<.5)k+=fin?-1:1
  if(!r[k])continue
  const l=Math.hypot(x-r[k][0],z-r[k][1])
  const u=(x-r[k][0])/l,v=(z-r[k][1])/l,a=x+u*(w+2.57),d=z+v*(w+2.57)
  // junto: detrás corre el andén de otra calle y la rampa vuelve a subir.
  lista.push({x,z,u,v,w,nombre:via[2],clase:via[1],sentido:fin?1:-1,junto:vias.some(o=>o!==via&&cercaDe(a,d,o[3],o[0]/100+2.57))})
 }
 return lista
}
const rematesCelda=new Map()
export function anotarRemates(id,lista){lista.length?rematesCelda.set(id,lista):rematesCelda.delete(id)}
// De 0 (andén levantado) a 1 (rampa a ras) para las ruedas.
export function rematado(x,z){
 const lista=rematesCelda.get(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))
 if(lista)for(const r of lista){
  const a=x-r.x,d=z-r.z,h=a*r.u+d*r.v,L=Math.hypot(a,d)
  if(!r.junto&&h>0&&L<r.w+3.3)return Math.min(1,2*h/L)
 }
 return 0
}
// Para un tramo de bordillo, distancia desde cada punto hasta el bordillo que lo mira del otro lado del andén.
// Devuelve null si no hay ninguno dentro del alcance: es lo normal y no cuesta nada más.
export function enfrentados(bordes){
 const lado=16,casillas=new Map()
 for(const r of bordes)for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],[c,d]=r[k],l=Math.hypot(c-a,d-b)
  if(l<.02)continue
  const s={a,b,u:(c-a)/l,v:(d-b)/l,l}
  for(let i=Math.floor(Math.min(a,c)/lado);i<=Math.floor(Math.max(a,c)/lado);i++)for(let j=Math.floor(Math.min(b,d)/lado);j<=Math.floor(Math.max(b,d)/lado);j++){
   const q=i*65536+j,lista=casillas.get(q)
   if(lista)lista.push(s);else casillas.set(q,[s])
  }
 }
 return (x,z,u,v,l,alcance)=>{
  const X=x+u*l,Z=z+v*l,cerca=new Set()
  for(let i=Math.floor((Math.min(x,X)-alcance)/lado);i<=Math.floor((Math.max(x,X)+alcance)/lado);i++)for(let j=Math.floor((Math.min(z,Z)-alcance)/lado);j<=Math.floor((Math.max(z,Z)+alcance)/lado);j++)for(const s of casillas.get(i*65536+j)??[]){
   // Sentido contrario y a lo largo del mismo tramo, del lado del andén.
   if(s.u*u+s.v*v>-.2)continue
   const a=s.a-x,b=s.b-z,t0=a*u+b*v,t1=t0+(s.u*u+s.v*v)*s.l,w0=b*u-a*v,w1=w0+(s.v*u-s.u*v)*s.l
   if(Math.max(t0,t1)>0&&Math.min(t0,t1)<l&&Math.max(w0,w1)>-.06&&Math.min(w0,w1)<alcance)cerca.add(s)
  }
  if(!cerca.size)return null
  return t=>{
   let m=9
   for(const s of cerca){
    const a=s.a-x-t*u,b=s.b-z-t*v,p=s.u*u+s.v*v,h=-(a*u+b*v)/p
    if(h<-.01||h>s.l+.01)continue
    const w=(b*u-a*v)+(s.v*u-s.u*v)*h
    // Un separador de una sola raya guarda sus dos bordes en la misma línea. En una esquina aguda no cuenta el vecino.
    if(w>(p<-.985?-.06:.02)&&w<alcance&&w<m)m=w
   }
   return m
  }
 }
}
