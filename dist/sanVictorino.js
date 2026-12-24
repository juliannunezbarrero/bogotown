// San Victorino: la plaza con sus tres pisos, muretes, bancas y mástiles de luz, y uno por uno los edificios que la rodean.
// Las fachadas usan el trazador de avenidaJimenez.js; La Mariposa es de ejeAmbiental.js; puestos y gente, de sanVictorinoGente.js
// y vendedores.js. Datos y estilos en sanVictorinoDatos.js.
import {taller,edificio,estilos,frentes,cadena} from './avenidaJimenez.js'
import {puestoSuelto} from './casasCalle.js'
import {tools} from './parquesSalitre.js'
import {plaza,calle12,mastiles,muretes,bancas,canecas,arboles,zonaArboles,fachadas,calles,estilosVictorino,suerte,gransan,carpas,locales,visto,demolidos,materasRojas,puestosAnden} from './sanVictorinoDatos.js'
import {puestosVictorino} from './sanVictorinoGente.js'
import {comercio,centro,medio} from './sanVictorinoComercio.js'
import {cargarPagina} from './relieve.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,atan2}=Math
Object.assign(estilos,estilosVictorino)
export const celdasVictorino=[...Object.keys(fachadas),'4_35','4_36','5_36','5_37']
export {fachadas as fachadasVictorino}
const obras=new Set([gransan.id,visto.id,...carpas.map(q=>q.id),...locales.map(q=>q.id)])
export const sustituye=(id,celda)=>!!fachadas[celda]?.[id]||obras.has(id)
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// La plaza y las manzanas cruzan el borde de su celda: hace falta el relieve de las vecinas.
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)

export function arboladoOnce(id,d){
 const propias=fachadas[id]
 if(propias)for(const p of d[1])if(propias[p[0]])p[1]=propias[p[0]][0]
 const fuera=demolidos[id];if(fuera)d[1]=d[1].filter(p=>!fuera.includes(p[0]))
 // Carpas y locales de Lo Nuestro: el mapa sólo traía una bodega y una tira.
 for(const [q,r] of [...carpas.map(q=>[q,[q.a,q.b,q.c,q.d]]),...locales.map(q=>[q,q.r])])if(celdaDe(...centro(r))===id&&!d[1].some(p=>p[0]===q.id))d[1].push([q.id,1,6,r.map(e=>[...e]),[]])
 for(const p of d[1])if(p[0]===gransan.id){const G=gransan,f=G.retiro/hypot(G.NE[0]-G.NO[0],G.NE[1]-G.NO[1]);p[3]=[G.NO,mezcla(G.NE,G.NO,f),mezcla(G.SE,G.SO,f),G.SO].map(e=>[...e]);p[4]=[]}
 if(id==='4_36'||id==='5_36'||id==='5_37'){const pisan=puestosAnden();d[3]=d[3].filter(([x,z])=>!d[1].some(p=>obras.has(p[0])&&dentro(x,z,p[3]))&&!pisan.some(q=>hypot(q[0]-x,q[1]-z)<1.6))}
 if(id!=='5_34'&&id!=='5_35')return
 // El último pedazo de prado que traía el mapa: hoy es ladrillo.
 d[2]=d[2].filter(([t,r])=>!(t===1&&r.every(([x,z])=>x>1190&&x<1245&&z>8660&&z<8735)))
 d[3]=d[3].filter(a=>!zonaArboles(a))
 for(const a of arboles)if(celdaDe(a[0],a[1])===id&&!puestosVictorino.some(p=>hypot(a[0]-p.x,a[1]-p.z)<2.3))d[3].push([...a])
}
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,f,a=0)=>{if(celdaDe(x,z)===id)rect(x,z,w,f,a)}
 for(const [x,z] of mastiles)pon(x,z,.4,.4)
 for(const [x,z,X,Z] of muretes)pon((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.46,atan2(Z-z,X-x))
 for(const [x,z,a] of bancas)pon(x,z,1.9,.55,a)
 for(const [x,z] of canecas)pon(x,z,.5,.5)
 for(const [x,z] of materasRojas)pon(x,z,1.5,1.1,.07)
 for(const [x,z,a,,,tendido] of puestosAnden())if(!tendido)pon(x,z,2.2,1.1,a)
}

// ---------- Calle: distancia a la vía más cercana, para saber qué cara lleva detalle ----------
const lejos=(x,z)=>{
 let m=1e9
 for(const [a,b,c,e] of calles){const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));m=min(m,hypot(x-a-t*u,z-b-t*v))}
 return m+20 // el trazador pone detalle a menos de 34 m; aquí basta con 14
}

// Huella con el giro que pide el trazador y sus medianeras: los lados pegados a otro predio.
const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)
export function dentro(x,z,r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
function lote(p,predios){
 const r=area(p[3])>0?p[3]:[...p[3]].reverse(),med=[]
 r.forEach((a,i)=>{
  const b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[0]+b[0])/2+(b[1]-a[1])/l*.9,z=(a[1]+b[1])/2-(b[0]-a[0])/l*.9
  if(predios.some(o=>o!==p&&dentro(x,z,o[3])))med.push(i)
 })
 return [r,med]
}

// ---------- Plaza ----------
function* piso(k,n){
 const {norte:N,sur:S}=plaza,W=n===2?12:3,{cota}=tools(k.b,k.altura,null,n)
 // Las coordenadas de la lámina no pueden dar la vuelta (x%64): el cuadro que la cruza sale estirado.
 // Ladrillo gastado: más gris que el de la calle. Las losas usan la franja de piedra de la misma lámina.
 const paños=[[0,['#a4775f','#a07460'],9],[1,['#a98674','#a58270'],14],[2,['#83807b','#7d7a75'],7]]
 for(const [t,[c,o],u] of paños){
  const U=n===2?u:max(2,round(u/4)),p=(i,j)=>mezcla(mezcla(N[t],N[t+1],i/U),mezcla(S[t],S[t+1],i/U),j/W)
  for(let i=0;i<U;i++)for(let j=0;j<W;j++){
   const q=[p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j)]
   k.b.face('piedraCentro',q.map(([x,z])=>[x,.19+cota([x,z]),z]),(i+j)%2?c:o,q.flatMap(([x,z])=>t===2?[(x-1277)/4,20480+(z-8687)/4]:[(x-1200)/2,(z-8670)/2]))
  }
  yield
 }
 // Calle 12: ladrillo más vivo, hasta las fachadas.
 const [A,B,C,D]=calle12,U=n===2?30:8,V=n===2?4:1,p=(i,j)=>mezcla(mezcla(A,B,i/U),mezcla(D,C,i/U),j/V)
 for(let i=0;i<U;i++)for(let j=0;j<V;j++){const q=[p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j)];k.b.face('piedraCentro',q.map(([x,z])=>[x,.192+cota([x,z]),z]),(i+j)%2?'#a96a50':'#a4654c',q.flatMap(([x,z])=>[(x-1200)/2,(z-8670)/2]))}
 yield
 if(n<2)return
 // Cintas oscuras del despiece y borde entre los paños.
 const cinta=(a,b,w,c)=>{
  const l=hypot(b[0]-a[0],b[1]-a[1]),m=ceil(l/4),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],q=(s,o)=>{const x=a[0]+u[0]*s-u[1]*o,z=a[1]+u[1]*s+u[0]*o;return [x,.206+cota([x,z]),z]}
  for(let i=0;i<m;i++){const s=l*i/m,e=l*(i+1)/m;k.b.face('piedraCentro',[q(s,w),q(e,w),q(e,-w),q(s,-w)],c,[s/2,20480.2,e/2,20480.2,e/2,20480,s/2,20480])}
 }
 for(const t of [1,2])cinta(N[t],S[t],.3,'#6f6a65')
 for(const v of [.25,.5,.75])cinta(mezcla(N[1],S[1],v),mezcla(N[2],S[2],v),.2,'#7b726b')
 yield
}
function* muebles(k,n){
 for(const [x,z] of mastiles){
  k.b.rod('solid','#8d9292',[x,.1,z],[x,19,z],.2,.11,n===2?6:4)
  if(n===2)for(let i=0;i<6;i++){const a=i*PI/3;k.b.rod('solid','#7c8181',[x,19,z],[x+1.5*cos(a),19.3,z+1.5*sin(a)],.04,.04,3);k.caja([x+1.6*cos(a),z+1.6*sin(a)],k.altura(x,z)+19.2,.5,.12,.35,'difusorVirrey','#ded8c6',a)}
 }
 for(const [x,z,X,Z] of muretes){
  // Por tramos cortos, para que siga el piso.
  const L=hypot(X-x,Z-z),m=max(1,round(L/6)),g=atan2(Z-z,X-x)
  for(let i=0;i<m;i++){const [a,b]=mezcla([x,z],[X,Z],(i+.5)/m);k.caja([a,b],k.altura(a,b)+.1,L/m+.02,.42,.46,'concretoFoto','#a7a298',g)}
 }
 if(n<2)return
 for(const [x,z,a] of bancas){
  const y=k.altura(x,z)+.19,c=cos(a),s=sin(a),p=(u,v)=>[x+u*c-v*s,z+u*s+v*c]
  for(const u of [-.7,.7]){k.caja(p(u,0),y,.09,.42,.42,'solid','#3c4043',a);k.caja(p(u,.21),y+.42,.07,.4,.06,'solid','#3c4043',a)}
  for(const v of [-.15,0,.15])k.caja(p(0,v),y+.42,1.8,.05,.12,'solid','#7a5236',a)
  for(const h of [.58,.74])k.caja(p(0,.2),y+h,1.8,.1,.05,'solid','#7a5236',a)
 }
 for(const [x,z] of canecas){k.b.rod('solid','#5d6468',[x,.19,z],[x,1.05,z],.22,.25,8);k.b.rod('solid','#2d3133',[x,1.05,z],[x,1.12,z],.26,.2,8)}
 yield
}

// ---------- Fachadas ----------
const telas=['#c23f45','#e8e4da','#2f4f86','#e2b33b','#26282c','#d98aa0','#4d8f74','#7d5aa0','#c9c4b8','#d9713a']
// Prendas colgadas detrás del vidrio de los pisos comerciales: una fila de blusas y pantalones por módulo.
function prendas(k,c,u,w,y,semilla,v=.075){
 const n=max(2,floor((w-u)/.55)),p=(w-u)/n
 for(let i=0;i<n;i++){const a=u+(i+.5)*p,h=suerte(i,semilla),t=telas[floor(h*telas.length)];k.pano(c,a-.19,a+.19,y+.62,y+1.2,v,'solid',t);k.pano(c,a-.15,a+.15,y+.05,y+.6,v,'solid',telas[floor(suerte(semilla,i)*telas.length)])}
}
// Pendón o aviso de lona: color, franja y siluetas; nunca letras.
function lona(k,c,u,w,y,Y,color,v=.16,figuras=2){
 k.repisa(c,u,w,y,Y,v,'solid',color,true,true)
 const f=(w-u)/(figuras+1.4)
 for(let i=0;i<figuras;i++){const a=u+f*(i+1),h=(Y-y);k.pano(c,a-h*.13,a+h*.13,y+h*.1,y+h*.55,v+.012,'solid',telas[(i*3+figuras)%10]);k.pano(c,a-h*.07,a+h*.07,y+h*.58,y+h*.76,v+.012,'solid','#c79a7a')}
 k.pano(c,w-f*.62,w-f*.12,y+(Y-y)*.3,y+(Y-y)*.62,v+.012,'solid','#f0ead8')
}
// Mercancía sacada al andén, contra la pared y con la entrada libre: sólo de cerca.
const surtido=['ropa','maniquies','ropa','zapatos','colgados','maniquies','ropa','bultos']
export function sacarRopa(k,T,mats,c,semilla,{desde=.6,hasta=c.L-.6,cada=4.3,fuera=.35,cuanto=.7,piso=.19}={}){
 if(!mats['carpinteria-calle'])return
 for(let s=desde+.9,i=0;s<hasta-.7;s+=cada,i++){
  if(suerte(i,semilla)>cuanto)continue
  // El marco del puesto corre al revés que el de la fachada: se mira desde la calle.
  const [x,z]=c.en(s,fuera),[a,b]=c.en(s-.1),[A,B]=c.en(s+.1),l=hypot(A-a,B-b)
  puestoSuelto(k.b,surtido[floor(suerte(semilla,i)*surtido.length)],[x,z,(A-a)/l,(B-b)/l,-1,round(semilla*7+i*13)%9973],piso,k.altura,T,undefined,'moda')
 }
}
const remates={
 sv_vitrinas(k,c,e,y,n,s){const N=max(1,round(c.L/e.mod)),m=c.L/N;for(let j=0;j<3;j++)for(let i=0;i<N;i++)if(suerte(i,j+s)<.8)prendas(k,c,i*m+.2,(i+1)*m-.2,y+e.hb+j*e.hp+.95,i+j*9+s);lona(k,c,c.L*.55,c.L*.85,y+e.hb-.2,y+e.hb+.75,'#c9862d',.5,1);lona(k,c,.5,c.L*.4,y+e.hb+e.hp-.1,y+e.hb+e.hp+.6,'#b83a78',.5,3)},
 sv_granate(k,c,e,y,n,s){if(c.L>4)lona(k,c,.6,min(c.L-.6,5.4),y+e.hb-.5,y+e.hb+.5,'#dfe3e0',.2,3)},
 sv_central(k,c,e,y){for(let u=.6;u+3<c.L;u+=3.2)k.pano(c,u,u+2.5,y+e.hb+.75,y+e.hb+2.5,.24,'solid','#8f8874');for(let u=.6;u<c.L-1;u+=.42)k.pano(c,u,u+.05,y+e.hb+.75,y+e.hb+2.5,.26,'solid','#57523f');lona(k,c,c.L*.62,c.L*.9,y+e.hb-.6,y+e.hb+.15,'#f0efe9',.22,1)},
 sv_torre(k,c,e,y,n,s){if(c.L<6)return;for(let i=0;i<4;i++)prendas(k,c,.5+i*c.L/4,.3+(i+1)*c.L/4-.3,y+e.hb+.9,i+s);lona(k,c,.2,c.L-.2,y+e.hb-.55,y+e.hb+.65,'#3478bb',.3,3);lona(k,c,.5,c.L-.6,y+e.hb+e.hp-.35,y+e.hb+e.hp+.6,'#d9539a',.3,4)},
 sv_ladrillo(k,c,e,y,n,s,top){k.repisa(c,0,c.L,top+.35,top+.5,.75,'clay','#8d5d46');if(c.L>12)lona(k,c,c.L*.3,c.L*.3+5.4,y+3.1,y+4.4,'#2f6b4f',.2,2)},
 sv_amarillo(k,c,e,y,n,s,top){k.repisa(c,0,c.L,top+.35,top+.5,.75,'clay','#8d5d46');if(c.L>5&&c.L<16)lona(k,c,.5,min(c.L-.5,7),y+3.1,y+4.5,'#3f8a5a',.2,2)},
 sv_republicano(k,c,e,y,n,s,top){
  // Pilastras azules de arriba abajo, frontones blancos y bajo de arcos con marco azul.
  const N=max(1,round(c.L/e.mod)),m=c.L/N
  for(let i=0;i<=N;i++)k.nervio(c,min(c.L-.2,max(.2,i*m)),.42,y-.3,top-.4,.16,'solid','#2f63a6')
  for(const h of [e.hb-.45,top-y-.75])k.repisa(c,0,c.L,y+h,y+h+.3,.3,'solid','#2f63a6',false)
  for(let j=0;j<2;j++)for(let i=0;i<N;i++)for(const f of [.29,.71]){const u=(i+f)*m,Y=y+e.hb+j*e.hp+.85+e.av+.12;k.b.face('solid',[k.V(c.en(u+m*.19,.1),Y),k.V(c.en(u-m*.19,.1),Y),k.V(c.en(u,.1),Y+.5)].reverse(),'#ece8de',[0,0,1,0,.5,1]);k.repisa(c,u-m*.19,u+m*.19,Y-.1,Y,.16,'solid','#ece8de',false,false)}
 },
 sv_cedi(k,c,e,y){
  // Banda blanca calada sobre una vitrina corrida de cosméticos.
  if(c.L<6)return
  k.pano(c,.2,c.L-.2,y+e.hb+.5,y+e.hb+2.6,.12,'solid','#eceae6')
  for(let i=0,N=floor(c.L/.62);i<N;i++)for(let j=0;j<3;j++){const a=.5+i*(c.L-1)/N+(j%2)*.28,b=y+e.hb+.72+j*.64,r=.2+.07*suerte(i,j);k.b.face('solid',[[r,0],[r*.4,r],[-r*.7,r*.7],[-r,-r*.5]].map(([p,q])=>k.V(c.en(min(c.L-.25,a+p),.135),b+q+.12)),'#454950')}
  k.pano(c,.3,c.L-.3,y+3.45,y+4.9,.12,'glass','#6e7c80');for(let i=0;i<c.L/2.4-1;i++)k.pano(c,.6+i*2.4,2.4+i*2.4,y+3.5,y+4.1,.135,'solid',['#d7b6a0','#a9584f','#8b6fa5','#cfd6c0'][i%4])
 },
 sv_blanco(k,c,e,y,n,s,top){if(c.L>8)for(const [u,w,j,h,t] of [[0,c.L*.16,1,2,'#b2343a'],[c.L*.5,c.L*.62,3,3,'#26292e'],[c.L*.84,c.L,4,2,'#b2343a']])k.pano(c,u,w,y+e.hb+j*e.hp,y+e.hb+(j+h)*e.hp-.2,.16,'solid',t)},
 sv_azul(k,c,e,y){const N=max(1,round(c.L/e.mod)),m=c.L/N;for(let j=0;j<4;j++)for(let i=0;i<N;i++)if(suerte(i,j)<.6)k.pano(c,i*m+.3,(i+.5)*m-.05,y+e.hb+j*e.hp+.9,y+e.hb+j*e.hp+2.8,.045,'solid',suerte(j,i)<.5?'#7fa6c9':'#c9ccc4')}
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const k=taller(b,altura,T,n),propias=fachadas[t.id]
 if(propias)for(const p of d[1]){
  const f=propias[p[0]];if(!f)continue
  const l=[p[0],[],f[0],p[2],...lote(p,d[1]),f[1]],e=estilos[f[1]],lados=frentes(l,lejos)
  yield* edificio(k,l,n,t.id,lejos)
  if(n<2)continue
  const largo=lados.filter(q=>q[0]===2).sort((a,c)=>c[1].L-a[1].L)[0]??lados[0],y0=altura(...largo[1].en(largo[1].L/2))+.3,top=y0+e.hb+(f[0]-1)*e.hp
  for(const [i,[tipo,c]] of lados.entries())if(tipo===2){remates[f[1]]?.(k,c,e,y0,n,p[0]%89+i,top);yield;if(c.L>4)sacarRopa(k,T,mats,c,p[0]%97+i);yield}
 }
 // Toda la plaza se pinta con la celda de La Mariposa.
 if(t.id==='5_34'&&n){yield* piso(k,n);yield* muebles(k,n)}
 yield* comercio(k,n,T,mats,t.id,(x,z)=>celdaDe(x,z)===t.id)
}
export {cadena}
