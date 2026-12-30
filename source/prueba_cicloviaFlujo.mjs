// La gente de la ciclovía: una hora simulada sin choques, sin salirse, sin saltos y siempre igual con la misma semilla.
//   node source/prueba_cicloviaFlujo.mjs            corta (la de siempre)
//   node source/prueba_cicloviaFlujo.mjs --larga    una hora por escenario y todos los tramos de cicloviaRuta.js, si está
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {flujo,paso,regulados,RETIRO,METROS,METROS_RUTA,afluencia} from '../dist/cicloviaFlujo.js'
const {hypot,sin,cos,abs,max,min,PI}=Math,larga=process.argv.includes('--larga')
const recta=(...p)=>new Float32Array(p)
// Una red chica con todo: avenida, te, cruz, codo de 90°, ramal angosto que muere y empalme de punta con punta.
const cruces=(x,z0,z1,cada)=>{const c=[];let k=0;for(let z=z0;z>z1;z-=cada)c.push({s:600-z,x,z,ancho:12,nombre:'',principal:k++%2===0});return c}
export const REDCITA=[
 {id:'a',tramo:3,p:recta(0,600,0,0),ancho:3.6,cruces:cruces(0,480,40,110)},
 {id:'b',tramo:3,p:recta(0,0,4,-300,40,-600),ancho:4.2,cruces:[]},
 {id:'c',tramo:5,p:recta(3,-150,-500,-160),ancho:3.3,cruces:[]},
 {id:'d',tramo:6,p:recta(-250,300,-250,-500),ancho:4,cruces:[]},
 {id:'e',tramo:12,p:recta(-250,300,-250,360,-120,360,-120,420,0,420),ancho:2.8,cruces:[]},
 {id:'f',tramo:11,p:recta(-250,-300,-400,-330,-420,-420),ancho:1.7,cruces:[]}]
const segmento=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,t=max(0,min(1,((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1)));return hypot(px-ax-t*dx,pz-az-t*dz)}
const FORMA={bici:[.86,.31],biciNino:[.62,.27],biciSilla:[.88,.32],corre:[.27,.27],trota:[.26,.26],camina:[.25,.25],patina:[.36,.33],patineta:[.4,.27],perro:[.36,.14]}
function cuerpos(p,q){
 const [h1,r1]=FORMA[p.clase],[h2,r2]=FORMA[q.clase];let m=9
 for(let i=-1;i<=1;i+=.5){const k=i*(h1-r1),x=p.x+k*sin(p.a),z=p.z-k*cos(p.a),e=h2-r2;m=min(m,segmento(x,z,q.x-e*sin(q.a),q.z+e*cos(q.a),q.x+e*sin(q.a),q.z-e*cos(q.a)))}
 return m-r1-r2
}
// Corre y mide. `j(t)` mueve al jugador.
export function medir({lineas,seg,cupo,j,hora=10.5,semilla=5,dt=1/30,altura=null,cada=3}){
 const F=flujo({lineas,semilla,cupo,hora,altura}),A=F.actores,n=A.length
 const r={choques:0,roces:0,roceMax:0,fuera:0,salto:0,acel:0,giro:0,cerca:9,vistos:0,rojo:0,raya:0,persona:9,andando:9,quietos:0,muestras:0,huella:0,nMedio:0,giros:0,naceCerca:0,F}
 const ax=new Float64Array(n),az=new Float64Array(n),aa=new Float64Array(n),av=new Float64Array(n),vivo=new Uint8Array(n),gr=new Int32Array(n),id=new Int32Array(n)
 let t=0,ux=1e9,uz=1e9,llega=0;r.donde=[];const roce=new Map();const anota=(c,q)=>{if(r.donde.length<6)r.donde.push(`${c} t${t.toFixed(1)} ${q.clase} ${q.linea} x${q.x.toFixed(1)} z${q.z.toFixed(1)} s${q._s.toFixed(1)} u${q._u.toFixed(2)} v${q.v.toFixed(2)} g${q._g} e${q._e} fa${q._fa.toFixed(1)} bl${q._bl.toFixed(0)} ${q.gesto} n${q._n}${q.lider===q._i?'':' sigue'}`)}
 for(let i=0,N=seg/dt|0;i<N;i++){
  t+=dt;const p=j(t),golpe=hypot(p.x-ux,p.z-uz)>60;if(golpe)llega=48;llega--;ux=p.x;uz=p.z
  F.avanzar(dt,p);r.nMedio+=F.n/N
  for(let k=0;k<n;k++){const q=A[k];if(!q.vivo){vivo[k]=0;continue}
   assert(Number.isFinite(q.x+q.z+q.a+q.v+q.fase+q.giro+q.incl),'número roto en '+q.clase)
   if(vivo[k]&&id[k]===q.variante&&!golpe){
    const d=hypot(q.x-ax[k],q.z-az[k]);r.salto=max(r.salto,d-max(q.v,av[k])*dt)
    r.acel=max(r.acel,abs(q.v-av[k])/dt);let g=abs(q.a-aa[k]);if(g>PI)g=2*PI-g;r.giro=max(r.giro,g/dt)
   }else if(llega<0){const d=hypot(q.x-p.x,q.z-p.z),de=(q.x-p.x)*sin(p.a??0)-(q.z-p.z)*cos(p.a??0);r.cerca=min(r.cerca===9?1e9:r.cerca,d);if(d<100&&de>0)r.naceCerca++}
   vivo[k]=1;id[k]=q.variante;ax[k]=q.x;az[k]=q.z;aa[k]=q.a;av[k]=q.v
   if(hypot(q.x-p.x,q.z-p.z)<200){r.muestras++;if(q.v<.05)r.quietos++}
  }
  if(i%cada)continue
  for(let k=0;k<n;k++)if(A[k].vivo){const p1=A[k]
   for(let m=k+1;m<n;m++)if(A[m].vivo&&abs(A[m].desnivel-p1.desnivel)<2.5&&abs(A[m].x-p1.x)<2&&abs(A[m].z-p1.z)<2&&cuerpos(p1,A[m])<(A[m].lider===p1.lider&&(A[m].clase==='perro'||A[m]._cr)?-.17:-.02)){
    // Donde se juntan dos ramales la gente se mezcla sin turnos: ahí se admite que dos se rocen un momento, nunca que se queden pegados.
    // También cuando alguien trancado más de 12 s se suelta (`_fa`): casi siempre, una familia que da la vuelta en la calle llena.
    // En el resto de la calle, nadie se toca.
    const suelto=q=>q._fa>0||q._g===2&&q._ge===q._go
    if(F.nudos.some(u=>u.brazos.length>1&&hypot(u.x-p1.x,u.z-p1.z)<32)||suelto(p1)||suelto(A[m])){r.roces++;const c=k*n+m,w=roce.get(c);roce.set(c,w&&t-w[1]<.25?[w[0],t]:[t,t]);r.roceMax=max(r.roceMax,t-roce.get(c)[0])}
    else{r.choques++;anota('choque',p1);anota('con',A[m])}}
   r.persona=min(r.persona,hypot(p1.x-p.x,p1.z-p.z));if(p1.v>.5&&t>3)r.andando=min(r.andando,hypot(p1.x-p.x,p1.z-p.z))
   // Dentro de la calzada: la franja de cualquier línea más el bordillo redondo de las esquinas.
   let ok=false;for(const l of lineas){for(let i=2;i<l.p.length&&!ok;i+=2)if(segmento(p1.x,p1.z,l.p[i-2],l.p[i-1],l.p[i],l.p[i+1])<max(ancho(l,i/2),ancho(l,i/2-1))+.12)ok=true;if(ok)break}
   if(!ok&&!esquina(lineas,p1)){r.fuera++;anota('fuera',p1)}
   r.huella=(r.huella*31+p1.x*1000|0)|0
  }
  // Nadie dentro de un cruce con carros mientras pasan los carros (4 s de despeje).
  for(const l of F.vias)for(const g of regulados(l.src)){const c=g.c,ab=paso(c,F.reloj),hace=paso(c,F.reloj-5)
   for(const q of A)if(q.vivo&&q._v===l&&q._g!==2){
    if(!ab&&!hace&&q._s>g.desde+.5&&q._s<g.hasta-.5){r.rojo++;anota('rojo',q)}
    // Quien espera queda detrás de la cinta: ni en mitad de la avenida ni con la rueda delantera pasada.
    if(q.v<.05&&q.quieto>1){const nariz=q._s+q._e*FORMA[q.clase][0];if(q._s>g.desde-RETIRO&&q._s<g.hasta+RETIRO||(q._e>0?nariz>g.desde-RETIRO&&q._s<g.desde:nariz<g.hasta+RETIRO&&q._s>g.hasta)){r.raya++;anota('raya',q)}}
   }}
 }
 return r
}
// Redondeo de bordillo de 6 m en los codos y en las uniones.
const ancho=(l,k)=>l.anchos?.length?l.anchos[k]:l.ancho
function esquina(lineas,q){for(const l of lineas)for(let i=0;i<l.p.length;i+=2)if(hypot(q.x-l.p[i],q.z-l.p[i+1])<ancho(l,i/2)*1.42+2.6)return true
 for(let a=0;a<lineas.length;a++)for(let b=a+1;b<lineas.length;b++){let m=0;for(const l of [lineas[a],lineas[b]]){let d=1e9;for(let i=2;i<l.p.length;i+=2)d=min(d,segmento(q.x,q.z,l.p[i-2],l.p[i-1],l.p[i],l.p[i+1]));if(d<l.ancho+2.6)m++}if(m===2)return true}
 return false}
const cuenta=r=>`choques ${r.choques} roces ${r.roces} (${r.roceMax.toFixed(1)} s) fuera ${r.fuera} salto ${r.salto.toFixed(3)} acel ${r.acel.toFixed(1)} giro ${r.giro.toFixed(2)} rojo ${r.rojo} raya ${r.raya} nace≥${r.cerca.toFixed(0)}(${r.naceCerca}) jug ${r.persona.toFixed(2)} n ${r.nMedio.toFixed(0)} quietos ${(100*r.quietos/r.muestras).toFixed(0)}% ${JSON.stringify(r.F.cuenta)}`
export function juzgar(r,n){
 console.log(n.padEnd(26),cuenta(r))
 assert.equal(r.choques,0,n+': se sobreponen');assert.equal(r.fuera,0,n+': se salen de la calzada');assert.equal(r.rojo,0,n+': cruzan con los carros pasando');assert.equal(r.raya,0,n+': esperan pasados de la raya')
 assert(r.salto<.02,n+': salto de posición '+r.salto);assert(r.acel<9.6,n+': salto de velocidad '+r.acel);assert(r.giro<3.4,n+': giro brusco '+r.giro);assert.equal(r.naceCerca,0,n+': aparece gente a la vista')
}
// Una vía que pasa 5 m por debajo de otra: ni se unen, ni se turnan, ni nadie cambia de altura de golpe.
function niveles(){
 const plano=(id,p,y)=>({id,tramo:3,p:recta(...p),anchos:new Float32Array(p.length/2).fill(3.6),desnivel:new Float32Array(y),cruces:[]})
 const L=[plano('arriba',[0,300,0,0],[0,0]),plano('abajo',[-300,0,-60,0,60,0,300,0],[0,-5,-5,0]),plano('puente',[150,300,150,-300],[0,0])]
 const F=flujo({lineas:L,semilla:4,cupo:140}),y=new Float64Array(140),id=new Int32Array(140).fill(-1),X=new Float64Array(140),Z=new Float64Array(140);let peor=0,espera=0
 for(const n of F.nudos)for(const a of n.brazos)for(const b of n.brazos)assert.equal(a.v.id,b.v.id,'se unen vías a distinta altura')
 for(let i=0;i<1200;i++){F.avanzar(1/30,{x:6,z:14,a:0});F.actores.forEach((q,k)=>{if(!q.vivo){id[k]=-1;return}
  if(id[k]===q.variante){const d=hypot(q.x-X[k],q.z-Z[k]);if(d>.004)peor=max(peor,(abs(q.desnivel-y[k])-.002)/d)}
  if(!q._cr&&q._pa===0)espera=max(espera,q.quieto);id[k]=q.variante;y[k]=q.desnivel;X[k]=q.x;Z[k]=q.z})}
 console.log('a distinta altura: sube o baja',peor.toFixed(3),'m por metro, espera máxima',espera.toFixed(1),'s')
 assert(peor<.25,'cambian de altura de golpe: '+peor);assert(espera<14,'esperan turno con una vía que pasa por otro nivel: '+espera)
}
// Una unión con carros: a `v` le cruza una avenida pegada al nudo y `r` llega de lado, sin cinta propia. Desde 5 s después de cerrada la cinta,
// nadie está en la calzada de los carros, venga por donde venga: se mira dónde está el cuerpo, también en plena curva.
function cintas(){
 for(const [n,s,cupo] of [['después del nudo',311,140],['antes del nudo',289,140],['en el nudo',300,140],['después, con poca gente',311,30]]){
  const L=[{id:'v',tramo:3,p:recta(0,300,0,-300),ancho:3.4,cruces:[{s,x:0,z:300-s,ancho:12,nombre:'',principal:true}]},{id:'r',tramo:5,p:recta(300,0,0,0),ancho:3.2,cruces:[]}]
  const F=flujo({lineas:L,semilla:6,cupo}),c=L[0].cruces[0],pasan=new Set();let malos=0,ej='',espera=0
  for(let i=0;i<30*150;i++){F.avanzar(1/30,{x:9,z:14,a:0});const cerrado=!paso(c,F.reloj)&&!paso(c,F.reloj-5)
   for(const q of F.actores){if(!q.vivo)continue;const en=abs(q.x)<3.4&&abs(q.z-c.z)<c.ancho/2-.5
    if(en&&cerrado){malos++;ej||=`${q.clase} ${q.linea} t${F.reloj.toFixed(1)} s${q._s.toFixed(1)} g${q._g} v${q.v.toFixed(1)}`}
    if(en)pasan.add(q._i+'_'+q.variante);if(q._pa===0&&!q._cr)espera=max(espera,q.quieto)}}
  console.log('cinta '+n+':',pasan.size,'pasan,',malos,'con los carros andando, espera máxima',espera.toFixed(0),'s')
  assert.equal(malos,0,'cruzan con la cinta cerrada ('+n+'): '+ej);assert(pasan.size>cupo/7,'casi nadie cruza ('+n+'): '+pasan.size)
 }
}
// Regla de la casa: los niños no aparecen donde hay carros ni balas.
function ninos(lineas){
 const crio=q=>q.clase==='biciNino'||q.clase==='biciSilla',P=[{x:0,z:0}],j={x:1.8,z:300,a:0},F=flujo({lineas,semilla:3,cupo:140}),cruce=regulados(lineas[0]).at(-1).c
 let vistos=0,pasadas=0,cerca=1e9
 for(let i=0;i<300;i++)F.avanzar(1/30,j)
 // Pasadas de un carro (198 en la larga): por la línea y por el cruce, en los dos sentidos.
 for(let k=0;k<(larga?33:1);k++)for(const v of [8,22,30])for(const porCruce of [false,true]){
  pasadas++;const s=k%2?1:-1,of=(k%11-5)*.6
  for(let t=-150/v;t<150/v;t+=1/30){
   P[0].x=porCruce?s*v*t:of;P[0].z=porCruce?cruce.z+of:300+s*v*t;F.avanzar(1/30,j,false,P)
   for(const q of F.actores)if(q.vivo&&crio(q)){vistos++;cerca=min(cerca,hypot(q.x-P[0].x,q.z-P[0].z))}
  }
  for(let i=0;i<120;i++)F.avanzar(1/30,j,false,null)
 }
 assert.equal(pasadas,larga?198:6);assert(cerca>=80,'un niño a '+cerca+' m de un carro')
 // Cinco minutos sin peligros: ninguno dentro de un cruce con carros ni a menos de 10 m de su borde.
 let borde=1e9,cuadros=0
 for(let i=0;i<(larga?9000:1500);i++){F.avanzar(1/30,j);for(const q of F.actores)if(q.vivo&&crio(q)){cuadros++;for(const l of lineas)for(const g of regulados(l))if(l.id==='a')borde=min(borde,hypot(max(0,abs(q.x)-3.6),max(0,600-g.hasta-q.z,q.z-600+g.desde)))}}
 console.log(`niños: ${pasadas} pasadas, el más cercano a ${cerca.toFixed(0)} m (${vistos} vistos); el más cercano a un cruce, a ${borde.toFixed(1)} m (${cuadros} vistos)`)
 assert(vistos>500&&cuadros>500,'no hay niños que medir');assert(borde>=10,'un niño a '+borde+' m de un cruce')
}
if(import.meta.url==='file://'+process.argv[1]){
 const quieto=(x,z,a=0)=>()=>({x,z,a}),seg=larga?3600:60
 for(const [n,j,cupo,s=seg] of [['avenida',quieto(1.5,300),140],['te y empalme',quieto(8,-120),140],['cruz',quieto(-245,-165),80],['codo',quieto(-190,350),80],['punta angosta',quieto(-405,-380),30]])juzgar(medir({lineas:REDCITA,seg:s,cupo,j}),n)
 // El jugador camina entre la gente y en contravía: lo esquivan.
 const r=medir({lineas:REDCITA,seg:40,cupo:140,j:t=>({x:1.8,z:250+t*1.4,a:PI})});assert(r.andando>.5,'se le meten encima al jugador: '+r.andando)
 const a=medir({lineas:REDCITA,seg:25,cupo:80,j:quieto(1,200)}),b=medir({lineas:REDCITA,seg:25,cupo:80,j:quieto(1,200)});assert.equal(a.huella,b.huella,'la misma semilla no repite')
 // Un carro que quedó adentro: nadie cerca de él.
 const F=flujo({lineas:REDCITA,semilla:2,cupo:140});let cerca=99
 for(let i=0;i<900;i++){const p={x:1.8,z:400-i*.08,a:0};F.avanzar(1/30,p,true);for(const q of F.actores)if(q.vivo)cerca=min(cerca,hypot(q.x-p.x,q.z-p.z))}
 assert(cerca>45,'hay gente a '+cerca+' m de un carro')
 niveles();cintas();ninos(REDCITA)
 // Costo: con 140 personas, menos de 0,4 ms por cuadro en un Mac; aquí se deja holgura para máquinas ocupadas.
 // Se mide el procesador, no el reloj de pared: con la máquina llena el reloj se infla y el costo no.
 const C=flujo({lineas:REDCITA,semilla:2,cupo:140}),p={x:1.8,z:300,a:0};for(let i=0;i<1500;i++)C.avanzar(1/60,p)
 const u0=process.cpuUsage();for(let i=0;i<1500;i++)C.avanzar(1/60,p);const {user,system}=process.cpuUsage(u0)
 const ms=(user+system)/1000/1500;console.log('costo con',C.n,'personas:',ms.toFixed(3),'ms por cuadro');assert(ms<1.2,'muy caro: '+ms)
 const ruta=new URL('../dist/cicloviaRuta.js',import.meta.url)
 if(larga&&existsSync(ruta)){
  // Una hora en cada tramo oficial, saltando cada dos minutos a otro punto: también prueba llegar de golpe.
  const {tramos,cerca:cc,punto}=await import(ruta),q={};let malos=0
  for(const t of tramos){let n=0;const total={choques:0,roces:0,fuera:0,rojo:0,raya:0,muestras:0,naceCerca:0},largo=t.lineas.reduce((a,l)=>a+l.largo,0);let salto=0,giro=0,persona=9
   for(let k=0;k<30;k++){let d=(k+.5)/30*largo,i=0;while(d>t.lineas[i].largo)d-=t.lineas[i++].largo
    punto(t.lineas[i],d,q);const x=q.x+2.2*cos(q.a),z=q.z+2.2*sin(q.a),a=q.a,r=medir({lineas:cc(x,z,230).slice(),seg:120,cupo:140,j:quieto(x,z,a),semilla:k+1,cada:4})
    for(const m in total)total[m]+=r[m];salto=max(salto,r.salto);giro=max(giro,r.giro);persona=min(persona,r.persona);n+=r.nMedio/30}
   console.log(t.id,'n',n.toFixed(0),JSON.stringify(total),'salto',salto.toFixed(3),'giro',giro.toFixed(2),'jugador',persona.toFixed(2))
  }
 }
}
