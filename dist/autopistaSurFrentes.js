// Frentes de la Autopista Sur que se reconocen desde la calzada, de la 30 a Soacha. Cada predio toma aquí su material, su ritmo de
// ventanas y sus piezas propias. El detalle va sólo de cerca y en las caras que miran a la avenida; las demás, y todo a media
// distancia, son una cara con las ventanas del sombreador (material `urbano`).
import {alEje} from './autopistaSurDatos.js'
import {borde,desde,entre,horario,recta} from './nacional.js'
import {soacha} from './autopistaSurPisos.js'
import {arco,cinta,disco,frase,gasolinera,mover,nave,palabra,placa,ponerEnMuro,totem} from './almacenesMarcas.js'
const {abs,atan2,ceil,floor,hypot,max,min,round}=Math
const LAD='ladrilloFoto',LISO='solid',vidrio='#55646c'
// Familias de edificio. grupos: [crujías, color de cerca, material, ciega] que se repiten; f color de la cara lisa; h alto de piso;
// paso entre ventanas; v ventana [ancho, alto, antepecho]; marco del parteluz; t techo; base de locales en el primer piso.
const familias={
 mayor:{grupos:[[3,'#b08d5e'],[2,'#3c4147'],[3,'#b08d5e']],f:'#a88859',h:2.6,paso:3,v:[1.7,1.35,.9],marco:'#e2ddd0',t:'#8d8779'},
 arboleda:{grupos:[[1,'#c0694d',LAD]],f:'#b0593c',h:2.7,paso:3.3,v:[1.7,1.3,.95],marco:'#dcd8cd',t:'#8b8378'},
 portal:{grupos:[[3,'#77766a'],[2,'#bb6242',LAD]],f:'#86796a',h:2.6,paso:2.9,v:[1.35,1.35,.85],marco:'#d8d8d2',t:'#8e8b82'},
 madelena:{grupos:[[2,'#c9c0a4'],[1,'#acento']],f:'#bfb79d',h:2.6,paso:3,v:[1.6,1.2,.95],marco:'#e6e3d8',t:'#a5a197'},
 ankara:{grupos:[[2,'#b9826a'],[1,'#d2c3a8'],[2,'#a86c55']],f:'#b27d66',h:2.55,paso:3,v:[1.4,1.25,.95],marco:'#8a857b',t:'#9c978c'},
 balmoral:{grupos:[[2,'#4a4a4f',LISO,1],[3,'#b3a48a'],[1,'#d3c8b0']],f:'#8f8678',h:2.5,paso:3,v:[1.5,1.2,.9],marco:'#d8d2c4',t:'#8c8880'},
 central:{grupos:[[2,'#c4a680'],[1,'#8d7a68'],[2,'#cdb491']],f:'#bda07c',h:2.5,paso:3,v:[1.5,1.2,.95],marco:'#e4dccb',t:'#7f8a86'},
 torres:{grupos:[[3,'#b9b1a0'],[1,'#7f7a70']],f:'#a9a292',h:2.55,paso:3,v:[1.4,1.2,.95],marco:'#ddd8cb',t:'#a3a097'},
 bosques:{grupos:[[2,'#bd6a4a',LAD],[1,'#8f9298']],f:'#a9654a',h:2.55,paso:3,v:[1.4,1.15,.95],marco:'#dcd7ca',t:'#9b968c'},
 estacion:{grupos:[[1,'#bb6e50',LAD]],f:'#ab6046',h:2.65,paso:3.2,v:[1.8,1.35,.9],marco:'#cfd6d2',t:'#a5604a',base:1},
 gris:{grupos:[[1,'#b9b8b0']],f:'#a8a79f',h:2.8,paso:3,v:[2,1.35,.9],marco:'#6c7275',t:'#97948b',base:1},
 torreBlanca:{grupos:[[1,'#d2d2cc']],f:'#bcbcb5',h:3.1,paso:5,v:[4.2,1.7,.8],marco:'#4a4f53',t:'#9a978f',base:1},
 clinica:{grupos:[[1,'#dfe0dc']],f:'#d0d1cc',h:3,paso:3.4,v:[3.2,1.5,.9],marco:'#8d9294',t:'#c3c2bb',base:1},
 oficinas:{grupos:[[1,'#dedfdb']],f:'#cfd0cb',h:3.4,paso:5.2,v:[4.4,1.5,1],marco:'#7b8184',t:'#c8c7c0'},
 planta:{grupos:[[1,'#d9d9d2']],f:'#c6c6bf',h:3.6,paso:4,v:[3.4,1.5,1.1],marco:'#6f7678',t:'#b9b6ab'},
 matadero:{grupos:[[1,'#d3cfc0']],f:'#c4c0b1',h:3.6,paso:3.8,v:[1.7,1,1.6],marco:'#8d8a80',t:'#a5a195'},
 fabrica:{grupos:[[1,'#b0674b',LAD]],f:'#9c5a42',h:3.8,paso:4.4,v:[3.4,1.3,1.4],marco:'#7a7f80',t:'#8d8a82'},
 obra:{grupos:[[1,'#aba99f']],f:'#9b998f',h:2.6,paso:2.7,v:[1.6,1.9,.12],hueco:'#3b3d3f',t:'#a9a79d',crudo:1}
}
const acentos=['#3f8a6c','#3d62a5','#a5463b','#c08a35','#4b8b93']
// predio → [familia, pisos, opciones]. Las bodegas llevan h, color, techo y el nombre de su dibujo de frente.
const B=(h,c,t,op={})=>['bodega',1,{h,c,t,...op}],P=(ids,...f)=>Object.fromEntries(ids.map(id=>[id,f]))
export const frentes={
 // De la 30 a la 68
 2214184473:['mayor',16],2214184472:['arboleda',5],
 2212828867:['fabrica',2],2212828868:['fabrica',2],2212828869:['cade',2],2212832947:['oficinas',2,{frente:'fondo'}],
 2212357855:B(8.6,'#b4bd4c','#3a62a0',{frente:'imperio'}),2212357829:['torreBlanca',4],2212357828:['cristal',4,{c:'#33393c',aviso:'#d8b52e'}],2212357853:['cristal',3,{c:'#3a3936',aviso:'#d98a2b'}],
 // Venecia a la Boyacá
 2211382846:['clinica',4],2211382847:['clinica',4],2210879036:['planta',2,{frente:'team'}],2210879037:B(7,'#d5d6cf','#b9b6ab'),2210879039:B(6.4,'#dfe2e2','#7fa0b8',{frente:'esquina'}),
 // De la Boyacá a Guadalupe
 2210379274:B(9.5,'#c3c4be','#85837b',{frente:'nave'}),2210379278:B(8.2,'#d9dbd9','#8d8b83',{frente:'chevrolet'}),2210379268:B(8,'#b1614a','#86847c',{frente:'nave',m:LAD}),2210379265:B(8,'#c6c5bd','#8f949a',{frente:'nave'}),
 2209871405:B(11,'#b4a999','#8f8d86',{frente:'dientes'}),2209875470:B(10,'#a9533f','#dcdbd3',{frente:'ladrillo',m:LAD}),2209875458:B(8.5,'#bdb9ab','#8f8d85',{frente:'nave'}),
 2209875460:['bomba',1],2209875462:['bomba',1],
 2209379854:['matadero',3],2209379850:B(7.5,'#dcd9cd','#dedcd2',{frente:'nave'}),2209379847:B(7.5,'#dcd9cd','#dedcd2',{frente:'nave'}),2209379841:B(6,'#d8d4c6','#a9473a',{frente:'nave'}),
 ...P([2209375819,2209375794,2209375795,2209375751,2209375752],'gris',3,{toldo:1}),2209375820:['gris',4,{toldo:1,ladrillo:1}],...P([2209375769,2209375770,2209375771],'gris',4,{toldo:1,ladrillo:1}),
 // Madelena
 ...P([2208888337,2208888338,2208888339,2208888340,2208888341,2208888342],'portal',5),
 2208400905:['bomba',1,{tienda:1}],2208400906:B(9,'#6f7673','#8c4a3d',{frente:'cda'}),2208400911:B(9,'#a5a49c','#62605b',{frente:'nave'}),2208400913:B(9,'#aa8f7f','#5f5d59',{frente:'nave'}),
 ...P([2208888323,2208400896,2208400897,2208400900,2208400901,2208400902,2208400903,2208400904,2208405031,2208405119,2208405120,2208405121,2208405122],'madelena',5),
 2207942369:B(9,'#e2e3e0','#eeeeea',{frente:'renault'}),2207942370:B(8,'#d9dad6','#dddcd5',{frente:'nave'}),
 ...P([2207946252,2207946253,2207946254,2207946255],'ankara',20),2207946242:B(8,'#a8583f','#8a6552',{frente:'zinc',m:LAD}),2207946243:B(9,'#a8583f','#7d7a72',{frente:'zinc',m:LAD}),
 // De la Boyacá al Portal
 ...P([2207499790,2207499791,2207499792],'balmoral',25),2207065601:B(9,'#a5553c','#7b7a74',{frente:'ladrillo',m:LAD}),2207065600:B(7,'#9c5843','#6f6e69',{m:LAD}),
 2206643717:['obra',9,{red:1}],2999370001:['obra',11],
 ...P([2206225934,2206225928,2206225929,2206225930,2206225935,2206225940],'bosques',6),
 2206225920:B(5.6,'#2a2b2c','#6f706c',{frente:'vitrinas'}),2206225921:B(5.6,'#2a2b2c','#6f706c',{frente:'sculptor'}),2206225922:B(5.6,'#2a2b2c','#6f706c'),2206225927:B(3.6,'#2f62b8','#8a8f94',{frente:'listones'}),
 ...P([2206225923,2206225924,2206225925,2206230016,2206230017,2999370003],'torres',18),
 // La Estancia y la Terminal
 ...P([2205808128,2205812227,2205812228,2205812229,2205812230],'central',24),2205812226:['oficinas',2,{frente:'compensar'}],2205423155:B(9,'#dadbd6','#82817b',{frente:'nave'}),
 2205423151:B(8,'#cfcfc8','#8b8982',{frente:'nave'}),2205423114:B(7.5,'#c9c8c0','#8b8982',{frente:'nave'}),2205423113:B(7,'#df7a2d','#3f69a8',{frente:'estancia'}),2205423112:B(7,'#cfd2cf','#3f7a63'),
 2205423231:['bomba',1,{c:'#e07a2c',franja:'#2a4f96'}],2205423232:['bomba',1,{c:'#e07a2c',franja:'#2a4f96'}],2205074948:['terminal',2],
 2205074947:B(9,'#cfcfc9','#d8d6cc',{frente:'nave'}),2205074945:B(9,'#c9c8c0','#8f8d86',{frente:'nave'}),2205074944:B(9,'#c4c2b8','#807e78',{frente:'nave'}),
 // Bosa La Estación y el límite
 2204735077:['estacion',7],2204739075:B(8.5,'#a4583f','#8a8880',{frente:'ladrillo',m:LAD}),2204739094:B(7,'#c9ccd0','#2f55a8',{frente:'nave'}),2204739117:['ferrea',1],
 2999370021:['gris',3,{toldo:1}],2999370023:['gris',2,{toldo:1}],2999370024:['gris',3,{ladrillo:1,toldo:1}],
 2999370011:B(9,'#a8604a','#74726c',{frente:'nave',m:LAD}),2999370012:B(8,'#b9b6ab','#8f8d86',{frente:'nave'}),2999370013:B(8,'#b0aca0','#84827b',{frente:'nave'}),2999370014:B(6,'#b2654c','#34509a',{frente:'nave',m:LAD}),2999370015:B(5.5,'#d2d2cc','#e2e2dc',{frente:'nave'}),2999370016:B(7,'#cfd2cf','#d6d5cc',{frente:'nave'})
}
// Relleno de Soacha: casas de dos y tres pisos, y bodegas lisas al sur.
for(const [id,p] of soacha)frentes[id]=p===1?B(7,['#c3c0b5','#a8604a','#b9b6ab'][id%3],['#84827b','#74726c','#8f8d86','#4f6fa3'][id%4]):['gris',p,{ladrillo:id%2}]
export const sustituye=id=>id in frentes
// La marquesina de una bomba choca en sus columnas, no en su huella.
export const abiertos=new Set(Object.keys(frentes).filter(k=>frentes[k][0]==='bomba').map(Number))
const punta=e=>entre(e.a,e.q,.5),alFrente=e=>{const [x,z]=punta(e),[d,q]=alEje(x,z);return d<78&&((q[0]-x)*e.uz-(q[1]-z)*e.ux)/d>.35}
const mayor=l=>l.reduce((a,b)=>!a||b.largo>a.largo?b:a,null),lados=r=>r.map((a,i)=>borde(a,r[(i+1)%r.length])).filter(e=>e.largo>.05)

// Cara con las ventanas del sombreador. U lleva el tipo de cara (1 costado con ventanas, 2 medianera ciega) y V los pisos, con la marca
// de fachada nueva: el color decide si es ladrillo o pañete. Como sólo caben quince pisos, una torre va por tramos; los de arriba
// empiezan en el segundo piso, para no repetir el zócalo.
function lisa(k,e,c,y0,h,pisos,ciega=false){
 const m=max(1,round(e.largo/3)),a=1024+256*(ciega||e.largo<2.4?2:1)+128,A=desde(e,0),Q=desde(e,e.largo)
 for(let p=0;p<pisos;){
  const r=p?1:0,n=min(14-r,pisos-p),fin=p+n===pisos,s=fin?.4:0,t=((fin?r+n:15)+16)*512+4*16+.25+r,l=y0+p*h,u=l+n*h+s,T=t+n+s/h
  k.b.face('urbano',[k.punto(Q,l),k.punto(A,l),k.punto(A,u),k.punto(Q,u)],c,[a,t,a+m,t,a+m,T,a,T]);p+=n
 }
}
// Fachada en trama: por crujía, una tira de vidrio de abajo arriba; por piso, una franja del color del muro que deja la ventana.
function* trama(k,e,F,y0,pie,pisos,acento){
 const L=e.largo,H=pisos*F.h+.4,[W,A,S]=F.v,m=max(1,floor((L-.4)/F.paso)),s0=(L-m*F.paso)/2,serie=F.grupos.flatMap(g=>Array(g[0]).fill(g)),desdeP=F.base&&L>4?1:0
 let i=0;while(i<m){
  const g=serie[i%serie.length];let j=i;while(j<m&&serie[j%serie.length]===g&&j-i<g[0])j++
  const a=i?s0+i*F.paso:0,b=j<m?s0+j*F.paso:L,c=g[1]==='#acento'?acento:g[1],M=g[2]??LISO
  k.paño(e,a,b,pie,y0+H-pie,c,M)
  if(!g[3]&&L>1.6){
   const w=min(W,F.paso-.25,L-.5)
   for(let n=i;n<j;n++){const o=s0+(n+.5)*F.paso;k.paño(e,o-w/2,o+w/2,y0+desdeP*F.h+S,(pisos-1-desdeP)*F.h+A,F.hueco??vidrio,F.hueco?'solid':'glass',.03);if(!F.crudo)k.paño(e,o-.035,o+.035,y0+desdeP*F.h+S,(pisos-1-desdeP)*F.h+A,F.marco,'solid',.04)}
   for(let p=desdeP;p<pisos-1;p++)k.paño(e,a+.02,b-.02,y0+p*F.h+S+A,F.h-A,c,M,.05)
  }
  i=j;yield
 }
 k.paño(e,0,L,y0+H-.2,.2,F.t,'solid',.09)
}
function* locales(k,e,y,h,semilla,toldo){
 const L=e.largo,m=max(1,round(L/4)),w=L/m
 for(let i=0;i<m;i++){const z=(i*5+semilla)%7,a=i*w+.25,b=(i+1)*w-.25
  k.paño(e,a,b,y+.05,h-.75,['#8c2f2c','#9aa0a2','#a63a33','#4f5b61','#8f9496','#b04a3a','#6f7a7f'][z],'solid',.06)
  k.paño(e,a,b,y+h-.65,.55,['#d8d5cb','#c43a32','#e0b030','#2f5a9c','#c43a32','#3f7d55','#d8d5cb'][z],'solid',.12)
  if(toldo&&z%2===0){const A=desde(e,a,.12),C=desde(e,b,.12),D=desde(e,b,1.7),G=desde(e,a,1.7),t=y+h-.7;k.b.face('solid',[k.punto(C,t),k.punto(A,t),k.punto(G,t-.55),k.punto(D,t-.55)].reverse(),'#b8322e');k.b.face('solid',[k.punto(C,t),k.punto(A,t),k.punto(G,t-.55),k.punto(D,t-.55)],'#8f2826')}
 }
 yield
}
function* bloque(k,r,y0,pie,nombre,pisos,op,id){
 const F=familias[nombre],q=horario(r),H=pisos*F.h+.4,acento=acentos[id%acentos.length],G=op.ladrillo?{...F,grupos:[[1,'#b0664c',LAD]],f:'#a35c45'}:F
 for(const e of lados(q)){
  if(k.n===2&&(F.crudo||alFrente(e))&&e.largo>1.2){
   yield* trama(k,e,G,y0,pie,pisos,acento)
   if(F.base&&e.largo>4)yield* locales(k,e,y0,F.h,id%7,op.toldo)
  }else{lisa(k,e,G.f,y0,F.h,pisos,F.base&&nombre!=='estacion');if(k.n&&pie<y0-(k.n===2?.05:.7))k.paño(e,0,e.largo,pie,y0-pie,'#7c776d');yield}
 }
 k.piso(q,F.t,()=>y0+H)
 // Cuarto de máquinas de las torres.
 if(k.n&&pisos>12){const l=mayor(lados(q)),d=min(5,H*.2);k.prisma(recta(l,l.largo*.5,-6,7,d),y0+H,2.8,F.f,F.t)}
 const e=mayor(lados(q).filter(alFrente));if(k.n===2&&e&&op.frente)yield* dibujos[op.frente](k,e,y0,H,e.largo)
 // Malla azul de los últimos pisos en obra, varillas y torre grúa.
 if(op.red){for(const f of lados(q))k.paño(f,0,f.largo,y0+H-F.h*1.6,F.h*1.2,'#4468a0','solid',.12);const l=mayor(lados(q));yield* grua(k,desde(l,l.largo*.7,-9),y0,H+16)}
}
function* grua(k,p,y,h){
 const c='#d0792e',g=1
 for(const [a,b] of [[-g,-g],[g,-g],[g,g],[-g,g]]){const q=[p[0]+a,p[1]+b];k.rod(q,q,y,y+h,.12,c)}
 if(k.n===2)for(let s=0;s<h-3;s+=3)for(const [a,b,d,e] of [[-g,-g,g,-g],[g,g,-g,g]])k.rod([p[0]+a,p[1]+b],[p[0]+d,p[1]+e],y+s,y+s+3,.06,c)
 yield
 const u=[.8,.6],A=[p[0]-u[0]*11,p[1]-u[1]*11],C=[p[0]+u[0]*34,p[1]+u[1]*34];k.rod(A,C,y+h,y+h,.3,c);k.rod(A,C,y+h+1.4,y+h+1.4,.14,c);k.rod(p,p,y+h,y+h+6,.2,c);k.rod(p,C,y+h+6,y+h+1.4,.05,'#3a3d40');k.rod(p,A,y+h+6,y+h+1.4,.05,'#3a3d40')
 k.prisma(recta(borde(A,C),1.5,0,3,1.6),y+h-1.6,1.7,'#8d9092')
}

// ---------- Logos y avisos, en trazos ----------
const letras=(t,c,w=.62,g=.17)=>palabra(t,c,{w,h:1,g})
// Piezas puestas una detrás de otra, de izquierda a derecha y centradas.
const seguidas=(l,aire)=>{let x=0;const o=l.flatMap(q=>{const X=q.flatMap(([,p])=>p.map(v=>v[0])),a=min(...X),r=mover(q,x-a,0);x+=max(...X)-a+aire;return r});return mover(o,-(x-aire)/2,0)}
const zeta=(c,g=.16)=>cinta([[0,1-g/2],[.6,1-g/2],[0,g/2],[.6,g/2]],g).map(p=>[c,p])
const corbatin=c=>[[c,[[-1.5,.2],[1.3,.2],[1.5,.62],[-1.3,.62]]],[c,[[-.62,0],[.5,0],[.62,.82],[-.5,.82]]]]
const rombo=c=>cinta([[0,0],[.42,.62],[0,1.24],[-.42,.62]],.13,true).map(p=>[c,p])
// La T de la Terminal: brazo en dos planos y pie, en azul con una arista clara.
const te=c=>[[c,[[-.95,1.55],[.95,1.55],[.78,1.9],[-.95,1.9]]],[c,[[-.18,0],[.16,0],[.3,1.6],[-.1,1.6]]],['#7fa6c8',[[-.95,1.55],[.3,1.55],[.3,1.63],[-.95,1.63]],1],['#7fa6c8',[[.05,0],[.16,0],[.3,1.6],[.2,1.6]],1]]
// Espiral de Terpel: disco rojo con dos anillos abiertos.
const espiral=()=>[...disco('#c4282c',0,.5,.5,14),...cinta(arco(0,.5,.33,.33,30,330,10),.1).map(p=>['#f0b323',p,1]),...cinta(arco(.03,.5,.16,.16,200,470,7),.09).map(p=>['#ee7d23',p,1])]
const alMuro=(k,e,u,y,esc,l,o)=>ponerEnMuro(k,e,e.largo-u,y,esc,l,o) // u desde la izquierda de quien mira

// Puertas y ventanas de una bodega: un portón cada tantos metros y claraboyas arriba.
function* vanos(k,e,y,H,L,{porton='#7d8386',alta='#66747b',paso=11}={}){
 const m=max(1,floor(L/paso)),w=L/m
 for(let i=0;i<m;i++){const o=(i+.5)*w;k.paño(e,o-2,o+2,y,min(4.2,H*.55),porton,'solid',.05);if(H>7&&w>7)k.paño(e,o-w*.36,o+w*.36,y+H-2.3,1,alta,'glass',.05);if(i%6===5)yield}
}
const dibujos={
 *nave(k,e,y,H,L){yield* vanos(k,e,y,H,L)},
 // Nave vieja de cubierta en dientes: hastiales sobre el muro.
 *dientes(k,e,y,H,L){
  const m=max(1,round(L/16)),w=L/m
  for(let i=0;i<m;i++){const A=desde(e,i*w),C=desde(e,(i+1)*w),M=desde(e,(i+.5)*w);k.b.face('solid',[k.punto(C,y+H),k.punto(A,y+H),k.punto(M,y+H+2.2)],'#a59b8b')}
  yield* vanos(k,e,y,H,L,{paso:16})
 },
 *zinc(k,e,y,H,L){
  const m=max(1,round(L/13)),w=L/m;k.paño(e,0,L,y+H*.62,H*.38,'#8f8c85','solid',.04);for(let i=0;i<m;i++){const A=desde(e,i*w,.05),C=desde(e,(i+1)*w,.05),M=desde(e,(i+.5)*w,.05);k.b.face('solid',[k.punto(C,y+H),k.punto(A,y+H),k.punto(M,y+H+2.4)],i%2?'#94826f':'#8a8b88');k.paño(e,i*w+1.2,i*w+3.4,y+H*.64,H*.3,'#8e5f45','solid',.06)}
  for(let s=0;s<L;s+=4.4)k.paño(e,s,s+.35,y,H*.62,'#b9b2a4','solid',.06);yield
 },
 *ladrillo(k,e,y,H,L){const m=max(1,round(L/6));for(let i=0;i<=m;i++)k.paño(e,max(0,L*i/m-.2),min(L,L*i/m+.2),y,H,'#8f4a37',LAD,.08);k.paño(e,0,L,y+H-.35,.35,'#b9b3a6','solid',.1);k.paño(e,L*.06,L*.94,y+H-2.6,1,'#6b7a81','glass',.06);yield},
 // Pinturas Imperio: caja verde limón con el portal en punta y el nombre.
 *imperio(k,e,y,H,L){
  k.paño(e,L*.12,L*.88,y,3.4,'#4d5c64','glass',.06);k.paño(e,L*.1,L*.9,y+3.4,1.7,'#c9ccc4','solid',.35);k.paño(e,L*.18,L*.82,y+5.5,1.9,'#4f6169','glass',.06)
  alMuro(k,e,L*.5,y+3.75,1,letras('IMPERIO','#5b6063',.62,.2),.4);yield
 },
 *team(k,e,y,H,L){for(const u of [.2,.62]){const s=L*u;for(const v of [0,2.6])k.paño(e,s+v,s+v+.25,y,H+2.6,'#5f8f73','solid',.9);for(let h=1;h<H+2.4;h+=1.6)k.paño(e,s,s+2.85,y+h,.18,'#5f8f73','solid',.92)}yield},
 *esquina(k,e,y,H,L){k.paño(e,0,L,y+H-1.3,1.3,'#4c7ba8','solid',.06);yield* vanos(k,e,y,H,L,{paso:6})},
 // Autogrande: zócalo azul, faja blanca con el corbatín y vitrinas.
 *chevrolet(k,e,y,H,L){
  k.paño(e,0,L,y,H*.55,'#2f5fae','solid',.05);k.paño(e,1,L-1,y+.4,3.2,'#4b5f6e','glass',.09);for(let s=1;s<L-1;s+=4)k.paño(e,s,s+.3,y,H*.55,'#dfe2e2','solid',.12)
  k.paño(e,0,L,y+H*.55,1.5,'#2f5fae','solid',.4);alMuro(k,e,L*.38,y+H*.55+.35,1,mover(corbatin('#d9b04a'),0,0),.45);alMuro(k,e,L*.62,y+H*.55+.35,.8,letras('AUTOGRANDE','#f0f1f0',.6,.15),.45);yield
 },
 // Centro de diagnóstico: lámina verde arriba, vidrio abajo y la reja roja.
 *cda(k,e,y,H,L){
  k.paño(e,0,L,y+H-4,4,'#7dbb7c','solid',.5);for(const h of [H-3.9,H-.2])k.paño(e,0,L,y+h,.16,'#a8402f','solid',.55);for(const u of [0,L*.5,L-.2])k.paño(e,u,u+.2,y+H-4,4,'#a8402f','solid',.55)
  k.paño(e,.4,L-.4,y+.3,H-4.6,'#4a565b','glass',.06);for(let s=2;s<L;s+=5)k.paño(e,s,s+.5,y,H-4,'#8a8e8c','solid',.1);alMuro(k,e,L*.86,y+H-3,1.4,letras('CDA','#2f3336',.62,.2),.56);yield
 },
 // Concesionario Renault: faja negra con el rombo y vitrina corrida.
 *renault(k,e,y,H,L){
  k.paño(e,0,L,y+.2,4.4,'#46535a','glass',.06);for(let s=0;s<L;s+=5)k.paño(e,s,s+.16,y,4.6,'#26282a','solid',.09);k.paño(e,0,L,y+4.6,2.2,'#232527','solid',.5)
  for(const u of L>50?[.2,.62]:[.35]){alMuro(k,e,L*u,y+5.05,1.05,rombo('#e6e7e6'),.55);alMuro(k,e,L*u+4.4,y+5.3,.85,letras('RENAULT','#e6e7e6',.66,.13),.55)}yield
 },
 // Fondo Rotatorio: puertas de vidrio y remate gris manchado.
 *fondo(k,e,y,H,L){k.paño(e,0,L,y+H-1.1,.9,'#a8a9a4','solid',.1);k.paño(e,L*.72,L*.84,y,2.8,'#3f4a4f','glass',.1);yield},
 *vitrinas(k,e,y,H,L){k.paño(e,0,L,y,3,'#1f2021','solid',.05);for(let s=1;s<L-5;s+=7)k.paño(e,s,s+5.4,y+.2,2.7,'#46555c','glass',.09);yield},
 *sculptor(k,e,y,H,L){
  yield* dibujos.vitrinas(k,e,y,H,L)
  const w=min(L-3,24),t=w/15.6;alMuro(k,e,L*.5,y+3.6,t*1.35,[...mover(letras('GIMNASIO','#e39a2d',.62,.21),-3.55,0,.92),...mover(letras('SCULPTOR','#e39a2d',.62,.21),3.95,0,.92),placa('#d9d9d4',-.32,.42,0,.86)],.12);yield
 },
 // Caseta de motos: listones de colores inclinados sobre muro azul.
 *listones(k,e,y,H,L){
  const c=['#d9dbd9','#8fb7b0','#b8433a','#3f6fb0','#d9dbd9','#9ac2c9','#c9503f'];for(let s=.4,i=0;s<L-1.4;s+=.75,i++){const A=desde(e,s,.35),C=desde(e,s+.4,.35),D=desde(e,s+1.4,.35),G=desde(e,s+1,.35);k.b.face('solid',[k.punto(C,y),k.punto(A,y),k.punto(G,y+H+1.4),k.punto(D,y+H+1.4)],c[i%7])}yield
 },
 // Compensar: franjas de vidrio, portada con el sello naranja y puerta.
 *compensar(k,e,y,H,L){
  const o=L*.42;k.paño(e,o-7,o+7,y,H+1.5,'#ecedea','solid',.6);k.paño(e,o-5.5,o+5.5,y+.2,2.7,'#4c5a61','glass',.66);k.paño(e,o-5.5,o+5.5,y+3.4,2.2,'#d9dcd8','solid',.66)
  const s=L-o;alMuro(k,e,s-3.6,y+H-.3,1.3,[['#e8641f',[[-.5,0],[.35,0],[.5,.45],[-.35,.45]]],['#e8641f',[[-.35,.55],[.5,.55],[.35,1],[-.5,1]]]],.66);alMuro(k,e,s+1,y+H-.1,1.1,frase('compensar','#55595c',{w:.7,x:.72,g:.15}),.66);yield
 },
 // Bodega de La Estancia: faja azul con ventanas y mural de manchas. El dibujo es libre: el nombre pintado no se copia.
 *estancia(k,e,y,H,L){
  k.paño(e,0,L,y+H-2,2,'#2f5fb0','solid',.06);for(let s=1;s<L-4;s+=6)k.paño(e,s,s+4.8,y+H-1.6,1,'#4b5a62','glass',.1)
  const c=['#2f5fb0','#3f86c4','#e9c23c','#b8503a','#7a3f78','#e8e2d2','#3f8f7a'];for(let s=1,i=0;s<L-5;s+=3.6,i++){const f=(a,h)=>k.punto(desde(e,s+a,.09+.01*(i%2)),y+h),j=(i*3)%7;k.b.face('solid',[f(4.6,.5),f(0,.3),f(.8,3.2),f(3.8,2.6+(i%3)*.6)],c[j]);if(i%2)k.b.face('solid',[f(3.2,.9),f(1,1),f(1.4,2.3),f(2.8,2.1)],c[(j+4)%7])}yield
 }
}
function* bodega(k,r,y0,op){
 const {L,q}=yield* nave(k,{p:r,h:op.h,muro:op.c,material:op.m??LISO,techo:op.t,antepecho:.5,zocalo:op.m?null:'#8d8f8e',y:y0})
 if(!k.n)return
 // Tejas claras de la cubierta: se ven desde el aire.
 const l=mayor(lados(q)),ancho=min(...[...q.map(p=>-((p[0]-l.a[0])*l.uz-(p[1]-l.a[1])*l.ux))].filter(d=>d>6),60)
 if(k.n===2&&l.largo>24&&q.length<9&&ancho<60)for(let s=8;s<l.largo-5;s+=9){const f=recta(l,s,-ancho*.5,1,ancho*.62);if(f.every(p=>pisa(q,p)))k.piso(f,'#d9d8cd',()=>y0+op.h-.44)}
 const e=mayor(L.filter(alFrente));if(e&&op.frente&&(k.n===2||['cda','renault','chevrolet','imperio','sculptor'].includes(op.frente)))yield* dibujos[op.frente](k,e,y0,op.h,e.largo)
}
const pisa=(r,[x,z])=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
// Edificio de vidrio oscuro entre medianeras, con su aviso de color.
function* cristal(k,r,y0,pie,pisos,op){
 const q=horario(r),H=pisos*3+.4
 for(const e of lados(q)){k.paño(e,0,e.largo,pie,y0+H-pie,'#8f8f89');if(!k.n||!alFrente(e)||e.largo<3)continue;k.paño(e,.1,e.largo-.1,y0+3.2,H-3.4,op.c,'glass',.05);k.paño(e,.1,e.largo-.1,y0+.1,2.6,'#3a4044','solid',.05);k.paño(e,0,e.largo,y0+2.7,1.1,op.aviso,'solid',.15);if(k.n===2)for(let s=1.6;s<e.largo-.5;s+=1.6)k.paño(e,s,s+.06,y0+3.2,H-3.4,'#23282b','solid',.08);yield}
 k.piso(q,'#8f8f89',()=>y0+H)
}
// CADE de Muzú: cuerpo de bloque gris con columnas y ventanas altas; a los lados, ladrillo pintado.
function* cade(k,r,y0,pie){
 const q=horario(r),H=8.6,caras=lados(q),m=mayor(caras.filter(alFrente))
 for(const e of caras){k.paño(e,0,e.largo,pie,y0+H-pie,'#a9604a',LAD);if(k.n&&e===m){const L=e.largo,a=L*.32,b=L*.66;k.paño(e,a,b,y0,H+.5,'#a3a198','solid',.25);for(const s of [a,b-1.8])k.paño(e,s,s+1.8,y0,H+1.3,'#8f8e87','solid',.6)
  if(k.n===2){for(let s=a+2.4;s<b-2.6;s+=1.9)k.paño(e,s,s+.8,y0+4.6,2.6,'#4a565c','glass',.3);k.paño(e,a+2,b-2,y0+3.3,1,'#c8323f','solid',.32);k.paño(e,b-4,b-2,y0+3.3,1,'#eceae4','solid',.34);alMuro(k,e,L-(a+b)/2+.9,y0+3.52,.55,seguidas([letras('CADE MU','#f3f2ee',.6,.16),zeta('#f3f2ee'),[...letras('U','#f3f2ee',.6,.16),['#f3f2ee',[[-.08,1.08],[.06,1.08],[.2,1.28],[.04,1.28]]]]],.12),.36);k.paño(e,a+2.4,b-2.4,y0,2.9,'#4d5558','solid',.3)}}
  yield}
 k.piso(q,'#8d8a83',()=>y0+H)
}
function ejeLargo(r){const q=horario(r),l=mayor(lados(q)),P=q.map(p=>[(p[0]-l.a[0])*l.ux+(p[1]-l.a[1])*l.uz,(p[0]-l.a[0])*l.uz-(p[1]-l.a[1])*l.ux]);const u=P.map(p=>p[0]),v=P.map(p=>p[1]);return {l,u0:min(...u),u1:max(...u),v0:min(...v),v1:max(...v)}}
const cuadro=r=>{const {l,u0,u1,v0,v1}=ejeLargo(r),u=(u0+u1)/2,v=(v0+v1)/2,w=min(22,max(9,u1-u0)),d=min(11,max(6,v1-v0));return recta(l,u,v,w,d)}
export const columnasBomba=r=>{const [a,b,c,d]=cuadro(r);return [.2,.8].map(t=>entre(entre(a,b,t),entre(d,c,t),.5))}
function* bomba(k,r,op){
 const q=cuadro(r);gasolinera(k,q,op.c??'#c22c2e',op.franja??'#e8b526');yield
 if(!k.n)return
 const e=mayor(lados(q).filter(alFrente));if(e&&!op.c)ponerEnMuro(k,e,e.largo/2,max(...q.map(p=>k.altura(...p)))+4.62,.95,espiral(),.12)
}
// Terminal del Sur: dos fajas crema, galería de vidrio entre ellas, planta baja abierta con reja y el tablero gris del sello.
function* terminal(k,r,y0,pie){
 const q=horario(r),H=9.4,crema='#cdbd98',caras=lados(q),al=e=>alEje(...punta(e))[0],m=caras.filter(e=>e.largo>18&&alFrente(e)).sort((a,b)=>al(a)-al(b))[0]
 for(const e of caras){
  const L=e.largo,fr=k.n&&L>.7&&alFrente(e)
  k.paño(e,0,L,pie,y0+H-pie,crema);if(!k.n)continue
  if(!fr){if(L>8)k.paño(e,.6,L-.6,y0+5.4,2.4,'#5a6a70','glass',.04);yield;continue}
  k.paño(e,.05,L-.05,y0,3.9,'#2f3437','solid',.03);k.paño(e,.05,L-.05,y0+4.9,3.1,'#5d6d74','glass',.03)
  if(k.n===2){for(let s=.3;s<L;s+=2.6)k.paño(e,s,s+.08,y0+4.9,3.1,'#8d9698','solid',.08);k.paño(e,0,L,y0+5.7,.1,'#a9b1b2','solid',.12);for(let s=6;s<L-3;s+=12)k.paño(e,s,s+.9,y0,3.9,'#54585a','solid',.1);k.paño(e,.3,L-.3,y0,2.1,'#8b9092','solid',.35);for(let s=.3;s<L-1;s+=1.5)k.paño(e,s,s+.1,y0,2.2,'#6b7072','solid',.38)}
  k.paño(e,0,L,y0+3.9,1,crema,'solid',.25);k.paño(e,0,L,y0+8,1.4,crema,'solid',.25);yield
  // Tablero gris con la T, a la derecha de quien mira.
  if(e===m){const s=L*.24;k.paño(e,s-3.4,s+3.4,y0+2.6,H-2.8,'#8b8e91','solid',.5);ponerEnMuro(k,e,s,y0+5.4,1.75,te('#2f66a5'),.55);if(k.n===2){ponerEnMuro(k,e,s,y0+4.4,.55,letras('LA TERMINAL','#2f66a5',.62,.15),.55);ponerEnMuro(k,e,s,y0+3.6,.5,letras('DEL SUR','#2f66a5',.62,.15),.55)}}
 }
 k.piso(q,'#a9adab',()=>y0+H);yield
}
// Estación férrea de Bosa: casa baja de teja a dos aguas con alero sobre el andén.
function* ferrea(k,r,y0,pie){
 const {l,u0,u1,v0,v1}=ejeLargo(r),W=u1-u0,D=v1-v0,c=recta(l,(u0+u1)/2,(v0+v1)/2,W-1.6,D-1.6),L=lados(horario(c)),o=(u,v,y)=>k.punto(desde(l,u,v),y),teja='#a5523a'
 for(const e of L){k.paño(e,0,e.largo,pie,y0+3.6-pie,'#d9d3c2');if(k.n===2&&e.largo>8){for(let s=1;s<e.largo-1.6;s+=3.2)k.paño(e,s,s+1.3,y0+.1,2.4,'#5a3f30','solid',.04)}}
 yield;const m=(v0+v1)/2,h=y0+3.4,g=y0+5.2;k.b.face('solid',[o(u1,v0,h),o(u0,v0,h),o(u0,m,g),o(u1,m,g)].reverse(),teja);k.b.face('solid',[o(u0,v1,h),o(u1,v1,h),o(u1,m,g),o(u0,m,g)].reverse(),teja)
 for(const [u,s] of [[u0,1],[u1,-1]]){const p=[o(u,v0,h),o(u,m,g),o(u,v1,h)];k.b.face('solid',p,'#d9d3c2');k.b.face('solid',[...p].reverse(),'#d9d3c2')}
}
export function* dibujarFrentes(k,d){
 for(const [num,,,r] of d[1]){
  const f=frentes[num];if(!f)continue
  const [familia,pisos,op={}]=f,cotas=r.map(q=>k.altura(...q)),y0=[...cotas].sort((a,b)=>a-b)[cotas.length>>1]+.18,pie=min(...cotas)-.4
  if(familia==='bodega')yield* bodega(k,r,y0,op)
  else if(familia==='bomba')yield* bomba(k,r,op)
  else if(familia==='cade')yield* cade(k,r,y0,pie)
  else if(familia==='cristal')yield* cristal(k,r,y0,pie,pisos,op)
  else if(familia==='terminal')yield* terminal(k,r,y0,pie)
  else if(familia==='ferrea')yield* ferrea(k,r,y0,pie)
  else yield* bloque(k,r,y0,pie,familia,pisos,op,num)
  yield
 }
}
