// Cabina: forro, tablero, mandos, sillas, puertas y techo.
import {readFileSync} from 'node:fs'
import * as F from './forma.mjs'
import {Malla,tono,tubo,circulo,barra,torno,caja,prisma,esfera,resta,suma,cruz,punto,unir,N} from './malla.mjs'
import {enCasco,hueco,mirar,METAL} from './exterior.mjs'
const {abs,min,max,hypot,sin,cos,PI,mezcla,paso,costado,medioAnillo,sign}=F
// Centros de los instrumentos y recuadro que el juego pinta en vivo.
import {PLANO,RELOJES,RADIO} from '../../dist/instrumentosAvioneta.js'
export const ATLAS=JSON.parse(readFileSync(new URL('./atlas.json',import.meta.url),'utf8'))
export const uvA=(n,a=.5,b=.5)=>{const [x,y,w,h]=ATLAS[n];return [(x+a*w)/1024,1-(y+(1-b)*h)/1024]} // b crece hacia arriba
export const BL=uvA('blanco')
const T={negro:tono(0x26282b),plastico:tono(0x24272a),gris:tono(0x5a5e62),beige:tono(0xa79f92),tela:tono(0xd8d2c6),hueso:tono(0xcac5ba),tapete:tono(0x5d5a56),rojo:tono(0xc01a1e),blanco:tono(0xdfe2e2),crudo:tono(0xb9b2a5)}
// Plano del tablero: X e Y reales; la parte alta se aleja del piloto.
const zP=y=>-.815+(1.60-y)*.092
const enPanel=(x,y,k=0)=>[x,y+k*.092,zP(y)+k]
const lamina=(m,x0,x1,y0,y1,zona,k=.0008)=>m.mas(mirar(new Malla([1,1,1]).rejilla([[enPanel(x0,y0,k),enPanel(x1,y0,k)],[enPanel(x0,y1,k),enPanel(x1,y1,k)]],{uv:(i,j)=>zona?uvA(zona,j,i):[j,i]}).suavizar(),[0,0,1]))
// Repetir una zona de la lámina sobre una rejilla de cuadros.
function baldosas(m,punto3,nu,nv,zona,color,dir,rep=1){
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
  const q=new Malla(color).rejilla([[punto3(i/nu,j/nv),punto3(i/nu,(j+1)/nv)],[punto3((i+1)/nu,j/nv),punto3((i+1)/nu,(j+1)/nv)]],{uv:(a,b)=>uvA(zona,i%2?1-a:a,j%2?1-b:b)})
  m.mas(dir?mirar(q,dir):q)
 }
 return m
}
// Cojín: bloque de bordes blandos con comba, y la tela proyectada de frente.
function cojin(w,h,d,{r=.06,comba=.03,zona='tela',color=T.tela,nu=8,nv=6,talle=0,uvs=[0,1,0,1]}={}){
 const m=new Malla(color),borde=t=>1-(1-min(1,t))**2,f=[]
 for(const cara of [1,-1]){
  const g=[];for(let i=0;i<=nv;i++){const v=sin((i/nv*2-1)*PI/2),row=[];for(let j=0;j<=nu;j++){const u=sin((j/nu*2-1)*PI/2),du=(1-abs(u))*w/2/r,dv=(1-abs(v))*h/2/r,e=Math.sqrt(borde(du)*borde(dv)),W=w/2*(1-talle*paso(-.2,1,v));row.push([u*W*(1-.10*v**8),v*h/2*(1-.10*u**8),cara*(d/2*(.42+.58*e)+(cara>0?comba*(1-u*u)*(1-v*v):0))])}g.push(row)}
  m.mas(mirar(new Malla(color).rejilla(g,{uv:(i,j)=>uvA(cara>0?zona:'vinilo',mezcla(uvs[0],uvs[1],(1+sin((j/nu*2-1)*PI/2))/2),mezcla(uvs[2],uvs[3],(1+sin((i/nv*2-1)*PI/2))/2))}),[0,0,cara]));f.push(g)
 }
 const canto=g=>[...g[0],...g.slice(1).map(r=>r.at(-1)),...g.at(-1).slice(0,-1).reverse(),...g.slice(1,-1).reverse().map(r=>r[0])],[a,b]=f.map(canto)
 const c=new Malla(color.map(v=>v*.8)).rejilla([a,b],{cierra:true,uv:(i,j)=>uvA('vinilo',.2+.6*i,(j%8)/8)})
 return m.mas(c.volumen()<0?c.voltear():c).suavizar(70)
}
const nudo=(x,y,r,l,color,n=12,k=0)=>{const m=torno([[r*.8,0],[r,.0015],[r,l-.002],[r*.85,l],[1e-4,l]],n,{color,uv:BL,quiebre:40}).afuera();return m.mover(enPanel(x,y,k))}
// Marco rectangular alrededor de una pantalla.
function bisel(x,y,w,h,b=.005,k=.009,color=T.plastico){
 const a=(e,q)=>[[-w/2-e,-h/2-e],[w/2+e,-h/2-e],[w/2+e,h/2+e],[-w/2-e,h/2+e]].map(([u,v])=>enPanel(x+u,y+v,q)),m=new Malla(color,BL)
 m.rejilla([a(b,0),a(b,k*.8),a(b*.75,k),a(.0008,k),a(-.0005,.001)],{cierra:true})
 return mirar(m,[0,0,1]).suavizar(25)
}
function tablero(g,L){
 const m=g.mate
 // Placa de fondo y las tres láminas: en vivo, derecha e inferior.
 const b=new Malla(T.plastico,BL),e=.012
 b.mas(caja(1.055,.45,.02,.003,T.plastico,BL).mover([0,1.385,0]).deformar(([x,y,z])=>[x,y,zP(y)-.012+z]));m.mas(b.suavizar(30))
 lamina(m,.17,.49,1.352,1.5867,'derecha');lamina(m,-.49,.49,1.165,1.352,'bajo')
 m.mas(bisel((PLANO.x[0]+PLANO.x[1])/2,(PLANO.y[0]+PLANO.y[1])/2,PLANO.x[1]-PLANO.x[0],PLANO.y[1]-PLANO.y[0],.0025,.0035))
 L.tablero={tablero:lamina(new Malla([1,1,1]),...PLANO.x,...PLANO.y,null)}
 for(const [n,[x,y]] of Object.entries(RELOJES)){
  const r=['comb','aceite','elec'].includes(n)?.0275:.0415,t=torno([[r+.003,0],[r+.003,.004],[r+.0005,.006],[r-.0025,.005],[r-.0035,.0012]],20,{color:T.negro,uv:BL,quiebre:35}).afuera()
  if(punto([0,0,1],[t.d[3],t.d[4],t.d[5]])<-.9)t.voltear();m.mas(t.mover(enPanel(x,y)))
 }
 for(const [x,y] of [[-.390,1.4885],[-.206,1.4885],[-.298,1.393],[-.242,1.393],[-.114,1.4885]])m.mas(nudo(x,y,.0062,.013,T.negro,10))
 for(const [x,y] of [[.17+82/1500,1.5867-70/1500],[.17+196/1500,1.5867-70/1500],[.17+82/1500,1.5867-176/1500]])m.mas(torno([[.0345,0],[.0345,.004],[.032,.006],[.0295,.0045],[.0285,.0012]],18,{color:T.negro,uv:BL,quiebre:35}).afuera().mover(enPanel(x,y)))
 // Columna de radios con sus perillas dobles y botones.
 const R=RADIO
 for(const k of ['mapa','com1','com2','xpdr'])m.mas(bisel(R.x,R[k][0],R.w-.008,R[k][1],.0022,.008))
 for(const k of ['com1','com2'])for(const s of [-1,1]){m.mas(nudo(R.x+s*.066,R[k][0]-.003,.0085,.012,T.plastico,12));m.mas(nudo(R.x+s*.066,R[k][0]-.003,.0052,.019,T.gris,8))}
 for(let i=0;i<6;i++)m.mas(caja(.012,.0065,.006,.001,T.gris,BL).mover(enPanel(R.x-.052+i*.0208,R.audio[0],.003)))
 m.mas(nudo(R.x+.069,R.mapa[0]-.026,.0075,.014,T.plastico,12))
 // Parte baja: llave, interruptores, mandos del motor, flaps y fusibles.
 m.mas(nudo(-.462,1.215,.0125,.010,T.gris,12));g.metal.mas(caja(.004,.022,.026,.001,METAL.aluminio).mover(enPanel(-.462,1.215,.020)),torno([[.007,.030],[.0105,.030],[.0105,.032],[.007,.032],[.007,.030]],10,{color:METAL.acero}).mover([-.462,1.193,zP(1.2)+.002]))
 for(const [i,x] of [-.4095,-.3945].entries())m.mas(caja(.0125,.026,.014,.002,T.rojo,BL).girar('x',-.22).mover(enPanel(x,1.215,.005)))
 for(let k=0;k<7;k++)m.mas(caja(.012,.026,.012,.002,k===1||k===4||k===5?T.blanco:T.hueso,BL).girar('x',k===3||k===6?.24:-.24).mover(enPanel(-.350+k*.030,1.215,.004)))
 for(let f=0;f<2;f++)for(let k=0;k<8;k++)m.mas(torno([[.0052,0],[.0052,.007],[1e-4,.0085]],6,{color:T.negro,uv:BL,quiebre:50}).afuera().mover(enPanel(.259+k*.0292,1.234-f*.042,0)))
 const mando=(x,r,color,l,q=m)=>{q.mas(torno([[.0095,0],[.0095,.008],[.006,.010]],10,{color:METAL.acero,uv:BL}).mover(enPanel(x,1.215)));return barra(enPanel(x,1.215),enPanel(x,1.215,l),.0042,T.gris,BL,7).mas(torno([[r*.45,0],[r*.95,.004],[r,.010],[r,.022],[r*.9,.027],[1e-4,.028]],14,{color,uv:BL,quiebre:50}).afuera().mover(enPanel(x,1.215,l)))}
 m.mas(mando(.105,.0165,tono(0xb3181c),.028),mando(-.062,.011,T.gris,.022))
 L.gas={mate:mando(.020,.0185,tono(0x0d0e0f),.030),pivote:[0,0,0],eje:[0,.092,1]}
 m.mas(caja(.028,.012,.018,.003,T.blanco,BL).mover(enPanel(.186,1.2365,.022)),caja(.006,.006,.024,.001,T.gris,BL).mover(enPanel(.186,1.2365,.010)))
 for(let i=0;i<3;i++)m.mas(torno([[.006,0],[.006,.003],[1e-4,.003]],8,{color:T.plastico,uv:BL}).afuera().mover(enPanel([.32,.40,.425][i],1.290)))
 // Visera: vinilo negro sin brillo, baja hacia el parabrisas.
 const v=new Malla(T.negro),fz=[-.700,-.706,-.725,-.78,-.88,-.98,-1.08,-1.165],filas=fz.map((z,i)=>Array.from({length:13},(_,j)=>{const u=j/6-1,W=min(.52,costado(max(-1.165,z),1.60)-.028),alto=i===0?1.604:i===1?1.617:1.622+.014*paso(-.70,-1.1,z);return [u*W,alto+.010*(1-u*u)-.016*paso(.75,1,abs(u)),z]}))
 v.mas(mirar(new Malla(T.negro).rejilla(filas,{uv:(i,j)=>uvA('caja',(j%4)/4,(i%4)/4)}),[0,1,0]));const lb=filas[0]
 v.mas(mirar(new Malla(T.negro).rejilla([lb,lb.map(([x,y])=>[x,1.590,-.712]),lb.map(([x])=>[x,1.590,-.812])],{uv:(i,j)=>uvA('caja',(j%4)/4,i/2)}),[0,-.3,1]))
 m.mas(v.suavizar(50))
 // Pedestal con la rueda del compensador, selector de combustible y piso de pedales.
 m.mas(caja(.150,.47,.26,.012,T.plastico,uvA('vinilo')).mover([.0,.935,-.90]))
 m.mas(torno([[.050,-.010],[.056,-.009],[.058,0],[.056,.009],[.050,.010],[.012,.006],[1e-4,.006]],22,{eje:'x',color:T.negro,uv:BL,quiebre:40}).afuera().mover([0,1.045,-.775]))
 const rot=(x0,x1,y0,y1,z,a0,a1,b0,b1)=>mirar(new Malla([1,1,1]).rejilla([[[x0,y0,z],[x1,y0,z]],[[x0,y1,z],[x1,y1,z]]],{uv:(i,j)=>uvA('rotulos',j?a1:a0,i?b1:b0)}).suavizar(),[0,0,1])
 m.mas(rot(-.052,.052,1.118,1.146,-.768,.495,.99,.03,.47))
 m.mas(rot(-.05,.05,.90,.93,-.768,.01,.475,.03,.47))
 m.mas(torno([[.036,0],[.036,.008],[1e-4,.008]],16,{color:T.gris,uv:BL}).afuera().mover([0,.845,-.770]),caja(.016,.060,.020,.004,T.rojo,BL).mover([0,.852,-.757]))
}
function yugo(){
 const m=new Malla(T.negro,BL),n=T.negro
 // Cuernos: tubo aplanado que sube a las empuñaduras.
 for(const l of [-1,1]){
  m.mas(tubo([[0,-.004,0],[.034,-.010,0],[.075,-.006,.002],[.108,.012,.004],[.128,.046,.007],[.132,.092,.008],[.124,.134,.004]].map(([x,y,z])=>[l*x,y,z]),f=>circulo(mezcla(.017,.0135,paso(.2,.6,f))*(1+.12*sin(f*24)*paso(.55,.7,f)),8,mezcla(.013,.016,f)),{color:n,uv:uvA('caja'),quiebre:60}))
  m.mas(esfera(.0145,.010,.0165,8,5,n,BL).mover([l*.1235,.137,.0035]))
 }
 m.mas(torno([[.0055,0],[.0055,.005],[1e-4,.006]],8,{color:T.rojo,uv:BL}).afuera().mover([-.120,.128,.018]))
 m.mas(caja(.082,.064,.030,.010,T.plastico,BL).mover([0,-.002,.002]))
 m.mas(mirar(new Malla([1,1,1]).rejilla([[[-.030,-.024,.0178],[.030,-.024,.0178]],[[-.030,.022,.0178],[.030,.022,.0178]]],{uv:(i,j)=>uvA('sello',j,i)}).suavizar(),[0,0,1]))
 const eje=barra([0,-.002,-.012],[0,-.002,-.42],.0125,tono(0x54585c),BL,10)
 return m.mas(eje)
}
function silla(l){
 const m=new Malla(),x=l*.27
 m.mas(cojin(.45,.47,.13,{comba:.012,r:.07}).girar('x',-PI/2+.10).mover([x,1.005,-.015]))
 const a=.20;m.mas(cojin(.44,.56,.115,{comba:.022,r:.06,talle:.12}).girar('y',PI).girar('x',a).mover([x,1.315,.272]))
 m.mas(cojin(.23,.135,.085,{comba:.012,r:.045,zona:'vinilo',color:T.crudo,nu:6,nv:4}).girar('y',PI).girar('x',a-.05).mover([x,1.680,.335]))
 for(const k of [-1,1]){
  m.mas(barra([x+k*.055,1.575,.325],[x+k*.055,1.645,.338],.0055,T.gris,BL,6))
  m.mas(caja(.030,.13,.40,.006,T.plastico,uvA('vinilo')).mover([x+k*.205,.890,.0]))
  m.mas(caja(.018,.016,.74,.003,T.gris,BL).mover([x+k*.17,.712,-.02]))
  for(const z of [-.17,.17])m.mas(barra([x+k*.19,.83,z],[x+k*.17,.715,z*1.25],.011,T.gris,BL,6))
 }
 // Bolsillo del espaldar.
 m.mas(cojin(.34,.24,.02,{comba:.006,r:.03,zona:'lona',color:T.tela,nu:4,nv:3}).girar('x',a).mover([x,1.22,.345]))
 // Cinturón: dos correas sobre el cojín con hebilla y banda de hombro.
 const cinta=(p,w,cruzado)=>{const q=p.map((c,i)=>{const t=unir(resta(p[min(p.length-1,i+1)],p[max(0,i-1)])),b=unir(cruz(t,cruzado));return [suma(c,b,-w/2),suma(c,b,w/2)]}),r=new Malla([1,1,1]).rejilla(q,{uv:(i,j)=>uvA('cinturon',j,(i%2))}).suavizar(60);return r.copia().mas(r.copia().voltear().deformar((p,n)=>suma(p,n,.0015)))}
 const arriba=[0,1,0]
 m.mas(cinta([[x+.215,.93,.14],[x+.200,1.055,.09],[x+.12,1.092,.045],[x+.02,1.096,.035]],.044,arriba),cinta([[x-.215,.93,.14],[x-.200,1.055,.09],[x-.12,1.092,.045],[x-.03,1.096,.035]],.044,arriba))
 m.mas(caja(.058,.012,.046,.003,T.gris,BL).mover([x-.002,1.103,.034]))
 m.mas(cinta([[l*.485,1.90,.32],[l*.475,1.60,.33],[l*.455,1.25,.34],[l*.45,1.02,.33]],.044,[l,0,0]))
 return m
}
export function cabina(){
 const L={fijo:{mate:new Malla(),metal:new Malla()}},g=L.fijo,m=g.mate
 // Forro interior: la chapa corrida hacia adentro y vista desde la cabina.
 {
  const zz=[-1.185,-1.12,-1.05,-.98,-.91,-.84,-.77,-.70,-.62,-.52,-.40,-.12,.18,.24,.45,.72,.85,.95,1.04,1.14,1.24,1.34,1.44,1.54,1.64,1.74,1.80],M=18
  const f=new Malla([1,1,1]).rejilla(zz.map(z=>medioAnillo(z,M).map(([x,y])=>[x,y,z])),{uv:(i,j)=>[i,j]})
  const t=new Malla().mas(f,f.copia().espejo());let s=0;const d=t.d
  for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a));s+=n[0]*a[0]+n[1]*(a[1]-1.3)}
  if(s<0)t.voltear()
  t.suavizar(60)
  const libre=t.cortar(q=>min(hueco(q[1],q[2]),q[1]-.69))[1]
  libre.deformar((p,n)=>suma(p,n,-.035)).mapear((p,n,u)=>p[1]>1.47?uvA('techo',abs((u[1]*.24)%2-1),abs((u[0]*.5)%2-1)):uvA('vinilo',abs((u[1]*.24)%2-1),abs((u[0]*.5)%2-1)))
  libre.pintar(p=>p[1]>1.47?T.hueso:T.beige);m.mas(libre.voltear())
  // Mamparo trasero y cortafuegos.
  const r=medioAnillo(1.80,14).map(([x,y])=>[max(0,x-.03),min(y,1.72),1.775]),tr=[...r,...r.slice(1,-1).reverse().map(([x,y,z])=>[-x,y,z])]
  m.mas(mirar(new Malla(T.beige,uvA('vinilo')).tapa(tr),[0,0,-1]).suavizar())
  const c=medioAnillo(-1.17,14).map(([x,y])=>[max(0,x-.03),min(y,1.60),-1.165]),ce=[...c,...c.slice(1,-1).reverse().map(([x,y,z])=>[-x,y,z])]
  m.mas(mirar(new Malla(T.plastico,uvA('vinilo')).tapa(ce),[0,0,1]).suavizar())
 }
 baldosas(m,(u,v)=>{const z=mezcla(-1.165,1.775,v),w=max(.05,costado(z,.72+.20*paso(1.0,1.8,z))-.03);return [mezcla(-w,w,u),.700+.13*paso(1.0,1.8,z),z]},3,9,'tapete',T.tapete,[0,1,0])
 for(const l of [-1,1])m.mas(caja(.36,.006,.50,.002,T.negro,uvA('goma')).mapear((p,n)=>n[1]>.8?uvA('goma',p[0]/.36+.5,p[2]/.5+.5):uvA('caja')).mover([l*.29,.705,-.66]))
 tablero(g,L)
 for(const [n,l] of [['yugoI',-1],['yugoD',1]])L[n]={mate:yugo(),pivote:[l*.27,1.358,-.505],eje:[0,0,1]}
 // Pedales: la mitad de cada pareja se mueve junta.
 for(const [n,s] of [['pedalI',-1],['pedalD',1]]){
  const q=new Malla();for(const x of [-.27,.27]){
   q.mas(caja(.078,.105,.010,.003,METAL.acero,BL).mapear((p,n)=>n[2]>.8?uvA('goma',p[0]/.08+.5,p[1]/.11+.5):BL).girar('x',-.38).mover([x+s*.075,.825,-.915]),barra([x+s*.075,.80,-.925],[x+s*.045,1.08,-1.00],.009,T.gris,BL,6))
  }
  L[n]={mate:q,pivote:[0,0,0],eje:[0,0,1]}
 }
 m.mas(barra([-.44,1.08,-1.00],[-.10,1.08,-1.00],.010,T.gris,BL,6),barra([.10,1.08,-1.00],[.44,1.08,-1.00],.010,T.gris,BL,6))
 for(const l of [-1,1])m.mas(silla(l))
 // Banca trasera.
 m.mas(cojin(.94,.46,.13,{comba:.012,r:.07,nu:14}).mapear((p,n,u)=>u).girar('x',-PI/2+.08).mover([0,.995,.86]),cojin(.92,.54,.11,{comba:.02,r:.06,nu:14}).girar('y',PI).girar('x',.24).mover([0,1.285,1.145]))
 m.mas(caja(.90,.20,.36,.01,T.plastico,uvA('vinilo')).mover([0,.83,.88]))
 // Puertas por dentro: forro mullido, descansabrazos, manija y rótulo.
 for(const l of [-1,1]){
  const z0=-.80,z1=.165,y0=.77,y1=1.425,nz=9,ny=6,f=[]
  for(let i=0;i<=nz;i++){const r=[];for(let j=0;j<=ny;j++){const z=mezcla(z0,z1,i/nz),y=mezcla(y0,y1,j/ny),b=min(1,min(i,nz-i,j,ny-j)),q=enCasco(z,y,-.036-.016*b).p;r.push([l*q[0],q[1],q[2]])}f.push(r)}
  const p=new Malla([1,1,1]).rejilla(f,{uv:(i,j)=>uvA('puerta',l>0?i/nz:1-(1-i/nz),j/ny)});m.mas(mirar(p,[-l,0,0]).suavizar(70))
  const x=enCasco(-.25,1.20,-.075).p[0]
  m.mas(cojin(.34,.055,.055,{comba:.004,r:.022,zona:'vinilo',color:T.crudo,nu:6,nv:3}).girar('y',-l*PI/2).mover([l*x,1.195,-.22]))
  g.metal.mas(barra([l*(x+.012),1.315,.075],[l*(x-.004),1.315,.075],.012,METAL.cromo,undefined,8),caja(.010,.018,.115,.004,METAL.cromo).mover([l*(x-.006),1.315,.025]))
  const s=enCasco(-.45,1.375,-.0565);m.mas(mirar(new Malla([1,1,1]).rejilla([[-.52,1.355],[-.38,1.355]].map(([z,y])=>[y,y+.044].map(Y=>{const q=enCasco(z,Y,-.058).p;return [l*q[0],q[1],q[2]]})),{uv:(i,j)=>uvA('rotulos',mezcla(.01,.475,l>0?i:1-i),mezcla(.53,.97,j))}).suavizar(),[-l,0,0]))
  // Parasol abatible con su varilla.
  m.mas(caja(.31,.135,.013,.005,[1,1,1]).mapear((p,n)=>abs(n[2])>.8?uvA('parasol',p[0]/.31*(n[2]>0?1:-1)+.5,p[1]/.135+.5):uvA('caja')).girar('x',PI/2-.20).mover([l*.235,2.045,-.565]),barra([l*.08,2.066,-.632],[l*.40,2.066,-.632],.0055,T.gris,BL,6))
 }
 // Techo: consola con luz de domo y parlante; brújula sobre el parabrisas.
 m.mas(caja(.25,.018,.30,.007,T.hueso,BL).mover([0,2.088,-.10]),torno([[.034,0],[.034,-.006],[1e-4,-.010]],14,{eje:'y',color:T.blanco,uv:BL,quiebre:50}).afuera().mover([0,2.079,-.17]))
 m.mas(caja(.11,.004,.11,.002,[1,1,1]).mapear(()=>uvA('caja')).mover([0,2.077,-.03]))
 const cz=-.700,cy=1.985
 m.mas(barra([0,2.09,cz-.010],[0,cy+.03,cz],.006,T.negro,BL,6))
 {const q=new Malla(T.negro,BL);q.mas(torno([[.036,-.026],[.041,-.022],[.041,.004],[.034,.010],[.030,.006]],16,{color:T.negro,uv:BL,quiebre:35}).afuera(),torno([[1e-4,-.026],[.036,-.026]],16,{color:T.negro,uv:BL}));q.escalar(1.05,.85,1);const d=new Malla(T.plastico,BL),a=k=>Array.from({length:18},(_,i)=>[.0325*cos(2*PI*i/18),.028*sin(2*PI*i/18),k]);d.rejilla([a(.008),a(-.0245)],{cierra:true});if(punto([d.d[3],0,0],[1,0,0])===0){const [x,y,z]=[0,1,2].map(k=>d.d.slice(k*N,k*N+3)),n=cruz(resta(y,x),resta(z,x));if(n[0]*x[0]+n[1]*x[1]>0)d.voltear()}d.mas(mirar(new Malla(T.plastico,BL).tapa(a(-.0245)),[0,0,1]));q.mas(d.suavizar(50));m.mas(q.mover([0,cy,cz]))}
 g.mate.mas(caja(.0016,.040,.0016,.0003,tono(0xf0ece0),BL).mover([0,cy,cz+.0075]))
 L.brujula={mate:mirar(new Malla([1,1,1]).rejilla(Array.from({length:21},(_,i)=>{const a=2*PI*i/20;return [[.027*sin(a),-.0135,.027*cos(a)],[.027*sin(a),.0135,.027*cos(a)]]}),{uv:(i,j)=>uvA('brujula',i/20,j)}),[0,0,0]),pivote:[0,cy,cz-.0225],eje:[0,1,0]}
 {const b=L.brujula.mate,d=b.d;if(punto(cruz(resta([d[N],d[N+1],d[N+2]],[d[0],d[1],d[2]]),resta([d[2*N],d[2*N+1],d[2*N+2]],[d[0],d[1],d[2]])),[d[0],0,d[2]])<0)b.voltear();b.suavizar(60)}
 // Extintor entre las sillas.
 m.mas(torno([[1e-4,-.13],[.036,-.13],[.040,-.12],[.040,.09],[.028,.118],[.012,.126],[.012,.15]],14,{eje:'y',color:[1,1,1],quiebre:40}).afuera().mapear(p=>uvA('extintor',.5+Math.atan2(p[0],-p[2])/(2*PI)*1.0,(p[1]+.13)/.28)).mover([0,.845,.12]),caja(.020,.018,.07,.004,T.negro,BL).mover([0,1.0,.115]))
 for(const [n,o] of Object.entries(L))if(o.pivote&&!o.puesto&&['brujula','yugoI','yugoD'].includes(n))o.puesto=true
 return {L}
}
