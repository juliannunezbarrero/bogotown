// Conjuntos residenciales de Salitre occidental vistos en fotos de calle (dic-2024 y mar-2025), con sus porterías y
// jardines. Las rejas van por datos (source/predios/cerramientos/salitreB-*.json).
import {predios,porterias,jardines,cuerpos} from './salitreBDatos.js'
import {LAD,PAN,negro,dist,horario,centro,celdaDe,tono,taller,tira,entrepisos,caraLisa,hayLisa,PLANOS,SOBRA,TOPE_LISA} from './salitreBPiezas.js'
import {caras} from './salitreCalle.js'
import {palabra} from './salitreBTrazos.js'

// vanos: ritmo de cada fachada. V ventana ancha, v angosta, B balcón, P franja de color con ventana,
// F franja ciega de color, C cilindro de color, L muro. paso: ancho de cada vano en metros.
const estilos={
 caicu:{m:LAD,c:0xc0714d,vanos:'BBvVBBvV',paso:3.3,balcon:[0xb5684a,'reja',1.1],vidrio:0x62727b},
 ventura:{m:PAN,c:0xc3c1ba,vanos:'VVLBvV',paso:2.9,balcon:[0xb9b7b0,'reja',1],vidrio:0x77858c},
 arrecife:{m:LAD,c:0xc26f4b,vanos:'VvBBVv',paso:3,balcon:[0xb0603f,'reja',1.15],base:0xd8d0bd,vidrio:0x5d6d77},
 'ponto-verdi':{m:LAD,c:0xba6a48,vanos:'BBvFV',paso:3.4,balcon:[0xe4e4df,'muro',1.1],franja:0x5b5f63,vidrio:0x59666d},
 'plaza-real':{m:PAN,c:0xd08a63,vanos:'VvPV',paso:3,franja:0xe0d5bd,vidrio:0x687780},
 balcones:{m:LAD,c:0xab5e41,vanos:'VVBFV',paso:2.9,balcon:[0xa05a40,'reja',.75],franja:0xdededa,vidrio:0x5f6d76},
 santillana:{m:PAN,c:0xe9e6da,vanos:'VvBvVP',paso:2.8,balcon:[0xd9d5c6,'vidrio',.7],franja:0xddd0a0,vidrio:0x46525b},
 andalucia:{m:LAD,c:0x9a917f,vanos:'CVVCv',paso:3,franja:0x1f46b4,vidrio:0x77868f,marco:0xdadad4},
 'cumbres-3':{m:LAD,c:0xb3664a,vanos:'VvVL',paso:2.9,vidrio:0x5a6870},
 'parque-alameda':{m:LAD,c:0xb17759,vanos:'VPVvP',paso:3,franja:0x2d5695,vidrio:0x72818a,marco:0xd9d8d2},
 'san-lorenzo':{m:PAN,c:0xe8e9e7,vanos:'VBvB',paso:3.1,balcon:[0x2f70b8,'muro',.9],balcon2:0x8aa2b6,vidrio:0x4c5964},
 lausana:{m:LAD,c:0xb26749,vanos:'VVPVBP',paso:3,balcon:[0xb77a4a,'forja',.7],franja:0xe7d19b,vidrio:0x6c7b84,marco:0xc98a55},
 intisuyu:{m:LAD,c:0xc4734f,vanos:'VvFVP',paso:2.8,franja:0xd9cfbb,vidrio:0x4f5c66},
 inticaya:{m:LAD,c:0xc4734f,vanos:'VvFPv',paso:2.8,franja:0xa9655c,vidrio:0x4f5c66},
 'salitre-park':{m:LAD,c:0xa3644a,vanos:'VVvVV',paso:2.7,vidrio:0x7d8a91,marco:0xcfcec8},
 'verde-ocre':{m:PAN,c:0xbca985,vanos:'vVLVP',paso:2.9,franja:0xcc8558,vidrio:0x5f6d75,base:0x4e6847},
 'los-andes':{m:PAN,c:0x668457,vanos:'VvLVP',paso:3,franja:0xc4704b,vidrio:0x62707a,base:0xb06a49},
 'santa-cruz':{m:PAN,c:0x878b90,vanos:'vVvL',paso:2.7,vidrio:0x4f5b63,marco:0xd6d7d6,aguas:true},
 'salvatierra-1':{m:LAD,c:0xc0794f,vanos:'VVvV',paso:3.2,vidrio:0x74828a,marco:0xdad8d0},
 'avenida-plaza':{m:LAD,c:0xbd714e,vanos:'VPVvL',paso:2.9,franja:0xcfc7b3,vidrio:0x73818a,marco:0xd8d6ce},
 fuentes:{m:LAD,c:0xc87850,vanos:'vPVvB',paso:3,balcon:[0xc07049,'reja',.9],franja:0xd3c8b4,vidrio:0x6b7982},
 'plaza-real-2':{m:PAN,c:0xb3b1b8,vanos:'VVvF',paso:2.8,franja:0x644b49,vidrio:0x6f7d86,marco:0xe3e3e0},
 'torres-alba':{m:PAN,c:0xe5d9b9,vanos:'BPvL',paso:2.8,balcon:[0xd9ccaa,'forja',.9],franja:0x9a7350,vidrio:0x67757c,copete:0x47735a},
 'el-salitral':{m:PAN,c:0xdcdde0,vanos:'VFVBv',paso:3,balcon:[0x53565f,'vidrio',.6],franja:0x53565f,vidrio:0x76848d,marco:0xc9cacb},
 'cumbres-1':{m:LAD,c:0xb0603f,vanos:'VvPV',paso:2.9,franja:0x4f7053,vidrio:0x687680},
 'cumbres-2':{m:LAD,c:0xb0603f,vanos:'VPvVB',paso:2.9,balcon:[0xa85c3e,'muro',.7],franja:0xcfc6b0,vidrio:0x687680},
 'verde-lila':{m:PAN,c:0x7b9060,vanos:'vVPvL',paso:2.8,franja:0xc3c3cd,vidrio:0x5d6a72,marco:0xdfe0dc,base:0x8d918c},
 'arrayanes-rojo':{m:LAD,c:0xc06c48,vanos:'vVvV',paso:2.8,vidrio:0x77858c,marco:0xcdcac2,copete:0x7d2530},
 'arrayanes-azul':{m:LAD,c:0xc06c48,vanos:'vPVv',paso:2.8,franja:0x32569e,vidrio:0x6d7f90,marco:0x32569e,copete:0x2f4f8e},
 trento:{m:LAD,c:0xbf6a46,vanos:'BVvFV',paso:3.3,balcon:[0xc9c8c1,'vidrio',1.3],franja:0xbcbab2,vidrio:0x61707a},
 toscana:{m:LAD,c:0xc9734d,vanos:'VvBV',paso:3.1,balcon:[0xb9b6ad,'reja',.9],vidrio:0x5a6872,copete:0x54565c,desde:2}, // una vía interna pasa pegada al primer piso
 // Vistos el 24-dic-2026 (fotos de 2012 a 2026; fecha de cada uno en zona_B.md).
 oporto:{m:LAD,c:0x98705a,vanos:'vVBBV',paso:3.2,balcon:[0xa9aca2,'vidrio',1.2],vidrio:0x66747b,marco:0xc8c8c0},
 vissani:{m:LAD,c:0x9c8570,vanos:'VBBVPV',paso:3,balcon:[0x2a2b2d,'vidrio',.45],hueco:0x2c2d2f,franja:0x2c2d2f,vidrio:0x6a7880,bajo:[0x3a4347,0xb9a98c]},
 mallorca:{m:LAD,c:0xb7a48e,vanos:'vVBVVB',paso:3.8,balcon:[0x34373a,'vidrio',.9],vidrio:0x66757e,marco:0xd3d0c6},
 valdivia:{m:LAD,c:0xb8664a,vanos:'VVBVV',paso:4.3,balcon:[0xb9bbb4,'vidrio',1.2],vidrio:0x5b6b74,marco:0x4a4e50,bajo:[0xb0603f,0x9c5a40]},
 rioja:{m:LAD,c:0xc07046,vanos:'VLBvBP',paso:3.4,balcon:[0x85888c,'vidrio',1.3],franja:0x5a4540,vidrio:0x62717a,marco:0xb9bab6},
 navarra:{m:LAD,c:0xc17048,vanos:'VVBvB',paso:3.1,balcon:[0xbab6aa,'vidrio',1.2],vidrio:0x62717a,marco:0x54585a},
 mendoza:{m:LAD,c:0xbd6640,vanos:'VvBV',paso:3.6,balcon:[0xb5b3aa,'vidrio',.7],vidrio:0x56646c,marco:0x3b4145},
 piemonte:{m:LAD,c:0xb8633f,vanos:'VvBVv',paso:3.2,balcon:[0xaeaca3,'vidrio',.9],vidrio:0x5d6c75,marco:0x4b5053,bajo:[0xb0603f,0xa8a59b]},
 chablis:{m:LAD,c:0xbd6c49,vanos:'BFVvB',paso:3.4,balcon:[0xb4b2a8,'vidrio',.6],franja:0x9f9d94,vidrio:0x66757d,marco:0x4b5053,copete:0xa9a79d},
 'carrera-70b':{m:LAD,c:0xb35f41,vanos:'VBVBv',paso:3.7,balcon:[0xc2c0b6,'vidrio',1.3],vidrio:0x66757d,marco:0x4b5053,cornisa:0xa9a79d},
 ibiza:{m:LAD,c:0xbc6d4b,vanos:'VPvP',paso:2.7,franja:0xe2d8bd,vidrio:0x5a6a75,marco:0x303437},
 portal:{m:LAD,c:0xbd6843,vanos:'VBVv',paso:3.2,balcon:[0xbd6843,'muro',.9],vidrio:0x73828b,marco:0x4a4d4c,bajo:[0x4d6b52,0x50715a]},
 'avenida-parque':{m:LAD,c:0xb9694b,vanos:'PVPv',paso:2.8,franja:0xe9e7dd,franja2:0xe3d3a5,vidrio:0x5f6d75,marco:0xb9b7ad,bajo:[0xb9694b,0xe3d3a5]},
 'verde-69b':{m:LAD,c:0xbb7550,vanos:'PvPVL',paso:2.8,franja:0x46623f,franja2:0xddc48c,vidrio:0x6b7a80,marco:0x4a4d4c,aguas:true,bajo:[0xbb7550,0xa65f42]},
 'salvatierra-2':{m:LAD,c:0xbd7652,vanos:'VvvV',paso:3,vidrio:0x5a6870,marco:0x4a4038},
 'calle-25b':{m:LAD,c:0xba714c,vanos:'VPvP',paso:2.8,franja:0xc8944f,franja2:0xe2d9c2,vidrio:0x5a6870,marco:0x393c3e,bajo:[0xba714c,0xa9653f]},
 'arrayanes-verde':{m:LAD,c:0xb76544,vanos:'vVPv',paso:2.8,franja:0x46664a,vidrio:0x77858c,marco:0xcfd0ca,copete:0x35543c,bajo:[0x46664a,0x6d7275,true]},
 ghl:{m:LAD,c:0xb9745a,vanos:'VV',paso:3,vidrio:0x46606a,marco:0xcfc3ab,base:0xd0c4a9,vitrina:0x3a474d,copete:0xc9b394},
 locales:{m:LAD,c:0xb86a4c,vanos:'VPV',paso:3,franja:0xe6dcae,vidrio:0x5d6c74,marco:0x54534c,base:0xe0d5a6,vitrina:0x4a5a5e,cornisa:0xe6dcae}
}
// Para no pasar de +2 % por celda a media distancia.
for(const k of ['oporto','vissani','mallorca','valdivia','rioja','navarra','mendoza','piemonte','chablis','carrera-70b','verde-69b'])estilos[k].sobrio=true
const conjuntoDe=new Map()
for(const [k,ids] of Object.entries(predios))for(const id of ids)conjuntoDe.set(id,k)
// Los dos parqueaderos de los Arrayanes son naves bajas, aunque el catastro les cuente cinco pisos.
const naves=new Set([2210252288,2210756105])
// Parqueadero y salones de Mallorca: cinco franjas de ladrillo que se abren hacia arriba.
const franjas=new Set([2210240009])
// La capa urbana juntó varias construcciones en una huella, con los pisos de la más alta. Cada una vuelve a ser un
// predio: la primera conserva el identificador; las demás le suman múltiplos de 2^32, que >>>0 devuelve al original.
const VUELTA=2**32,raiz=id=>id%VUELTA
export const cuerposDe=e=>cuerpos[e[0]]?.map(([pisos,r],i)=>[e[0]+i*VUELTA,pisos,e[2],r?r.map(p=>p.slice()):e[3],r?[]:e[4]??[]])??[e]
const esBajo=(id,pisos)=>pisos<3&&!!estilos[conjuntoDe.get(raiz(id))]?.bajo||pisos<3&&!!cuerpos[raiz(id)]
export const celdasConjuntos=new Set([...Object.keys(jardines),...porterias.map(p=>celdaDe(p[1],p[2]))])
// De lejos basta el edificio general.
const suelto=new Set([...predios.suelto,...predios.etb,...predios['lote-69d']])
export const sustituye=(id,sector,n)=>n>0&&conjuntoDe.has(raiz(id))&&!suelto.has(raiz(id))

// Las caras de un predio, en el orden en que se dibujan: con él se mide la cercanía a la calle (salitreCalle.js).
export const carasDe=(id,ring,pisos=9)=>conjuntoDe.has(raiz(id))&&!suelto.has(raiz(id))&&!naves.has(id)&&!franjas.has(id)&&!esBajo(id,pisos)?horario(ring).map((a,i,r)=>[a,r[(i+1)%r.length]]):undefined

const PISO=2.72
// Marcos claros u oscuros, para que las ventanas del sombreador empaten con las de relieve.
const claro=c=>(c>>8&255)>140
function* torre(k,ring,pisos,e,id,lisas){
 const {n,b,cara,plano}=k,H=pisos*PISO+.55,r=horario(ring),{m,c,vidrio}=e,marco=e.marco??0x3b4145,[dm,,,dt,dx]=PLANOS,frente=dx+.015
 plano(r,H-.35,0x9c988f)
 let giro=id%e.vanos.length
 for(let i=0;i<r.length;i++){
  const f=cara(r[i],r[(i+1)%r.length]),L=f.L,v=Math.round(L/(n===2?e.paso:e.paso*1.5)),ciega=v<1||L<1.7
  // Pasos de 8 m hasta la calle que ve la cara. Lo que no se ve de cerca y toda la distancia media van sin relieve.
  const calle=+(caras[id]?.[i]??0),lisa=!ciega&&(!lisas||pisos<=TOPE_LISA)&&(n<2||calle>(e.sobrio?1:4))
  if(!lisa)f.pa(m,c,0,-.3,L,H+.3)
  if(e.copete)n===2&&!lisa?f.saliente('solid',e.copete,-.1,H-.85,L+.2,.95,.18):f.pa('solid',e.copete,0,H-.85,L,.95,.12);else if(n===2)f.pa('solid',tono(c,.82),0,H-.16,L,.18,.05)
  if(e.cornisa&&calle<4&&L>4&&n===2)f.saliente('solid',e.cornisa,.1,PISO-.12,L-.2,.42,1.05)
  if(e.base&&!lisa)f.pa(m,e.base,0,-.2,L,PISO-.05,.035)
  // Hastial a dos aguas en los paños de testero.
  if(e.aguas&&L>5&&L<15){const y=H+L*.17;b.face(m,[f.Q(0,H),f.Q(L,H),f.Q(L/2,y)],c,[0,0,L*.3,0,L*.15,L*.05]);b.face('solid',[f.Q(L,H,-.12),f.Q(0,H,-.12),f.Q(L/2,y,-.12)],tono(c,.8))}
  if(ciega){if(i%6===5)yield;continue}
  const W=L/v,letraDe=j=>e.vanos[(giro+j)%e.vanos.length],p1=e.desde??1,[,tipo,vuelo]=e.balcon??[],macizo=tipo==='muro',a=W*.9
  const colorP=j=>e.franja2&&(j+giro)%4>1?e.franja2:e.franja,fondoDe=t=>t==='B'?e.hueco??c:c
  const colorDe=j=>e.balcon2&&(j+giro)%4>1?e.balcon2:e.balcon[0]
  const cilindro=x=>{const o=f.Q(x,0,.35);b.rod('solid',e.franja,[o[0],-.2,o[2]],f.Q(x,H+1.1,.35),.85,.85,n===2?10:5)}
  if(lisa){
   // Los conjuntos sobrios van a media distancia con un solo acabado por cara: el ritmo lo pone el sombreador.
   const y=e.base?PISO-.05:-.3,sobrio=e.sobrio&&(n<2||calle>4)
   const tramo=(q,y0,y1)=>caraLisa(b,{P:f.Q,alto:f.alto,L,pisos,piso:PISO,claro:claro(marco),urbano:lisas,cerca:n===2,vidrio,vanos:Array.from({length:v},(_,j)=>{
    const t=sobrio?'V':letraDe(j);return t==='P'?['V',colorP(j),PAN]:t==='F'?['·',e.franja,PAN]:[t==='v'?'S':t==='B'?e.balcon?'B':'V':t==='V'?'V':'·',t==='B'?e.hueco??q:q,m]
   })},y0,y1)
   if(e.base)tramo(e.base,-.3,y)
   tramo(c,y,H)
   for(let j=0,z;j<v&&!sobrio;j++){
    if(letraDe(j)==='C')cilindro((j+.5)*W)
    if(letraDe(j)!=='B'||!e.balcon)continue
    // Basta el frente de los balcones; a media distancia, dos seguidos van en una sola pieza.
    z??=j*W+W*.05
    if(n<2&&j<v-1&&letraDe(j+1)==='B'&&!e.balcon2)continue
    for(let p=p1;p<pisos;p++){
     f.pa('solid',colorDe(j),z,p*PISO-.1,(j+1)*W-W*.05-z,macizo?1:.2,vuelo)
    }
    z=undefined
   }
   giro+=v
   yield;continue
  }
  // Metros de los ojos de quien pasa por la calle al piso p: con ellos mengua el detalle.
  const lejos=p=>Math.hypot(calle*8+4,p*PISO),abajo=[0,-1,0],fuera=[-f.v,0,f.u]
  // El travesaño de un marco claro se nota desde toda la calle; el de uno oscuro, sólo en los pisos bajos.
  const p0=e.base?1:0,ys=Array.from({length:pisos-p0},(_,p)=>(p+p0)*PISO+.92),hv=1.38,cercanas=y=>y.filter(y=>lejos((y-.9)/PISO)<(e.sobrio?14:claro(marco)?50:18))
  let desde=null,hasta=0
  // El muro entre pisos va corrido de la primera ventana a la última; los balcones con baranda lo interrumpen.
  const muro=()=>{if(desde!==null)entrepisos(f.pa,m,c,desde-SOBRA,hasta-desde+2*SOBRA,ys,hv,dx);desde=null}
  for(let j=0;j<v;j++){
   const letra=letraDe(j),x=(j+.5)*W
   if(letra==='L')continue
   if(letra==='C'){cilindro(x);continue}
   if(letra==='F'){f.pa(PAN,e.franja,x-W*.4,0,W*.8,H-.2,frente);continue}
   const balcon=letra==='B'&&e.balcon,w=W*(letra==='v'?.36:letra==='P'?.6:.7),s=x-w/2,luz=n===2&&w>1.1
   if(letra==='P'){const y=e.base?PISO-.05:0,k=colorP(j);f.pa(PAN,k,x-W*.4,y,W*.8,H-.2-y,.01);if(y&&!e.vitrina)f.pa(PAN,k,x-W*.4,0,W*.8,y,.045)}
   if(e.vitrina)f.vano(x-W*.4,.3,W*.8,2.05,e.vitrina,marco,.07)
   else if(e.base)f.vano(s,letra==='v'?1.05:.92,w,letra==='v'?1.05:hv,vidrio,marco,.07)
   if(letra==='v'){
    const yv=ys.map(y=>y+.13)
    tira(f.pa,s,w,yv,1.05,vidrio,marco,false);entrepisos(f.pa,m,c,s-.06-SOBRA,w+.12+2*SOBRA,yv,1.05,dx);entrepisos(f.pa,'solid',marco,s-.06,w+.12,cercanas(yv),1.05,dt,0);continue
   }
   // Tras un antepecho macizo, la puerta del balcón es una ventana más de la hilera.
   if(!balcon||macizo){
    // La franja de color ya tapa el muro entre pisos de su columna.
    if(letra!=='P'){desde??=s-.06;hasta=s+w+.06}
    tira(f.pa,s,w,ys,hv,vidrio,marco,luz)
    if(!balcon)entrepisos(f.pa,'solid',marco,s-.06,w+.12,cercanas(ys),hv,dt,0)
    if(letra==='P')entrepisos(f.pa,PAN,colorP(j),x-W*.4,W*.8,ys,hv,frente)
   }
   if(balcon){
    const color=colorDe(j),z=x-a/2
    if(!macizo){
     muro()
     for(let p=p0;p<p1;p++)f.vano(s,p*PISO+.92,w,hv,vidrio,marco,.07)
     const yb=Array.from({length:pisos-p1},(_,p)=>(p+p1)*PISO+.12)
     tira(f.pa,s,w,yb,2.05,vidrio,marco,luz);entrepisos(f.pa,m,fondoDe('B'),s-.06-SOBRA,w+.12+2*SOBRA,yb,2.05,dx)
     if(e.hueco)f.pa(m,e.hueco,x-W*.46,PISO-.1,W*.92,H-PISO-.3,.008)
    }
    for(let p=p1;p<pisos;p++){
     const Y=p*PISO,l=lejos(p)*(e.sobrio?3:1),y=Y+(macizo?.9:.08)
     // Arriba, frente y fondo de la losa son una sola cara inclinada. La tapa no se ve desde la calle.
     if(l<30||macizo){f.pa('solid',color,z,Y-.1,a,y-Y+.1,vuelo);b.face('solid',[f.Q(z,Y-.1,0),f.Q(z+a,Y-.1,0),f.Q(z+a,Y-.1,vuelo),f.Q(z,Y-.1,vuelo)],color)}
     else b.face('solid',[f.Q(z,Y-.1,0),f.Q(z+a,Y-.1,0),f.Q(z+a,y,vuelo),f.Q(z,y,vuelo)],color,undefined,[abajo,abajo,fuera,fuera])
     if(l<(macizo?30:14)){b.face('solid',[f.Q(z,Y-.1,0),f.Q(z,Y-.1,vuelo),f.Q(z,y,vuelo),f.Q(z,y,0)],color);b.face('solid',[f.Q(z+a,Y-.1,vuelo),f.Q(z+a,Y-.1,0),f.Q(z+a,y,0),f.Q(z+a,y,vuelo)],color)}
     if(tipo==='vidrio'&&l<60)f.pa('glass',0x9fb0b6,z,Y+.12,a,.85,vuelo)
     else if(!macizo){
      // Baranda: pasamanos y pocos parales, menos mientras más arriba.
      for(const h of l>26?[.96]:tipo==='forja'&&l<26?[.36,.66,.96]:[.5,.96])f.pa('solid',negro,z,Y+h,a,.045,vuelo)
      const N=l<16?3:l<30?1:0;for(let t=0;t<=N&&N;t++)f.pa('solid',negro,z+(a-.04)*t/N,Y+.08,.04,.92,vuelo-.01)
     }
    }
   }
   if(j%5===4)yield
  }
  muro()
  giro+=v
  yield
 }
}
// Portería, salón o cubierta de uno o dos pisos: muro o vidriera, losa volada y, si la foto la trae, cubierta a dos aguas.
function* bajo(k,ring,pisos,e){
 const [muro,techo,cuatroAguas]=e.bajo??[e.c,tono(e.c,.75)],H=pisos*2.75+.15,vidriera=muro===0x3a4347,r=horario(ring)
 for(const f of k.volumen(ring,H,vidriera?'solid':e.m,muro,techo)){
  if(f.L<1.2)continue
  if(vidriera){f.pa('glass',0x56656c,.12,.12,f.L-.24,H-.6,.05);if(k.n===2)for(let s=0;s<f.L;s+=3.2)f.pa('solid',0x26282a,s,0,.16,H-.5,.1)}
  else if(f.L>2.4)for(let p=0;p<pisos;p++)f.pa('glass',0x53626a,.5,p*2.75+.95,f.L-1,1.2,.05)
  if(k.n===2)vidriera?f.pa('solid',techo,0,H-.5,f.L,.5,.07):f.saliente('solid',techo,-.35,H-.42,f.L+.7,.5,.35)
  yield
 }
 const c=centro(r),alto=(q,y)=>k.pos(q,y)
 if(cuatroAguas)r.forEach((a,i)=>k.b.face('solid',[alto(r[(i+1)%r.length],H+.08),alto(a,H+.08),alto(c,H+1.7)],techo))
 else if(e.aguas&&r.length===4){
  // Caballete a lo largo del lado mayor, como el frontón de la entrada.
  const q=dist(r[0],r[1])>dist(r[1],r[2])?r:[r[1],r[2],r[3],r[0]],m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],A=m(q[3],q[0]),B=m(q[1],q[2])
  k.b.face('clay',[alto(q[1],H),alto(q[0],H),alto(A,H+1.5),alto(B,H+1.5)],0xb5694c);k.b.face('clay',[alto(q[3],H),alto(q[2],H),alto(B,H+1.5),alto(A,H+1.5)],0xb5694c)
  k.b.face(e.m,[alto(q[0],H),alto(q[3],H),alto(A,H+1.5)],e.c);k.b.face(e.m,[alto(q[2],H),alto(q[1],H),alto(B,H+1.5)],e.c)
 }
}
function* bandas(k,ring,pisos){
 for(const f of k.volumen(ring,pisos*3,'solid',0x3a3f42,0x8b8d8a)){
  if(f.L>1)for(let p=0;p<pisos;p++){
   const y=p*3+.5
   if(k.n===2)k.b.face(LAD,[f.Q(0,y,.05),f.Q(f.L,y,.05),f.Q(f.L,y+1.75,.4),f.Q(0,y+1.75,.4)],0xa95a45,[0,0,f.L*.3,0,f.L*.3,.52,0,.52]);else f.pa(LAD,0xa95a45,0,y,f.L,1.75,.1)
  }
  yield
 }
}
// Marquesina sobre la entrada, donde la foto la muestra: color, largo, fondo, alto y si es de vigas a la vista.
const marquesinas={mallorca:[0x2a2b2d,9,3.4,3.3],rioja:[0x4b4c4e,8,3.4,3.1],navarra:[0x9f9c92,13,3,3.5,true],chablis:[0x9f9d94,7,2.6,3.1],'carrera-70b':[0xa9a79d,9,3,3.2]}
function* marquesina(k,[conj,x,z,u,v]){
 const [c,largo,fondo,y,vigas]=marquesinas[conj],p=(s,d)=>[x+u*s-v*d,z+v*s+u*d],a=largo/2
 for(const s of [-a+.3,a-.3])for(const d of [.7,fondo-.2])k.palo(p(s,d),-.1,y,.13,tono(c,.9))
 if(vigas&&k.n===2){for(let s=-a;s<=a;s+=1.1)k.volumen([p(s,.3),p(s+.18,.3),p(s+.18,fondo),p(s,fondo)],y+.4,'solid',c,c,y);for(const d of [.3,fondo-.2])k.volumen([p(-a,d),p(a,d),p(a,d+.2),p(-a,d+.2)],y+.5,'solid',c,c,y-.05)}
 else k.volumen([p(-a,.3),p(a,.3),p(a,fondo),p(-a,fondo)],y+.5,'solid',c,c,y)
 yield
}
function* parqueadero(k,ring,color){
 // Antepecho de ladrillo, vano oscuro, viga de color y cubierta baja.
 for(const f of k.volumen(ring,3.6,LAD,0xc06c48,0x55565a)){
  if(f.L<2)continue
  f.pa('solid',0x24282b,0,1.25,f.L,1.15,.05);f.pa('solid',color,0,2.4,f.L,.55,.1)
  if(k.n===2)for(let s=0;s<f.L-.3;s+=5.2)f.pa('solid',color,s,1.2,.3,1.3,.12)
  yield
 }
}

// Porterías con su forma vista en foto. Las que no se vieron quedan como caseta sencilla del color del conjunto.
const casetas={
 caicu:{tipo:'losa',c:0xc0714d,techo:0x6f4a37,largo:9},arrecife:{tipo:'losa',c:0xc26f4b,techo:0xb0603f,largo:4.5},
 'ponto-verdi':{tipo:'losa',c:0xba6a48,techo:0xe4e4df,largo:4.5},balcones:{tipo:'losa',c:0xab5e41,techo:0xdededa,largo:4.5},
 andalucia:{tipo:'losa',c:0xb8694a,techo:0x2150c4,largo:8,nombre:'ANDALUCIA',tinta:0xe9eaf0},
 'cumbres-3':{tipo:'torre',c:0xb3664a,techo:0x9b5a42,largo:4},
 'parque-alameda':{tipo:'viga',liso:true,c:0xd9dad6,techo:0xe3e4e1,largo:13,nombre:'PARQUE ALAMEDA',tinta:0x5b7597},
 lausana:{tipo:'teja',c:0xb26749,techo:0x6b4a3a,largo:4.6},
 intisuyu:{tipo:'boveda',c:0xc4734f,techo:0xd6d8d3,largo:7,nombre:'INTISUYU',tinta:0x53585a},
 'salitre-park':{tipo:'losa',c:0xa3644a,techo:0xb3aea1,largo:8.5,nombre:'Salitre Park',tinta:0x2f3a30,mojon:0xb9ac8c},
 fuentes:{tipo:'losa',c:0xc87850,techo:0xb06745,largo:4.4,nombre:'FUENTES DEL SALITRE',tinta:0x3d2b22,mojon:0xc87850},
 'plaza-real-2':{tipo:'losa',liso:true,c:0xe3e4e4,techo:0xdcdddd,largo:8,nombre:'Plaza Real II',tinta:0x6b5a5a},
 'cumbres-2':{tipo:'losa',c:0xb0603f,techo:0x8d523a,largo:4},
 'arrayanes-rojo':{tipo:'losa',c:0xc06c48,techo:0x7d2530,largo:6.5},
 'arrayanes-azul':{tipo:'teja',c:0xc06c48,techo:0xb5583a,largo:4.4},
 trento:{tipo:'losa',liso:true,c:0x8fae9f,techo:0x6f7672,largo:7},'verde-lila':{tipo:'losa',c:0x7b9060,techo:0xc3c3cd,largo:4.2}
}
export const casetasDe=porterias.filter(p=>p[6]).map(([conj,x,z,u,v,ancho,lado,sep,fondo])=>{
 const g=lado*(ancho/2+sep);return {conj,x:x+u*g-v*fondo,z:z+v*g+u*fondo,u,v,ancho,lado,px:x,pz:z}
})
// Murete con el nombre, en el jardín al otro lado de la entrada.
const mojon=q=>{const g=-q.lado*(q.ancho/2+3.6);return [q.px+q.u*g-q.v*1.3,q.pz+q.v*g+q.u*1.3]}
function* porteria(k,q){
 const {b,n}=k,e=casetas[q.conj]??{tipo:'losa',c:estilos[q.conj].c,techo:0x9b9a94,largo:4.2},{u,v}=q
 // Marco propio: s a lo largo del lindero, d hacia la calle.
 const p=(s,d)=>[q.x+u*s+v*d,q.z+v*s-u*d],w=1.7,l=1.45,y=2.95
 for(const f of k.volumen([p(-w,-l),p(-w,l),p(w,l),p(w,-l)],2.65,e.liso?'solid':LAD,e.c,tono(e.c,.8))){n<2?f.pa('solid',0x3b474c,.45,1.05,f.L-.9,1.15,.05):f.vano(.45,1.05,f.L-.9,1.15,0x5b6a70);if(f.L>3&&n===2)f.pa('solid',0x2a2e30,f.L-.95,.02,.8,2.1,.09)}
 // La cubierta avanza sobre el carril, del lado de la puerta.
 const s0=q.lado>0?w+.5-e.largo:-w-.5,s1=s0+e.largo,l1=l+1.1,l0=-l-.4,frente=k.cara(p(s1,l1),p(s0,l1)),F=frente.L
 if(e.tipo==='boveda'){
  const m=n===2?10:5,P=(i,s)=>{const t=Math.PI*i/m;return k.pos(p(s,l1*Math.cos(t)),y+1.15*Math.sin(t))}
  for(let i=0;i<m;i++){b.face('solid',[P(i,s1),P(i,s0),P(i+1,s0),P(i+1,s1)],e.techo);b.face('solid',[k.pos(p(s0,0),y),P(i+1,s0),P(i,s0)],0xbfc2be);b.face('solid',[k.pos(p(s1,0),y),P(i,s1),P(i+1,s1)],0xbfc2be)}
  frente.saliente('solid',0xe1e3df,0,y-.35,F,.4,.05,-.2)
 }else if(e.tipo==='teja'){
  const A=[p(s0-.2,l1),p(s1+.2,l1),p(s1+.2,l0),p(s0-.2,l0)].map(a=>k.pos(a,y-.2)),c=(s0+s1)/2,t=[p(c-.8,.3),p(c+.8,.3)].map(a=>k.pos(a,y+1.15))
  b.face('clay',[A[1],A[0],t[0],t[1]],e.techo);b.face('clay',[A[3],A[2],t[1],t[0]],e.techo);b.face('clay',[A[0],A[3],t[0]],e.techo);b.face('clay',[A[2],A[1],t[1]],e.techo)
 }else{
  const r=[p(s0,l0),p(s0,l1),p(s1,l1),p(s1,l0)]
  if(e.tipo==='torre')k.volumen([p(-1.2,-1),p(-1.2,1),p(1.2,1),p(1.2,-1)],5.4,LAD,e.c,e.techo,2.5)
  k.volumen(r,y+(e.tipo==='viga'?.85:.38),'solid',e.techo,e.techo,y);k.plano(horario(r),y,tono(e.techo,.75),'solid',true)
 }
 if(e.largo>5)for(const d of [-l,l+.7])k.palo(p(q.lado>0?s0+.35:s1-.35,d),-.1,y,.1,e.tipo==='viga'?0xd9dad6:0x4b4f51)
 if(e.mojon){
  const [x,z]=mojon(q),W=1.8,c=(s,d)=>[x+u*s+v*d,z+v*s-u*d]
  for(const f of k.volumen([c(-W,-.2),c(-W,.2),c(W,.2),c(W,-.2)],1.25,LAD,e.mojon,e.mojon))if(f.u*u+f.v*v<-.9)palabra(f.lamina(f.L/2,.5),e.nombre,{alto:Math.min(.36,3.2/(e.nombre.length*.68)),peso:.13,sep:.1,color:e.tinta,n,d:.03})
 }else if(e.nombre)palabra(frente.lamina(F/2,e.tipo==='viga'?y+.2:e.tipo==='boveda'?y-.3:y+.05),e.nombre,{alto:e.tipo==='viga'?.46:.28,peso:.16,ancho:e.tipo==='viga'?1.15:1,sep:.13,color:e.tinta,n,d:.07})
}

export function arboladoOnce(id,d){
 if(!celdasConjuntos.has(id))return
 d[1]=d[1].flatMap(cuerposDe)
 const libres=[...casetasDe.map(q=>[q.x,q.z,3.4]),...porterias.map(q=>[q[1],q[2],q[5]/2+.6])]
 d[3]=d[3].filter(p=>!libres.some(q=>dist(p,q)<q[2]))
 // Prado entre la reja y los edificios; antes era losa.
 for(const [,r] of jardines[id]??[])d[2].push([1,r.map(p=>p.slice())])
}
export const obstaculos=casetasDe.flatMap(q=>{const a=Math.atan2(q.v,q.u),r=[[q.x,q.z,3.4,2.9,a]];if(casetas[q.conj]?.mojon)r.push([...mojon(q),3.6,.4,a]);return r})
export function murosInstitucionales(id,rect){
 if(celdasConjuntos.has(id))for(const o of obstaculos)if(celdaDe(o[0],o[1])===id)rect(...o)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!n||!celdasConjuntos.has(t.id))return
 const en=(x,z)=>taller(b,altura,T,n,altura(x,z))
 for(const [id,pisos,,r] of d[1]){
  const conj=conjuntoDe.get(raiz(id));if(!conj||suelto.has(raiz(id)))continue
  const k=en(...centro(r))
  if(naves.has(id))yield* parqueadero(k,r,conj==='arrayanes-azul'?0x2f4f8e:0x7d2530)
  else if(franjas.has(id))yield* bandas(k,r,pisos)
  else if(esBajo(id,pisos))yield* bajo(k,r,pisos,estilos[conj])
  else yield* torre(k,r,pisos,estilos[conj],id,hayLisa(b,n,mats,true))
  yield
 }
 // Entrada de losa desde el andén hasta pasar la caseta, en tramos cortos que siguen el terreno.
 for(const [,x,z,u,v,ancho] of porterias)if(celdaDe(x,z)===t.id)for(let i=0;i<4;i++){
  const w=ancho/2,p=(s,e)=>[x+u*s-v*e,.24,z+v*s+u*e],e=i*2.4-.6
  b.face('paving',[p(-w,e+2.4),p(w,e+2.4),p(w,e),p(-w,e)],0xb9b3a8,[0,1,w*.6,1,w*.6,0,0,0])
 }
 for(const p of porterias)if(marquesinas[p[0]]&&celdaDe(p[1],p[2])===t.id)yield* marquesina(en(p[1],p[2]),p)
 for(const q of casetasDe)if(celdaDe(q.x,q.z)===t.id){yield* porteria(en(q.x,q.z),q);yield}
}
