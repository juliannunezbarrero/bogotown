// Zona D de Salitre: sur de La Esperanza, entre la Avenida 68 y la Boyacá (menos los alrededores del
// Agustiniano). El Terminal está en salitreDTerminal.js. Los conjuntos conservan la huella catastral; la fachada,
// el color y la portería salen de fotos de calle (marzo de 2025).
import {firme,eje,desde,herramientas} from './distritoCAN.js'
import {terminal,galpones,dibujarTerminal,murosTerminal,retirada,texto} from './salitreDTerminal.js'
import {planta} from './salitreDPatio.js'
import {caras} from './salitreCalle.js'
import {tira,caraLisa,hayLisa,PLANOS,SOBRA,TOPE_LISA} from './salitreBPiezas.js'
const {hypot,max,min,round,floor,ceil,cos,sin,PI}=Math
const rango=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const crema='#d8cfb2',negro='#24272a',losa='#b9b6ac',perfil='#d9dbd6'
// ritmo: V ventana, S ventana chica, B balcón, A franja de otro color con ventanal, P ventana con antepecho de
// color, F aleta de color, · muro ciego. corto: lo que llevan los costados de menos de «hasta» metros.
const estilos={
 bahia:{muro:'#b88a63',acento:crema,ritmo:'VVAVV',corto:{hasta:9.5,muro:'#c4963f',ritmo:'SVS'},baranda:'#8c6a2f',tapa:'#a67f3a'},
 aticos:{muro:'#ab6248',acento:crema,ritmo:'VSBAV',baranda:negro},
 guacari:{muro:'#b86d49',acento:'#33619f',ritmo:'VVPSVBF',baranda:'#33619f',lleno:true,tapa:'#33619f'},
 mariaSalitre:{muro:'#b3674a',acento:'#8f9083',ritmo:'VBAV',baranda:'#b3674a',lleno:true},
 avatar:{muro:'#b7a68c',acento:'#a39278',ritmo:'VBVVB',baranda:'#8fa3a8',lleno:true,porticos:true},
 central:{muro:'#b96a48',acento:'#7f8679',ritmo:'VVAVBV',baranda:'#9b9d95',lleno:true},
 alcala:{muro:'#ab5f45',acento:'#8b8478',ritmo:'VSBV',baranda:negro},
 alcalaCasas:{muro:'#ab5f45',acento:'#3f5a49',ritmo:'VV',baranda:negro,tejado:'#4f6a58',pisos:3},
 club:{muro:'#b5694a',acento:'#8d908c',ritmo:'VBVAV',baranda:'#b5694a',lleno:true},
 altagracia:{muro:'#e2e3e1',acento:'#d2d5d5',ritmo:'VSVV',base:{pisos:2,muro:'#b96c4a'},tablilla:true,baranda:negro},
 alameira:{muro:'#cfcdbf',acento:'#c4c2b4',ritmo:'SAVBVA',corto:{hasta:9,muro:'#bd6a46',ritmo:'S'},baranda:'#bd6a46',lleno:true,base:{pisos:1,muro:'#bd6a46'}},
 monica:{muro:'#c48a69',acento:'#2a55ab',ritmo:'VVFBV',corto:{hasta:9,muro:'#dfe0dc',ritmo:'·S'},baranda:negro},
 labrador:{muro:'#c0704a',acento:'#8d7e6e',ritmo:'VBVA',baranda:'#4a4540'},
 adarves:{muro:'#ad6149',acento:'#a05840',ritmo:'VVSV',baranda:negro,cubierta:'#a8654d'},
 casasUno:{muro:'#b06146',acento:'#35568f',ritmo:'PV',baranda:'#35568f',tejado:'#a85c44',chimeneas:true},
 casasDos:{muro:'#b06146',acento:'#7a3230',ritmo:'PV',baranda:'#7a3230',tejado:'#a8563c',chimeneas:true},
 llerasA:{muro:'#ad634a',acento:'#8f4d3a',ritmo:'VSV',baranda:negro,marco:'#3b3f42'},
 llerasB:{muro:'#b56a4d',acento:'#7ea6d2',ritmo:'VPV',baranda:negro},
 llerasC:{muro:'#ad634a',acento:'#7b3530',ritmo:'VPSV',baranda:negro},
 llerasD:{muro:'#b97c58',acento:'#a56b4a',ritmo:'VVSV',corto:{hasta:9,muro:'#b97c58',ritmo:'·'},baranda:negro,porticos:true}
}
const conjuntos=[
 ['bahia',[...rango(2212247046,2212247051),2212247053,2212247054,2212247055,2212247056,2212247058,2212247060]],
 ['aticos',[2211763731,2212247042,2212247043,2212247044]],['guacari',[2212247045]],
 ['mariaSalitre',[2211759627,2211763717,2211763719]],['avatar',[2211759617,2211763716]],
 ['central',rango(2211763720,2211763723)],['alcala',[2211763714]],['alcalaCasas',[2211763713,2211763715]],
 ['club',[2211272206,2211763712,2211767808,2211767809]],['altagracia',rango(2211272193,2211272196)],['alameira',rango(2211272197,2211272205)],
 ['monica',rango(2211276288,2211276296)],['labrador',[2211268097]],['adarves',[2212251138,2212251139,2212251141]],
 ['casasUno',[2211763729,2211767813,2211767814,2211767815,2211767816,2212251136,2212251137]],
 ['casasDos',[...rango(2211763724,2211763728),2211767810,2211767811,2211767812]],
 ['llerasA',[...rango(2209748480,2209748481),2209748483,2209748485,2209748486,2209748487,2209744396]],
 ['llerasB',[2209748489,2209748490,2209748491,2209748492,2209752581,2209752582,2209752583,2209752584,2209752576,2210252293,...rango(2210256385,2210256387),2209748488]],
 ['llerasC',[2209752585,2209756679,2209256964,2209756680,2209756681]],
 ['llerasD',[2209752579,2209752580,2209756672,2209756673,2210260480]]
]
// Cuerpos bajos que Catastro trae con los pisos de su torre: portería, club y salón comunal (ortofoto).
const bajos=new Map([
 [2212247052,['bahia',2]],[2212247057,['bahia',1]],[2212247059,['bahia',2]],[2212247041,['porteriaAticos',2]],[2211763730,['aticos',2]],
 [2211763718,['bovedaAzul',1]],[2212247040,['mariaSalitre',1]],[2212251140,['glorietaAdarves',1]]
])
export const predios=new Map(conjuntos.flatMap(([e,ids])=>ids.map(id=>[id,e])))
export const predioDe=id=>predios.get(id)??bajos.get(id)?.[0]??(id===terminal?'terminal':galpones.has(id)?'galpon':undefined)
export function sustituye(id,sector,n){return id===terminal||galpones.has(id)||bajos.has(id)||n>0&&predios.has(id)}

const PISO=2.75
const lados=p=>firme(p).map((q,i,r)=>eje(q,r[(i+1)%r.length])).filter(e=>e.largo>.05)
// Las caras de un predio, en el orden en que se dibujan: con él se mide la cercanía a la calle (salitreCalle.js).
export const carasDe=(id,ring)=>predios.has(id)||estilos[bajos.get(id)?.[0]]?lados(ring).map(e=>[desde(e,e.largo),e.a]):undefined
const dentro=([x,z],q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
function vidrio(k,e,u,y,w,h,v,i){
 const q=[[u+w,y],[u,y],[u,y+h],[u+w,y+h]].map(([a,b])=>k.pt(desde(e,a,v),b))
 // A media distancia el vidrio suelto va oscuro y sin brillo: la cuadra se ahorra ese material.
 if(k.mate)return k.cara(q,'#3b474c')
 k.cara(q,'#5f7178','glass',[i,-1024,i+1,-1024,i+1,-1023,i,-1023])
}
function ventana(k,n,e,u,y,w,h,v,i,marco=perfil){
 if(n<2)return vidrio(k,e,u-w/2,y,w,h,v,i)
 // El marco sobra por debajo y hace de alféizar.
 k.paño(e,u-w/2-.06,y-.14,w+.12,h+.2,marco,v);vidrio(k,e,u-w/2,y,w,h,v+.015,i)
 if(w>1)k.paño(e,u-.025,y,.05,h,marco,v+.025)
}
const inicioFijo=(k,p)=>max(...p.map(q=>k.fijo(q,.12)))
// Balcón por caras: sólo las que se ven desde la calle, que queda a l metros del piso; la tapa, nunca. Lleno es una
// artesa; calado, una losa con barrotes, menos mientras más lejos.
function balcon(k,n,e,u,y,a,s,l){
 const x0=u-a/2,x1=u+a/2,F=.95,q=(x,v,h)=>k.pt(desde(e,x,v),h),alto=s.lleno?y+.9:y+.06
 const tinta=s.lleno?s.baranda:losa,b=y-.1
 if(n<2){k.paño(e,x0,s.lleno?b:y+.55,a,s.lleno?1:.4,s.baranda,F);return}
 k.paño(e,x0,b,a,alto-b,tinta,F)
 if(l<60)k.cara([q(x0,0,b),q(x0,F,b),q(x1,F,b),q(x1,0,b)],losa)
 if(l<(s.lleno?30:16)){k.cara([q(x0,F,b),q(x0,0,b),q(x0,0,alto),q(x0,F,alto)],tinta);k.cara([q(x1,0,b),q(x1,F,b),q(x1,F,alto),q(x1,0,alto)],tinta)}
 if(s.lleno)return
 k.paño(e,x0,y+.9,a,.06,s.baranda,F)
 const N=l<16?round(a/.42):l<24?4:l<40?2:0,w=l<16?.025:.035
 for(let i=0;i<=N&&N;i++)k.paño(e,x0+i*(a-w)/N,y+.06,w,.86,s.baranda,F)
 if(l<16){k.cara([q(x0,F,y+.9),q(x0,0,y+.9),q(x0,0,y+.96),q(x0,F,y+.96)],s.baranda);k.cara([q(x1,0,y+.9),q(x1,F,y+.9),q(x1,F,y+.96),q(x1,0,y+.96)],s.baranda)}
}
// Los colores van en texto; los marcos claros piden ventanas de perfil claro.
const claro=c=>parseInt(c.slice(3,5),16)>140
function* torre(k,n,p,pisos,s,id,lisas){
 const base=inicioFijo(k,p),pies=min(...p.map(q=>k.fijo(q,-.4))),H=base+pisos*PISO+(s.tejado?.1:.9)
 const fachadas=lados(p),marcoV=s.marco??perfil,[dm,dv,dl,,dx]=PLANOS
 let i=id%31
 for(const [orden,e] of fachadas.entries()){
  const L=e.largo,c=s.corto&&L<s.corto.hasta?s.corto:s,muro=c.muro,m=s.tablilla||muro==='#dfe0dc'?'solid':/^#(cf|c4c)/.test(muro)?'concretoFoto':'ladrilloFoto'
  const yb=s.base?base+s.base.pisos*PISO:pies,galeria=s.porticos&&L>7,desdePiso=galeria?1:0
  const vanos=max(1,round(L/(n===2?3.05:4))),w=L/vanos,R=c.ritmo
  // El ritmo se centra para que las caras queden simétricas.
  const tipo=j=>R[(((j-floor(vanos/2)+floor(R.length/2))%R.length)+R.length)%R.length]
  // Pasos de 8 m hasta la calle que ve la cara. Lo que no se ve de cerca y toda la distancia media van sin relieve.
  const calle=+(caras[id]?.[orden]??0),lisa=L>=2.1&&(!lisas||pisos<=TOPE_LISA)&&(n<2||calle>4)
  // Metros de los ojos de quien pasa por la calle al piso f: con ellos mengua el detalle.
  const lejos=f=>calle>4?99:hypot(calle*8+4,f*PISO)
  if(s.base&&!lisa)k.paño(e,0,pies,L,yb-pies,s.base.muro,0,'ladrilloFoto')
  if(!lisa)k.paño(e,0,yb,L,H-yb,muro,0,m)
  if(s.tablilla&&n===2&&calle<5&&L>1)for(let y=yb+.45;y<H-.2;y+=.9)k.paño(e,0,y,L,.03,'#bfc4c5',.012)
  if(n===2||L>4)k.paño(e,0,H-.16,L,.2,s.tapa??losa,.05)
  if(L<2.1){if(n===2&&L>1.1&&c.ritmo!=='·')for(let j=0;j<pisos;j++)ventana(k,lejos(j)<30?n:0,e,L/2,base+j*PISO+1.2,.6,.9,.03,i++,s.marco);yield;continue}
  if(galeria){
   // Primer piso libre: fondo en sombra y columnas.
   k.paño(e,0,pies,L,base+PISO-.25-pies,'#35312e',.015)
   if(n)for(let j=0,N=max(1,round(L/5));j<=N;j++)k.caja(e,min(L-.3,max(.3,j*L/N)),.18,pies,.55,base+PISO-.25-pies,.36,muro)
   k.caja(e,L/2,.16,base+PISO-.3,L,.34,.34,losa)
  }
  const aleta=(u,y0)=>{k.caja(e,u-w*.3,.22,y0,.34,H+.7-y0,.44,s.acento);k.caja(e,u+w*.3,.22,y0,.34,H+.2-y0,.44,s.acento)}
  if(lisa){
   const tramo=(y0,y1,color,mat)=>caraLisa(k.b,{P:(x,y,d=0)=>k.pt(desde(e,x,d),y),alto:(x,y)=>y,L,pisos,piso:PISO,claro:claro(marcoV),giro:true,escala:.7,urbano:lisas,cerca:n===2,vanos:Array.from({length:vanos},(_,j)=>{
    const t=tipo(j);return t==='·'||t==='F'?['·',color,mat]:t==='A'||t==='P'&&n<2?['V',s.acento,'solid']:[t==='S'||t==='B'?t:'V',color,mat]
   })},y0,y1,base)
   if(s.base)tramo(pies,yb,s.base.muro,'ladrilloFoto')
   tramo(yb,H,muro,m)
   for(let j=0;j<vanos;j++){
    const u=(j+.5)*w,t=tipo(j)
    if(t==='F')if(n<2)k.paño(e,u-w*.38,yb,.5,H-.3-yb,s.acento,.05);else aleta(u,yb)
    if(t==='B')for(let f=max(1,desdePiso);f<pisos;f++)balcon(k,1,e,u,base+f*PISO,min(2.6,w*.86),s)
   }
   yield;continue
  }
  const pa=(mat,c,x,y,w,h,d)=>k.paño(e,x,y,w,h,c,d,mat)
  // Los pisos del zócalo van ventana por ventana; de ahí hacia arriba, el muro entre pisos pasa por delante.
  const p0=max(desdePiso,s.base?.pisos??0),pisosAltos=Array.from({length:max(0,pisos-p0)},(_,f)=>base+(f+p0)*PISO)
  // Un vidrio por ventana, que deja ver el marco claro arriba y abajo. Con marco oscuro sólo hace falta cerca, donde se
  // alcanza a ver el cuarto; más arriba basta una tira con el tono de la columna.
  const columna=(x,ancho,ys,h)=>{
   if(!ys.length)return
   const cerca=ys.filter((_,f)=>lejos(f+p0)<(claro(marcoV)?50:17)).length,resto=ys.slice(cerca)
   pa('solid',marcoV,x-.06,ys[0]-.14,ancho+.12,ys.at(-1)+h+.2-ys[0],dm)
   for(let f=0;f<cerca;f++)vidrio(k,e,x,ys[f],ancho,h,dv,i++)
   if(resto.length)tira(pa,x,ancho,resto,h,'#'+(0x5c+i++%7).toString(16)+'7178')
   if(ancho>1)pa('solid',marcoV,x+ancho/2-.025,ys[0],.05,ys.at(-1)+h-ys[0],dl)
  }
  const entre=(mat,c,x,ancho,ys,h)=>{for(let f=1;f<ys.length;f++)pa(mat,c,x-SOBRA,ys[f-1]+h+.06,ancho+2*SOBRA,ys[f]-ys[f-1]-h-.2,dx)}
  const altas=pisosAltos.map(y=>y+1.02);let de=null,ha=0
  const corrido=()=>{if(de!==null)entre(m,muro,de,ha-de,altas,1.42);de=null}
  for(let j=0;j<vanos;j++){
   const u=(j+.5)*w,t=tipo(j),y0=yb>pies?yb:base+desdePiso*PISO
   if(t==='A'){corrido();k.paño(e,u-w*.48,y0,w*.96,H-.3-y0,s.acento,.01,'solid')}
   if(t==='F')aleta(u,y0)
   if(t==='·')continue
   const ancho=min(2.5,w*(t==='A'?.82:t==='S'?.3:.64)),x=u-ancho/2,a=min(2.6,w*.86),alto=t==='S'?1.3:1.02,h=t==='S'?.95:1.42
   for(let f=desdePiso;f<min(max(p0,t==='B'?1:0),pisos);f++){
    const y=base+f*PISO
    if(t==='P')k.paño(e,x-.1,y+.12,ancho+.2,.86,s.acento,.025)
    if(t==='B'&&f){ventana(k,n,e,u,y+.08,a-.3,2.15,.03,i++,s.marco);balcon(k,n,e,u,y,a,s,lejos(f))}
    else ventana(k,n,e,u,y+alto,ancho,h,.035,i++,s.marco)
   }
   if(t==='B'){
    // Puertas de balcón; la del primer piso es ventana.
    const f0=max(1,p0),ys=pisosAltos.slice(f0-p0).map(y=>y+.08)
    corrido();columna(u-a/2+.15,a-.3,ys,2.15);entre(m,muro,u-a/2+.09,a-.18,ys,2.15)
    for(let f=f0;f<pisos;f++)balcon(k,n,e,u,base+f*PISO,a,s,lejos(f))
   }else{
    const ys=pisosAltos.map(y=>y+alto)
    columna(x,ancho,ys,h)
    if(t==='S')entre(m,muro,x-.06,ancho+.12,ys,h)
    else if(t==='A')entre('solid',s.acento,x-.06,ancho+.12,ys,h)
    else{de??=x-.06;ha=x+ancho+.06}
    if(t==='P')for(const y of pisosAltos)pa('solid',s.acento,x-.1,y+.12,ancho+.2,.86,dx+.015)
   }
   if(j%3===2)yield
  }
  corrido()
  yield
 }
 k.piso(p,()=>H,s.cubierta??(s.tejado?'#8f5b49':'#9a968c'))
 if(s.tejado)yield* tejados(k,n,p,H,s)
 else if(pisos>5&&n){
  // Cuartos de máquinas, sólo donde caben dentro de la planta.
  const e=fachadas.reduce((a,b)=>b.largo>a.largo?b:a)
  for(const f of [.3,.7]){const q=desde(e,e.largo*f,-5);if([[-2,-2],[2,-2],[2,2],[-2,2]].every(([a,b])=>dentro([q[0]+a,q[1]+b],p)))k.caja(e,e.largo*f,-5,H,3.6,2.5,3.2,s.corto?.muro??s.muro,'ladrilloFoto')}
 }
 yield
}
// Casas en hilera: un caballete por casa, con el hastial a la calle, como se ve desde la 68B y la 22A.
function* tejados(k,n,p,H,s){
 const r=firme(p),e=r.map((q,i)=>eje(q,r[(i+1)%r.length])).reduce((a,b)=>b.largo>a.largo?b:a)
 const L=r.map(([x,z])=>[(x-e.a[0])*e.dx+(z-e.a[1])*e.dz,(x-e.a[0])*e.dz-(z-e.a[1])*e.dx])
 const U0=min(...L.map(q=>q[0])),U1=max(...L.map(q=>q[0])),V0=min(...L.map(q=>q[1])),V1=max(...L.map(q=>q[1]))
 const filas=max(1,round((V1-V0)/11)),fondo=(V1-V0)/filas,N=max(1,round((U1-U0)/6.6)),w=(U1-U0)/N
 for(let f=0;f<filas;f++)for(let j=0;j<N;j++){
  let u0=U0+j*w+.1,u1=u0+w-.2,v0=V0+f*fondo+.15,v1=v0+fondo-.3
  const vale=(u,v)=>dentro(desde(e,u,v),r)
  // El caballete se encoge hasta quedar dentro de la huella.
  for(let t=0;t<14&&!(vale(u0+.6,v1-.3)&&vale(u1-.6,v1-.3));t++)v1-=.6
  for(let t=0;t<14&&!(vale(u0+.6,v0+.3)&&vale(u1-.6,v0+.3));t++)v0+=.6
  if(v1-v0<3)continue
  const m=(u0+u1)/2,h=w*.42,q=(u,v,y)=>k.pt(desde(e,u,v),H+y)
  k.cara([q(u0,v1,0),q(u0,v0,0),q(m,v0,h),q(m,v1,h)],s.tejado);k.cara([q(u1,v0,0),q(u1,v1,0),q(m,v1,h),q(m,v0,h)],s.tejado)
  k.cara([q(u1,v1,0),q(u0,v1,0),q(m,v1,h)],s.muro,'ladrilloFoto',[0,0,w*.7,0,w*.35,h*.7]);k.cara([q(u0,v0,0),q(u1,v0,0),q(m,v0,h)],s.muro,'ladrilloFoto',[0,0,w*.7,0,w*.35,h*.7])
  if(n===2)for(const [v,g] of [[v1+.02,1],[v0-.02,-1]]){const t=[q(m+w*.22,v,.25),q(m-w*.22,v,.25),q(m,v,h*.72)];k.cara(g>0?t:t.reverse(),'#46525a','solid',[0,0,1,0,1,1])}
  if(s.chimeneas&&n&&j%2===0){const c=desde(e,u0+.5,(v0+v1)/2),a=H-.2;k.b.box('ladrilloFoto',s.muro,c[0],a+h/2+.8-k.fijo(c),c[1],.9,h+1.6,.7,Math.atan2(e.dz,e.dx))}
  if(j%4===3)yield
 }
 yield
}
// Cuerpos singulares.
function* bovedaAzul(k,n,p){
 // Piscina cubierta de Santa María: muros bajos y bóveda azul a lo largo.
 const r=firme(p),e=r.map((q,i)=>eje(q,r[(i+1)%r.length])).reduce((a,b)=>b.largo>a.largo?b:a),y=inicioFijo(k,p)
 for(const [i,q] of r.entries()){const s=eje(q,r[(i+1)%r.length]);k.paño(s,0,y-.6,s.largo,3.4,'#b3674a',0,'ladrilloFoto');if(n&&s.largo>6)for(let u=1;u<s.largo-2;u+=2.6)vidrio(k,s,u,y+.9,1.9,1.5,.03,i)}
 k.piso(p,()=>y+2.8,'#9a968c')
 const v=r.map(([x,z])=>(x-e.a[0])*e.dz-(z-e.a[1])*e.dx),V0=min(...v)+.4,V1=-.4,m=(V0+V1)/2,R=(V1-V0)/2,N=n===2?10:5,q=(u,j)=>k.pt(desde(e,u,m+R*cos(PI*j/N)),y+2.8+R*.5*sin(PI*j/N))
 for(let j=0;j<N;j++){k.cara([q(.4,j),q(.4,j+1),q(e.largo-.4,j+1),q(e.largo-.4,j)],j%2?'#2a4c9c':'#2f55ab')}
 for(const [u,s] of [[.4,1],[e.largo-.4,-1]])for(let j=1;j<N;j++){const t=[q(u,0),q(u,j+1),q(u,j)];if(j+1<=N)k.cara(s<0?t.reverse():t,'#c9d2da','solid',[0,0,1,0,1,1])}
 yield
}
function* glorietaAdarves(k,n,p){
 // Kiosco redondo del centro de Adarves con cubierta cónica de teja.
 const c=p.reduce(([a,b],[x,z])=>[a+x/p.length,b+z/p.length],[0,0]),R=max(...p.map(([x,z])=>hypot(x-c[0],z-c[1]))),y=k.fijo(c,.12),N=n===2?18:10
 for(let i=0;i<N;i++){
  const g=j=>[c[0]+R*cos(2*PI*j/N),c[1]+R*sin(2*PI*j/N)],e=eje(g(i),g(i+1))
  k.paño(e,0,y-.4,e.largo,3.3,'#ad6149',0,'ladrilloFoto');if(i%2)vidrio(k,e,.2,y+.9,e.largo-.4,1.4,.03,i)
  const h=j=>[c[0]+(R+.5)*cos(2*PI*j/N),c[1]+(R+.5)*sin(2*PI*j/N)]
  k.cara([k.pt(h(i+1),y+2.8),k.pt(h(i),y+2.8),k.pt(c,y+5.2)],i%2?'#a8654d':'#a05e47','solid',[0,0,1,0,1,1])
 }
 yield
}
// Marco de una portería: origen en el lindero, v>0 hacia la calle. Quien llega lee hacia −u.
const enCalle=(p,hacia)=>{const L=hypot(hacia[0]-p[0],hacia[1]-p[1]),s=[(hacia[0]-p[0])/L,(hacia[1]-p[1])/L];return {a:p,largo:1,dx:-s[1],dz:s[0]}}
function hastial(k,e,u,v,y,w,h,fondo,muro,teja){
 const q=(a,b,c)=>k.pt(desde(e,u+a,b),y+c)
 k.cara([q(w/2,v,0),q(-w/2,v,0),q(0,v,h)],muro,'solid',[0,0,1,0,1,1])
 k.cara([q(-w/2-.2,v+.25,-.1),q(-w/2-.2,v-fondo,-.1),q(0,v-fondo,h+.08),q(0,v+.25,h+.08)],teja);k.cara([q(w/2+.2,v-fondo,-.1),q(w/2+.2,v+.25,-.1),q(0,v+.25,h+.08),q(0,v-fondo,h+.08)],teja)
}
function* porteriaAticos(k,n,p){
 // Dos pisos sobre la Carrera 68A: zócalo de ladrillo, piso alto blanco y cubierta verde con frontón al centro.
 const r=firme(p),y=inicioFijo(k,p),lados=r.map((q,i)=>eje(q,r[(i+1)%r.length]))
 for(const s of lados){k.paño(s,0,y-.5,s.largo,3.5,'#ab6248',0,'ladrilloFoto');k.paño(s,0,y+3,s.largo,3,'#e7e5dd',0);k.paño(s,0,y+2.95,s.largo,.16,losa,.05)}
 k.piso(p,()=>y+6,'#5a7362')
 const e=enCalle([-4158.4,5548],[-4148,5545.8]),f=lados.filter(s=>s.dz*e.dz+s.dx*e.dx>.8).reduce((a,b)=>b.largo>a.largo?b:a),L=f.largo
 for(const u of [L*.18,L*.82]){ventana(k,n,f,u,y+3.9,min(2.6,L*.22),1.3,.04,3);ventana(k,n,f,u,y+.9,min(1.8,L*.2),1.3,.04,5)}
 hastial(k,f,L/2,.12,y+6,min(6,L*.5),1.9,5,'#e7e5dd','#4f6a58')
 vidrio(k,f,L/2-1.5,y,3,2.6,.05,7);if(n){ventana(k,n,f,L/2,y+4.2,2.8,1.3,.05,9);texto(k,f,L/2,.07,y+3.28,'ÁTICOS DEL SALITRE',min(4.2,L*.5),.32,.05,'#33302c')}
 yield
}
const porterias={
 // Santa María del Salitre, Carrera 68B: plazoleta en media luna, cubierta gris y pérgolas de ladrillo.
 '-17_21':[function* (k,n){
  const e=enCalle([-4337.8,5398],[-4350,5395.2]),y=k.fijo(e.a,.14),lad='#b3674a'
  for(let j=0;j<3;j++){const R=6.6-j*.9,q=[];for(let i=0;i<=12;i++){const g=PI*i/12;q.push(desde(e,R*cos(g),-6.8+R*sin(g)*.95))}k.piso(q,()=>y+.14*(j+1),j===2?'#c07a5f':'#b06a50','solid');for(let i=0;i<12;i++){const s=firme([q[i],q[i+1],desde(e,0,-6.8)]).map((a,m,r)=>eje(a,r[(m+1)%3])).find(s=>hypot(...[0,1].map(c=>desde(s,s.largo/2)[c]-desde(e,0,-6.8)[c]))>R*.8);if(s)k.paño(s,0,y-.2,s.largo,.2+.14*(j+1),'#9b5a44')}}
  k.caja(e,0,-8.4,y+.4,9,3.9,3,'#6d716c');k.caja(e,0,-7.9,y+4.3,10.4,1.3,4.4,'#8b8e84');k.caja(e,0,-6.7,y+.42,5.2,1.35,.5,lad,'ladrilloFoto')
  if(n)for(const u of [-3.4,-1.15,1.15,3.4])vidrio(k,e,u-1,y+1.8,2,2.2,-6.86,floor(u+9))
  for(const s of [-1,1]){k.caja(e,s*4.7,-6.4,y,.7,4.4,.7,'#8b8e84');k.caja(e,s*9.6,-7.4,y+2.7,9,.5,.6,lad,'ladrilloFoto');if(n)for(let j=0;j<4;j++)k.caja(e,s*(6+j*2.5),-7.4,y,.45,2.8,.45,lad,'ladrilloFoto')}
  yield
 },function* (k,n){
  // Avatar, Carrera 68B: alero de concreto sobre el acceso y el nombre en letras oscuras.
  const e=enCalle([-4362.5,5398],[-4351,5395.2]),y=k.fijo(e.a,.14)
  k.caja(e,0,-3.2,y+3.1,16,.45,4.2,losa)
  for(const u of [-7,-2.4,2.4,7])k.caja(e,u,-1.6,y,.5,3.1,.5,'#a39278')
  if(n)texto(k,e,-4.8,-1.05,y+2.3,'AVATAR',3.6,.55,.09,'#3a342d');k.caja(e,3.5,-1.2,y,6,.55,1.4,'#8f8676');k.caja(e,3.5,-1.2,y+.55,5.7,.5,1.1,'#5f7440');yield
 }],
 '-17_22':[function* (k,n){
  // Las Casas de Ciudad Salitre 2, Carrera 68B: dos frontones de marco blanco sobre el portón.
  const e=enCalle([-4386.4,5602.5],[-4398,5599.9]),y=k.fijo(e.a,.14)
  k.caja(e,0,-4.6,y+3,11.4,2.2,4,'#b06146','ladrilloFoto');for(const u of [-5.3,5.3])k.caja(e,u,-4.6,y,.8,3,4,'#b06146','ladrilloFoto');k.caja(e,3.7,-4.6,y,2.6,3,3.6,'#b06146','ladrilloFoto')
  for(const u of [-2.85,2.85]){hastial(k,e,u,-2.5,y+5.2,5.5,2.5,4.2,'#46525a','#dcdad2');if(n)k.caja(e,u,-2.42,y+5.1,5.6,.2,.2,'#dcdad2')}
  if(n)for(const u of [-3,0])vidrio(k,e,u-1.1,y+3.6,2.2,1.1,-2.56,3)
  if(n)vidrio(k,e,2.9,y+1,1.6,1.2,-2.75,4);yield
 }],
 '-17_23':[function* (k,n){
  // Salitre Club Residencial, Carrera 68B: arco de ladrillo al final de una escalinata, materas y letrero.
  const e=enCalle([-4413.8,5621],[-4402,5618.2]),y=k.fijo(e.a,.14),lad='#b5694a',m='ladrilloFoto'
  for(let j=0;j<6;j++)k.caja(e,0,-1-j*.42,y,10.5,.16*(j+1),.44,'#a65b41')
  k.caja(e,0,-6.2,y,10.5,.98,5.4,'#b77258')
  const f=desde(e,0,-6);for(const s of [-1,1]){k.caja(e,s*4.6,-6.2,y,2.2,5.1,4,lad,m);k.caja(e,s*9.6,-6.8,y,7.8,3.9,2.4,lad,m);if(n)for(const u of [7.6,11])ventana(k,n,e,s*u,y+1.7,1.5,1.4,-5.55,2)}
  // El arco rebajado entre los dos machones.
  const N=n===2?10:5,g=j=>{const t=PI*j/N;return [3.5*cos(t),3.55+1.15*sin(t)]}
  for(let j=0;j<N;j++){const [a,b]=[g(j),g(j+1)],q=([u,h],v)=>k.pt(desde(e,u,v),y+h);k.cara([q(a,-4.2),q(b,-4.2),q([b[0],5.1],-4.2),q([a[0],5.1],-4.2)],lad,m,[a[0]*.7,a[1]*.7,b[0]*.7,b[1]*.7,b[0]*.7,3.6,a[0]*.7,3.6]);k.cara([q(a,-4.2),q(a,-8.2),q(b,-8.2),q(b,-4.2)],'#cfc9bd')}
  k.caja(e,0,-6.2,y+5.1,11.8,.3,4.4,losa);for(let u=-3;u<3;u+=1.5)vidrio(k,e,u,y+.98,1.45,2.6,-7.6,floor(u+5))
  for(const s of [-1,1]){k.caja(e,s*9.2,-1.6,y,7.4,.85,1.8,lad,m);k.caja(e,s*9.2,-1.6,y+.85,7,.4,1.4,s<0?'#c07a35':'#71823e');k.caja(e,s*9.2,-3.6,y,7.4,1.5,1.8,lad,m);k.caja(e,s*9.2,-3.6,y+1.5,7,.45,1.4,'#5f7a3b')}
  k.caja(e,7.2,-1,y+.9,3.6,1.35,.14,'#22262a')
  if(n){texto(k,e,7.2,-.91,y+1.75,'SALITRE',2.8,.36,.07,'#eceae2');texto(k,e,7.2,-.91,y+1.28,'CLUB',1.7,.34,.07,'#eceae2');texto(k,e,7.2,-.91,y+1,'RESIDENCIAL',2.4,.16,.035,'#eceae2')}
  yield
 }],
 '-18_22':[function* (k,n){
  // Altagracia, Carrera 68C: muro bajo con el nombre junto a la entrada de carros.
  const e=enCalle([-4497.6,5503.6],[-4486,5501.2]),y=k.fijo(e.a,.14)
  k.caja(e,-3.4,-1,y,6.6,1,.5,'#b96c4a','ladrilloFoto');k.caja(e,-3.4,-1.9,y,6.4,1.25,1,'#7f8d3e');if(n)texto(k,e,-3.4,-.73,y+.32,'ALTAGRACIA',4.6,.42,.075,'#2f2a27')
  k.caja(e,-14,-3.6,y+3.1,11,.35,4.2,'#6a5546');for(const u of [-19,-14,-9])k.caja(e,u,-1.8,y,.16,3.1,.16,negro);yield
 },function* (k,n){
  // Alameira, Carrera 68C: pérgola oscura, portón y paneles de tabla horizontal.
  const e=enCalle([-4515.6,5575],[-4504,5571.9]),y=k.fijo(e.a,.14),madera='#6b4433'
  k.caja(e,0,-1.6,y+2.75,13,.28,2.6,'#54504b');for(const u of [-6.2,-2.6,2.6,6.2])k.caja(e,u,-.5,y,.4,2.75,.4,'#8e8f8a')
  for(const [u,w] of [[-4.4,3.2],[4.4,3.2],[0,4.4]])if(n===2)for(let h=.15;h<2.4;h+=.24)k.caja(e,u,u?-.7:-1.3,y+h,w,.15,.05,madera);else k.caja(e,u,u?-.7:-1.3,y+.15,w,2.2,.05,madera)
  k.caja(e,-8.6,-1.2,y,3.4,.8,.7,'#bd6a46','ladrilloFoto');yield
 }],
 '-18_23':[function* (k,n){
  // Santa Mónica Club House, Calle 22B con 68C: cubierta blanca en arco y muro azul curvo.
  const e=enCalle([-4545,5648.8],[-4542.4,5637]),y=k.fijo(e.a,.14),N=n===2?10:5,q=(j,v,d=0)=>{const t=PI*j/N;return k.pt(desde(e,3.2*cos(t),v),y+2.6+d+.85*sin(t))}
  for(let j=0;j<N;j++){k.cara([q(j,-.4,.12),q(j+1,-.4,.12),q(j+1,-5,.12),q(j,-5,.12)].reverse(),'#eceeee');k.cara([q(j,-.4),q(j+1,-.4),q(j+1,-5),q(j,-5)],'#d3d8da');k.cara([q(j,-.4),q(j,-.4,.12),q(j+1,-.4,.12),q(j+1,-.4)].reverse(),'#2a55ab')}
  for(const u of [-3.1,3.1])for(const v of [-.6,-4.8])k.caja(e,u,v,y,.14,2.65,.14,'#e6e8e8')
  for(let j=0;j<6;j++){const a=desde(e,3.8+j*.75,-.9-.05*j*j),b=desde(e,3.8+(j+1)*.75,-.9-.05*(j+1)**2),s=eje(a,b);k.caja(s,s.largo/2,0,y,s.largo+.05,1.5,.25,'#2a55ab')}
  k.caja(e,-5.6,-3.4,y,2.6,2.7,3,'#dfe0dc');if(n)vidrio(k,e,-6.6,y+1,2,1.2,-1.88,3);yield
 }],
 '-16_22':[function* (k,n){
  // Puerto Bahía, Calle 23: caseta ocre de dos cuerpos a la izquierda de la rampa.
  const e=enCalle([-4055.5,5582.6],[-4052,5593.5]),y=k.fijo(e.a,.14)
  k.caja(e,7.4,-3.4,y,5,5.4,4.6,'#c4963f');k.caja(e,7.4,-3.4,y+2.6,5.2,.4,4.8,'#7c5a2c');k.caja(e,7.4,-3.4,y+5.2,5.3,.35,4.9,'#7c5a2c');k.caja(e,3.4,-3.4,y+2.7,4,.3,4,'#a67f3a')
  if(n)for(const h of [.95,3.4])vidrio(k,e,6,y+h,2.8,1.3,-1.07,h>2?2:5);yield
 }],
 '-16_23':[function* (k,n){
  // Las Casas de Ciudad Salitre 1: muro de ladrillo con el nombre en la esquina de la 68A con 23.
  const e=enCalle([-4176.2,5629],[-4166,5626.8]),y=k.fijo(e.a,.14)
  k.caja(e,0,-.7,y,6.4,1.9,.45,'#b06146','ladrilloFoto');k.caja(e,0,-.7,y+1.9,6.6,.12,.55,losa)
  if(n){texto(k,e,0,-.46,y+1.15,'Las Casas de Ciudad',5.2,.46,.06,'#3b332c');texto(k,e,0,-.46,y+.55,'Salitre',1.9,.46,.06,'#3b332c')}
  yield
 }]
}
const celdas=new Set(('-19_22 -20_20 -20_21 -20_22 -20_23 -19_23 -21_19 -21_20 -21_21 -21_22 -22_22 -16_22 -16_23 -17_21 -17_22 -17_23 -18_21 -18_22 -18_23').split(' '))
export const celdasSalitreD=[...celdas]
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdas.has(t.id))return
 const lisas=hayLisa(b,n,mats,true),k=herramientas(b,altura,T),mapa=new Map(d[1].map(([id,,,p])=>[id,p]))
 k.mate=n<2
 yield* dibujarTerminal(b,k,t,n,mapa,altura,T,mats,planta)
 for(const [id,pisos,,p] of d[1]){
  const bajo=bajos.get(id)
  if(bajo){
   const f={porteriaAticos,bovedaAzul,glorietaAdarves}[bajo[0]]
   if(f)yield* f(k,n,p);else yield* torre(k,n,p,bajo[1],{...estilos[bajo[0]],corto:undefined,ritmo:'V',base:undefined},id,lisas)
  }else if(n&&predios.has(id)){const s=estilos[predios.get(id)];yield* torre(k,n,p,s.pisos??pisos,s,id,lisas)}
 }
 if(n)for(const f of porterias[t.id]??[])yield* f(k,n)
}
// Bajo la galería de los módulos 4 y 5 se camina: el choque es el muro y no la cenefa.
export const huellasCentro=(id,ring)=>id===terminal?[retirada(ring)]:undefined
export function murosInstitucionales(id,rect){murosTerminal(id,rect)}
export {parqueaderos} from './salitreDBuses.js'
// El patio es asfalto: sin andén de losa ni árboles de relleno donde van los buses.
export function arboladoOnce(id,d){
 const p=planta.patio
 if(!p||!celdas.has(id))return
 // Árboles de relleno sobre el asfalto que la ortofoto no trae.
 d[3]=d[3].filter(([x,z])=>!planta.sinArbol.some(([u,v])=>hypot(x-u,z-v)<.3))
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||p.some(q=>dentro([x,z],q))
 d[0].asfalto=(x,z)=>dentro([x,z],planta.interior)||p.some(q=>dentro([x,z],q))
 // Las vías internas van a ras del asfalto, sin sardinel (los bordes aún vienen en decímetros).
 // Un borde largo se corta donde entra al patio: así la boca de la bahía de taxis queda abierta.
 const fuera=(x,z)=>!p.some(q=>dentro([x/10,z/10],q))
 d[4]=d[4].flatMap(r=>{
  const t=[];let actual=null,cortes=0
  for(let i=1;i<r.length;i++){
   const [a,c]=r[i-1],u=r[i][0]-a,v=r[i][1]-c,L=hypot(u,v)||1,n=max(1,ceil(L/5)),en=k=>k===0?r[i-1]:k===n?r[i]:[round(a+u*k/n),round(c+v*k/n)]
   for(let k=0;k<n;k++){
    // Ni el borde ni el medio de su andén, que va a la izquierda, a 1,4 m.
    const x=a+u*(k+.5)/n,z=c+v*(k+.5)/n
    if(!fuera(x,z)||!fuera(x-14*v/L,z+14*u/L)){cortes++;if(actual&&k)actual.push(en(k));actual=null;continue}
    if(!actual)t.push(actual=[en(k)])
    if(k===n-1)actual.push(r[i])
   }
  }
  return cortes?t.filter(q=>q.length>1):[r]
 })
}
