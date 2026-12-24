// Edificios, estadio, canchas y parqueaderos de la Ciudad Universitaria, y bloques del Centro Antonio
// Nariño con las Residencias 10 de Mayo. La plaza Che, el León de Greiff y las porterías peatonales
// están en nacional.js; la reja, en source/predios/cerramientos/universidad-nacional.json.
// Cada edificio es una fila de campusNacionalDatos.js (source/nacional/edificios.mjs): huella, estilo,
// pisos y cubierta. Los edificios blancos comparten estilos; sólo unos pocos llevan piezas propias.
import {area,borde,centro,desde,entre,herramientas,horario,recortar,recta,rotulo} from './nacional.js'
import {cancha,explanada,bahias} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {celdas,predios} from './campusNacionalDatos.js'
const {hypot,atan2,cos,sin,PI,ceil,round,floor,max,min,abs}=Math

const vidrio='#46585c',franja='#5c696b',hierro='#3d4442',alfeizar='#c2beb2',zocalo='#96938a'
const blanco='#e4e1d7',ladrillo='#fff0e4',barro='#9c5540'
// v: cómo van las ventanas. p: alto de piso. s, a: antepecho y alto del vano. w, m: ancho y módulo.
const cinta={c:blanco,p:3.5,v:'cinta',s:1.05,a:1.45},huecos={c:blanco,p:3.3,v:'huecos',s:.95,a:1.35,w:1.35,m:3.3}
const estilos={
 blanco:cinta,
 geneticaB:{...cinta,a:1.9,s:.85,p:3.9},
 aulas:{...cinta,p:3.8,a:1.55},
 ingenieria:{...cinta,p:4,a:1.6},
 odontologia:{...cinta,p:3.4,a:1.6,losa:'#a9a498'},
 humanas:{...cinta,p:3.6,a:1.75,losa:'#cfccc2'},
 crema:{...huecos,c:'#e2d8bf',s:.9,a:2,w:1.8,m:2.9},
 veterinaria:{...huecos,p:4.3,s:1.1,a:1.4,w:1.6,m:3.5,marco:'#7d3a34'},
 derecho:{...huecos,p:3.8,a:1.7,w:1.7,m:3.2},
 bellasArtes:{...huecos,p:4.1,s:1,a:1.7,w:2.1,m:3.3},
 residenciaBlanca:{...huecos,p:3.25,a:1.4,w:1.4,m:3.5},
 residencia:{c:ladrillo,m0:'clay',p:2.75,v:'huecos',s:.9,a:1.25,w:1.5,m:3.1,marco:'#d9d6cc'},
 ladrillo:{c:ladrillo,m0:'clay',p:3.9,v:'huecos',s:1.2,a:1.3,w:2.2,m:4.4},
 ladrilloEco:{c:'#ffe3c0',m0:'clay',p:3.6,v:'huecos',s:1,a:1.35,w:1.1,m:2.7},
 aula:{...huecos,p:3.1,a:1.1,m:2.8},
 concreto:{c:'#cfcbc0',m0:'cement',p:3.6,v:'cinta',s:1,a:1.6,losa:'#b4b0a5'},
 geologico:{c:'#c9bfa8',m0:'cement',p:3.8,v:'cinta',s:1,a:1.8,losa:'#8f897b'},
 museoArte:{c:'#d8d3c6',m0:'cement',p:3.6,v:'ciego'},
 medicina:{c:'#d3c8a8',p:3.75,v:'cinta',s:1.25,a:1.75,antepecho:['clay',ladrillo],pilar:7.2,cp:'#d3c8a8'},
 medicinaBaja:{...cinta,c:'#d9d2bd',p:4,a:1.3},
 quimica:{c:'#d9cba6',p:3.7,v:'huecos',s:1,a:1.7,w:2.4,m:3.7,pilar:3.7,cp:'#ece9e0',bajo:['clay',ladrillo]},
 nave:{c:'#c6c7c0',p:4.4,v:'alta',a:.9},
 naveBlanca:{c:'#e6e6e0',p:4.4,v:'alta',a:1.2},
 taller:{c:'#dcd8cb',p:3.8,v:'cinta',s:1.4,a:1.7,pilar:5.2,cp:'#bdb9ad'},
 polideportivo:{c:'#d8d5ca',p:3.6,v:'cinta',s:.7,a:2.3,pilar:4.8,cp:'#c9c5b9'},
 coliseo:{c:'#e9eae6',p:4.6,v:'ciego'},
 coliseoGris:{c:'#c3beb1',m0:'cement',p:4.5,v:'alta',a:1.4},
 cafeteria:{c:'#d8d5cb',p:3.6,v:'cinta',s:.5,a:2.2},
 biblioteca:{c:'#e0ddd2',p:3.6,v:'cinta',s:1,a:1.7,losa:'#cbc7bb'},
 enfermeria:{...cinta,p:3.6,a:1.7,losa:'#d2cec2'},
 pilastras:{c:'#ece9e1',p:7.4,v:'pilastras'},
 arcos:{c:ladrillo,m0:'clay',p:9.6,v:'arcos'},
 piedra:{c:'#d3c8b4',p:4.1,v:'regados'},
 cyt:{c:'#d9dad6',p:3.9,v:'cyt'},
 conservatorio:{...huecos,p:3.6,s:1.1,a:1.9,w:.8,m:3.2,bajoCinta:true},
 observatorio:{c:ladrillo,m0:'clay',p:3.6,v:'huecos',s:1,a:1.2,w:1.1,m:3.4},
 capilla:{c:'#cfcac0',p:5,v:'alta',a:1.6},
 invernadero:{c:'#ced4cf',p:2.7,v:'velo'},
 cuan:{c:'#e3e1d9',p:2.72,v:'cinta',s:.95,a:1.45,torres:true},
 cuanBajo:{c:'#e3e1d9',p:2.8,v:'huecos',s:.9,a:1.4,w:2,m:3.2,losa:'#c5c0b4'},
 cuanServicio:{c:'#dcd8cc',p:3.6,v:'cinta',s:1.1,a:1.5}
}
export const celdasCampus=Object.keys(celdas)
export const sustituye=(predio,id)=>predios[predio]===id

const metros=a=>{const p=[];for(let i=0;i<a.length;i+=2)p.push([a[i]/10,a[i+1]/10]);return p}
const partes=new Map()
for(const {edificios} of Object.values(celdas))for(const e of edificios){
 if(!partes.has(e.p))partes.set(e.p,[])
 partes.get(e.p).push(metros(e.a))
}
function contiene(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,e]=r[j]
  if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d
 }
 return d
}

// ---------- Estadio Alfonso López Pumarejo ----------
const FONDO=11.4,FILAS=6
// Secciones de gradería entre el borde del campo y el muro exterior, sin el hueco de los accesos.
function secciones(borde0){
 const p=metros(borde0),n=p.map((q,i)=>{
  const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])
  return [(b[1]-a[1])/l,-(b[0]-a[0])/l]
 })
 const c=[-1468,5334],s=(p[3][0]-c[0])*n[3][0]+(p[3][1]-c[1])*n[3][1]>0?1:-1
 return {p,f:(i,t)=>[p[i][0]+n[i][0]*s*FONDO*t,p[i][1]+n[i][1]*s*FONDO*t]}
}
const campoEstadio=celdas['-6_21']?.estadio
function huellasEstadio(){
 const r=[metros(campoEstadio.tribuna)]
 for(const lado of ['occidente','oriente']){
  const {p,f}=secciones(campoEstadio[lado])
  for(let i=1;i<p.length;i++)r.push([f(i-1,0),f(i,0),f(i,1),f(i-1,1)])
 }
 return r
}
function* estadio(k,n,d){
 const y=k.altura(-1468,5334)+.1,cara=(c,...v)=>k.b.face('solid',v,c)
 for(const lado of ['occidente','oriente']){
  const {p,f}=secciones(d[lado]),filas=n===2?FILAS:n?3:1,alto=4.3
  const V=(i,t,h)=>k.punto(f(i,t),y+h)
  for(let i=1;i<p.length;i++){
   const a=i-1,b=i
   cara('#a9a69b',V(a,0,-1),V(b,0,-1),V(b,0,.9),V(a,0,.9))
   for(let r=0;r<filas;r++){
    const t=r/filas*.9,s=(r+1)/filas*.9,h=.9+(alto-.9)*r/filas,g=.9+(alto-.9)*(r+1)/filas
    cara(r%2?'#a19e94':'#aaa79c',V(a,t,h),V(b,t,h),V(b,s,h),V(a,s,h))
    cara('#7e7c74',V(a,s,h),V(b,s,h),V(b,s,g),V(a,s,g))
   }
   cara('#aaa79c',V(a,.9,alto),V(b,.9,alto),V(b,1,alto),V(a,1,alto))
   cara(blanco,V(a,1,-1),V(b,1,-1),V(b,1,alto+1.15),V(a,1,alto+1.15))
   yield
  }
  for(const i of [0,p.length-1]){cara('#c9c5ba',V(i,0,-1),V(i,1,-1),V(i,1,alto),V(i,0,.9))}
 }
 // Tribuna cubierta del oriente: cuerpo blanco y losa en voladizo sobre la gradería.
 const q=metros(d.tribuna),t=[[-1414,5300],[-1405.4,5354],[-1391,5350],[-1394,5297.5]]
 k.prisma(q,y-.6,5.6,blanco,'#bcb8ac')
 for(let i=0;i<q.length&&n;i++){
  const e=borde(q[i],q[(i+1)%q.length])
  if(e.largo>8)for(let u=1.2;u<e.largo-2;u+=3.2)k.paño(e,u,u+1.9,y+1,1.1,vidrio,'glass',.03)
 }
 k.prisma(t,y+9.1,.32,'#dedbd1','#a9a79f');yield
 for(let i=0;i<=6;i++){
  const [a,b]=[entre(t[3],t[2],i/6),entre(t[0],t[1],i/6)],m=entre(a,b,.22)
  k.rod(m,m,y+4,y+9.1,.17,blanco)
  if(n)k.rod(m,entre(a,b,.8),y+6.2,y+9.1,.1,blanco)
 }
 yield
}
// La pista es asfáltica: va entre la baranda y la cancha.
function* pista(k,d){
 const w=[...metros(d.occidente),...metros(d.oriente)],c=[-1467.5,5335]
 const lazo=s=>w.map(p=>{const l=hypot(p[0]-c[0],p[1]-c[1]);return entre(p,c,s/l)})
 const a=lazo(4),b=lazo(12.5)
 for(let i=0;i<w.length;i++){
  const j=(i+1)%w.length
  k.ground([a[i],a[j],b[j],b[i]],.185,'#50514f','solid',true)
  if(k.n===2)k.strip(entre(a[i],b[i],.5),entre(a[j],b[j],.5),.07,.205,'#bfbdb4','solid',true)
  if(i%4===3)yield
 }
}

// ---------- Ganchos de sedes.js ----------
export function huellasNacional(predio){
 if(!Object.hasOwn(predios,predio))return undefined
 if(predio===campoEstadio?.p)return [...partes.get(predio)??[],...huellasEstadio()]
 return partes.get(predio)??[]
}
const obras=[
 // Doble Arco Caracol, de Ramírez Villamizar; Homenaje a López Pumarejo, de Feliza Bursztyn; Ventana, de Carlos Rojas.
 ['-5_21','caracol',-1217.7,5334.5],['-5_22','bursztyn',-1261.2,5478.5],['-5_21','ventana',-1272.4,5379.5]
]
// Portería vehicular de la Carrera 50 (700): losa sobre columnas; las vías pasan por debajo.
const losa50=[[-1648.2,5566.4],[-1634.2,5543.6],[-1629.6,5546.4],[-1643.6,5569.1]]
const columnas50=[[-1645.1,5566.6],[-1632.6,5546.2]]
export function murosInstitucionales(id,rect){
 for(const [c,,x,z] of obras)if(c===id)rect(x,z,1.6,1.6,0)
 if(id==='-6_22')for(const [x,z] of columnas50)rect(x,z,.6,3.2,-.55)
}
// Árboles de la imagen aérea que cayeron sobre techos, invernaderos, pista y canchas; y canchas
// genéricas (un plano verde), que aquí se dibujan con su color y sus trazos.
export function arboladoOnce(id,d){
 const c=celdas[id]
 if(!c)return
 const estorban=c.edificios.map(e=>metros(e.a)).concat((c.canchas??[]).filter(([t])=>t!=='futbol').map(q=>q[1]))
 if(c.estadio)estorban.push([...metros(c.estadio.occidente),...metros(c.estadio.oriente)],...huellasEstadio())
 d[3]=d[3].filter(([x,z])=>!estorban.some(q=>contiene(q,x,z)))
 // Las de arcilla y las múltiples las pinta cancha(); fútbol, béisbol y el óvalo del estadio pasan a
 // pasto, también en los pedazos que caen en la celda vecina. Fuera del campus no se toca nada.
 const pintada=(c.canchas??[]).filter(q=>q[0]!=='futbol').map(q=>centro(q[1]))
 d[2]=d[2].flatMap(z=>{
  if(z[0]!==4)return [z]
  const [x,v]=centro(z[1])
  if(x<-1650||x>-560||v<4780||v>6050)return [z]
  return pintada.some(m=>hypot(m[0]-x,m[1]-v)<9)?[]:[[1,...z.slice(1)]]
 })
}
export const parqueaderos=[{id:'campus.nacional',suelo:.2,cupos:[]}]
for(const d of Object.values(celdas))for(const [a,b] of d.bahias??[]){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of [-1,1])for(let i=0;(i+1)*2.6<=l;i++){
  const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f
  parqueaderos[0].cupos.push(cupo(x,z,atan2(-v[0]*f,v[1]*f),{ocupado:(i*29+round(abs(x+z))*17)%23<13}))
 }
}

// ---------- Cubiertas ----------
const largoMayor=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length])).reduce((a,e)=>e.largo>a.largo?e:a)
// Perfil a lo ancho: pares [posición de 0 a 1, altura]. Dos seguidos en la misma posición son un salto.
const perfiles={
 aguas:w=>{const h=min(3,w*.17);return [[0,0],[.5,h],[1,0]]},
 dientes:w=>{const n=max(2,round(w/7.5)),r=[];for(let i=0;i<n;i++)r.push([i/n,0],[(i+1)/n-.0001,1.9]);r.push([1,0]);return r},
 capillas:w=>{const n=max(2,round(w/7)),r=[[0,0]];for(let i=0;i<n;i++)r.push([(i+.5)/n,1.5],[(i+1)/n,0]);return r},
 boveda:w=>{const r=[];for(let i=0;i<=8;i++)r.push([i/8,w*.2*sin(PI*i/8)]);return r},
 caida:()=>[[0,.2],[1,3.4]],
 terrazas:()=>{const r=[];for(let i=0;i<5;i++)r.push([i/5,.3],[(i+.55)/5,2.4],[(i+1)/5-.0001,2.4]);r.push([1,.3]);return r}
}
function* cubierta(k,p,y,tipo,c,{giro,alterno,muro,n}){
 const l=largoMayor(p),e=giro===undefined?l:borde(l.a,[l.a[0]+cos(giro),l.a[1]+sin(giro)])
 const proy=([x,z])=>(x-e.a[0])*e.uz-(z-e.a[1])*e.ux
 const ds=p.map(proy),lo=min(...ds),W=max(...ds)-lo
 if(W<1)return
 const r=perfiles[tipo](W).map(([t,h])=>[lo+t*W,h])
 const alto=v=>{for(let i=1;i<r.length;i++)if(v<=r[i][0]+1e-6){const [a,h]=r[i-1],[b,g]=r[i];return b-a<1e-6?g:h+(g-h)*(v-a)/(b-a)}return r.at(-1)[1]}
 for(let i=1;i<r.length;i++){
  const [a,h]=r[i-1],[b,g]=r[i]
  if(b-a<.02){
   // Paño vertical del diente, sólo donde la línea cae dentro de la planta.
   const s=[],along=q=>(q[0]-e.a[0])*e.ux+(q[1]-e.a[1])*e.uz
   for(let j=0;j<p.length;j++){const q=p[j],t=p[(j+1)%p.length],v=proy(q)-a,w=proy(t)-a;if(v>0!==w>0)s.push(along(entre(q,t,v/(v-w))))}
   s.sort((x,z)=>x-z)
   for(let j=0;j+1<s.length;j+=2)if(s[j+1]-s[j]>.5){
    const A=desde(e,s[j],a),B=desde(e,s[j+1],a)
    k.b.face('solid',[k.punto(A,y),k.punto(B,y),k.punto(B,y+max(h,g)),k.punto(A,y+max(h,g))],'#74868b')
   }
   yield;continue
  }
  const f=recortar(recortar(p,e,a,1),e,b,-1)
  if(f.length<3||abs(area(f))<.4)continue
  k.piso(f,alterno&&i%2===0?alterno:c,q=>y+h+(g-h)*(proy(q)-a)/(b-a))
  yield
 }
 // Hastiales: del alero al perfil.
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],v=proy(a),w=proy(b),ts=[0,1]
  if(abs(w-v)>.05)for(const [q] of r){const t=(q-v)/(w-v);if(t>.001&&t<.999)ts.push(t)}
  ts.sort((x,z)=>x-z)
  for(let j=1;j<ts.length;j++){
   if(ts[j]-ts[j-1]<1e-5)continue
   const A=entre(a,b,ts[j-1]),B=entre(a,b,ts[j]),m=1e-3*(w>v?1:-1)*(abs(w-v)>.05?1:0)
   const h=alto(proy(A)+m),g=alto(proy(B)-m)
   if(max(h,g)>.03)k.b.face('solid',[k.punto(B,y-.02),k.punto(A,y-.02),k.punto(A,y+h),k.punto(B,y+g)],muro)
  }
  if(i%6===5)yield
 }
}
function* tejado(k,[a,b,d],y,c){
 const p=metros(a),q=metros(b),h=d*.44,N=p.length
 for(let i=0;i<N;i++){
  const j=(i+1)%N,fuera=t=>{const l=hypot(p[t][0]-q[t][0],p[t][1]-q[t][1])||1;return entre(p[t],q[t],-.5/l)}
  const A=fuera(i),B=fuera(j)
  k.b.face('solid',[k.punto(B,y-.16),k.punto(A,y-.16),k.punto(q[i],y+h),k.punto(q[j],y+h)],i%2?c:'#a35a44')
  k.b.face('solid',[k.punto(B,y-.32),k.punto(A,y-.32),k.punto(A,y-.16),k.punto(B,y-.16)],'#7c4a3b')
  if(i%8===7)yield
 }
 k.piso(q,c,()=>y+h)
 yield
}

// ---------- Fachadas ----------
const azar=(a,b=0)=>{let h=Math.imul(a*73856093^b*19349663,2654435761)>>>0;h^=h>>>15;return (h>>>0)/4294967296}
function* fachada(k,e,y,h,s,n,q,huecosPuerta,i){
 const L=e.largo,piso=h/q
 if(n===0){
  // De lejos basta una franja oscura por piso.
  if(L>7&&!['ciego','velo','regados','cyt'].includes(s.v))for(let f=0;f<q;f++)k.paño(e,.8,L-.8,y+f*piso+(s.v==='alta'?piso-1.5:piso*.32),s.v==='pilastras'||s.v==='arcos'?piso*.55:min(piso*.4,1.6),franja,'solid',.03)
  return
 }
 if(L<2.6)return
 // Tramos libres de la planta baja, sin las puertas.
 const libres=f=>{
  if(f||!huecosPuerta.length)return [[.55,L-.55]]
  const r=[];let u=.55
  for(const c of huecosPuerta.toSorted((a,b)=>a-b)){if(c-2.1-u>1)r.push([u,c-2.1]);u=max(u,c+2.1)}
  if(L-.55-u>1)r.push([u,L-.55])
  return r
 }
 for(let f=0;f<q;f++){
  const g=y+f*piso
  if(s.v==='cinta'||s.v==='huecos'&&s.bajoCinta&&!f){
   const sa=s.v==='cinta'?s.s:.7,al=min(piso-sa-.35,s.v==='cinta'?s.a:2)
   for(const [a,b] of libres(f)){
    if(s.antepecho&&f)k.paño(e,a,b,g+.12,sa-.2,s.antepecho[1],s.antepecho[0],.03)
    k.paño(e,a,b,g+sa,al,vidrio,'glass',.035)
    if(n===2){
     k.paño(e,a-.1,b+.1,g+sa-.1,.1,alfeizar,'solid',.19)
     const c=max(1,round((b-a)/1.7))
     for(let j=0;j<=c;j++){const u=a+(b-a)*j/c;k.paño(e,u-.035,u+.035,g+sa,al,hierro,'solid',.13)}
     k.paño(e,a,b,g+sa+al*.68,.05,hierro,'solid',.13)
    }
   }
  }else if(s.v==='huecos'){
   for(const [a,b] of libres(f)){
    const c=floor((b-a)/s.m)||(b-a>s.w+.5?1:0),m=(b-a)/c
    for(let j=0;j<c;j++){
     const u=a+(j+.5)*m-s.w/2,al=min(s.a,piso-s.s-.3)
     k.paño(e,u,u+s.w,g+s.s,al,vidrio,'glass',.035)
     if(n===2){
      const mc=s.marco??hierro
      k.paño(e,u-.09,u+s.w+.09,g+s.s-.1,.1,alfeizar,'solid',.19)
      k.paño(e,u-.06,u+.03,g+s.s,al,mc,'solid',.13)
      k.paño(e,u+s.w-.03,u+s.w+.06,g+s.s,al,mc,'solid',.13)
      k.paño(e,u+s.w/2-.03,u+s.w/2+.03,g+s.s,al,mc,'solid',.13)
      k.paño(e,u,u+s.w,g+s.s+al*.62,.05,mc,'solid',.13)
     }
     if(j%12===11)yield
    }
   }
  }else if(s.v==='alta'&&f===q-1){
   k.paño(e,.7,L-.7,g+piso-s.a-.45,s.a,vidrio,'glass',.035)
   if(n===2)for(let u=.7;u<L-.6;u+=2.4)k.paño(e,u,u+.07,g+piso-s.a-.45,s.a,hierro,'solid',.13)
  }else if(s.v==='pilastras'){
   k.paño(e,.4,L-.4,g+.5,piso-1.2,vidrio,'glass',.03)
   const c=max(1,round(L/1.9))
   for(let j=0;j<=c;j++){const u=.2+(L-.4)*j/c;k.prisma(recta(e,u,.28,.22,.55),g-.1,piso-.2,s.c);if(j%6===5)yield}
   if(n===2)for(let v=1.4;v<piso-1;v+=.9)k.paño(e,.4,L-.4,g+v,.05,hierro,'solid',.13)
  }else if(s.v==='arcos'){
   const c=floor(L/7.4)
   for(let j=0;j<c;j++){
    const m=L/c,u=m*(j+.5),w=m/2-.75,b=g+3.4,al=2.4
    const pol=[[u-w,b],[u+w,b],[u+w,b+al]];for(let t=1;t<8;t++)pol.push([u+w*cos(PI*t/8),b+al+w*.62*sin(PI*t/8)]);pol.push([u-w,b+al])
    for(const [mat,col,x,esc] of [['solid','#e7e3d8',.03,1.1],['glass',vidrio,.05,1]]){
     const r=pol.map(([a,v])=>[u+(a-u)*esc,b+.1+(v-b-.1)*esc])
     for(let t=1;t<r.length-1;t++)k.b.face(mat,[r[0],r[t],r[t+1]].reverse().map(([a,v])=>k.punto(desde(e,a,x),v)),col,[0,0,1,0,1,1])
    }
    if(n===2)for(const v of [-.33,0,.33])k.paño(e,u+w*2*v-.04,u+w*2*v+.04,b,al+w*.5,'#d9d5ca','solid',.14)
    k.paño(e,u-1.4,u+1.4,g+1,1.2,vidrio,'glass',.035)
    yield
   }
  }else if(s.v==='regados'){
   if(!f){k.paño(e,.3,L-.3,g+.2,piso-.5,'#33403f','glass',.03);if(n===2)for(let u=.3;u<L;u+=2.2)k.paño(e,u,u+.07,g+.2,piso-.5,hierro,'solid',.13)}
   else for(let u=1.5,j=0;u<L-2.4;u+=4.1,j++){
    const z=azar(i*31+j,f)
    if(z<.34)continue
    const w=z<.6?1.1:2.3,al=z<.6?2.1:1.7,x=u+z*1.1
    if(x+w>L-.6)continue
    k.paño(e,x,x+w,g+.8+(z*7%1)*.6,al,'#2f3a3c','glass',.035)
   }
   if(n===2&&f)k.paño(e,0,L,g-.03,.06,'#b3a994','solid',.02)
  }else if(s.v==='cyt'){
   if(L<17){k.paño(e,.6,L-.6,g+.4,piso-.9,vidrio,'glass',.035);if(n===2)for(let u=.6;u<L-.5;u+=1.8)k.paño(e,u,u+.07,g+.4,piso-.9,'#c5c9c8','solid',.13)}
   else if(f===q-1){k.paño(e,.6,L-.6,g+1,1.5,vidrio,'glass',.035);if(n===2)for(let u=.6;u<L-.5;u+=1.8)k.paño(e,u,u+.06,g+1,1.5,'#c5c9c8','solid',.13)}
   else for(let u=2,j=0;u<L-4;u+=6.2,j++){
    const z=azar(i*17+j,f)
    if(z<.4)continue
    if(z<.7)k.paño(e,u,u+.95,g+1.2,.95,'#36474d','glass',.035)
    else k.paño(e,u,u+3.6,g+1+z,.32,'#36474d','glass',.035)
   }
  }
  if(s.losa&&f)k.paño(e,0,L,g-.16,.32,s.losa,'solid',.16)
  yield
 }
 if(s.v==='velo')for(let u=0;u<=L;u+=L/max(1,round(L/(n===2?3.2:9))))k.paño(e,max(0,u-.05),min(L,u+.05),y,h,'#7f8582','solid',.04)
 if(s.pilar){
  const c=max(1,round(L/s.pilar))
  for(let j=0;j<=c;j++){const u=.17+(L-.34)*j/c;k.paño(e,u-.17,u+.17,y,h,s.cp,'solid',.2);if(j%12===11)yield}
 }
 if(s.torres&&L>13){
  // Torres de escaleras y ascensores, más altas que la cubierta.
  const c=max(1,round(L/19))
  for(let j=0;j<c;j++){k.prisma(recta(e,L*(j+.5)/c,.45,3.1,1.5),y-.3,h+3,'#cfc3a4','#a29b88');yield}
 }
}
function* puerta(k,e,u,y,n,ed,primera,s){
 const L=e.largo,w=min(3.4,L-.6)
 k.paño(e,u-w/2,u+w/2,y+.02,2.55,'#2f3936','glass',.07)
 if(n<2)return
 for(const v of [-w/2,-w/6,w/6,w/2])k.paño(e,u+v-.045,u+v+.045,y+.02,2.6,s.marco??hierro,'solid',.16)
 k.prisma(recta(e,u,1.15,min(w+1.6,L),2.3),y+2.85,.2,blanco,'#b5b1a6')
 k.piso(recta(e,u,1.3,w+1.2,2.6),'#aaa69b',()=>y+.03)
 yield
 if(!primera)return
 if(ed.n){
  // Placa con el número del edificio, como se orienta todo el mundo en el campus.
  const x=min(L-.55,u+w/2+.8)
  k.paño(e,x-.5,x+.5,y+1.45,.62,'#26332d','solid',.12)
  rotulo(k,e,ed.n,x+.04,y+1.58,.34,.2,'#eceae2')
 }
 if(ed.r){
  const alto=min(.52,(L-.8)/ed.r.length*7/6)
  if(alto>.2){
   const medio=ed.r.length*3*alto/7
   rotulo(k,e,ed.r,max(medio+.3,min(L-medio-.3,u)),y+3.12,alto,.2,s.m0==='clay'?'#efe9dc':'#3a403d')
  }
 }
 yield
}
function* edificio(k,n,ed){
 const p=metros(ed.a),s=estilos[ed.e],q=ed.q,h=ed.h??q*s.p,m0=s.m0??'solid',c=ed.c??s.c
 const y=k.altura(...centro(p))+.16
 // Las ranuras que unen un patio al contorno aparecen dos veces, de ida y de vuelta.
 const clave=(a,b)=>a+'|'+b,lados=new Set(p.map((a,i)=>clave(a,p[(i+1)%p.length])))
 const caras=p.map((a,i)=>borde(a,p[(i+1)%p.length])).map((e,i)=>({e,i})).filter(({e})=>e.largo>.02&&!lados.has(clave(e.q,e.a)))
 const alero=ed.t==='teja'||['aguas','dientes'].includes(ed.t)||m0==='clay'||s.v==='velo'||s.v==='ciego',pretil=alero?0:.45
 let puertas=ed.u?.map(([i,u])=>[i,u/10])??[]
 if(!puertas.length&&!['velo','ciego'].includes(s.v)){const m=caras.reduce((a,b)=>b.e.largo>a.e.largo?b:a);puertas=[[m.i,m.e.largo/2]]}
 for(const {e,i} of caras){
  const pasos=ceil(e.largo/8)
  for(let j=0;j<pasos;j++){
   const a=desde(e,e.largo*j/pasos),b=desde(e,e.largo*(j+1)/pasos)
   k.b.face('solid',[[b[0],-.26,b[1]],[a[0],-.26,a[1]],k.punto(a,y),k.punto(b,y)],zocalo)
  }
  if(s.bajo&&q>1){const f=h/q;k.paño(e,0,e.largo,y,f,s.bajo[1],s.bajo[0]);k.paño(e,0,e.largo,y+f,h-f+pretil,c,m0)}
  else k.paño(e,0,e.largo,y,h+pretil,c,m0)
  yield
  yield* fachada(k,e,y,h,s,n,q,puertas.filter(d=>d[0]===i).map(d=>d[1]),i)
  if(n&&!alero)k.paño(e,0,e.largo,y+h+pretil-.14,.16,'#b9b5aa','solid',.05)
 }
 if(n)for(const [j,[i,u]] of puertas.entries()){const f=caras.find(c=>c.i===i);if(f)yield* puerta(k,f.e,u,y,n,ed,!j,s)}
 const ct=ed.ct??'#a9a69c',op={giro:ed.g,muro:m0==='clay'?'#a9694f':c,n}
 if(ed.t==='teja')yield* tejado(k,ed.v,y+h,barro)
 else if(ed.t)yield* cubierta(k,p,y+h,ed.t,ct,op)
 else if(ed.e==='coliseo')yield* cubierta(k,p,y+h,'boveda','#eef0ee',op)
 else if(ed.e==='invernadero')yield* cubierta(k,p,y+h,n?'capillas':'aguas',ct,{...op,alterno:ct})
 else if(ed.e==='biblioteca')yield* cubierta(k,p,y+h,'terrazas','#dcdad2',{...op,giro:.585,alterno:'#71838a'})
 else if(ed.e==='conservatorio')yield* cubierta(k,p,y+h,'caida',ct,op)
 else{
  k.piso(p,ct,()=>y+h);yield
  if(n)yield* azotea(k,p,y+h,ed)
 }
 yield* propias[ed.e]?.(k,n,p,y,h,ed)??[]
}
// Lucernarios y cuartos de máquinas sobre los techos planos grandes.
function* azotea(k,p,y,ed){
 if(ed.lucera){
  const [x,z,w,l,g]=ed.lucera,e=borde([x-w/2*cos(g),z-w/2*sin(g)],[x+w/2*cos(g),z+w/2*sin(g)])
  k.prisma(recta(e,w/2,0,w,l),y-.1,1.1,'#cfd0ca','#b9c5c6');yield
 }
 const tris=k.T.ShapeUtils.triangulateShape(p.map(([x,z])=>new k.T.Vector2(x,z)),[]).map(t=>t.map(i=>p[i])).filter(t=>abs(area(t))>90)
 const e=largoMayor(p)
 for(const [i,t] of tris.slice(0,5).entries()){
  const c=centro(t),r=borde(c,[c[0]+e.ux,c[1]+e.uz]),z=azar(round(c[0]*10),i)
  k.prisma(recta(r,0,0,1.8+z*3,1.8),y-.05,z>.6?1.9:.7,z>.6?'#c4c0b4':'#9aa3a3',z>.6?'#a29f95':'#b9c4c5')
  yield
 }
}
function cupula(k,[x,z],y,r,c){
 const N=k.n===2?14:8,M=k.n===2?5:3
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){
  const P=(a,b)=>k.punto([x+r*cos(b)*cos(a),z+r*cos(b)*sin(a)],y+r*sin(b)),a=i*2*PI/N,A=(i+1)*2*PI/N,b=j*PI/2/M,B=(j+1)*PI/2/M
  k.b.face('solid',j===M-1?[P(A,b),P(a,b),P(a,B)]:[P(A,b),P(a,b),P(a,B),P(A,B)],i%7===3?'#7f8585':c)
 }
}
const propias={
 // Torre de once pisos sobre la esquina occidental, de cara a la plaza Che.
 *enfermeria(k,n,p,y){
  const e=borde([-817.6,5642.3],[-795.6,5612]),q=horario(recta(e,12.2,-7.4,22,12.6)),H=39
  const w=q.map((a,i)=>borde(a,q[(i+1)%4]))
  k.prisma(q,y,H,'#e9e6dc','#b6b2a7');yield
  for(const [i,f] of w.entries()){
   if(f.largo<15)continue
   for(let j=1;j<11;j++){
    const g=y+j*3.45+.9
    k.paño(f,.7,f.largo-.7,g,1.6,n?vidrio:franja,n?'glass':'solid',.035)
    if(n===2){k.paño(f,.5,f.largo-.5,g-.14,.14,alfeizar,'solid',.2);for(let u=.7;u<f.largo-.6;u+=1.7)k.paño(f,u,u+.07,g,1.6,hierro,'solid',.13)}
    yield
   }
  }
  // Punto fijo de escaleras, más alto que la barra.
  k.prisma(recta(e,24.3,-7.4,3.6,8.4),y,H+4.6,'#dfdbd0','#a9a59b')
  k.prisma(recta(e,17,-7.4,5,5),y+H-.1,3.1,'#d6d2c6','#a9a59b')
  yield
 },
 *observatorio(k,n,p,y,h){
  const a=[-1138.5,5241.5],b=[-1127.6,5239.5]
  for(const [c,r] of [[a,4.3],[b,3.5]]){
   for(let i=0;i<12;i++){const e=borde([c[0]+r*cos(i*PI/6),c[1]+r*sin(i*PI/6)],[c[0]+r*cos((i+1)*PI/6),c[1]+r*sin((i+1)*PI/6)]);k.paño(e,0,e.largo,y+h-.1,1.4,'#b98a72')}
   cupula(k,c,y+h+1.3,r+.12,'#c9cdcc');yield
  }
 },
 // Fachada en hastial con mural y campanario calado.
 *capilla(k,n,p,y,h){
  const q=[[-615.8,5810.4],[-592.3,5825.5],[-577,5815.5],[-606.6,5796.4]],r=recta(borde([-611.2,5803.4],[-584.7,5820.5]),15.8,0,33,17)
  yield* cubierta(k,r,y+h,'aguas','#5b4b49',{muro:'#cfcac0',n})
  const e=borde(r[3],r[0]),f=borde(e.q,e.a),frente=[e,f].find(g=>{const c=desde(g,g.largo/2,1);return !contiene(r,...c)})
  if(n){
   const col=['#b98a4c','#5f6d6b','#c9b98d','#7d5a48','#8a9a8f','#d4c7a4','#4f5a5e']
   for(let i=0;i<14;i++)k.paño(frente,.8+i*1.1,.8+(i+1)*1.1,y+3.3+(i%3)*.12,2.5+.9*(1-abs(i-6.5)/7),col[i%7],'solid',.12)
   k.paño(frente,.8,frente.largo-.8,y+.1,2.9,vidrio,'glass',.05)
  }
  const t=[-618.5,5818],c=recta(borde(t,[t[0]+1,t[1]+.64]),0,0,3.4,3.4)
  for(const m of c)k.rod(m,m,y-.4,y+13.5,.26,'#e2dfd6')
  k.prisma(c,y+13.4,.45,'#e2dfd6');k.prisma(recta(borde(t,[t[0]+1,t[1]+.64]),0,0,2.7,2.7),y,10.6,'#4a4a47')
  yield
 },
 *cyt(k,n,p,y,h){
  // Pérgola blanca de la terraza y testero alto.
  const e=borde([-1184.5,5462],[-1159.8,5425.8])
  for(let u=0;u<=e.largo;u+=e.largo/10){const a=desde(e,u,1),b=desde(e,u,-9);k.rod(a,b,y+h+3,y+h+3,.09,'#e9e9e5');if(n)k.rod(a,a,y+h,y+h+3,.09,'#e9e9e5')}
  for(const v of [1,-4,-9])k.rod(desde(e,0,v),desde(e,e.largo,v),y+h+3,y+h+3,.09,'#e9e9e5')
  yield
 }
}
function* escultura(k,tipo,x,z,n){
 const y=k.altura(x,z)+.15,e=borde([x,z],[x+.8,z+.6]),oxido='#8a3d2b'
 k.prisma(recta(e,0,0,2.6,2.6),y-.2,.35,'#a9a69c')
 if(tipo==='ventana'){for(const s of [-1.7,1.7])k.prisma(recta(e,s,0,.5,.5),y,6,oxido);for(const v of [.1,5.5])k.prisma(recta(e,0,0,3.9,.5),y+v,.5,oxido)}
 else if(tipo==='caracol')for(let i=0;i<(n===2?16:8);i++){
  const N=n===2?16:8,A=t=>[desde(e,2.1*cos(t*PI*2.2),t*2.4-1.2),y+2.9+2.7*sin(t*PI*2.2-.4)*(1-t*.25)],[a,h]=A(i/N),[b,g]=A((i+1)/N)
  k.rod(a,b,max(y,h),max(y+.02,g),.3,'#b5402e')
 }else for(let i=0;i<(n===2?14:7);i++){const a=azar(i,7)*6.28,r=.3+azar(i,3)*.7,q=[x+r*cos(a),z+r*sin(a)];k.rod(q,[q[0]+.3*sin(a),q[1]],y,y+3.6+azar(i,11)*3,.17,'#4a3a34')}
}
function* porteria50(k,n){
 const y=max(...losa50.map(p=>k.altura(...p)))+.15
 k.prisma(losa50,y+4.7,.55,'#d9d6cb','#a5a297')
 for(const [x,z] of columnas50)k.prisma(recta(borde([x,z],[x+.52,z+.85]),0,0,3.2,.6),y-.6,5.3,blanco)
 if(n===2){
  const e=borde(losa50[0],losa50[1]),f=contiene(losa50,...desde(e,8,.5))?borde(e.q,e.a):e
  rotulo(k,f,'UNIVERSIDAD NACIONAL DE COLOMBIA',f.largo/2,y+4.8,.34,.05,hierro)
 }
 yield
}

export function* dibujar(b,t,n,_d,altura,T){
 const d=celdas[t.id],otras=obras.filter(o=>o[0]===t.id)
 if(!d&&!otras.length&&t.id!=='-6_22')return
 const k={...herramientas(b,altura,T),T,n}
 for(const ed of d?.edificios??[]){yield* edificio(k,n,ed);yield}
 if(d?.estadio)yield* estadio(k,n,d.estadio)
 if(n)for(const [,tipo,x,z] of otras){yield* escultura(k,tipo,x,z,n);yield}
 if(t.id==='-6_22')yield* porteria50(k,n)
 if(!d?.pisos&&!d?.canchas&&!d?.estadio)return
 const s=tools(b,altura,T,n)
 s.n=n
 if(d.estadio)yield* pista(s,d.estadio)
 for(const q of d.pisos??[])yield* explanada(s,q,.188,'#bcbcbf','road')
 for(const q of d.bahias??[])yield* bahias(s,q)
 for(const q of d.canchas??[])yield* cancha(s,q)
}
