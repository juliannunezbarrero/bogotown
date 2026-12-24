// Aeropuerto Flaminio Suárez Camacho (Guaymaral, SKGY): pista 11-29, rodajes,
// plataformas, hangares, torre, reja y aeronaves. Los datos salen de
// source/guaymaral/construir.py.
import {celdas,pista,torre,manga,cubiertas} from './guaymaralDatos.js'
import {triangulos,superficie,dentro,esquina,base,preparados,pavimentar,materialesPiso,tendedor,tramos} from './ladoAire.js'
export {pista}
const {min,max,ceil,hypot,abs,cos,sin,PI,round}=Math
const largo=hypot(pista.b[0]-pista.a[0],pista.b[1]-pista.a[1]),U=[(pista.b[0]-pista.a[0])/largo,(pista.b[1]-pista.a[1])/largo]
// Metros desde el umbral 11 y a la derecha del eje.
export const enPista=(x,z)=>[(x-pista.a[0])*U[0]+(z-pista.a[1])*U[1],(z-pista.a[1])*U[0]-(x-pista.a[0])*U[1]]
export const puntoPista=(s,t)=>[pista.a[0]+s*U[0]-t*U[1],pista.a[1]+s*U[1]+t*U[0]]

// --- Piso ----------------------------------------------------------------------
// Material, color y repetición: pista, borde de tierra, rodaje, hombro, losa, vía interna y pasto.
const pisos=[
 ['asfaltoDorado',0x444a50,11],['asfaltoDorado',0x5f594b,9],['asfaltoDorado',0x565754,12],['asfaltoDorado',0x605c4f,9],
 ['losaDorado',0xa39e90,15],['asfaltoDorado',0x65635c,12],['grass',0x93a474,7]
]
const pasto=[...pisos[6],'pastoPista'],superficies=pisos.map((p,i)=>i===6?pasto:[...p,'guaymaral'+i])
export const enCampo=(id,x,z)=>{
 const o=celdas[id];if(!o)return false
 if(o.c===1)return true
 const [X,Z]=esquina(id);return (o.c??[]).some(r=>dentro(r,(x-X)*10,(z-Z)*10))
}
export function pisoCentro(i,j,T,mats){
 const id=i+'_'+j,o=celdas[id];if(!o)return null
 materialesPiso(T,mats)
 let p
 return {
  *preparar(n,b){p=yield* pavimentar(o,id,n,T,pisos.length);preparados.set(b,p)},
  suelo(x,z){
   if(!p)return null
   const c=p.clase[((x-p.X)/p.paso|0)*p.lado+((z-p.Z)/p.paso|0)]
   return c>=0?superficies[c]:enCampo(id,x,z)?pasto:null
  },
  bordes:b=>b,omitir:()=>false,calzada:()=>false
 }
}
// Adentro no quedan árboles ni parques del atlas. Los edificios se guardan para dibujarlos aquí.
const propios=new Map()
const medio=r=>{let x=0,z=0;for(const p of r){x+=p[0];z+=p[1]}return [x/r.length,z/r.length]}
export function arboladoOnce(id,d){
 if(!celdas[id])return
 d[3]=d[3].filter(([x,z])=>!enCampo(id,x,z))
 d[2]=d[2].filter(([,r])=>!enCampo(id,...medio(r))&&!r.some(([x,z])=>enCampo(id,x,z)))
 propios.set(id,new Set(d[1].filter(p=>enCampo(id,...medio(p[3]))).map(p=>p[0])))
}
export const sustituye=(id,sector)=>!!propios.get(sector)?.has(id)

// --- Pintura --------------------------------------------------------------------
const blanco=0xcfd0cb,oro=0xdca51c,rojo=0xb5322a
// Trazos en una retícula de 3 × 9 m, con el pie hacia el umbral.
const trazos={
 1:[[1.5,0,1.5,9],[1.5,8.9,.5,7.5]],2:[[0,.45,3,.45],[.2,.6,2.7,4.8],[2.55,4.5,2.55,8.5],[2.8,8.55,.2,8.55],[.45,8.6,.45,6.6]],
 9:[[2.55,0,2.55,9],[2.6,8.55,.4,8.55],[.45,8.7,.45,4.2],[.4,4.35,2.6,4.35]],'-':[[.4,4.5,2.6,4.5]],
 A:[[.2,0,1.5,9],[1.5,9,2.8,0],[.7,3,2.3,3]],B:[[.45,0,.45,9],[.3,8.55,2.2,8.55],[2.35,8.4,2.35,4.8],[.3,4.55,2.4,4.55],[2.6,4.3,2.6,.6],[.3,.45,2.6,.45]],
 C:[[2.8,8.55,.4,8.55],[.45,8.7,.45,.3],[.4,.45,2.8,.45]],D:[[.45,0,.45,9],[.3,8.55,1.9,8.55],[1.9,8.5,2.6,7],[2.6,7.1,2.6,1.9],[2.6,2,1.9,.5],[2,.45,.3,.45]],
 E:[[.45,0,.45,9],[.3,8.55,2.8,8.55],[.3,4.55,2.4,4.55],[.3,.45,2.8,.45]]
}
// Color, material y altura de cada tipo de marca de construir.py.
const tintas=[['pinturaDorado',blanco,.012],['cauchoDorado',0x101112,.006],['cauchoDorado',0x232527,.003],['cauchoDorado',0x7c7c78,.003],['cauchoDorado',0x0d0e0f,.005]]
function* pintar(b,o,id,n,altura){
 const {tender,cinta,barra,X,Z}=tendedor(b,id,n,altura,pista.cota),p=preparados.get(b);let k=0
 if(p){
  for(const l of p.piezas.values()){
   for(let i=0;i<l.length;i+=2){const [m,c,rep]=pisos[l[i]];tender(m,c,l[i+1],m==='grass'?.04:0,rep)}
   if(++k%24===0)yield
  }
  preparados.delete(b)
 }
 const mundo=r=>r.map((v,i)=>v/10+(i%2?Z:X))
 for(const [t,...q] of o.l??[]){
  if(!n&&t>1)continue
  const r=mundo(q)
  if(t===2&&n===2){cinta('pinturaDorado',oro,r,.13,.012,-.14);cinta('pinturaDorado',oro,r,.13,.012,.14)}
  else cinta('pinturaDorado',oro,r,n===2?.15:.3,.012)
  if(++k%6===0)yield
 }
 for(const [x,z,t,a,w,l] of o.m??[]){
  if(t===4&&n<2||t===1&&!n)continue
  const [m,c,h]=tintas[t]
  // La huella de llanta empieza y termina en punta.
  if(t===1){const x0=x/10+X,z0=z/10+Z,u=cos(a),v=sin(a),L=l/20,W=w/200,P=(s,d)=>[x0+s*u-d*v,z0+s*v+d*u],q=min(7,L*.6);tender(m,c,[P(-L,0),P(q-L,-W),P(L-q,-W),P(L,0),P(L-q,W),P(q-L,W)],h)}
  else barra(m,c,x/10+X,z/10+Z,a,w/100,l/10,h)
  if(++k%16===0)yield
 }
 // Texto en metros: (x0,z0) es el centro del renglón; `alto` crece según el rumbo a.
 const texto=(t,x0,z0,a,alto,sep,ancho,w,c,h)=>{
  const u=cos(a),v=sin(a),e=alto/9
  for(let i=0;i<t.length;i++)for(const [s,d,S,D] of trazos[t[i]]??[]){
   const P=(s,d)=>{const q=(i-(t.length-1)/2)*sep+(s-1.5)*ancho,f=(d-4.5)*e;return [x0+f*u-q*v,z0+f*v+q*u]}
   cinta('pinturaDorado',c,[...P(s,d),...P(S,D)],w,h)
  }
 }
 for(const [x,z,t,a] of o.n??[])texto(t,x/10+X,z/10+Z,a,9,5.1,1.02,.85,blanco,.012)
 for(const [x,z,a,w] of o.e??[]){
  const x0=x/10+X,z0=z/10+Z,u=cos(a),v=sin(a),W=w/10
  for(const d of [-.75,-.3])barra('pinturaDorado',oro,x0+d*u,z0+d*v,a,W,.17,.014)
  if(n)for(const d of [.15,.6])for(let s=-W/2+.45;s<W/2;s+=1.8)barra('pinturaDorado',oro,x0+d*u-s*v,z0+d*v+s*u,a,.9,.17,.014)
  yield
 }
 if(n)for(const [x,z,a,t,amarillo] of o.y??[]){
  const x0=x/10+X,z0=z/10+Z
  barra('pinturaDorado',amarillo?oro:rojo,x0,z0,a,amarillo?2.6:6.4,amarillo?2.6:4.2,.012)
  if(n===2)texto(t,x0,z0,a,amarillo?2:3.2,1.15,amarillo?.5:.29,amarillo?.24:.26,amarillo?0x15161a:blanco,.02)
  yield
 }
}

// --- Reja -------------------------------------------------------------------------
function* cerramiento(b,o,id,n){
 const [X,Z]=esquina(id),acero=0x9da5a6;let k=0
 for(const r of o.r??[])for(const [x,z,dx,dz,l] of tramos(r,X,Z,n===2?3:n?6:16)){
  const P=(s,y,d=0)=>[x+dx*s-dz/l*d,y,z+dz*s+dx/l*d]
  b.face('mallaDorado',[P(0,.1),P(1,.1),P(1,2.2),P(0,2.2)],0xa7aeac,[0,0,l*3.4,0,l*3.4,7,0,7])
  if(n)b.rod('solid',acero,P(0,0),P(0,2.3),.04,.04,5)
  if(n===2){
   b.rod('solid',acero,P(0,2.2),P(1,2.2),.024,.024,4);b.rod('solid',acero,P(0,2.3),P(0,2.66,.3),.03,.03,4)
   for(const s of [.4,1])b.rod('solid',0x838b8c,P(0,2.3+.36*s,.3*s),P(1,2.3+.36*s,.3*s),.01,.01,3)
  }
  if(++k%16===0)yield
 }
 if(n)for(const [x,z,a] of o.g??[]){
  const u=cos(a),v=sin(a),x0=x/10+X,z0=z/10+Z
  for(const d of [-4.1,4.1])b.box('solid',0xb9b5a9,x0-d*v,1.25,z0+d*u,.4,2.5,.4,a)
 }
}
export function murosInstitucionales(id,rect){
 const o=celdas[id];if(!o)return
 const [X,Z]=esquina(id)
 for(const r of o.r??[])for(const [x,z,dx,dz,l] of tramos(r,X,Z,12))rect(x+dx/2,z+dz/2,l+.05,.26,Math.atan2(dz,dx))
 for(const [x,z,a] of o.g??[])for(const d of [-4.1,4.1])rect(x/10+X-d*sin(a),z/10+Z+d*cos(a),.42,.42,a)
 for(const [x,z,a,t] of o.a??[])rect(x/10+X,z/10+Z,...[[7,1.3],[6.6,1.3],[11,1.8],[12,2.4],[7.5,1.6]][t],a)
 if(enCelda(torre,id))rect(...torre,5.6,5.6,Math.atan2(U[1],U[0]))
 if(enCelda(manga,id))rect(...manga,.4,.4,0)
}
const enCelda=([x,z],id)=>{const [X,Z]=esquina(id);return x>=X&&x<X+256&&z>=Z&&z<Z+256}

// --- Hangares ----------------------------------------------------------------------
// Rectángulo mínimo alineado con alguno de los lados: [cx,cz,u,v,largo,ancho].
function caja(r){
 let mejor=null
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  let u=r[i][0]-r[j][0],v=r[i][1]-r[j][1];const l=hypot(u,v);if(l<1.5)continue
  u/=l;v/=l
  let a=1/0,b=-1/0,c=1/0,d=-1/0
  for(const [x,z] of r){const s=x*u+z*v,t=z*u-x*v;a=min(a,s);b=max(b,s);c=min(c,t);d=max(d,t)}
  const A=(b-a)*(d-c);if(mejor&&A>=mejor[0]-.5)continue
  const s=(a+b)/2,t=(c+d)/2,q=[s*u-t*v,s*v+t*u]
  mejor=b-a>=d-c?[A,...q,u,v,b-a,d-c]:[A,...q,-v,u,d-c,b-a]
 }
 return mejor
}
const claro=(c,f)=>[16,8,0].reduce((s,k)=>s|min(255,round((c>>k&255)*f))<<k,0)
function* hangar(b,r,n,altura,T,estilo){
 const q=caja(r);if(!q)return
 let [A,x0,z0,u,v,L,W]=q
 // Al oriente de la cabecera 29 están las hileras de hangaretes; Catastro parte algunas en dos.
 const area=abs(superficie(r)),lleno=area/A,hilera=!estilo&&L/W>1.3&&area>250&&enPista(x0,z0)[0]>largo
 let [color,tipo,h]=estilo??(hilera?[0x9caaa6,3,4.4]:area>330?[0xb9beba,0,7]:[0xa7a49a,2,3.4])
 if(tipo<2&&lleno<.8)tipo=2
 // El extremo positivo mira a la pista.
 if(v*U[0]-u*U[1]<0){u=-u;v=-v}
 const h0=altura(x0,z0),P=(s,y,t)=>{const x=x0+s*u-t*v,z=z0+s*v+t*u;return [x,y+h0-altura(x,z),z]}
 const muro=tipo===4?0xb98d6c:tipo===2&&h<5?0xc9c2b2:0xbfc4c1,cara=(c,...p)=>b.face('solid',p,c)
 if(tipo===2||tipo===4){
  const y=(x,z,k)=>[x,k+h0-altura(x,z),z],giro=superficie(r)>0?1:-1
  for(let i=0,j=r.length-1;i<r.length;j=i++){
   const [a,e]=giro>0?[r[j],r[i]]:[r[i],r[j]],l=hypot(e[0]-a[0],e[1]-a[1]);if(l<.1)continue
   cara(muro,y(...e,-.3),y(...a,-.3),y(...a,h),y(...e,h))
   if(n&&l>3){
    const m=max(1,round(l/3.4)),nx=-(e[1]-a[1])/l*.04*-1,nz=(e[0]-a[0])/l*.04*-1
    for(let k=0;k<m;k++){
     const f=t=>[a[0]+(e[0]-a[0])*t+nx,a[1]+(e[1]-a[1])*t+nz],p=f((k+.22)/m),w=f((k+.78)/m)
     cara(0x35434a,y(...w,h*.36),y(...p,h*.36),y(...p,h*.74),y(...w,h*.74))
    }
   }
  }
  for(const t of triangulos(T,[r.flat()])){const p=t.map(([x,z])=>y(x,z,h));if(superficie(t)>0)p.reverse();cara(color,...p)}
  yield;return
 }
 const a=L/2,w=W/2,arco=tipo===1,alero=n?.45:0,alza=arco?W*.17:min(3.4,W*(tipo===3?.09:.11)),bajo=h-alza
 // Perfil de la cubierta, de un costado al otro.
 const M=arco?(n?10:6):2,perfil=[]
 for(let i=0;i<=M;i++){const t=-1+2*i/M;perfil.push([t*w,bajo+(arco?alza*(1-t*t):alza*(1-abs(t)))])}
 for(let i=0;i<M;i++){
  const [t0,y0]=perfil[i],[t1,y1]=perfil[i+1],f=i?1:1+alero/w,g=i===M-1?1+alero/w:1
  cara(claro(color,i<M/2?1:.95),P(-a-alero,y1,t1*g),P(a+alero,y1,t1*g),P(a+alero,y0,t0*f),P(-a-alero,y0,t0*f))
 }
 for(const s of [-1,1]){
  const p=[P(-a,-.3,s*w),P(a,-.3,s*w),P(a,bajo,s*w),P(-a,bajo,s*w)];if(s<0)p.reverse();cara(muro,...p)
  // Tímpanos.
  for(let i=0;i<M;i++){
   const [t0,y0]=perfil[i],[t1,y1]=perfil[i+1],p=[P(s*a,-.3,t0),P(s*a,y0,t0),P(s*a,y1,t1),P(s*a,-.3,t1)];if(s<0)p.reverse();cara(muro,...p)
  }
 }
 yield
 if(tipo===3){
  // Hangaretes: una puerta por avioneta en los dos costados largos.
  const m=max(1,round(L/12.6)),l=L/m
  if(n)for(const s of [-1,1])for(let k=0;k<m;k++){
   const c=-a+(k+.5)*l,p=[P(c-l*.43,.05,s*(w+.05)),P(c+l*.43,.05,s*(w+.05)),P(c+l*.43,bajo-.35,s*(w+.05)),P(c-l*.43,bajo-.35,s*(w+.05))]
   if(s<0)p.reverse();cara([0x8d9896,0x7d8a8b,0x99a19d][(k*7+s+3)%3],...p)
   if(n===2)for(const d of [-.215,0,.215])b.box('solid',0x5d6869,...P(c+l*d,(bajo-.3)/2,s*(w+.07)),.07,bajo-.4,.06,Math.atan2(v,u))
  }
  return
 }
 // Portón corredizo hacia la pista: hojas cerradas y una abierta que deja ver el interior.
 if(n){
  const hojas=max(3,round(W*.86/5)),l=W*.86/hojas,alto=min(bajo-.5,h>9?7.6:5.4),abierta=(round(abs(x0)))%hojas
  for(let k=0;k<hojas;k++){
   const c=-W*.43+(k+.5)*l,d=a+(k%2?.06:.12)
   cara(k===abierta?0x1d2224:claro(color===0x63645f||color<0x700000?0x9aa09e:0xd2d6d3,k%2?.93:1),P(d,.05,c+l/2),P(d,.05,c-l/2),P(d,alto,c-l/2),P(d,alto,c+l/2))
   if(n===2)b.box('solid',0x767d7d,...P(d+.03,alto/2,c+l/2),.08,alto,.09,Math.atan2(v,u))
  }
  b.box('solid',0x6f7675,...P(a+.14,alto+.16,0),.3,.32,W*.95,Math.atan2(v,u))
  // Franja de ventanas altas en los costados.
  for(const s of [-1,1]){const p=[P(-a+1.5,bajo-1.5,s*(w+.05)),P(a-1.5,bajo-1.5,s*(w+.05)),P(a-1.5,bajo-.6,s*(w+.05)),P(-a+1.5,bajo-.6,s*(w+.05))];if(s<0)p.reverse();cara(0x55646a,...p)}
 }
 yield
 if(n===2){
  // Nervios de la teja y claraboyas.
  const m=min(40,ceil(L/3.2))
  for(let k=1;k<m;k++)for(let i=0;i<M;i++){
   const s=-a+k*L/m,[t0,y0]=perfil[i],[t1,y1]=perfil[i+1],luz=!arco&&k%4===2,d=luz?.55:.07
   cara(luz?0xc6d0ce:claro(color,.82),P(s-d,y1+.05,t1),P(s+d,y1+.05,t1),P(s+d,y0+.05,t0),P(s-d,y0+.05,t0))
   if(k%8===0&&!i)yield
  }
 }
}

// --- Torre de control y manga ---------------------------------------------------------
function* dibujarTorre(b,n,altura){
 const [x0,z0]=torre,a=Math.atan2(U[1],U[0]),u=U[0],v=U[1],h0=altura(x0,z0),P=(s,y,t)=>{const x=x0+s*u-t*v,z=z0+s*v+t*u;return [x,y+h0-altura(x,z),z]}
 const c=(m,col,s,y,t,w,h,l)=>b.box(m,col,...P(s,y,t),w,h,l,a)
 c('solid',0xe4e2d8,0,6.6,0,4.6,13.8,4.6);for(const t of [-1,1])c('solid',0xb5322a,0,6.6,t*2.33,1.1,13.4,.06)
 if(n)for(let k=0;k<4;k++)for(const s of [-1,1])c('solid',0x3b4a52,s*2.32,2.6+k*3,0,.06,1.1,1.5)
 // Cabina octogonal con vidrio inclinado hacia afuera.
 const o=(r,y,k)=>P(r*cos((k+.5)*PI/4),y,r*sin((k+.5)*PI/4)),anillo=(m,col,r,y,R,Y)=>{for(let k=0;k<8;k++)b.face(m,[o(r,y,k+1),o(r,y,k),o(R,Y,k),o(R,Y,k+1)],col)}
 const tapa=(col,r,y,abajo)=>{for(let k=0;k<8;k++){const p=[P(0,y,0),o(r,y,k+1),o(r,y,k)];if(abajo)p.reverse();b.face('solid',p,col)}}
 anillo('solid',0xe4e2d8,2.7,13.2,4,14.2);tapa(0xa9a89f,4.9,14.2);tapa(0x8d8c85,4.9,14.05,true);anillo('solid',0xc8c6bc,4.9,14.05,4.9,14.2)
 anillo('solid',0xe4e2d8,3.7,14.2,3.75,15.1);anillo('glass',0x4c6a70,3.75,15.1,4.3,17.5);anillo('solid',0xe4e2d8,4.7,17.5,4.7,18.05);tapa(0x8f2f28,4.7,18.05);tapa(0xd8d6cc,4.7,17.5,true)
 if(n){
  for(let k=0;k<8;k++)b.rod('solid',0x4a4f50,o(3.78,15.1,k),o(4.33,17.5,k),.06,.06,4)
  for(let k=0;k<8;k++){b.rod('solid',0xc9cccc,o(4.8,15.2,k),o(4.8,15.2,k+1),.03,.03,4);b.rod('solid',0xc9cccc,o(4.8,14.2,k),o(4.8,15.2,k),.03,.03,4)}
  b.rod('solid',0xc6cacb,P(0,18,0),P(0,20.9,0),.13,.09,6);b.rod('solid',0xc6cacb,P(1.6,18,1),P(1.6,20.6,1),.04,.02,4);b.box('solid',0xb5322a,...P(0,21,0),.32,.32,.32,a)
 }
 yield
}
function dibujarManga(b,n){
 const [x,z]=manga
 b.rod('solid',0xd9d9d2,[x,0,z],[x,6.4,z],.09,.06,n===2?8:5)
 const a=-.5,u=cos(a),v=sin(a);let p=[x+.2*u,6.25,z+.2*v],r=.46
 for(let k=0;k<5;k++){const q=[p[0]+.72*u,p[1]-.05-.05*k,p[2]+.72*v],s=r-.055;b.rod('solid',k%2?0xf0efe8:0xe0651f,p,q,r,s,n===2?12:7);p=q;r=s}
}

// --- Aeronaves estacionadas --------------------------------------------------------------
const pinturas=[[0xf1f1ec,0xb3282d],[0xf3f2ee,0x23468f],[0xeeeee9,0x1f6f55],[0xf4f3ef,0xd8a01d],[0xe9ebec,0x2f343a],[0xf2f0e8,0x7a2433]]
function aeronave(b,x0,z0,a,t,k,n,altura){
 const u=cos(a),v=sin(a),h0=altura(x0,z0)+base,cerca=n===2
 // s adelante, d a la derecha.
 const P=(s,y,d)=>{const x=x0+s*u-d*v,z=z0+s*v+d*u;return [x,y+h0-altura(x,z),z]},N=(s,y,d)=>[s*u-d*v,y,s*v+d*u]
 const cara=(c,...p)=>b.face('solid',p,c)
 const [piel,filo]=t===3?[0x3b4634,0x3b4634]:pinturas[k*5%pinturas.length],goma=0x1f2123,gris=0x9aa0a2
 // Secciones [s, centro y, semialto, semiancho]. Con normales suaves.
 const cuerpo=(S,m,tono)=>{
  for(let i=1;i<S.length;i++)for(let j=0;j<m;j++){
   const f=([s,y,h,w],e)=>{const g=e*2*PI/m;return [P(s,y+h*cos(g),w*sin(g)),N(0,cos(g),sin(g))]}
   const [A,p]=f(S[i-1],j),[B,q]=f(S[i],j),[C,r]=f(S[i],j+1),[D,o]=f(S[i-1],j+1)
   b.face('solid',[A,B,C,D],tono(i,((j+.5)/m+.5)%1-.5),undefined,[p,q,r,o])
  }
 }
 // Plano sustentador: dos raíces [s borde de ataque, s de salida, y, d] y espesor.
 const ala=(A,B,g,c)=>{
  const f=([d,e,y,z])=>[P(d,y,z),P(d-(d-e)*.3,y+g,z),P(e,y,z),P(d-(d-e)*.3,y-g*.6,z)],p=f(A),q=f(B),dir=B[3]>A[3]||B[3]===A[3]&&B[2]>A[2]
  for(let i=0;i<4;i++){const j=(i+1)%4,w=[p[i],q[i],q[j],p[j]];if(!dir)w.reverse();cara(c,...w)}
  const w=[q[0],q[1],q[2],q[3]];if(!dir)w.reverse();cara(c,...w)
 }
 const deriva=(p,g,c)=>{for(const s of [1,-1]){const w=p.map(([x,y])=>P(x,y,s*g));if(s>0)w.reverse();cara(c,...w)}cara(c,...[[p[1],-g],[p[1],g],[p[2],g],[p[2],-g]].map(([q,d])=>P(q[0],q[1],d)))}
 const rueda=(s,d,r)=>{b.rod('solid',goma,P(s,r,d-.07),P(s,r,d+.07),r,r,cerca?10:6);if(cerca)for(const q of [-.08,.08])b.rod('solid',gris,P(s,r,d+q),P(s,r,d+q*1.05),r*.5,.01,8)}
 const helice=(s,y,d,r)=>{if(!n)return;const g=k*.7;for(const e of [0,PI])for(const w of [1,-1]){const q=[P(s,y,d),P(s+.02,y+r*cos(g+e-.05*w),d+r*sin(g+e-.05*w)),P(s+.02,y+r*cos(g+e+.05*w),d+r*sin(g+e+.05*w))];cara(0x2b2d2f,...q)}b.rod('solid',filo,P(s-.12,y,d),P(s+.24,y,d),.13,.02,7)}
 const m=cerca?12:7
 if(t<2){
  const alta=t===0,vidrio=0x26343c
  cuerpo([[2.6,1.1,.16,.18],[2.5,1.1,.33,.38],[1.7,1.1,.47,.5],[1,1.15,.58,.54],[.45,alta?1.38:1.28,alta?.76:.68,.56],[-.9,alta?1.38:1.28,alta?.75:.66,.54],[-1.9,1.3,.5,.4],[-3.6,1.36,.26,.2],[-4.7,1.42,.13,.06]],m,(i,g)=>{
   const w=abs(g)*360;return (i===4||i===5||i===6)&&w>(i===4?0:alta?34:18)&&w<(alta?78:72)?vidrio:w>84&&w<108?filo:piel})
  if(alta){
   for(const s of [1,-1]){ala([.55,-1.05,2.13,0],[.55,-1.05,2.17,s*3],.1,piel);ala([.55,-1.05,2.17,s*3],[.42,-.72,2.26,s*5.45],.09,piel);ala([.42,-.72,2.265,s*5.1],[.42,-.72,2.27,s*5.5],.1,filo)
    if(n)b.rod('solid',piel,P(.1,.78,s*.5),P(.1,2.1,s*2.55),.045,.035,5)}
  }else for(const s of [1,-1]){ala([.75,-.85,.82,0],[.62,-.75,.95,s*4.85],.11,piel);ala([.62,-.75,.955,s*4.5],[.62,-.75,.965,s*4.9],.115,filo)}
  for(const s of [1,-1])ala([-3.75,-4.7,1.42,0],[-3.95,-4.6,1.42,s*1.65],.05,piel)
  deriva([[-3.3,1.55],[-4.2,2.75],[-4.75,2.75],[-4.85,1.45]],.05,filo)
  for(const s of [1,-1]){if(n)b.rod('solid',gris,P(-.35,.85,s*.4),P(-.35,.22,s*1.2),.05,.04,5);rueda(-.35,s*1.25,.21)}
  if(n)b.rod('solid',gris,P(1.75,.8,0),P(1.75,.2,0),.04,.04,5);rueda(1.75,0,.18);helice(2.62,1.1,0,.93)
 }else if(t===2){
  cuerpo([[6.4,1.75,.06,.06],[6.1,1.75,.34,.36],[5,1.85,.62,.6],[4.1,2.02,.8,.7],[3.2,2.1,.86,.72],[-1.9,2.1,.86,.72],[-4.2,2.3,.55,.45],[-6.6,2.55,.2,.14]],m,(i,g)=>{
   const w=abs(g)*360;return i===3&&w<62?0x26343c:i===5&&w>52&&w<72?0x3a464d:w>88&&w<112?filo:piel})
  for(const s of [1,-1]){
   ala([1.6,-.75,1.6,0],[1.45,-.55,1.8,s*2.6],.16,piel);ala([1.45,-.55,1.8,s*2.6],[.75,-.35,2.25,s*7.7],.12,piel)
   b.rod('solid',piel,P(-1.1,1.9,s*2.6),P(1.3,1.92,s*2.6),.16,.45,m);b.rod('solid',piel,P(1.3,1.92,s*2.6),P(3.3,1.95,s*2.6),.45,.32,m);helice(3.35,1.95,s*2.6,1.2)
   rueda(-.2,s*2.6,.34);if(n)b.rod('solid',gris,P(-.2,1.5,s*2.6),P(-.2,.35,s*2.6),.07,.07,5)
   ala([-6.2,-7.3,4.6,0],[-6.6,-7.35,4.62,s*2.75],.07,piel)
  }
  deriva([[-4.6,2.6],[-6.1,4.6],[-7.2,4.6],[-6.9,2.5]],.08,filo);rueda(4.2,0,.26);if(n)b.rod('solid',gris,P(4.2,1.4,0),P(4.2,.3,0),.06,.06,5)
 }else{
  // Helicópteros: utilitario grande de la Policía (3) y liviano (4).
  const e=t===3?1:.62,Y=t===3?1.75:1.35,q=(s,y,h,w)=>[s*e,y,h,w],H=t===3?3.75:2.75,R=t===3?8.1:5
  cuerpo(t===3?[q(5.2,1.5,.12,.14),q(4.8,1.5,.55,.7),q(3.7,1.75,.95,1.1),q(2.6,1.85,1.1,1.18),q(-1.6,1.85,1.1,1.18),q(-3.4,2,.75,.7),q(-9.4,2.35,.25,.17)]:[q(3.7,1.2,.1,.1),q(3.2,1.25,.55,.5),q(2,1.4,.78,.68),q(-.4,1.4,.76,.66),q(-1.8,1.6,.42,.34),q(-8.4,1.8,.12,.1)],m,(i,g)=>{
   const w=abs(g)*360;return (i===2||i===3)&&w>12&&w<92?0x20292d:t===3&&i===4&&w>50&&w<88?0x20292d:t===4&&w>92&&w<120?filo:piel})
  const M=P(0,H-.35,0);b.rod('solid',t===3?0x343e2e:gris,P(-1.6*e,Y+.8,0),P(1.4*e,Y+.95,0),.5*e,.42*e,m)
  b.rod('solid',0x555a58,M,P(0,H,0),.12,.12,6)
  const g0=k*.9,palas=t===3?4:2
  for(let i=0;i<palas;i++){const g=g0+i*2*PI/palas,cx=cos(g),cz=sin(g),w=.24*e+.05,p=(r,s,y)=>P(r*cx-s*cz,y,r*cz+s*cx),c=[p(.3,-w,H),p(R,-w,H-.32*e),p(R,w,H-.32*e),p(.3,w,H)];cara(0x2c2e2d,...c);cara(0x2c2e2d,...c.slice().reverse())}
  deriva([[-8.2*e,Y+.4],[-9.1*e,Y+2*e+.3],[-9.9*e,Y+2*e+.3],[-9.6*e,Y+.4]],.07,filo)
  for(const s of [1,-1])ala([-7.2*e,-8*e,Y+.55,0],[-7.3*e,-8*e,Y+.55,s*1.5*e],.04,piel)
  if(n){const c=[-9.4*e,Y+1.6*e+.2],r=1.05*e;for(const g of [.6,.6+PI/2])for(const f of [1,-1]){const d=.1*f,p=(o,w)=>P(c[0]+o*cos(g)-w*sin(g),c[1]+o*sin(g)+w*cos(g),.14+.1*e);const w=[p(-r,-d),p(r,-d),p(r,d),p(-r,d)];cara(0x2c2e2d,...w)}}
  if(t===3){for(const s of [1,-1])rueda(1.9,s*1.35,.36);rueda(-6.2,0,.26);if(n)for(const s of [1,-1])b.rod('solid',0x2f382a,P(1.6,1.2,s*1),P(1.9,.4,s*1.3),.08,.07,5)}
  else for(const s of [1,-1]){b.rod('solid',gris,P(-1.6,.08,s*.95),P(1.9,.08,s*.95),.05,.05,5);for(const f of [-.8,.9])b.rod('solid',gris,P(f,.95,s*.4),P(f,.1,s*.95),.04,.04,4)}
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,o=celdas[id];if(!o)return
 materialesPiso(T,mats)
 yield* pintar(b,o,id,n,altura)
 yield* cerramiento(b,o,id,n)
 const [X,Z]=esquina(id);let k=0
 for(const [ref,,,r] of d[1])if(sustituye(ref,id)){yield* hangar(b,r,n,altura,T,cubiertas.get(ref));yield}
 for(const [x,z,a,tipo,s] of o.a??[]){aeronave(b,x/10+X,z/10+Z,a,tipo,s,n,altura);if(++k%2===0)yield}
 if(enCelda(torre,id))yield* dibujarTorre(b,n,altura)
 if(enCelda(manga,id))dibujarManga(b,n)
}
