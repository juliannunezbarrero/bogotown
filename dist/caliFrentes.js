// Frentes de la Avenida Ciudad de Cali que se reconocen desde la calzada, de Suba a Bosa. Cada predio conserva la huella del catastro y
// toma aquí su material, su ritmo de ventanas y sus piezas propias. El detalle va sólo en las caras que miran a la avenida, de cerca y en
// los dos o tres primeros pisos; más arriba la ventana es una sola pieza, y las demás caras son lisas con las ventanas del sombreador (`urbano`).
import {arco,bordes,frase,anchoFrase,linea,mayor,pluma} from './calle80Frentes.js'
import {alEje} from './caliEje.js'
const {PI,abs,cos,floor,hypot,max,min,round,sin}=Math
const LAD='ladrilloFoto',LISO='solid'
// Familias: m material y c color del muro; f color de la cara lisa; paso entre ventanas; v ventana [ancho, alto, antepecho]; marco; vidrio;
// franja [color, cada cuántas crujías, cuál, material]; faja de piso; baranda de balcón [color, cada cuántas]; t techo; h alto de piso.
const familias={
 escuela:{m:LISO,c:'#a9a69c',f:'#9b5142',paso:4.6,v:[3.6,1.5,1.05],marco:'#4d4f4e',h:3.4,t:'#8d8a82',franja:['#8f3f33',3,1,LAD],pisoCiego:.5},
 torres:{m:LISO,c:'#b7b1a5',f:'#aaa499',paso:3.4,v:[1.7,1.25,.95],marco:'#d5d1c7',h:2.5,t:'#a29d93'},
 lagartos:{m:LAD,c:'#b5633f',f:'#ab6547',paso:3.1,v:[1.5,1.25,.95],marco:'#e2ded2',h:2.55,t:'#9a948a',franja:['#d9c58b',4,2]},
 nogales:{m:LAD,c:'#8d4c38',f:'#86493a',paso:3.6,v:[2.1,1.35,.9],marco:'#4a3a33',h:2.75,t:'#a5382f',faja:'#c8a352'},
 portales:{m:LAD,c:'#97543f',f:'#8e523f',paso:3.4,v:[1.35,1.4,.85],marco:'#3c3532',h:2.65,t:'#75706a',baranda:['#2f2b2a',3]},
 pentagrama:{m:LAD,c:'#b9683f',f:'#ad6644',paso:3,v:[1.4,1.2,.95],marco:'#d8d4ca',h:2.55,t:'#8e8b85',franja:['#5c6266',4,1]},
 rosado:{m:LAD,c:'#b8705b',f:'#ad6b58',paso:3.2,v:[3,1.25,1.15],marco:'#5b5550',h:3.3,t:'#97928a'},
 naranja72:{m:LISO,c:'#c7842a',f:'#4c5054',paso:2.6,v:[2.45,1.15,1.15],marco:'#dcdad2',h:3.3,t:'#8f8c86',base:'sala'},
 planta:{m:LAD,c:'#a0614a',f:'#97604c',paso:9,v:[2.6,.7,5.6],marco:'#6c6a66',h:7.6,t:'#85837d'},
 azules:{m:LISO,c:'#cdb096',f:'#c2a68d',paso:3.1,v:[2.5,1.6,.75],marco:'#b99c83',vidrio:'#2549a6',h:3.1,t:'#b4afa6'},
 spai:{m:LAD,c:'#b8895e',f:'#ab805a',paso:4.4,v:[3.1,1.2,1.2],marco:'#4b4f50',h:3.6,t:'#8f9a90',copete:'#4d7a5e'},
 villa:{m:LISO,c:'#e3e2dc',f:'#d9d8d1',paso:3.6,v:[1.7,1.05,1],marco:'#7d3b30',h:2.45,t:'#3f6e50'},
 ele:{m:LAD,c:'#b79a74',f:'#a89070',paso:3,v:[1.4,1.4,.8],marco:'#4a4d50',h:2.55,t:'#5e6265',franja:['#3f4347',5,2],baranda:['#2b2e30',5]},
 modelia:{m:LAD,c:'#bb6a50',f:'#a8664f',paso:3.2,v:[1.25,1.25,.9],marco:'#d9d6cc',h:2.55,t:'#8b8a80',franja:['#5f8350',3,0]},
 matinata:{m:LAD,c:'#a85843',f:'#9b5443',paso:3.2,v:[1.7,1.3,.9],marco:'#d6d2c7',h:2.6,t:'#a5483a'},
 covadonga:{m:LAD,c:'#b8623f',f:'#ae6143',paso:4.4,v:[.62,1.35,.8],marco:'#5a4b44',h:2.6,t:'#9a7566',copete2:true},
 castilla:{m:LAD,c:'#b9643f',f:'#ad6142',paso:2.9,v:[1.15,1.15,.95],marco:'#dcd8cd',h:2.45,t:'#8f8a81',franja:['#6d6e66',6,3]},
 aralia:{m:LAD,c:'#b5653e',f:'#a56a4c',paso:4.8,v:[1.6,1.35,.85],marco:'#e0ddd3',h:2.55,t:'#878a8c',franja:['#878b8e',3,1],baranda:['#3a3d3f',3]},
 frigorifico:{m:LISO,c:'#4e6a4a',f:'#8a877c',paso:6,v:[2.4,.8,4.9],marco:'#c9c6bb',h:7.2,t:'#8b8982',base:'locales'},
 bodega:{m:LAD,c:'#9a6a4d',f:'#8f6a52',paso:4.2,v:[2.4,1.1,1.4],marco:'#8d8a80',h:3.6,t:'#8a8880',base:'portones'},
 bodegaGris:{m:LISO,c:'#a8a59b',f:'#99968c',paso:4.6,v:[2.6,1,1.5],marco:'#5b5e5d',h:3.6,t:'#85847e',base:'portones'},
 cubo:{m:LISO,c:'#2f6c62',f:'#3d776d',cortina:true,h:3.2,t:'#6e7775'},
 patio:{m:LAD,c:'#b2674a',f:'#a5644b',paso:5,v:[3.4,1.6,.95],marco:'#2d4056',h:3.2,t:'#8c867b',mural:true},
 chicala:{m:LAD,c:'#bd6c44',f:'#b0693f',paso:3.4,v:[1.5,1.25,.95],marco:'#dfdbd0',h:2.6,t:'#8f8a82',panel:['#d9a62e','#35559b']},
 garzon:{m:LAD,c:'#ad5e42',f:'#a25d45',paso:5.2,v:[3.6,1.4,1.4],marco:'#4a4f52',h:3.5,t:'#c9c6bd',borde:'#aaa79d'},
 panorama:{m:LAD,c:'#cb8c6b',f:'#bd866a',paso:2.8,v:[1.4,1.2,.9],marco:'#e4e0d6',h:2.5,t:'#a09a90',franja:['#8b8782',7,3]},
 islandia:{m:LISO,c:'#55585c',f:'#6a6c6e',paso:3,v:[1.7,1.55,.65],marco:'#d9d8d2',h:2.5,t:'#8f9192',franja:['#b4623c',4,1,LAD],franja2:['#c4c4be',4,3],baranda:['#2a2d2f',4]}
}
const de=(f,p,l,op)=>Object.fromEntries(l.map(id=>[id,[f,p,op]]))
// predio → [familia, pisos, opciones]
export const frentes={
 // Suba a la 80
 ...de('escuela',3,[2205505065]),2205521410:['super',1,{c:'#2c55b4'}],2205525569:['alpaso',4],...de('torres',6,[2205533884,2205533886,2205533888]),
 ...de('lagartos',6,[1919361460,687292736]),...de('nogales',5,[2208663078]),
 // 80 a la 26
 ...de('portales',5,[2208192235]),...de('pentagrama',14,[2208200407,2208200408]),2208200423:['naranja72',5],...de('rosado',3,[2208204488]),
 ...de('planta',1,[2207770141]),...de('azules',5,[2207774355,2207774357,2207774359,2207774360]),...de('spai',2,[2207327748]),2207778304:['wbc',7],
 // 26 a la 13
 ...de('villa',3,[2207335947,2207335949,2207335944,2207335951,2207335945,2207335952,2207335946,2207335953,2207340248,2207340255,2207340249,2207340256,2207340250,2207340251,2207340252,2207340253,2207340254,
  2207340259,2207340257,2207340258,2206905856,2207344196,2206909952,2207344197,2206909953,2206909954,2207344198,2206909955,2206909964,2206909956,2206909965,2206909957,2206909966,2206909958,2206909967,2206909959,2206909968,
  2206909960,2206909969,2206909961,2206909970,2206909962,2206909971,2206909963,2206909975,2206909976,2206909972,2206909977,2206909973,2206909978,2206909974,2206914091,2206914087,2206914092,2206914088,2206914089]),
 ...de('ele',13,[2206914053]),...de('modelia',6,[2206914095,2206918170,2206918171]),...de('matinata',6,[2206918168]),...de('covadonga',8,[2206504455,2206504454,2206504453,2206508559]),
 // 13 a las Américas
 ...de('frigorifico',1,[2206107248,2206107252,2206107241,2206107235]),...de('castilla',21,[2205701639,2205701640,2205701641,2205701642,2205705756]),
 ...de('bodega',2,[2205320803,2205320785,2205320749,2205320760,2205325058,2205325051]),...de('bodegaGris',2,[2205320786,2205320748,2205320759,2205325061,2205325057,2205325052]),...de('cubo',5,[2205320776]),
 ...de('aralia',12,[2204984841,2204984843,2204984834,2204984835]),
 // Américas a Bosa
 ...de('patio',2,[2204321280]),2203325956:['super',1,{c:'#2747a0',claraboya:true}],...de('chicala',3,[2203330054,2203330052,2202998294,2202998295,2202998272,2202998273,2202998274]),
 ...de('garzon',2,[2203334144]),...de('panorama',18,[2202691119,2202695507]),
 // Torres nuevas junto al Tunjuelito: el catastro todavía no las trae (caliDatos.js).
 ...de('islandia',20,[990130001,990130002,990130003])
}
export const sustituye=id=>id in frentes
const alFrente=(e,lejos=95)=>{const x=(e.a[0]+e.b[0])/2,z=(e.a[1]+e.b[1])/2,[d,q]=alEje(x,z);return d<lejos&&((q[0]-x)*e.v-(q[1]-z)*e.u)/d>.35}
// Paredes de abajo, por tipo.
const bases={
 *locales(q,e,F,y){for(let s=.5,i=0;s<e.L-3;s+=5.2,i++){const t=min(e.L-.4,s+4.8);q.paño('solid',['#8d9193','#5d5a55','#a5a7a4'][i%3],s,t,y+.1,y+3,.06);q.caja('solid',['#a32c28','#2b3f6b','#d8d4c8','#2f6b3f'][(i*3+1)%4],s,t,y+3.2,y+4.3,.25);if(i%6===5)yield}},
 *portones(q,e,F,y){for(let s=.6,i=0;s<e.L-3.4;s+=5.4,i++){const t=min(e.L-.5,s+4.4);q.paño('solid',['#5d6f54','#8f9290','#3f6a58','#6b5647'][(i*5+round(abs(e.a[0])))%4],s,t,y+.05,y+3.1,.06);for(const h of [.8,1.6,2.4])q.paño('solid','#4a4c48',s,t,y+h,y+h+.05,.07);if(i%6===5)yield}},
 *sala(q,e,F,y){
  q.paño('solid','#2f8a3f',0,e.L,y,y+4.2,.05);q.paño('glass','#66757c',.4,e.L-.4,y+4.3,y+5.6,.06);for(let s=1;s<e.L-4;s+=5.4)q.paño('solid','#5b2a28',s,s+4.6,y+.15,y+2.4,.08)
  yield;if(e.L<13)return;const t='SALA DE NEGOCIOS',ancho=anchoFrase(t.replace('G','C'),.08),g=min(1,(e.L-2)/ancho);q.caja('solid','#23482b',.6,e.L-.6,y+2.7,y+4,.3);rotulo(q,t,e.L/2-ancho*g*.45,y+3,g*.9,'#e3dd9a')
 }
}
// Las letras son las de la 80; la G y la W se arman aquí con los mismos trazos.
const G=[...arco(.42,.5,.38,.46,.25,1.75,9),[.46,.46,.8,.46],[.76,.12,.76,.46]],W=[[0,1,.22,0],[.22,0,.44,.72],[.44,.72,.66,0],[.66,0,.88,1]]
function rotulo(q,t,x,y,alto,c,o=.34){for(const k of t){if(k==='G'){for(const s of G)linea(q,s,x,y,alto,c,.15,o);x+=.94*alto}else{frase(q,k,x,y,alto,c,.15,o,0);x+=(anchoFrase(k)+(k===' '?0:.08))*alto}}}
function* bloque(w,r,y0,pie,F,pisos,op){
 const {n}=w,h=F.h,H=pisos*h+.35;let k=0
 for(const e of bordes(r)){
  const q=w.cara(e),fr=n===2&&e.L>1.6&&alFrente(e);k++
  if(!fr){q.lisa(F.f,y0,y0+H,pisos<2?2:pisos,!F.base&&pisos>1&&!F.copete2);if(n&&pie<y0-(n===2?.05:.7))q.paño('solid',F.f,0,e.L,pie,y0);continue}
  q.paño(F.m,F.c,0,e.L,pie,y0+H)
  if(F.cortina){for(let i=0;i<pisos;i++){q.paño('glass','#4f9484',.1,e.L-.1,y0+i*h+.35,y0+(i+1)*h,.05);q.paño('solid','#1f4b44',0,e.L,y0+i*h+.05,y0+i*h+.35,.08)}const m=max(1,round(e.L/1.7));for(let i=0;i<=m;i++)q.paño('solid','#24504a',max(0,e.L*i/m-.04),min(e.L,e.L*i/m+.04),y0,y0+H,.1);yield;continue}
  let desde=0;if(F.base&&e.L>4){yield* bases[F.base](q,e,F,y0);desde=F.h>5?0:F.base==='sala'?2:1}
  if(F.mural)for(let s=.4,i=0;s<e.L-2;s+=3.8,i++){const t=min(e.L-.3,s+3.5);q.paño('solid',['#c9cdd0','#d8d2c0','#9fb4bd'][i%3],s,t,y0+.1,y0+.9,.04);q.trazo([[.2,.1],[2.4,.3],[1.9,.75],[.5,.7]],s,y0,1,['#c65a34','#3f7f9c','#d9a33a'][(i*2)%3],.06)}
  const m=max(1,floor((e.L-.5)/F.paso)),s0=(e.L-m*F.paso)/2,[W0,A,B]=F.v
  for(let i=0;i<m;i++){
   const c=s0+(i+.5)*F.paso,ww=min(W0,F.paso-.1,e.L-.4),abre=i%6===5
   for(const g of [F.franja,F.franja2])if(g&&i%g[1]===g[2]&&e.L>7){const a=c-F.paso/2,b=c+F.paso/2;if(g[3])q.paño(g[3],g[0],a,b,y0+desde*h,y0+H,.04);else q.paño('solid',g[0],a,b,y0+desde*h,y0+H,.04)}
   if(F.pisoCiego&&i%3===1){q.paño('solid','#3c4347',c-.9,c+.9,y0+1.2,y0+2.4,.07);continue}
   const balcon=F.baranda&&i%F.baranda[1]===F.baranda[1]-2
   for(let j=desde;j<pisos;j++){
    const y=y0+j*h+B,cerca=j<(pisos>8?2:3),vidrio=F.vidrio??((i+j*3+k)%4?'#5b6b73':'#8c9698')
    if(F.panel&&(i+j)%2===0&&cerca)q.paño('solid',F.panel[(i>>1)%2],c-ww/2-.06,c+ww/2+.06,y-B+.1,y,.05)
    if(cerca)q.paño('solid',F.marco,c-ww/2-.08,c+ww/2+.08,y-.08,y+A+.08,.055)
    q.paño('glass',vidrio,c-ww/2,c+ww/2,y,y+A,.085)
    if(cerca&&ww>1.5)q.paño('solid',F.marco,c-.03,c+.03,y,y+A,.1)
    if(balcon){if(cerca)q.caja('solid',F.baranda[0],c-ww/2-.3,c+ww/2+.3,y-B+.05,y-B+1,.55);else q.paño('solid',F.baranda[0],c-ww/2-.3,c+ww/2+.3,y-B+.05,y-B+1,.3)}
   }
   if(abre)yield
  }
  if(F.faja)for(let j=1;j<=pisos;j++)q.paño('solid',F.faja,0,e.L,y0+j*h-.12,y0+j*h+.1,.05)
  if(F.borde)q.caja('solid',F.borde,0,e.L,y0+H-.1,y0+H+.9,.5)
  if(F.copete)q.caja('solid',F.copete,0,e.L,y0+H-.15,y0+H+.15,.25)
  if(F.copete2&&e.L>8)for(const [a,b,t] of [[.08,.36,1.4],[.45,.8,2.6]])q.caja(F.m,F.c,e.L*a,e.L*b,y0+H-.1,y0+H+t,.12)
  if(F===familias.spai&&e.L>40){q.caja('solid','#7e8487',0,e.L*.17,y0,y0+H+1.6,.8);for(let y=y0+.8;y<y0+H+1;y+=.75)q.paño('solid','#b9bfc1',.3,e.L*.17-.3,y,y+.38,.86);q.caja('solid','#25282b',e.L*.13,e.L*.17+.8,y0+H+1.5,y0+H+2.4,1)}
 }
 yield
 w.planta(r,y0+H,op.t??F.t)
}
// Casa de Villa del Pinar: dos aguas de teja verde con la cumbrera a lo largo.
function* villa(w,r,y0,pie){
 const F=familias.villa,{n}=w,H=3*F.h-.6,L=bordes(r)
 for(const e of L){
  const q=w.cara(e),fr=n===2&&e.L>4&&alFrente(e,60);if(!fr){q.lisa(F.f,y0,y0+H,3,true);continue}
  q.paño('solid',F.c,0,e.L,pie,y0+H);const m=max(1,floor(e.L/F.paso))
  for(let i=0;i<m;i++)for(let j=0;j<2;j++){const c=(i+.5)*e.L/m,y=y0+1+j*2.9;q.paño('solid',F.marco,c-.95,c+.95,y-.08,y+1.13,.05);q.paño('glass','#5b6b73',c-.85,c+.85,y,y+1.05,.08)}
 }
 yield
 const g=mayor(L),u=[g.u,g.v],v=[-g.v,g.u],s=r.map(p=>[p[0]*u[0]+p[1]*u[1],p[0]*v[0]+p[1]*v[1]]),[a,b,c,d]=[min(...s.map(p=>p[0]))-.3,max(...s.map(p=>p[0]))+.3,min(...s.map(p=>p[1]))-.4,max(...s.map(p=>p[1]))+.4],m=(c+d)/2,y=y0+H,t=y+min(2.6,(d-c)*.24)
 const P=(i,j,h)=>[i*u[0]+j*v[0],h,i*u[1]+j*v[1]]
 const cara=(m,p,c,arriba)=>{const [A,B,C]=p,N=[(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]),(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])];if(N[0]*arriba[0]+N[1]*arriba[1]+N[2]*arriba[2]<0)p=[...p].reverse();w.pon(m,p,c)}
 cara('solid',[P(a,c,y),P(b,c,y),P(b,m,t),P(a,m,t)],F.t,[0,1,0]);cara('solid',[P(a,d,y),P(b,d,y),P(b,m,t),P(a,m,t)],'#376347',[0,1,0])
 cara('solid',[P(a+.3,c+.4,y-.05),P(a+.3,d-.4,y-.05),P(a+.3,m,t-.1)],F.c,[-u[0],0,-u[1]]);cara('solid',[P(b-.3,c+.4,y-.05),P(b-.3,d-.4,y-.05),P(b-.3,m,t-.1)],F.c,[u[0],0,u[1]])
}
// Centro comercial Alpaso: vitrinas abajo y paneles gris azulados con una ola de ventanas oscuras escalonadas.
function* alpaso(w,r,y0,pie){
 const {n}=w,H=17.5,b=4.6,N=10,g=(H-b)/N;let s=0
 for(const e of bordes(r)){
  const q=w.cara(e),fr=n===2&&alFrente(e,140)
  if(!fr){q.paño('solid','#6f8494',0,e.L,pie,y0+H);if(n)q.paño('solid','#3a4146',0,e.L,y0,y0+b-.6,.05);s+=e.L;continue}
  q.paño('solid','#6f8aa0',0,e.L,pie,y0+H);q.paño('glass','#56666f',0,e.L,y0+.2,y0+b-.9,.05);q.caja('solid','#d5d8d8',0,e.L,y0+b-.8,y0+b-.35,.5)
  const m=max(1,round(e.L/2.7)),l=e.L/m
  for(let i=0;i<m;i++){
   // X(s) crece hacia la derecha de quien mira; el recorrido va al revés para que la ola siga de cara en cara.
   const c=s+e.L-(i+.5)*l,o=round(4.6+2.6*sin(c/15)+(floor(c/5.4)%2)*.6)
   for(let j=0;j<N;j++){const v=j===o||j===o+1&&floor(c/2.7)%3!==0,t=(floor(c/2.7)*7+j*5)%4;if(!v&&t>1)continue;q.paño(v?'glass':'solid',v?'#262d33':t?'#7f99ad':'#60798d',i*l+(v?.05:.02),(i+1)*l-(v?.05:.02),y0+b+j*g+.03,y0+b+(j+1)*g-.03,v?.09:.04)}
   if(i%8===7)yield
  }
  s+=e.L
 }
 yield;w.planta(r,y0+H,'#a5a7a5')
}
// SuperCADE: un piso con vidriera corrida bajo una cubierta azul que vuela.
function* supercade(w,r,y0,pie,op){
 const {n}=w,H=6.2
 for(const e of bordes(r)){
  const q=w.cara(e);q.paño('solid','#cbbfa4',0,e.L,pie,y0+H);if(!n)continue
  q.caja('solid',op.c,0,e.L,y0+H-.5,y0+H+.35,n===2?1.1:.3)
  if(n<2||e.L<5)continue
  q.paño('glass','#5d6f78',.4,e.L-.4,y0+.5,y0+4.4,.06);const m=max(1,round(e.L/3.2));for(let i=0;i<=m;i++)q.caja('solid','#e2ddcf',max(0,e.L*i/m-.12),min(e.L,e.L*i/m+.12),y0,y0+H-.5,.3);yield
 }
 w.planta(r,y0+H+.35,op.c)
 if(op.claraboya&&n){const x=r.reduce((s,p)=>s+p[0]/r.length,0),z=r.reduce((s,p)=>s+p[1]/r.length,0),y=y0+H,p=i=>[x+7*cos(i/12*2*PI),y+.75,z+7*sin(i/12*2*PI)];for(let i=0;i<12;i++)w.pon('solid',[[x,y+2.2,z],p(i+1),p(i)],i%2?'#b9b48e':'#a8a37f')}
}
// World Business Center: paneles color carbón, muro cortina y las tres letras del aviso con su hoja.
function* wbc(w,r,y0,pie){
 const {n}=w,h=3.7,H=7*h+1,c='#33383d',L=bordes(r),m=mayor(L.filter(e=>alFrente(e)))
 for(const e of L){
  const q=w.cara(e);if(n<2||!alFrente(e)||e.L<4){q.lisa('#3d4347',y0,y0+H,7,true);continue}
  q.paño('solid',c,0,e.L,pie,y0+H);const a=e===m?e.L*.05:.4,b=e===m?e.L*.62:e.L-.4
  for(let i=0;i<6;i++){q.paño('glass','#4a5e6c',a,b,y0+3.9+i*h+.7,y0+3.9+(i+1)*h-.05,.06);q.paño('solid','#22272b',a,b,y0+3.9+i*h,y0+3.9+i*h+.7,.08)}
  const k=max(1,round((b-a)/2));for(let i=0;i<=k;i++)q.paño('solid','#2a3035',a+(b-a)*i/k-.04,a+(b-a)*i/k+.04,y0+3.9,y0+H-1,.1)
  q.paño('glass','#3d4a52',a,b,y0+.2,y0+3.6,.06);for(let y=y0+4.6;y<y0+H;y+=1.2)q.paño('solid','#272b2f',b+.1,e.L,y,y+.05,.04)
  yield
  if(e!==m)continue
  const g=2.5,x=e.L*.68,y=y0+4.6,o=.14,bl='#e4e8ea';for(const s of W)linea(q,s,x,y,g,bl,.13,o);frase(q,'BC',x+g*1.02,y,g,bl,.13,o,.1);q.trazo([[.2,1.1],[.5,1.25],[.62,1.62],[.3,1.45]],x,y,g,bl,o);q.trazo([[.2,1.1],[.05,1.35],[-.06,1.3],[.02,1.16]],x,y,g,bl,o);q.paño('solid',bl,x,x+g*2.75,y-.75,y-.5,o)
 }
 w.planta(r,y0+H,'#5d6164')
}
export function* dibujarFrentes(b,n,d,altura,T){
 const w=pluma(b,altura,T,n)
 for(const [num,,,r] of d[1]){
  const f=frentes[num];if(!f)continue
  const [nombre,pisos,op={}]=f,cotas=r.map(q=>altura(q[0],q[1])),y0=[...cotas].sort((a,b)=>a-b)[cotas.length>>1]+.18,pie=min(...cotas)-.4
  if(nombre==='alpaso')yield* alpaso(w,r,y0,pie)
  else if(nombre==='super')yield* supercade(w,r,y0,pie,op)
  else if(nombre==='wbc')yield* wbc(w,r,y0,pie)
  else if(nombre==='villa')yield* villa(w,r,y0,pie)
  else yield* bloque(w,r,y0,pie,familias[nombre],pisos,op)
  yield
 }
}
