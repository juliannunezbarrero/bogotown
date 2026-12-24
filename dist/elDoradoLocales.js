// Interior de la T1 · locales: cafés, comidas, tiendas y servicios.
// La colisión deja 1,2 m libres desde el frente; la trastienda que se ve más
// adentro queda detrás del mostrador o de la mercancía y nunca se pisa.
import {F1,F2,F3,LOSA,locales} from './elDoradoPlano.js'
import {crema,acero,oscuro,carbon} from './elDoradoPiezas.js'
import {deLocal,marco} from './elDoradoTrazos.js'
import {graficas} from './elDoradoGraficas.js'
import {mobiliario} from './elDoradoMobiliario.js'
const {PI,cos,sin,max,min,floor,ceil,round,abs,hypot}=Math
const inox=0xaeb4b6,calida=0xffe2b4,fria=0xf4faff
const HB=2.72,H=3.5,HC=3.06
// Carácter de cada marca: [color, acabado] de muros, piso, pilastras, banda y barra.
const estilo={
 'Juan Valdez Café':{muro:[0x5a3822,'madera'],piso:[0x8b7f72,'piedra'],pil:[0x6b4326,'madera'],banda:[0x5f161b,'panel'],barra:[0x7a4a2a,'madera'],tapa:0xe6dfd0,r:0xc9a15a,frente:'listones',lamp:0x5f161b},
 'OMA':{muro:[0xe9e4da,'laminado'],piso:[0x3b3632,'piedra'],pil:[0x17120f,'laminado'],banda:[0x17120f,'panel'],barra:[0x1d1916,'laminado'],tapa:0xf0ece4,r:0xc4262e,frente:'franja',lamp:0xc4262e},
 'Tostao\'':{muro:[0xc79a62,'madera'],piso:[0x9a7a58,'madera'],pil:[0x2a2320,'metal'],banda:[0x38200f,'madera'],barra:[0xb98a55,'madera'],tapa:0x3a2a1e,r:0xd9902f,frente:'tablas',lamp:0x24201d},
 'Dunkin\'':{muro:[0xf6efe4,'laminado'],piso:[0xd8d2c8,'piedra'],pil:[0xee6a1c,'laminado'],banda:[0xfbf6ee,'panel'],barra:[0xfbf6ee,'laminado'],tapa:0xf4f1ea,r:0xd81f72,frente:'ondas',onda:0xee6a1c,lamp:0xee6a1c},
 'Café Quindío':{muro:[0xf1ead9,'concreto'],piso:[0xa85a38,'piedra'],pil:[0xb39a4a,'madera'],banda:[0x234a2e,'madera'],barra:[0xf1ead9,'concreto'],tapa:0x7a4a2a,r:0xc0392b,frente:'zocalo',lamp:0xb98a4a},
 'Crepes & Waffles':{muro:[0x9a5636,'piedra'],piso:[0x6e4a32,'madera'],pil:[0x8d4d30,'piedra'],banda:[0x2a1a12,'madera'],barra:[0x8d4d30,'piedra'],tapa:0x3a2417,r:0xb98b52,frente:'arcos',lamp:0x2a1a12},
 'El Corral':{muro:[0xe8e4da,'laminado'],piso:[0x5c5a57,'piedra'],pil:[0xa51d22,'laminado'],banda:[0xa51d22,'panel'],barra:[0xa51d22,'laminado'],tapa:0x24211f,r:0xf0b428,frente:'ajedrez',lamp:0x24211f},
 'Frisby':{muro:[0xf5efe2,'laminado'],piso:[0xb9b2a6,'piedra'],pil:[0xd11f28,'laminado'],banda:[0xd11f28,'panel'],barra:[0xd11f28,'laminado'],tapa:0xf1ede4,r:0xf8c62b,frente:'rayas',lamp:0xf8c62b},
 'Kokoriko':{muro:[0xf2dfae,'laminado'],piso:[0x8a5a3c,'piedra'],pil:[0x9c1c16,'laminado'],banda:[0xeeb01c,'panel'],barra:[0xeeb01c,'laminado'],tapa:0x5c2a1a,r:0x9c1c16,frente:'franja',lamp:0x9c1c16},
 'Sandwich Qbano':{muro:[0xd9b98a,'madera'],piso:[0x7d7468,'piedra'],pil:[0x1f5a37,'laminado'],banda:[0x1f5a37,'panel'],barra:[0xc9925a,'madera'],tapa:0x2b2622,r:0xee7a22,frente:'listones',lamp:0xee7a22},
 'Farmacia':{muro:[0xf2f5f1,'laminado'],piso:[0xdfe5e0,'laminado'],pil:[0xf2f5f1,'laminado'],banda:[0x0f7a4c,'panel'],r:0x8fe0b4},
 'Artesanías de Colombia':{muro:[0xe3cfa8,'concreto'],piso:[0x9c6540,'madera'],pil:[0x7a4526,'madera'],banda:[0x8c3f1c,'madera'],r:0xe4a63c},
 'Librería':{muro:[0x4a3426,'madera'],piso:[0x7d5a3c,'madera'],pil:[0x22314e,'madera'],banda:[0x22314e,'madera'],r:0xc9a15a},
 'Cambios · Exchange':{muro:[0xdfe4e6,'laminado'],piso:[0x59636a,'tela'],pil:[0x123a54,'laminado'],banda:[0x123a54,'panel'],barra:[0xe9ecec,'laminado'],tapa:0x20262b,r:0xf3c12c,frente:'franja'},
 'SIM y wifi':{muro:[0xeaf1f5,'laminado'],piso:[0xc9d2d8,'laminado'],pil:[0x1467a0,'laminado'],banda:[0x1467a0,'panel'],barra:[0xf4f7f9,'laminado'],tapa:0x1467a0,r:0x6fe3e0,frente:'ondas',onda:0x1467a0},
 'Envío de equipaje':{muro:[0xd9dcdc,'laminado'],piso:[0x6b7075,'goma'],pil:[0x2b455e,'laminado'],banda:[0x2b455e,'panel'],barra:[0x2b455e,'laminado'],tapa:0xd5d8d8,r:0xf08a2a,frente:'rayas'}
}
estilo['Cambio de moneda']=estilo['Cambios · Exchange']

// Cuarto visto desde el frente: tres muros, cielo y piso con normales hacia adentro.
function cuarto(M,l,D,e,fondo=e.muro){
 const k=max(1,ceil(l/3)),x=i=>.16+(l-.32)*i/k
 M.usa(e.muro[1])
 for(const [s,n] of [[.16,1],[l-.16,-1]])M.cara([[s,0,0],[s,0,D],[s,HC,D],[s,HC,0]],[n,0,0],e.muro[0])
 M.usa(fondo[1]);for(let i=0;i<k;i++)M.cara([[x(i),0,D],[x(i+1),0,D],[x(i+1),HC,D],[x(i),HC,D]],[0,0,-1],fondo[0])
 M.usa(e.piso[1]);for(let i=0;i<k;i++)M.cara([[x(i),.02,0],[x(i+1),.02,0],[x(i+1),.02,D],[x(i),.02,D]],[0,1,0],e.piso[0])
 M.usa('panel');for(let i=0;i<k;i++)M.cara([[x(i),HC,.3],[x(i+1),HC,.3],[x(i+1),HC,D],[x(i),HC,D]],[0,-1,0],e.techo??0x8f8a82)
 M.usa('luminoso',true)
 for(let i=0,n=floor(l/1.7);i<n;i++)for(const d of [1.3,D-.7])M.disco((i+.5)*l/n,HC-.012,d,.075,calida,6,0,-1)
}
// Caja del local, banda, pilastras, letrero corpóreo y medallón en bandera.
function casco(M,G,L,nombre,l,h,F,e){
 const [u0,v0,u1,v1,n,cara]=L
 // Costado pegado a otro local: nadie lo ve.
 const pega=a=>cara!=='e'&&locales.some(q=>q!==L&&q[4]===n&&q[5]===cara&&(a?q[0]===u1:q[2]===u0)&&abs(q[cara==='n'?1:3]-(cara==='n'?v0:v1))<.1)
 M.usa('panel');M.caja(0,l,.02,F,0,h,crema,'af'+(pega(0)?'i':'')+(pega(1)?'r':''))
 // Zócalo de los costados y la espalda que dan al hall, con cajas de luz.
 if(n>1){M.usa('metal',true);M.caja(-.03,l+.03,.4,F+.03,0,.14,oscuro,'atf')}
 if(n===3||n===2&&cara==='n'){
  const luces=(Q,a,b,k)=>{for(let i=0,m=max(1,floor((b-a)/4.2));i<m;i++){const s=a+(i+.5)*(b-a)/m,z=(i+k)%3===1,w=z?1.35:.6;Q.usa('metal',true);Q.caja(s-w-.05,s+w+.05,-.07,0,.75,z?2.15:2.58,oscuro,'d');Q.impreso(s-w,s+w,.8,z?2.1:2.53,-.074,z?G.colombia():G.afiche((i*2+k)%7))}Q.usa('metal',true);Q.caja(a,b,-.02,0,2.86,2.9,acero,'d')}
  luces(deEspalda(M,l,F),0,l,L[0]&3)
  if(!pega(0))luces(costado(M,0,.4,1),0,F-.4,1);if(!pega(1))luces(costado(M,l,.4,-1),0,F-.4,2)
 }
 M.usa('panel');M.placa(0,l,H,h,-.04,crema)
 M.usa(e.pil[1])
 for(const s of [-.012,l-.268])M.caja(s,s+.28,-.08,.42,0,HB,e.pil[0],'at')
 M.usa('metal',true);for(const s of [0,l-.28])M.caja(s-.015,s+.295,-.1,.44,0,.13,oscuro,'ad')
 M.usa(e.banda[1]);M.caja(-.012,l+.012,-.12,.36,HB,H,e.banda[0],'')
 M.usa('metal',true);M.caja(-.03,l+.03,-.17,.0,H-.05,H+.03,e.r,'d');M.caja(0,l,-.15,-.12,HB-.02,HB+.05,e.r,'d');M.caja(.28,l-.28,-.02,.05,0,.026,acero,'ad')
 M.usa('luminoso',true);M.caja(.3,l-.3,.06,.12,HB-.018,HB-.002,calida,'td')
 const w=G.ancho(nombre)/64*.58,c=l/2,y=HB+.4
 M.usa('luminoso');M.caja(c-w/2-.06,c+w/2+.06,-.155,-.12,y-.34,y+.34,calida,'ad')
 M.usa('metal');M.caja(c-w/2-.015,c+w/2+.015,-.23,-.155,y-.305,y+.305,e.r,'d')
 M.impreso(c-w/2,c+w/2,y-.29,y+.29,-.234,G.letrero(nombre))
 // En las bandas largas el medallón se repite a los lados del nombre.
 if(l>12)for(const s of [l*.17,l*.83]){M.usa('metal',true);M.caja(s-.27,s+.27,-.16,-.12,y-.27,y+.27,e.r,'d');M.impreso(s-.24,s+.24,y-.24,y+.24,-.164,G.medallon(nombre))}
 M.usa('metal',true);M.barra([.14,y+.40,-.1],[.14,y+.40,-.94],.018,oscuro,4);M.caja(.105,.175,-.9,-.3,y-.3,y+.3,oscuro,'')
 M.bandera(.14,-.6,y,.4,G.medallon(nombre))
 M.usa('liso')
}
// --- Piezas menores -----------------------------------------------------------
const trigo=[0xc98a45,0xdba459,0xb8752f,0xe3b873]
const bocado={
 pan:(M,s,d,y,i)=>M.torno(s,d,y,[[.075,0],[.08,.03],[.035,.066]],trigo[i%4],5,true,i),
 torta(M,s,d,y,i){const c=[[0x6b3a1e,0xf4e2c3],[0xe8c57e,0xc43b4d],[0xf1ddb4,0x4a2412]][i%3];M.torno(s,d,y,[[.105,0],[.105,.07],[.1,.1]],c,7);if(i%4===1)M.cil(s,d,.024,y+.1,y+.125,0xb8232f,4,.012)},
 dona(M,s,d,y,i){const c=[0xe9b877,0xee6fa5,0x54290f,0xf6ead2][i%4];M.torno(s,d,y,[[.074,0],[.076,.03],[.026,.042]],[0xc98842,c],7,false,i);M.disco(s,y+.024,d,.03,0x6e431f,4)},
 sandwich(M,s,d,y,i){M.caja(s-.08,s+.08,d-.045,d+.045,y,y+.026,0xc98b45,'atd');M.caja(s-.084,s+.084,d-.05,d+.05,y+.026,y+.045,i%2?0x7da53c:0xd9584a,'atd');M.caja(s-.08,s+.08,d-.045,d+.045,y+.045,y+.075,0xd59a52,'ad')},
 pollo(M,s,d,y,i){M.torno(s,d,y,[[.055,0],[.08,.035],[.035,.08]],[0xb9691f,0xd08a35][i%2],5,true,i)}
}
const vaso=(M,s,d,y,c=0xf4f0e8,n=1)=>{const h=y+.1+(n-1)*.022;M.cil(s,d,.028,y,y+.1,c,6,.04,false);if(n>1)M.cil(s,d,.036,y+.1,h,0xd9d3c6,6,.036,false);M.disco(s,h,d,.04,n>1?c:0x3b2214,6)}
const botella=(M,s,d,y,c,t=0xf4f0e8,g=.032,h=.2)=>M.torno(s,d,y,[[g,0],[g,h*.68],[g*.35,h*.84],[g*.35,h]],[c,c,t],5,false)
const bomba=(M,s,d,y,c)=>{M.torno(s,d,y,[[.036,0],[.036,.15],[.012,.17],[.012,.21]],[c,c,0xe9e9e4],6);M.caja(s-.008,s+.008,d-.06,d+.01,y+.205,y+.22,0xe9e9e4,'a')}
// Caja registradora con pantalla, visor del cliente, datáfono y propinas.
function registradora(M,G,s,y=1.07){
 M.usa('laminado',true);M.caja(s-.2,s+.2,.56,.92,y,y+.09,carbon,'a');M.caja(s-.025,s+.025,.72,.77,y+.09,y+.22,oscuro,'at')
 M.caja(s-.19,s+.19,.70,.74,y+.2,y+.47,carbon,'');M.impreso(s-.17,s+.17,y+.22,y+.45,.745,G.pantalla(),0xffffff,0,true)
 M.impreso(s-.09,s+.09,y+.3,y+.41,.696,G.pantalla(),0xbfd4dc)
 M.tira(s+.30,s+.39,[[.36,y],[.36,y+.03],[.54,y+.09],[.54,y]],0x22272b);M.cara([[s+.31,y+.055,.42],[s+.38,y+.055,.42],[s+.38,y+.075,.48],[s+.31,y+.075,.48]],[0,.94,-.33],0x8fd6c4)
 for(const [a,n] of [[s+.30,-1],[s+.39,1]])M.cara([[a,y,.36],[a,y,.54],[a,y+.09,.54],[a,y+.03,.36]],[n,0,0],0x22272b)
 M.cil(s-.33,.5,.05,y,y+.13,0xcfe0dd,7,.05,false);M.disco(s-.33,y+.06,.5,.045,0xd8b85a,7)
}
function lampara(M,s,d,y,c,forma=0){
 M.usa('metal',true);M.barra([s,HC,d],[s,y+.24,d],.008,carbon,3)
 M.torno(s,d,y,forma?[[.15,0],[.13,.11],[.03,.24]]:[[.17,0],[.045,.18],[.03,.26]],c,8,false)
 M.usa('luminoso',true);M.disco(s,y+.02,d,.13,calida,7,0,-1)
}
function vasos(M,s,d,y,c){M.usa('laminado',true);for(let i=0;i<5;i++)vaso(M,s+i*.095,d+(i%2)*.03,y,i%2?0xf4f0e8:c,4+(i*3)%5)}
// Máquina de espresso: carcasa curva, dos grupos, lanzas de vapor y tazas arriba.
function espresso(M,s,d,y,c){
 M.usa('metal',true)
 for(const x of [-.36,.36])for(const z of [.05,.42])M.cil(s+x,d+z,.022,y,y+.06,carbon,5)
 M.tira(s-.42,s+.42,[[d+.02,y+.06],[d-.01,y+.2],[d,y+.38],[d+.07,y+.45],[d+.46,y+.45]],[c,inox,c,inox])
 for(const [x,n] of [[-.42,-1],[.42,1]])M.cara([[s+x,y+.06,d+.02],[s+x,y+.06,d+.46],[s+x,y+.45,d+.46],[s+x,y+.45,d+.07],[s+x,y+.38,d]],[n,0,0],inox)
 M.caja(s-.42,s+.42,d+.36,d+.46,y+.27,y+.45,inox,'atf');M.caja(s-.4,s+.4,d+.42,d+.55,y+.06,y+.1,carbon,'a')
 for(const x of [-.2,.2]){M.cil(s+x,d+.5,.04,y+.24,y+.3,inox,7);M.barra([s+x,y+.24,d+.5],[s+x,y+.21,d+.62],.013,carbon,4)}
 for(const x of [-.38,.38])M.barra([s+x,y+.32,d+.48],[s+x,y+.12,d+.55],.008,inox,3)
 M.barra([s-.4,y+.5,d+.08],[s+.4,y+.5,d+.08],.008,inox,3)
 M.usa('laminado',true);for(let i=0;i<7;i++)M.cil(s-.34+i*.113,d+.17+(i%2)*.09,.035,y+.45,y+.505,i%3?0xf6f3ec:c,6,.042)
}
function molino(M,s,d,y,c){M.usa('metal',true);M.caja(s-.08,s+.08,d-.02,d+.2,y,y+.26,c,'a');M.caja(s-.055,s+.055,d-.1,d-.02,y,y+.025,carbon,'a');M.torno(s,d+.08,y+.26,[[.045,0],[.095,.12],[.095,.2]],[0x3f2212,0x9db3b0],7);M.cil(s,d+.08,.1,y+.46,y+.475,carbon,7)}
// Nevera vertical con la mercancía iluminada adentro.
function nevera(M,s0,s1,d,h,uv,c,rot=fria){
 M.usa('laminado');M.caja(s0,s1,d,d+.66,0,h,c,'af')
 M.usa('luminoso',true);M.placa(s0+.02,s1-.02,h-.2,h-.02,d-.004,rot)
 M.usa('metal',true);M.caja(s0,s1,d-.02,d,0,.17,carbon,'ad');for(const [a,b] of [[s0,s0+.045],[s1-.045,s1]])M.caja(a,b,d-.03,d,.17,h-.2,oscuro,'ad')
 M.caja(s0,s1,d-.03,d,h-.235,h-.2,oscuro,'d');M.caja(s1-.075,s1-.055,d-.07,d-.03,.75,1.35,inox,'')
 M.impreso(s0+.045,s1-.045,.17,h-.235,d-.004,uv);M.vidrio(s0+.045,s1-.045,.17,h-.235,d-.026,.06)
}
// Vitrina curva de mostrador: tres bandejas, luz arriba y precio en cada fila.
function* vitrina(M,s0,s1,tipos,e){
 M.usa(e.barra[1]);M.caja(s0,s1,.36,.95,.1,.52,e.barra[0],'at');M.usa('metal',true);M.caja(s0+.03,s1-.03,.42,.93,0,.1,carbon,'atd')
 M.caja(s0-.02,s1+.02,.34,.96,.52,.56,inox,'a');M.caja(s0-.02,s1+.02,.60,.96,1.37,1.41,inox,'')
 for(const s of [s0,s1])M.caja(s-.014,s+.014,.62,.65,.56,1.37,inox,'at')
 M.tira(s0,s1,[[.355,.56],[.36,1.0],[.40,1.18],[.49,1.31],[.62,1.38]],0xe4efee,'tabique',1,{alfa:.09})
 for(const [s,n] of [[s0,-1],[s1,1]])M.cara([[s,.56,.355],[s,.56,.95],[s,1.38,.95],[s,1.38,.62],[s,1.0,.36]],[n,0,0],0xe4efee,'tabique',{alfa:.08})
 M.usa('luminoso',true);M.caja(s0+.03,s1-.03,.60,.64,1.345,1.368,calida,'t');M.caja(s0+.03,s1-.03,.9,.92,.86,.875,calida,'t')
 for(const [j,[y,d,f]] of [[.57,.40,.90],[.85,.52,.90],[1.10,.64,.92]].entries()){
  M.usa('metal',true);M.caja(s0+.02,s1-.02,d,f,y,y+.014,j?0xd7dedd:0xf3efe6,j?'d':'ad')
  const n=max(2,floor((s1-s0-.1)/.26))
  M.usa('tela',true)
  for(let i=0;i<n;i++){
   if((i*7+j*5)%11===4)continue
   const g=tipos[(j+floor(i/5))%tipos.length]
   for(let k=0;k<(j||g==='torta'||i%2?1:2);k++)bocado[g](M,s0+.13+i*(s1-s0-.26)/(n-1),d+.12+k*.21,y+.014,i+j*3+k)
  }
  M.usa('laminado',true);for(let i=0;i<n;i+=3)M.placa(s0+.1+i*.26,s0+.19+i*.26,y+.014,y+.06,d+.01,0xfaf6ec)
  yield
 }
}
// Barra con zócalo hundido, frente trabajado, tapa volada y luz rasante.
function barra(M,s0,s1,e){
 const [c,ac]=e.barra,h=1.0,l=s1-s0
 M.usa('metal',true);M.caja(s0+.03,s1-.03,.45,.93,0,.1,carbon,'atd')
 M.usa(ac);M.caja(s0,s1,.40,.95,.1,h,c,'at')
 M.usa('piedra');M.caja(s0-.02,s1+.02,.30,1.0,1.02,1.07,e.tapa,'');M.usa('metal',true);M.caja(s0,s1,.42,.94,h,1.02,oscuro,'at')
 M.usa('luminoso',true);M.caja(s0+.02,s1-.02,.375,.392,h-.03,h-.008,calida,'d')
 M.usa(ac,true)
 const f=e.frente
 if(f==='listones')for(let s=s0+.04;s<s1-.08;s+=.2)M.caja(s,s+.1,.362,.40,.14,h-.06,0x8d5a34,'atd')
 if(f==='tablas')for(let j=0;j<4;j++)M.caja(s0,s1,.37+(j%2)*.012,.40,.13+j*.21,.32+j*.21,[0xa97a48,0xc2935c,0x9b6c3e,0xb98a55][j],'ad')
 if(f==='franja'){M.caja(s0,s1,.38,.40,.66,.80,e.r,'ad');M.usa('metal',true);M.caja(s0,s1,.375,.40,.83,.845,inox,'ad')}
 if(f==='rayas')for(const y of [.24,.44,.64])M.caja(s0,s1,.385,.40,y,y+.09,e.r,'ad')
 // Medias cañas verticales de color alternado.
 if(f==='ondas')for(let i=0,n=max(3,floor(l/.42));i<n;i++){const s=s0+(i+.5)*l/n,r=l/n*.46;M.tiraV(s,.40,r,.14,.90,[e.onda,0xf4efe6,e.r][i%3])}
 if(f==='zocalo'){ // zócalo pintado de casa cafetera, con calados de color
  M.caja(s0,s1,.375,.40,.1,.5,e.r,'ad');M.caja(s0,s1,.37,.40,.5,.55,0xe0b23f,'ad')
  for(let s=s0+.3;s<s1-.5;s+=1.1){M.caja(s,s+.55,.38,.40,.62,.92,0x2f6f9e,'ad');for(let i=0;i<4;i++)M.caja(s+.05+i*.125,s+.115+i*.125,.37,.38,.65,.89,0xe0b23f,'atd')}
 }
 if(f==='arcos')for(let s=s0+.15;s<s1-.9;s+=1.05){ // nichos de arco en el ladrillo
  const q=[[s,.18],[s+.8,.18],[s+.8,.6]];for(let i=1;i<6;i++)q.push([s+.4+.4*cos(i/6*PI),.6+.28*sin(i/6*PI)]);q.push([s,.6])
  M.cara(q.map(([a,b])=>[a,b,.394]),[0,0,-1],0x3a2417)
  for(let i=0;i<6;i++){const p=(t,r)=>[s+.4+r*cos(t/6*PI),.6+r*.7*sin(t/6*PI),.385];M.cara([p(i,.4),p(i+1,.4),p(i+1,.49),p(i,.49)],[0,0,-1],0xc07a50)}
 }
 if(f==='ajedrez')for(let j=0,n=floor(l/.19);j<2;j++)for(let i=0;i<n;i++)M.placa(s0+i*l/n,s0+(i+1)*l/n,.62+j*.16,.78+j*.16,.394,(i+j)%2?0x17120f:0xf6f2ea)
}
// Cartas luminosas colgadas sobre quien atiende.
function cartas(M,G,nombre,s0,s1){
 for(let s=s0,i=0;;i++){
  const t=i%3,w=t===1?.87:1.86;if(s+w>s1)break
  M.usa('metal',true);M.caja(s-.025,s+w+.025,1.44,1.5,2.0,2.72,oscuro,'d');for(const x of [s+.12,s+w-.12])M.barra([x,2.72,1.47],[x,HC,1.47],.01,acero,3)
  M.impreso(s,s+w,2.025,2.697,1.436,t===1?G.estrella(nombre):G.menu(nombre,t?1:0));s+=w+.09
 }
}
// Estante de fondo: parales, entrepaños y mercancía de frente.
function estante(M,s0,s1,d,f,ys,alto,uvs,c,modulo=1.6){
 const tope=ys.at(-1)+alto
 M.usa('madera');M.caja(s0,s1,d+f-.02,d+f,ys[0]-.05,tope+.06,c,'ad')
 const n=max(1,round((s1-s0)/1.3));M.usa('madera',true)
 for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;M.caja(s-.018,s+.018,d-.01,d+f,ys[0]-.05,tope+.06,c,'ad')}
 M.caja(s0,s1,d-.01,d+f,tope+.03,tope+.06,c,'d')
 for(const [j,y] of ys.entries()){
  M.usa('madera',true);M.caja(s0,s1,d,d+f,y-.03,y,c,'d')
  M.mercancia(s0+.02,s1-.02,y,y+alto*.86,d+.05+(j%2)*.02,uvs,modulo,0xe6e2da,j)
  M.usa('luminoso',true);const z=y+alto-(j===ys.length-1?0:.04);M.caja(s0+.03,s1-.03,d+.01,d+.03,z,z+.01,calida,'td')
 }
}
// --- Cocinas y trastiendas ----------------------------------------------------
function meson(M,s0,s1,d,c=inox,ac='metal'){M.usa(ac);M.caja(s0,s1,d,d+.66,.1,.88,c,'atd');M.usa('metal',true);M.caja(s0-.02,s1+.02,d-.03,d+.68,.88,.92,inox,'d');for(let s=s0+.6;s<s1;s+=.6){M.placa(s-.006,s+.006,.14,.84,d-.004,oscuro);M.placa(s-.4,s-.2,.77,.79,d-.02,oscuro)}}
function campana(M,s0,s1,d,c=inox){
 M.usa('metal');M.tira(s0,s1,[[d-.1,1.96],[d-.1,2.08],[d+.3,2.42],[d+.3,HC]],c);M.cara([[s0,1.96,d-.1],[s1,1.96,d-.1],[s1,1.96,d+.7],[s0,1.96,d+.7]],[0,-1,0],0x5e6466)
 for(const [s,n] of [[s0,-1],[s1,1]])M.cara([[s,1.96,d-.1],[s,1.96,d+.7],[s,2.42,d+.7],[s,2.42,d+.3],[s,2.08,d-.1]],[n,0,0],c)
 M.usa('luminoso',true);for(let s=s0+.4;s<s1-.2;s+=.9)M.caja(s,s+.4,d+.08,d+.16,1.945,1.958,calida,'t')
}
function parrilla(M,s0,s1,d){ // plancha con carne y llama baja
 M.usa('metal',true);M.caja(s0,s1,d,d+.55,.92,1.06,carbon,'a');for(let s=s0+.05;s<s1-.04;s+=.07)M.cara([[s,1.064,d+.03],[s+.02,1.064,d+.03],[s+.02,1.064,d+.5],[s,1.064,d+.5]],[0,1,0],0x5b6164)
 M.usa('luminoso',true);M.placa(s0+.06,s1-.06,.95,.975,d-.006,0xff8a2e)
 M.usa('tela',true);for(let i=0;i<floor((s1-s0)/.17)-1;i++)for(const z of [.14,.34])if((i*3+(z>.2?1:0))%4)M.cil(s0+.14+i*.17,d+z,.062,1.075,1.1,i%3?0x5b2d17:0x7a3f20,7)
}
function freidora(M,s,d){
 M.usa('metal',true);M.caja(s-.3,s+.3,d,d+.6,.1,.98,inox,'a');M.caja(s-.3,s+.3,d+.5,d+.6,.98,1.3,inox,'a');M.disco(s,.985,d+.24,.2,0xb98a2a,8)
 for(const x of [-.13,.13]){M.usa('metal',true);M.caja(s+x-.1,s+x+.1,d+.08,d+.4,1.0,1.1,0x8c9294,'at');M.barra([s+x,1.1,d+.08],[s+x,1.2,d-.16],.012,carbon,4);M.usa('tela',true);M.torno(s+x,d+.24,1.05,[[.09,0],[.05,.07]],0xe3aa3f,6)}
 M.usa('luminoso',true);for(const x of [-.13,.13])M.placa(s+x-.02,s+x+.02,.86,.89,d-.004,0xff5a3a)
}
// Asador de pollos: vidrio, luz naranja y tres espadas.
function* asador(M,s0,s1,d){
 M.usa('metal');M.caja(s0,s1,d,d+.6,.1,.86,0x9c1c16,'atd');M.caja(s0,s1,d,d+.6,.86,.9,inox,'d');M.caja(s0,s1,d,d+.6,1.94,2.04,inox,'d');M.placa(s0,s1,.86,1.94,d+.56,0x4a2214);for(const s of [s0,s1-.05])M.caja(s,s+.05,d,d+.6,.9,1.94,inox,'at')
 M.usa('luminoso',true);for(const y of [1.08,1.4,1.72])M.caja(s0+.08,s1-.08,d+.53,d+.555,y+.13,y+.155,0xff9a3c,'d')
 for(const [j,y] of [1.08,1.4,1.72].entries()){
  M.usa('metal',true);M.barra([s0+.05,y,d+.26],[s1-.05,y,d+.26],.012,inox,4);M.usa('tela',true)
  for(let s=s0+.2,i=0;s<s1-.12;s+=.25,i++){const c=[0xb5651d,0xc97a28,0x9c5418][(i+j)%3];M.torno(s,d+.26,y-.1,[[.06,0],[.105,.07],[.04,.2]],c,7,false);for(const x of [-.07,.07])M.torno(s+x,d+.17,y-.1,[[.036,0],[.012,.1]],c,4,false)}
  yield
 }
 M.vidrio(s0+.05,s1-.05,.9,1.94,d+.02,.07,0xffe2c0)
}
function bandejas(M,s,d,y,c){M.usa('laminado',true);for(let i=0;i<7;i++)M.caja(s-.21,s+.21,d-.15,d+.15,y+i*.022,y+i*.022+.013,i%2?c:0x3a3330,i===6?'a':'at')}
function gaseosas(M,s,d,y){ // torre dispensadora con cuatro bocas
 M.usa('metal',true);M.caja(s-.3,s+.3,d+.12,d+.45,y,y+.62,inox,'a');M.caja(s-.3,s+.3,d-.06,d+.12,y,y+.05,carbon,'a');M.usa('luminoso',true);M.placa(s-.28,s+.28,y+.42,y+.6,d+.116,0xf2f7f8)
 for(let i=0;i<4;i++){const x=s-.21+i*.14;M.usa('laminado',true);M.caja(x-.05,x+.05,d+.1,d+.114,y+.44,y+.58,[0xc81f2b,0xe98a1d,0x3d9a4c,0x5b2b17][i],'ad');M.usa('metal',true);M.caja(x-.02,x+.02,d+.02,d+.12,y+.3,y+.38,carbon,'')}
 vaso(M,s-.07,d+.03,y+.05)
}
function acrilico(M,s0,s1){M.usa('metal',true);for(const s of [s0,(s0+s1)/2,s1])M.caja(s-.012,s+.012,.38,.41,1.07,1.52,inox,'a');M.vidrio(s0,s1,1.1,1.5,.394,.09);M.caja(s0,s1,.37,.62,1.5,1.52,0xd3dedd,'')}
function salsas(M,s,y=1.07){M.usa('laminado',true);for(const [i,c] of [0xc3211f,0xe9b52a,0xf3efe2].entries())bomba(M,s+i*.11,.5,y,c);M.caja(s+.36,s+.52,.44,.58,y,y+.14,oscuro,'a');M.caja(s+.38,s+.5,.46,.56,y+.14,y+.155,0xffffff,'a')}
// Lo que ocupa la entrada de servicio junto a la barra. Su caja está en la planta.
function* remate(M,G,nombre,e){
 if(nombre==='Juan Valdez Café'||nombre==='Café Quindío'){ // costales de café
  for(const [s,d,h,g] of [[.5,.62,.62,.24],[1.03,.7,.56,.23],[.78,1.0,.7,.22]]){M.usa('tela');M.torno(s,d,0,[[g*.86,0],[g,h*.3],[g*.95,h*.75],[g*.8,h]],0xb99a68,9,false);M.usa('tela',true);M.disco(s,h-.03,d,g*.8,0x3f2212,9);M.torno(s,d,h-.03,[[g*.84,0],[g*.9,.05],[g*.76,.09]],0xcdb182,9,false);M.placa(s-.1,s+.1,h*.35,h*.62,d-g-.012,e.banda[0])}
 }else if(nombre==='Tostao\''||nombre==='Crepes & Waffles'){ // panera de canastos
  M.usa('madera');for(const s of [.24,1.26])M.caja(s,s+.05,.38,1.12,0,1.9,0x6b4527,'a')
  for(const [j,y] of [.3,.78,1.26].entries()){M.usa('madera',true);M.tira(.29,1.26,[[.36,y+.12],[.36,y],[1.1,y+.16],[1.1,y+.34]],0xa87a45,'muro',-1);M.tira(.29,1.26,[[.355,y-.02],[.355,y+.12]],0xb98a55);M.usa('tela',true);for(let i=0;i<5;i++)for(let k=0;k<3;k+=1+i%2)bocado.pan(M,.39+i*.19,.5+k*.22,y+.03+k*.047,i+j+k);yield}
 }else nevera(M,.3,1.24,.42,2.02,G.nevera(),e.banda[0]===0xfbf6ee?0xee6a1c:e.banda[0],e.r)
}
const CAFE={'Juan Valdez Café':['pan','torta','pan'],'OMA':['torta','sandwich','pan'],'Tostao\'':['pan','pan','sandwich'],'Dunkin\'':['dona'],'Café Quindío':['pan','torta','pan']}
function* cafe(M,G,nombre,l,e){
 const c=l/2+.4,a=1.4,b=l-.5,v=min(3.6,c-1.0-a),claro=nombre==='OMA'||nombre==='Dunkin\''
 cuarto(M,l,3.3,e);yield
 yield* vitrina(M,a+.1,a+.1+v,CAFE[nombre],e)
 barra(M,a+v+.14,b,e);yield
 cartas(M,G,nombre,a+v+.1,l-.5);registradora(M,G,c+.2);yield
 // Zona del barista, al lado de la caja.
 const q=min(c+2.0,b-1.6)
 espresso(M,q,.44,1.07,e.r);molino(M,q+.62,.52,1.07,oscuro)
 vasos(M,q-.86,.55,1.07,e.r);if(b-q>2.2)salsas(M,q+1.2);yield
 // Contrabarra, mercancía y neveras.
 meson(M,.3,l-1.5,2.55,e.barra[0],e.barra[1]);yield;const uv=nombre==='Dunkin\''?[G.donas()]:nombre==='Tostao\''?[G.granos(),G.paquetes()]:[G.granos()]
 estante(M,.4,l-1.6,2.95,.3,[1.12,1.48],.3,uv,claro?0xe8e3d8:0x5b3a22);yield
 nevera(M,l-1.35,l-.45,2.5,2.0,G.nevera(),0xe9ecec,e.r)
 vasos(M,1.0,2.7,.92,e.r);M.usa('metal',true);M.caja(2.6,3.3,2.62,2.93,.92,1.1,inox,'a');M.placa(2.66,3.05,.95,1.07,2.615,carbon)
 yield;for(let i=0;i<4;i++)lampara(M,a+.1+v*(i+.5)/4,.62,1.98+(i%2)*.12,e.lamp,claro?1:0) // sólo sobre la vitrina: no tapan la carta
 yield
 if(nombre==='Café Quindío')yield* guadua(M,l)
 if(nombre==='Dunkin\''){M.usa('laminado',true);for(let j=0;j<2;j++)M.caja(c-.75,c-.3,.5,.85,1.07+j*.09,1.15+j*.09,j?0xee6a1c:0xd81f72,'a')}
 yield* remate(M,G,nombre,e);yield
}
// Alero de teja y columnas de guadua, como un corredor cafetero.
function* guadua(M,l){
 for(let i=0,n=5;i<n;i++){
  const s=.5+(l-1)*i/(n-1);if(abs(s-l/2)<2.4)continue
  M.usa('madera',true);for(const x of [-.07,.07])M.cil(s+x,-.17,.055,HB+.02,H+.02,0xb59a45,7);for(let y=HB+.2;y<H;y+=.26)M.cil(s,-.17,.133,y,y+.02,0x7d6a2c,7)
 }
 for(let i=0,n=floor(l/.3);i<n;i++){const s=(i+.5)*l/n,q=l/n,c=[0xa4512e,0xb6603a,0x934526][i%3];M.usa('piedra');M.tira(s-q*.5,s-q*.18,[[-.62,H-.05],[-.1,H+.22]],c);M.tira(s-q*.18,s+q*.5,[[-.62,H],[-.1,H+.27]],c);M.placa(s-q*.5,s-q*.18,H-.1,H-.05,-.62,c);M.placa(s-q*.18,s+q*.5,H-.1,H,-.62,c)}
 M.usa('madera');for(let i=0,n=ceil(l/3);i<n;i++)M.tira(l*i/n,l*(i+1)/n,[[-.6,H-.06],[-.1,H+.21]],0x6b4527,'muro',-1);M.usa('madera',true);for(let s=.3;s<l;s+=.8)M.tira(s,s+.07,[[-.58,H-.1],[-.1,H+.16]],0x8d5f38,'muro',-1);M.caja(0,l,-.6,-.54,H-.12,H-.06,0x7a4a2a,'');yield
}
const PLATO={'Crepes & Waffles':['torta','torta','pan'],'El Corral':['sandwich','torta','sandwich'],'Frisby':['pollo','pollo','pan'],'Kokoriko':['pollo','pan','pollo'],'Sandwich Qbano':['sandwich','sandwich','torta']}
function* comida(M,G,nombre,l,e){
 const c=l/2+.4,a=1.4,b=l-.5,v=min(3.2,c-1.2-a),crepes=nombre==='Crepes & Waffles',m=l/2
 cuarto(M,l,3.3,e,crepes?e.muro:[0xdfe2e0,'metal']);yield
 yield* vitrina(M,a+.1,a+.1+v,PLATO[nombre],e)
 barra(M,a+v+.14,b,e);yield
 cartas(M,G,nombre,a+v+.1,l-.5);registradora(M,G,c+.2);const doble=b-c>5.6;if(doble)registradora(M,G,c+1.7);yield
 // Línea de servicio detrás del acrílico: azafates de acero con guarniciones.
 const q=c+(doble?2.4:.95),z=min(q+2.4,b-(doble?1.7:.65)),n=floor((z-q)/.36)
 acrilico(M,q,z)
 for(let i=0;i<n;i++){const s=q+.2+i*.36;M.usa('metal',true);M.caja(s-.16,s+.16,.62,.92,1.07,1.1,inox,'a');M.usa('tela',true);M.torno(s,.77,1.1,[[.13,0],[.07,.05]],[0x6fa83a,0xd23a2a,0xf2c94c,0xe8dcc0,0x8b3514,0xe3a050][(i+floor(l*3))%6],7)}
 yield;bandejas(M,b-.3,.66,1.07,e.r);if(doble)gaseosas(M,b-1.0,.5,1.07);if(!crepes&&nombre!=='Frisby')salsas(M,c-.95);yield
 meson(M,.3,l-.3,2.6);yield
 if(nombre==='Kokoriko')yield* asador(M,m-1.9,m+1.9,2.0)
 else if(crepes){
  campana(M,m-1.6,m+1.6,2.6,0x8a5a34);M.usa('metal',true);for(let i=0;i<4;i++){const s=m-1.2+i*.8;M.cil(s,2.92,.24,.92,1.02,carbon,12);M.disco(s,1.025,2.92,.21,i%2?0xe6b565:0x2a2624,10)}
 }else{campana(M,m-2,m+2,2.6);if(nombre==='Frisby')for(let i=0;i<5;i++)freidora(M,m-1.5+i*.75,2.35);else{parrilla(M,m-1.7,m+.5,2.55);freidora(M,m+1.05,2.35);freidora(M,m+1.72,2.35)}}
 yield
 for(const s of [m-3.4,m+3.4])if(s>1&&s<l-1){M.usa('metal',true);for(const y of [1.35,1.72])M.caja(s-.75,s+.75,2.95,3.25,y,y+.025,inox,'d');M.usa('laminado',true);for(let i=0;i<6;i++){if(i%3===2)M.cil(s-.6+i*.24,3.1,.09,1.375,1.55,inox,8);else M.caja(s-.68+i*.24,s-.5+i*.24,3.0,3.2,1.375,1.5+(i%2)*.06,i%2?e.r:0xe9e4d8,'a');if(i%3<2)botella(M,s-.6+i*.22,3.1,1.745,[0xc3211f,0xe9b52a,0x3d7a3a][i%3])}}
 yield
 // Baldes de pollo apilados junto a la caja, o copas de helado en Crepes.
 if(nombre==='Frisby'){M.usa('laminado',true);for(let i=0;i<5;i++){const s=c-1.05+i*.17;M.torno(s,.72,1.07,[[.055,0],[.075,.15]],i%2?0xd11f28:0xf8f2e4,8);M.torno(s,.72,1.22,[[.078,0],[.04,.05]],0xc97a28,6)}}
 if(crepes){M.usa('tela',true);for(let i=0;i<4;i++){const s=c-1.0+i*.2;M.torno(s,.66,1.07,[[.045,0],[.012,.02],[.012,.07],[.06,.13]],0xdfe9ec,8,false);M.torno(s,.66,1.19,[[.06,0],[.055,.04],[.02,.07]],[0x7a4322,0xf4a6bd,0xf6ecd0][i%3],7)}}
 // Comandas prendidas en su riel, sobre el paso de platos.
 M.usa('metal',true);M.caja(m-1.4,m+1.4,1.9,1.93,1.93,1.96,inox,'');M.usa('laminado',true);for(let i=0;i<8;i++)M.placa(m-1.3+i*.34,m-1.21+i*.34,1.72+(i%3)*.03,1.93,1.895,i%4?0xfaf6ea:0xf3d98a)
 yield
 for(let i=0;i<3;i++)lampara(M,a+.1+v*(i+.5)/3,.6,2.0,e.lamp,1)
 yield
 yield* remate(M,G,nombre,e);yield
}
// --- Tiendas ------------------------------------------------------------------
// Vitrina a cada lado de la entrada: tarima, marco, vidrio y riel de luces.
function escaparate(M,s0,s1,e,abre){
 const s=abre>0?s1:s0,m=(s0+s1)/2
 M.usa(e.pil[1]);M.caja(s0,s1,.03,1.18,0,.34,e.pil[0],'ad');M.usa('laminado',true);M.caja(s0,s1,.05,1.18,.34,.36,0xefe9dc,'ad')
 M.usa('metal');for(const d of [0,1.14])M.caja(s-.03,s+.03,d,d+.06,0,HB,oscuro,'at');M.usa('metal',true);M.caja(s0,s1,.0,.05,.34,.38,oscuro,'d');M.caja(s0,s1,.0,.05,HB-.05,HB,oscuro,'td');M.caja(m-.02,m+.02,.01,.05,.38,HB-.05,oscuro,'atd')
 M.vidrio(s0,m,.38,HB-.05,.03,.07);M.vidrio(m,s1,.38,HB-.05,.03,.07);M.cara([[s,.38,.06],[s,.38,1.14],[s,HB,1.14],[s,HB,.06]],[abre,0,0],0xdfeceb,'tabique',{alfa:.07})
 M.usa(e.muro[1]);M.caja(s0,s1,1.12,1.17,.36,1.5,e.muro[0],'a')
 M.usa('metal',true);M.caja(s0+.1,s1-.1,.5,.53,HC-.12,HC-.09,carbon,'')
 for(let x=s0+.4;x<s1-.2;x+=.75){M.usa('metal',true);M.cil(x,.52,.05,HC-.3,HC-.12,carbon,7);M.usa('luminoso',true);M.disco(x,HC-.302,.52,.042,calida,7,0,-1)}
}
function gondola(M,s0,s1,d,uvs,c,cab){
 M.usa('laminado');M.caja(s0,s1,d,d+.62,0,.16,oscuro,'ad');M.caja(s0,s1,d+.3,d+.34,.16,1.32,c,'a');for(const s of [s0,s1-.03])M.caja(s,s+.03,d+.02,d+.62,.16,1.32,c,'ad')
 for(const [j,y] of [.2,.56,.92].entries()){M.usa('metal',true);M.caja(s0+.03,s1-.03,d+.02+j*.05,d+.3,y-.025,y,0xe9ece9,'d');M.usa('laminado',true);M.caja(s0+.03,s1-.03,d+.005+j*.05,d+.02+j*.05,y-.03,y+.025,cab,'d');M.mercancia(s0+.04,s1-.04,y,y+.29,d+.1+j*.05,uvs,1.7,0xf0ece6,j)}
 M.usa('laminado',true);M.caja(s0,s1,d+.27,d+.37,1.32,1.45,cab,'a')
}
// Marco del muro lateral: su frente mira hacia el centro del local.
// Marco de la espalda del local, visto desde el hall.
const deEspalda=(M,l,F)=>{const [u,v]=M.P(0,F),[a,b]=M.P(1,F),[c,f]=M.P(0,F-1);return marco(M.o,u,v,[a-u,b-v],[c-u,f-v],M.y0)}
const costado=(M,s,d,dir)=>{const [u,v]=M.P(s,d),[a,b]=M.P(s,d+1),[c,f]=M.P(s+dir,d);return marco(M.o,u,v,[a-u,b-v],[c-u,f-v],M.y0)}
function cajaTienda(M,G,s0,s1,d,c,r){M.usa('laminado');M.caja(s0,s1,d,d+.55,0,.98,c,'a');M.usa('metal',true);M.caja(s0-.03,s1+.03,d-.03,d+.58,.98,1.02,oscuro,'');M.caja(s0,s1,d-.015,d,.6,.72,r,'ad');const s=(s0+s1)/2;M.usa('laminado',true);M.caja(s-.17,s+.17,d+.3,d+.34,1.14,1.4,carbon,'');M.caja(s-.02,s+.02,d+.3,d+.34,1.02,1.14,oscuro,'at');M.impreso(s-.15,s+.15,1.16,1.38,d+.296,G.pantalla(),0xd8e4ea);M.caja(s0+.1,s0+.2,d+.08,d+.22,1.02,1.07,oscuro,'a')}
const mochila=(M,s,d,y,i)=>{const [a,b,c]=[[0xc23a2c,0xf0c04a,0x2a4a7a],[0x2f6b4c,0xefe0c0,0xb83a2a],[0x3a2a4a,0xe58a2c,0x6fc0b8],[0xe9dcc0,0x5a3520,0x5a3520]][i%4];M.torno(s,d,y,[[.05,0],[.13,.04],[.145,.1],[.145,.15],[.14,.2],[.125,.28]],[a,b,c,b,a],8,false);for(const p of [-.11,.11])M.barra([s+p,y+.27,d],[s,y+.62,d],.011,b,3)}
const sombrero=(M,s,d,y,i)=>{const p=i%3?[0xf0dfb6,0x2a1a10]:[0xf5efe0,0x2a2420];M.torno(s,d,y,[[.215,.02],[.16,.0],[.1,.012]],p,12,false);M.torno(s,d,y,[[.098,.01],[.095,.05],[.09,.075],[.08,.13],[.05,.12]],[p[1],p[0],p[1],p[0]],10)}
const vasija=(M,s,d,y,i,k=1)=>{const c=[[0xa4512e,0xc98a5a],[0x1d1a18,0x3a332d],[0xd9b98a,0x8c3f1c],[0x2f6f7a,0xe9dcc0]][i%4],p=[[[.06,0],[.12,.1],[.13,.18],[.05,.28],[.07,.32]],[[.07,0],[.1,.06],[.1,.12],[.085,.2]],[[.05,0],[.09,.12],[.06,.24],[.035,.32],[.05,.36]]][i%3];M.torno(s,d,y,p.map(([a,b])=>[a*k,b*k]),[c[0],c[1],c[0],c[1]],6,false)}
// Chiva en miniatura: carrocería de franjas, bancas abiertas y techo con carga.
const chiva=(M,s,d,y,i)=>{const c=[0xc8202a,0x1f5f9b,0x2f8a43][i%3];M.caja(s-.2,s+.14,d-.06,d+.06,y+.035,y+.08,c,'a');M.caja(s-.2,s+.14,d-.062,d+.062,y+.08,y+.095,0xf2c02e,'a');for(let j=0;j<5;j++)M.caja(s-.2+j*.08,s-.185+j*.08,d-.06,d+.06,y+.095,y+.15,j%2?0xf2c02e:c,'at');M.caja(s-.21,s+.16,d-.066,d+.066,y+.15,y+.165,0xf3efe2,'a');M.caja(s+.14,s+.23,d-.05,d+.05,y+.035,y+.095,0xf2c02e,'a');for(let j=0;j<3;j++)M.caja(s-.17+j*.1,s-.1+j*.1,d-.04,d+.04,y+.165,y+.2,[0x8c6a3a,0x5f9a35,0xe0b23f][j],'a');for(const x of [-.13,.17])for(const z of [-.06,.06])M.caja(s+x-.03,s+x+.03,d+z-.01,d+z+.01,y,y+.055,0x17120f,'a')}
const portada=(G,k)=>{const r=G.revistas(),w=(r[2]-r[0])/400,x=r[0]+(3+36*(k%11))*w;return [x,r[1],x+33*w,r[3]]}
const pila=(M,G,s,d,y,n,k)=>{
 for(let i=0;i<n;i++){const t=((i*5+k)%3-1)*.008;M.caja(s-.1+t,s+.1+t,d-.075,d+.075,y+i*.03,y+i*.03+.026,[0xa8322c,0x27466b,0xd9a233,0x2f6b4c,0xe8dfcb,0x5a2f58][(i+k)%6],'a')}
 const r=portada(G,k),z=y+n*.03-.001,h=M.der>0,a=h?s-.1:s+.1,b=h?s+.1:s-.1;M.cara([[a,z,d-.075],[b,z,d-.075],[b,z,d+.075],[a,z,d+.075]],[0,1,0],0xe6e2da,'rotulo',{uv:[r[0],r[1],r[2],r[1],r[2],r[3],r[0],r[3]]})
}
const atril=(M,G,s,d,y,k)=>{M.usa('laminado',true);M.cara([[s-.1,y,d+.012],[s+.1,y,d+.012],[s+.1,y+.3,d+.102],[s-.1,y+.3,d+.102]],[0,-.3,.95],0xe8dfcb);M.impreso(s-.1,s+.1,y,y+.3,d,portada(G,k),0xf4f0e8,.09)}
const hilos=[0xc23a2c,0xf0b43a,0x2a5a7a,0xefe0c0,0x2f6b4c,0xe2702a,0x5a2f58]
function manta(Q,s,w,y0,y1,d,k){
 Q.usa('tela');for(let i=0;i<9;i++)Q.placa(s-w/2,s+w/2,y0+(y1-y0)*i/9,y0+(y1-y0)*(i+1)/9,d,hilos[(i*(k%2?3:5)+k)%7])
 Q.usa('tela',true);for(let i=0;i<10;i++)Q.placa(s-w/2+i*w/10+.01,s-w/2+(i+.5)*w/10,y0-.1,y0,d,0xefe0c0);Q.usa('madera',true);Q.barra([s-w/2-.08,y1,d-.01],[s+w/2+.08,y1,d-.01],.018,0x5a3520,4)
}
const tiendaDe={
 *'Farmacia'(M,G,l,sv,I,J,fila){
  const uv=[G.cajas(0),G.cajas(1)],ys=[.3,.68,1.06,1.44,1.82],b=0xf4f6f3
  estante(M,.3,l-.3,3.45,.4,ys,.34,uv,b);yield
  for(const q of [I,J])estante(q,.05,2.0,-.36,.36,ys,.34,uv,b);yield
  gondola(M,sv+.1,l/2+.35,1.28,uv,b,0x0f7a4c);cajaTienda(M,G,l/2+.5,l-sv-.1,1.28,b,0x0f7a4c)
  // Cruz de luz sobre el fondo y pirámides de producto en las vitrinas.
  M.usa('luminoso');M.caja(l/2-.1,l/2+.1,3.36,3.42,2.3,2.94,0x39e08a,'d');M.caja(l/2-.32,l/2+.32,3.36,3.42,2.52,2.72,0x39e08a,'d');yield
  for(const [k,[a,b]] of fila.entries()){
   const m=(a+b)/2;M.usa('laminado',true)
   for(let j=0;j<3;j++)for(let i=0;i<5-j*2;i++){const s=m+(i-(4-j*2)/2)*.2;M.caja(s-.09,s+.09,.5,.66,.36+j*.22,.57+j*.22,0xfbfbf8,'a');M.caja(s-.092,s+.092,.496,.664,.36+j*.22,.43+j*.22,k?0x2f7fc1:0xe07a2c,'atd')}
   for(let i=0;i<6;i++)botella(M,a+.25+i*(b-a-.5)/5,.86,.36,[0xe07a2c,0x3a9b62,0x2f7fc1][i%3],0xffffff,.045,.3)
   M.usa('metal',true);M.caja(m-.55,m+.55,1.08,1.12,.98,2.5,0xffffff,'d');M.impreso(m-.5,m+.5,1.03,2.45,1.075,G.afiche(k));yield
  }
 },
 *'Librería'(M,G,l,sv,I,J,fila){
  const uv=[G.libros(0),G.libros(1)],ys=[.3,.66,1.02,1.38,1.74,2.1],w=0x5b3a22
  estante(M,.3,l-.3,3.45,.36,ys,.33,uv,w,2.2);yield
  for(const q of [I,J])estante(q,.05,2.0,-.36,.36,ys,.33,uv,w,2.2);yield
  // Mesa de novedades con torres y atriles.
  M.usa('madera');M.caja(sv+.1,l/2+.5,1.26,1.95,.7,.76,0x8d5f38,'');for(const s of [sv+.16,l/2+.38])for(const d of [1.3,1.85])M.caja(s,s+.06,d,d+.06,0,.7,0x6b4527,'at');M.caja(sv+.16,l/2+.44,1.32,1.9,.2,.24,0x6b4527,'')
  for(let i=0,s=sv+.28;s<l/2+.4;s+=.27,i++){M.usa('laminado',true);pila(M,G,s,1.4,.76,3+(i*3)%5,i);if(i%2)atril(M,G,s,1.68,.76,i+4);else pila(M,G,s,1.7,.76,5+i%3,i+3);if(i%3===2)yield}
  cajaTienda(M,G,l/2+.65,l-sv-.1,1.28,w,0xc9a15a);M.torno(l-sv-.35,1.52,1.02,[[.06,0],[.02,.03],[.02,.06],[.12,.12],[.14,.2],[.11,.29],[.03,.34]],[0x6b4527,0x6b4527,0x2f6f9e,0x3d7a57,0x2f6f9e,0xd9c79a],10);yield
  for(const [k,[a,b]] of fila.entries()){
   const m=(a+b)/2;M.usa('madera',true);for(let j=0;j<2;j++)M.caja(a+.15,b-.15,.62+j*.22,.84+j*.22,.36,.56+j*.24,0x8d5f38,'ad')
   for(let j=0;j<3;j++)for(let i=0;i<6;i++)if((i+j)%5!==3)atril(M,G,a+.35+i*(b-a-.7)/5,[.36,.68,.9][j],[.36,.56,.8][j],i*3+j*4+k)
   M.usa('metal',true);M.caja(m-.42,m+.42,1.08,1.12,1.3,2.55,oscuro,'d');M.impreso(m-.39,m+.39,1.35,2.5,1.075,G.afiche(3));yield
  }
 },
 // Tejidos colgados en los muros, barro en repisas y mesa de mercado.
 *'Artesanías de Colombia'(M,G,l,sv,I,J,fila){
  for(let i=0,n=floor(l/2.4);i<n;i++)manta(M,(i+.5)*l/n,1.3,1.85,2.9,3.85,i);for(const [k,q] of [I,J].entries())manta(q,1.1,1.6,1.0,2.7,-.04,k+3);yield
  for(const [j,y] of [.55,.98,1.4].entries()){M.usa('madera',true);M.caja(.4,l-.4,3.45,3.85,y-.04,y,0x7a4526,'');M.usa('piedra',true);for(let i=0,n=floor(l/.68);i<n;i++){if(i===9)yield;if((i*7+j*4)%6)vasija(M,.6+i*(l-1.2)/(n-1),3.64,y,i+j,.95)}yield}
  M.usa('madera');M.caja(sv+.1,l/2+.55,1.26,1.95,.66,.72,0x8d5f38,'');M.caja(sv+.18,l/2+.47,1.34,1.88,0,.66,0x6b4527,'at');yield
  for(let i=0,s=sv+.35;s<l/2+.4;s+=.46,i++)if(M.usa('tela',true),i%2){yield;chiva(M,s,1.42,.72,i);chiva(M,s,1.72,.72,i+1)}else{sombrero(M,s,1.5,.76,i);vasija(M,s+.02,1.82,.72,i+1,.7)}
  cajaTienda(M,G,l/2+.7,l-sv-.1,1.28,0x7a4526,0xe4a63c);yield
  for(const [k,[a,b]] of fila.entries()){
   M.usa('madera',true);M.barra([a+.1,2.45,.55],[b-.1,2.45,.55],.018,0x5a3520,5);M.usa('tela',true)
   for(let i=0,n=6;i<n;i++)mochila(M,a+.3+i*(b-a-.6)/(n-1),.55,1.83-(i%2)*.14,i+k)
   yield
   for(let i=0;i<4;i++){const s=a+.35+i*(b-a-.7)/3,h=.36+[.5,.24,.4,.14][i];M.usa('madera',true);M.caja(s-.17,s+.17,.5,.84,.36,h,0xb98a55,'a');M.usa('tela',true);if(i===2)yield;M.usa('tela',true);if(k)i%2?chiva(M,s,.66,h,i):vasija(M,s,.66,h,i,1.25);else if(i%2)vasija(M,s,.66,h,i+1,1.1);else{M.cil(s,.66,.03,h,h+.18,0x5a3520,6);sombrero(M,s,.66,h+.17,i+1)}}
   const m=(a+b)/2;M.usa('madera',true);M.caja(m-.42,m+.42,1.08,1.12,.72,1.74,0x5a3520,'d');M.impreso(m-.37,m+.37,.75,1.7,1.075,G.afiche(2));yield
  }
 }
}
function* tienda(M,G,nombre,l,e){
 const sv=l*.3
 cuarto(M,l,3.9,{...e,techo:nombre==='Librería'?0x5d5146:0xc9c5bc});yield
 escaparate(M,.28,sv,e,1);escaparate(M,l-sv,l-.28,e,-1);yield
 yield* tiendaDe[nombre](M,G,l,sv,costado(M,.18,1.35,-1),costado(M,l-.18,1.35,1),[[.28,sv],[l-sv,l-.28]])
}
// --- Servicios ----------------------------------------------------------------
const valija=(M,s,d,y,c,h=.6,envuelta=false)=>{M.usa('laminado',true);M.caja(s-.2,s+.2,d-.12,d+.12,y+.04,y+h,c,'');for(const x of [-.1,0,.1])M.caja(s+x-.012,s+x+.012,d-.13,d-.12,y+.1,y+h-.06,oscuro,'atd');M.caja(s-.07,s+.07,d-.02,d+.02,y+h,y+h+.03,carbon,'a');for(const x of [-.15,.15])M.caja(s+x-.025,s+x+.025,d-.1,d+.1,y,y+.04,carbon,'at');if(envuelta)M.caja(s-.215,s+.215,d-.14,d+.14,y+.05,y+h+.01,0x8fe0a8,'a','tabique',{alfa:.3})}
const servicioDe={
 *sim(M,G,l,e,a,b,c,n){
  const D=2.9;M.usa('laminado');M.caja(.5,l-.5,D-.12,D-.06,.9,2.75,0x1467a0,'ad')
  for(let i=0,k=floor((l-1.2)/2.5);i<k;i++){const s=.6+(i+.5)*(l-1.2)/k;if(i%3===1)M.impreso(s-.6,s+.6,.95,2.68,D-.13,G.afiche(4));else M.impreso(s-1.15,s+1.15,1.4,2.51,D-.13,G.blister(),0xeef2f4);M.usa('luminoso',true);M.caja(s-1.1,s+1.1,D-.18,D-.13,2.7,2.73,fria,'d')}
  yield
  // Teléfonos de muestra en base inclinada y routers con antenas.
  for(let i=0;i<n*2;i++){const s=a+.35+i*(b-a-.7)/(n*2-1);if(abs(s-c)<.75)continue;M.usa('laminado',true);M.torno(s,.55,1.07,[[.05,0],[.035,.05]],0xe6eaec,7);M.tira(s-.042,s+.042,[[.47,1.11],[.56,1.27]],0x111418);M.impreso(s-.037,s+.037,1.115,1.262,.468,G.pantalla(),0xffffff,.083);if(i%3===2){M.caja(s+.16,s+.36,.62,.76,1.07,1.1,0xf4f7f9,'a');for(const x of [.18,.33])M.barra([s+x,1.1,.74],[s+x,1.26,.76],.007,carbon,3)}}
  registradora(M,G,c+.25);yield
 },
 *envio(M,G,l,e,a,b,c){
  M.usa('metal');for(const y of [.12,.86,1.6])M.caja(.4,l-.4,2.7,3.3,y,y+.05,0xf08a2a,'');for(let i=0,k=floor(l/1.6);i<=k;i++)for(const d of [2.7,3.24])M.caja(.4+i*(l-.86)/k,.46+i*(l-.86)/k,d,d+.06,0,2.5,0x2b455e,'a')
  // Cajas y maletas ya envueltas en la estantería.
  for(const [j,y] of [.17,.91,1.65].entries()){for(let i=0,k=floor((l-1)/.62);i<k;i++){if(i===9)yield;const s=.8+i*(l-1.6)/(k-1),t=(i*5+j*3)%7;if(t<3)valija(M,s,3.0,y,[0x8a2430,0x274a75,0x2b2f38,0x1f6157][(i+j)%4],.6,true);else if(t<6){M.usa('tela',true);const h=.28+(t%3)*.12;M.caja(s-.26,s+.26,2.78,3.22,y,y+h,0xb98d5a,'a');M.caja(s-.03,s+.03,2.776,3.224,y,y+h+.003,0xe2cc9a,'a')}}yield}
  // Báscula de mostrador con una maleta y rollos de cinta.
  M.usa('metal',true);M.caja(c+.9,c+1.5,.42,.9,1.07,1.13,inox,'a');M.caja(c+1.54,c+1.6,.6,.66,1.07,1.42,oscuro,'a');M.caja(c+1.42,c+1.72,.58,.6,1.42,1.56,oscuro,'');M.usa('luminoso',true);M.placa(c+1.45,c+1.69,1.45,1.53,.576,0xc8321f);valija(M,c+1.2,.66,1.13,0x5a3b73,.5)
  M.usa('laminado',true);for(let i=0;i<4;i++)M.torno(c-1.1+i*.17,.6,1.07,[[.07,0],[.07,.06]],[0xd9b46a,0xe0432c][i%2],8);registradora(M,G,c+.2);yield
  // Plastificadora: plato giratorio, mástil con rollo y maleta a medio envolver.
  M.usa('metal');M.caja(.26,1.3,.34,1.16,0,.1,0x3a4046,'a');M.cil(.72,.74,.34,.1,.16,inox,16);M.caja(1.12,1.28,.62,.86,.1,1.9,0xf08a2a,'a');M.usa('laminado',true);M.cil(1.06,.55,.055,.38,.92,0xa9e6bb,10);M.caja(1.13,1.27,.612,.62,1.35,1.65,carbon,'ad');M.usa('luminoso',true);for(const [i,k] of [0x39e08a,0xffb52e,0xe0432c].entries())M.placa(1.15+i*.04,1.18+i*.04,1.42,1.46,.608,k)
  valija(M,.72,.74,.16,0x1b4f9c,.72,true);M.cara([[.92,.45,.6],[1.02,.4,.52],[1.02,.9,.52],[.92,.85,.6]],[.2,0,-1],0xa9e6bb,'tabique',{alfa:.35})
  M.impreso(l-1.5,l-.7,1.35,2.5,2.66,G.afiche(5))
 },
 *cambio(M,G,l,e,a,b,c,n){
  // Vidrio de seguridad con bocallave, tableros de tasas y caja fuerte.
  const D=2.9,w=(b-a)/n;M.usa('metal');for(let i=0;i<=n;i++)M.caja(a+i*w-.03,a+i*w+.03,.5,.56,1.07,HB,0x7d878c,'at')
  for(let i=0;i<n;i++){
   const s=a+i*w,q=[];M.vidrio(s+.03,s+w-.03,1.2,HB-.04,.53,.1);M.usa('metal',true);M.caja(s,s+w,.5,.56,1.17,1.2,inox,'d');M.caja(s+w/2-.17,s+w/2+.17,.42,.62,1.07,1.09,inox,'a')
   for(let k=0;k<10;k++)q.push([s+w/2+.07*cos(k*PI/5),1.52+.07*sin(k*PI/5),.52]);M.cara(q,[0,0,-1],inox)
   if(i)M.caja(s-.02,s+.02,.56,.95,1.07,1.6,0xc8cfd2,'a');if(i%2)M.impreso(s+.12,s+.52,1.68,2.26,.525,G.afiche(6))
  }
  yield
  for(let i=0,k=max(2,floor((l-1)/2.6));i<k;i++){const s=.6+(i+.5)*(l-1.2)/k,y=k>2&&i%3===1;M.usa('metal',true);if(y){M.caja(s-.6,s+.6,D-.1,D,1.0,2.72,carbon,'ad');M.impreso(s-.56,s+.56,1.04,2.68,D-.105,G.afiche(6))}else{M.caja(s-1.1,s+1.1,D-.1,D-.01,1.28,2.74,carbon,'d');M.impreso(s-1.06,s+1.06,1.32,2.7,D-.105,G.tasas())}}
  M.usa('metal');M.caja(l-1.5,l-.6,D-.75,D-.12,0,1.1,0x3d474d,'a');M.usa('metal',true);M.caja(l-1.2,l-.9,D-.78,D-.75,.55,.6,inox,'');M.caja(l-1.42,l-.68,D-.762,D-.75,.08,1.02,0x56636a,'ad')
  // Contadora de billetes y fajos.
  registradora(M,G,c+.3);M.tira(c-1.0,c-.72,[[.66,1.07],[.66,1.16],[.74,1.28],[.92,1.3]],0xd9dee0);M.usa('tela',true);for(let i=0;i<5;i++)M.caja(c-1.6+i*.12,c-1.5+i*.12,.72,.78,1.07,1.1+(i%3)*.015,[0x6fa07a,0xc98a6a,0x8a78b0][i%3],'a')
 }
}
function* servicio(M,G,nombre,l,e){
 const c=l/2+.4,a=1.4,b=l-.5,k=nombre==='SIM y wifi'?'sim':nombre==='Envío de equipaje'?'envio':'cambio'
 cuarto(M,l,k==='envio'?3.4:2.9,{...e,techo:0xc4c8c9});barra(M,a,b,e);yield
 yield* servicioDe[k](M,G,l,e,a,b,c,max(3,floor((b-a)/1.75)));yield
 if(k!=='envio'){ // tótem con pantalla en la entrada de servicio
  M.usa('laminado');M.caja(.34,1.2,.5,.72,.08,2.1,e.pil[0],'a');M.usa('metal',true);M.caja(.28,1.26,.42,.8,0,.08,oscuro,'a');M.usa('luminoso',true);M.caja(.38,1.16,.488,.5,.52,2.04,fria,'d');M.impreso(.41,1.13,k==='sim'?.98:1.52,2.01,.484,k==='sim'?G.afiche(4):G.tasas());if(k==='cambio')M.impreso(.41,1.13,.55,1.49,.484,G.afiche(6))
 }
}
export function* tiendas(T,o,R){
 const G=graficas(R),y3=[F1,F1,F2,F3]
 for(const L of locales){
  const [u0,v0,u1,v1,n,cara,nombre,,tipo]=L,h=n===3?3.6:n===1?F2-LOSA-F1:4.1,e=cara==='e'
  const M=deLocal(o,L,y3[n]),l=e?v1-v0:u1-u0,E=estilo[nombre]
  casco(M,G,L,nombre,l,h,e?u1-u0:v1-v0,E);yield
  yield* ({cafe,comida,tienda,servicio})[tipo](M,G,nombre,l,E)
  yield
 }
 yield* mobiliario(o,G)
 o.acabado=0;o.fino=false
}
