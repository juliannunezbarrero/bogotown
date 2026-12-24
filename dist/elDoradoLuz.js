// Luz, materiales y mallas del interior de la Terminal 1.
// Ninguna lámpara es una luz de Three: cada vértice trae la luz trazada de las
// luminarias (rgb) y la del día que entra por el ventanal (a); el piso la lee de
// un mapa de medio metro. El sol directo, las luminarias del cielo raso y sus
// reflejos se calculan en el sombreador con la planta del edificio.
import {F1,F2,F3,TECHO,LOSA,NORTE,fachada,GIRO,islas,COUNTER_N,vacios} from './elDoradoPlano.js'
const {exp,hypot,max,min,floor,abs,cos,sin,sqrt}=Math
const glsl=n=>n.toFixed(3)

// Mismos tramos para todos los vértices. Sólo hace falta la raíz del mínimo.
const tramos=fachada.slice(1).map(([u,v],i)=>{
 const [a,b]=fachada[i],x=u-a,y=v-b
 return {a,b,x,y,l2:x*x+y*y||1}
})
// Distancia a la fachada pública: positiva adentro y negativa en el andén.
export function distFachada(u,v){
 let d2=1e18,lado=1
 for(const {a,b,x,y,l2} of tramos){
  const t=max(0,min(1,((u-a)*x+(v-b)*y)/l2)),du=u-a-t*x,dv=v-b-t*y,q=du*du+dv*dv
  if(q<d2-1e-9){d2=q;lado=(v-b)*x-(u-a)*y>=0?1:-1}
 }
 return sqrt(d2)*lado
}
// Distancia al eje de la claraboya curva: recta, arco y recta.
export const distClaraboya=(u,v)=>u>14&&v<-20?abs(v+50):v>-20?abs(u+16):abs(hypot(u-14,v+20)-30)
// Respaldo sin horneado: misma escala y mismos tonos que el trazado, sin sombras.
export function luzAnalitica(u,y,v,nu,ny,nv){
 const s=distFachada(u,v),d=max(0,s),abajo=y<F2-.35,arriba=max(0,ny),bajo=max(0,-ny),lado=1-abs(ny)
 const hacia=u>6&&v<-20?nv:v>-6?nu:(nu+nv)*.7
 const cara=.62+.38*max(-.4,hacia)+.12*arriba
 let dia,k,r,g,b
 if(abajo){
  dia=(.40*exp(-d/7)+.025)*cara
  k=.150+.105*arriba-.030*bajo;r=k;g=k*.955;b=k*.85
 }else{
  const cl=distClaraboya(u,v),h=max(0,min(1,(y-F2)/10))
  dia=(.42*exp(-d/13)+.05)*cara+(.17*arriba+.09*lado+.01*bajo)*exp(-cl*cl/70)
  k=.165+.085*arriba-.050*bajo+.05*h*lado;r=k;g=k*.955;b=k*.85
  // Resplandor cálido de los fondos de los counters.
  let c2=u>50&&u<210?(v-COUNTER_N+1)**2:1e18
  for(const q of islas){
   const x=max(q[0]-u,0,u-q[2]),z=max(q[1]+3.4-v,0,v-q[3]+3.4)
   c2=min(c2,x*x+z*z)
  }
  const w=.34*exp(-sqrt(c2)/2.4)*(y>F2+5.4?.3:1)
  r+=w;g+=w*.70;b+=w*.36
 }
 if(s<0)dia=(.34+.30*arriba+.16*max(0,-hacia))*(abajo?.6:1) // andén, bajo el alero
 // Rincones: el encuentro con piso y techo recibe menos.
 const base=abajo?F1:y>F3-.2?F3:F2,q=ny===0?1-.24*exp(-(y-base)*2.4):1
 return [r*q,g*q,b*q,dia*q]
}

// --- Luz horneada ---------------------------------------------------------------
// source/eldorado/hornear_luz.mjs traza rayos sobre la geometría final y deja un
// solo archivo: luz por vértice con clave por malla, mapa del piso y sondas.
// Se guarda x=√(E/2); el sombreador la eleva al cuadrado.
const HORNEADO='./elDoradoLuz.bin?h=ddda00c40c'
const CODIGO=Uint8Array.from({length:128},(_,i)=>Math.round(i*255/127)),byte=e=>max(0,min(255,Math.round(sqrt(max(0,e)/2)*255)))
// √ del verde relativo según √r y √b, para no guardar el tercer color.
const VERDE=Float32Array.from({length:4096},(_,i)=>{const r=((i>>6)/32)**2,b=((i&63)/32)**2;return sqrt(max(0,1-.2126*r-.0722*b)/.7152)})
let horno=null,pedido=null
export const horneado=()=>horno
export function cargarHorneado(){
 return pedido??=(async()=>{
  const r=await fetch(new URL(HORNEADO,import.meta.url),{priority:'high'});if(!r.ok)throw Error('luz '+r.status)
  let q=await r.arrayBuffer()
  if(new Uint8Array(q)[0]===31)q=await new Response(new Blob([q]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const largo=new DataView(q).getUint32(0,true),cab=JSON.parse(new TextDecoder().decode(new Uint8Array(q,4,largo))),n=cab.vertices,d=new Uint8Array(q,4+largo)
  if(cab.v!==2)throw Error('versión de luz '+cab.v)
  const h={mallas:new Map(cab.mallas.map(m=>[m[0],m])),canales:[0,1,2,3].map(i=>d.subarray(i*n,(i+1)*n)),mapa:cab.mapa,red:cab.red}
  // Reconstruir mapa y sondas por turnos de menos de 3 ms.
  let t=performance.now();const pausa=async()=>{if(performance.now()-t>2.5){await new Promise(r=>setTimeout(r,0));t=performance.now()}}
  const plano=async(e,w,alto,c)=>{
   const m=new Uint8Array(w*alto*c);let i=0
   for(let j=0;j<c;j++)for(let y=0;y<alto;y++){
    const f=y*w*c+j,a=f-w*c
    for(let x=0;x<w;x++){
     const k=f+x*c,p=x&&y?max(0,min(255,m[k-c]+m[a+x*c]-m[a+x*c-c])):x?m[k-c]:y?m[a+x*c]:0
     m[k]=e[i++]+p
    }
    if(!(y&3))await pausa()
   }
   return m
  }
  const {w,h:alto}=cab.mapa,{nu,nv}=cab.red,m=await plano(d.subarray(4*n),w,alto,4)
  for(let k=0;k<w*alto;k++){
   const o=k*4,L=m[o],r=m[o+1],b=m[o+2];m[o]=min(255,L*r/32);m[o+1]=min(255,L*VERDE[r<<6|b]);m[o+2]=min(255,L*b/32)
   if(!(k&8191))await pausa()
  }
  h.pixeles=m;h.sondas=[]
  for(let y=0,o=4*n+w*alto*4;y<3;y++,o+=nu*nv*14)h.sondas.push(await plano(d.subarray(o),nu,nv,14))
  return horno=h
 })().catch(e=>{console.warn('Luz horneada de El Dorado',e);return null})
}
// Aplica el horneado a una malla. Falso si la geometría ya no es la misma.
function hornear(clave,p,destino,brillo){
 const m=horno?.mallas.get(clave),n=p.length/3;if(!m||m[1]!==n)return false
 let suma=0;for(let v=0;v<n;v++)suma+=(v%7+1)*(p[v*3]+2.3*p[v*3+1]+3.7*p[v*3+2])
 if(!(abs(suma-m[2])<.02+n*2e-4))return false
 const [CL,CR,CB,CD]=horno.canales;let o=m[3],L=0,R=0,B=0,D=0
 for(let v=0,k=0;v<n;v++,o++,k+=4){
  L=L+CL[o]&255;R=R+CR[o]&255;B=B+CB[o]&255;D=D+CD[o]&255
  const x=CODIGO[L]*(brillo?.[v]||64)/64
  destino[k]=min(255,x*R/32);destino[k+1]=min(255,x*VERDE[R<<6|B]);destino[k+2]=min(255,x*B/32);destino[k+3]=CODIGO[D]
 }
 return true
}
// Luz en un punto con normal (nu,ny,nv): [r,g,b,día]. La usan la gente y lo que
// se mueve. Con normal (0,0,0) devuelve el promedio de todas las direcciones.
// Afuera las sondas del edificio no sirven: dejaban negra a la gente a pleno sol.
// Bajo el viaducto entra poca luz; en Salidas, media bajo el alero y toda en la calzada.
function luzAfuera(s,y){
 const d=-s,dia=y<F2-.35?.46+.30*min(1,d/20):.74+.52*max(0,min(1,(d-6)/3))
 return y<F2-.35?[.05,.048,.042,dia]:[.012,.011,.01,dia]
}
export function luz(u,y,v,nu,ny,nv){
 const s=distFachada(u,v)
 if(s<-.2){
  const k=min(1,(-s-.2)/1.6),A=luzAfuera(s,y);if(k===1)return A
  const D=luzAdentro(u,y,v,nu,ny,nv);return A.map((e,i)=>e*k+D[i]*(1-k))
 }
 return luzAdentro(u,y,v,nu,ny,nv)
}
function luzAdentro(u,y,v,nu,ny,nv){
 if(!horno)return luzAnalitica(u,y,v,nu,ny,nv)
 const R=horno.red,x=max(0,min(R.nu-1.001,(u-R.u)/R.paso)),z=max(0,min(R.nv-1.001,(v-R.v)/R.paso)),i=floor(x),j=floor(z),a=x-i,b=z-j
 const e=y<R.y[1]?(y-R.y[0])/(R.y[1]-R.y[0]):1+(y-R.y[1])/(R.y[2]-R.y[1]),q=max(0,min(1.999,e)),capa=floor(q),f=q-capa
 const l=[nu>=0?0:1,ny>=0?2:3,nv>=0?4:5],p=[nu*nu,ny*ny,nv*nv],total=p[0]+p[1]+p[2]
 let L=0,D=0,cr=0,cb=0
 for(const [c,fc] of [[capa,1-f],[capa+1,f]]){
  if(fc<.02)continue
  const S=horno.sondas[c]
  for(const [di,dj,w0] of [[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]]){
   const w=w0*fc,k=((j+dj)*R.nu+i+di)*14;let sl=0,sd=0,ml=0,md=0
   for(let d=0;d<6;d++){ml+=S[k+d]**2;md+=S[k+6+d]**2}
   ml/=6;md/=6
   if(total>.01){for(let d=0;d<3;d++){sl+=p[d]*S[k+l[d]]**2;sd+=p[d]*S[k+6+l[d]]**2}sl/=total;sd/=total}else{sl=ml;sd=md}
   L+=w*sl;D+=w*sd;cr+=w*S[k+12];cb+=w*S[k+13]
  }
 }
 const s=2/16129;L*=s;D*=s;cr/=32;cb/=32
 const r=L*cr*cr,g=L*cb*cb
 return [r,max(0,(L-.2126*r-.0722*g)/.7152),g,D]
}

// Perillas de exposición. Se ven al recargar, sin volver a hornear: muros y muebles,
// cielo raso alto, cielo raso bajo, reflejos y superficies que emiten.
const PERILLAS={muros:1,techo:2.3,techoBajo:1.4,reflejos:1,luminoso:1.45}
// --- Sombreadores -------------------------------------------------------------
const comunes=`
uniform vec4 diaNoche; uniform vec3 solLocal; uniform vec3 colorSol; uniform vec3 colorCielo;
varying vec3 vLocal; varying vec4 vLuz;
float claraboya(vec2 p){return p.x>14.&&p.y<-20.?abs(p.y+50.):p.y>-20.?abs(p.x+16.):abs(length(p-vec2(14.,-20.))-30.);}
vec2 ejesHall(vec2 p){return p.x>6.&&p.y<-14.?p:p.yx;}
// Emisión del cielo raso alto; b es la borrosidad en metros.
vec3 cieloAlto(vec2 p,float b){
 vec3 e=vec3(1.05,1.12,1.18)*diaNoche.x*(1.-smoothstep(1.05-min(b,.9),1.15+b,claraboya(p)))*1.9/(1.+b*.5);
 vec2 q=ejesHall(p);
 float x=abs(mod(q.x,3.2)-1.6),y=abs(mod(q.y+3.,6.)-3.);
 float raya=(1.-smoothstep(.72-min(b,.6),.76+b,x))*(1.-smoothstep(.10-min(b,.09),.13+b,y))/(1.+b*4.5);
 raya=mix(raya,.032,smoothstep(.9,2.6,b)); // muy borrosa ya no se cuentan las lámparas
 return e+raya*vec3(2.6,2.25,1.7);
}
vec3 cieloBajo(vec2 p,float b){
 vec2 q=abs(mod(p,3.)-1.5);
 return vec3(2.4,2.05,1.55)*(1.-smoothstep(.12-min(b,.11),.15+b,length(q)))/(1.+b*11.);
}
float azar(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+1.),f.x),f.y);}
// Sol directo por el ventanal: sigue el rayo hasta el plano de la fachada.
float solVentana(vec3 p,vec3 n){
 float cosSol=dot(n,solLocal);
 if(cosSol<=0.)return 0.;
 bool norte=p.x>6.&&p.z<-22.;
 float s=norte?solLocal.z:solLocal.x,falta=norte?${glsl(NORTE)}-p.z:-p.x;
 if(s<.03||falta<0.)return 0.;
 float t=falta/s;vec3 h=p+solLocal*t;
 float a=norte?h.x:h.z;
 if(norte?(a<26.||a>215.):(a<-9.||a>87.))return 0.;
 float alero=h.y+solLocal.y*8.6/s,abajo=p.y<${glsl(F2-.4)}?1.:0.;
 float y0=mix(${glsl(F2+.05)},${glsl(F1)},abajo),y1=mix(${glsl(TECHO)},3.62,abajo);
 float f=.02+t*.006;
 float paso=smoothstep(y0-f,y0+f,h.y)*(1.-smoothstep(y1-f,y1+f,h.y));
 paso*=mix(1.-smoothstep(${glsl(TECHO+.6)}-f*4.,${glsl(TECHO+.6)}+f*4.,alero),1.-smoothstep(4.4-f,4.4+f,h.y+solLocal.y*9./s),abajo);
 float m=abs(mod(a,2.76)-1.38);paso*=smoothstep(.05-min(f,.04),.05+f,1.38-m);
 float k=abs(mod(h.y-${glsl(F2)},1.36)-.68);paso*=smoothstep(.028-min(f,.02),.028+f,.68-k);
 return paso*cosSol;
}
// Irradiancia sin sol: artificial y del día. e viene en las unidades del horno.
vec3 sumarLuz(vec4 e){return e.rgb*diaNoche.y+e.a*colorCielo*diaNoche.x;}
// Entorno barato para reflejos: luminarias, claraboya, ventanal y piso.
vec3 entorno(vec3 p,vec3 r,float rug,float huella,vec3 E){
 float bajo=p.y<${glsl(F2-.4)}?1.:0.,yT=mix(${glsl(TECHO)},${glsl(F2-LOSA)},bajo),t=min((yT-p.y)/max(r.y,.02),70.),b=.22+(rug+huella)*max(t,0.);
 vec2 h=p.xz+r.xz*t;
 vec3 alto=(bajo>.5?cieloBajo(h,b)+vec3(.13,.125,.112):cieloAlto(h,b)+vec3(.034,.033,.031))*exp(-max(t-26.,0.)/30.);
 vec3 c=mix(E*.48,alto,smoothstep(-.05-rug,.08+rug,r.y));
 bool nor=p.x>6.&&p.z<-20.;
 float sF=nor?r.z:r.x,fF=nor?${glsl(NORTE)}-p.z:-p.x,tF=sF>.001&&fF>0.?min(fF/sF,200.):200.,yF=p.y+r.y*tF,m=1.+rug*tF*.6;
 float y0=mix(${glsl(F2)},${glsl(F1)},bajo),y1=mix(${glsl(TECHO)},3.6,bajo);
 c+=colorCielo*diaNoche.x*.62*smoothstep(y0-m,y0+m,yF)*(1.-smoothstep(y1-m,y1+m,yF))*exp(-tF/30.)*smoothstep(0.,.3,sF);
 return c;
}`
const piso=`
 // Porcelanato pulido de 1,20 × 0,60: junta fina, brillo de luminarias y ventanal.
 vec2 b2=vec2(1.2,.6),c2=fract(vLocal.xz/b2),w2=fwidth(vLocal.xz)/b2;
 vec2 j2=smoothstep(vec2(0.),w2+.004,c2)*smoothstep(vec2(0.),w2+.004,1.-c2);
 float junta=mix(1.,.74+.26*min(j2.x,j2.y),clamp(1.5-max(w2.x,w2.y)*4.,0.,1.));
 vec2 id2=floor(vLocal.xz/b2);float tono=azar(id2+7.);
 float bajo=vLocal.y<${glsl(F2-.4)}?1.:0.,arriba=vLocal.y>${glsl(F3-.3)}?1.:0.;
 // Luz trazada cada medio metro: el contacto con muebles y columnas sale de aquí.
 vec4 E0=vLuz;
 if(conMapa>.5){vec4 N=bajo>.5?nivelPiso[1]:arriba>.5?nivelPiso[2]:nivelPiso[0];E0=texture2D(mapaPiso,(vec2(0.,N.z)+(vLocal.xz-N.xy)*2.)/vec2(textureSize(mapaPiso,0)));E0*=E0*2.;}
 vec3 E=sumarLuz(E0),alb=diffuseColor.rgb*(.965+.07*tono+.03*(ruido(vLocal.xz*2.3)-.5))*junta;
 vec3 luzP=alb*(E+colorSol*solVentana(vLocal,vec3(0.,1.,0.)));
 vec3 ojo=normalize(vLocal-camaraLocal),r3=vec3(ojo.x,-ojo.y,ojo.z);
 // Sobre los vacíos y bajo el nivel 3 el techo es otro.
 float yT=mix(${glsl(TECHO)},${glsl(F2-LOSA)},bajo);
 if(bajo<.5&&arriba<.5&&vLocal.x<-20.&&vLocal.x>-62.&&vLocal.z>43.4&&vLocal.z<85.)yT=${glsl(F3-.5)};
 float t3=(yT-vLocal.y)/max(r3.y,.012);
 bool nor=vLocal.x>6.&&vLocal.z<-20.;
 float sF=nor?r3.z:r3.x,fF=nor?${glsl(NORTE)}-vLocal.z:-vLocal.x,tF=sF>.001&&fF>0.?fF/sF:1e6;
 // Ninguna pieza queda perfectamente a nivel: cada una corre un poco el reflejo
 // y así las luminarias no dibujan una retícula de puntos. El brillo se estira
 // hacia quien mira, con tres lecturas a lo largo del rayo.
 bool chico=bajo>.5||yT<${glsl(TECHO-1)};
 vec2 mueve=(vec2(azar(id2+31.),azar(id2+59.))-.5)*min(t3,30.)*(chico?.10:.045);
 float bor=chico?.62+min(t3,40.)*.055:.28+min(t3,40.)*.038;
 vec2 h3=vLocal.xz+r3.xz*t3+mueve,e3=r3.xz*min(t3,40.)*(chico?.20:.10);
 vec3 refl=chico?(cieloBajo(h3,bor)+cieloBajo(h3-e3,bor)+cieloBajo(h3+e3,bor))*.40+vec3(.045,.043,.039)
  :(cieloAlto(h3,bor)+cieloAlto(h3-e3,bor)+cieloAlto(h3+e3,bor))*.3333;
 refl=(refl+vec3(.045,.043,.04))*exp(-max(t3-24.,0.)/34.);
 // El ventanal se refleja como una mancha amplia, sin canto.
 float yF=vLocal.y+r3.y*min(tF,200.),q3=smoothstep(.2,3.,yF-vLocal.y)*(1.-smoothstep(yT-4.,yT+1.5,yF))*exp(-min(tF,200.)/26.);
 refl+=colorCielo*diaNoche.x*.62*q3*smoothstep(0.,.45,sF);
 // Lo que tapa la luz también tapa el reflejo.
 refl*=conMapa>.5?smoothstep(.0,.17,E0.g+E0.a*.7):1.;
 float fres=${glsl(PERILLAS.reflejos)}*(.075+.66*pow(1.-clamp(-ojo.y,0.,1.),3.6));
 outgoingLight=mix(luzP,refl,fres*mix(1.,.5,arriba));`
const cielo=`
 vec3 E=sumarLuz(vLuz),ojo=normalize(vLocal-camaraLocal);
 if(vLocal.y>${glsl(TECHO-1)}){
  // Lamas de 20 cm con ranura de 10. La mirada oblicua entra a la ranura y da
  // con el costado de la lama vecina: esa es la profundidad que se percibe.
  vec2 q=ejesHall(vLocal.xz),o=ejesHall(ojo.xz);
  if(!(vLocal.x>6.&&vLocal.z<-14.)){q=vLocal.zx;o=ojo.zx;}
  float aa=fwidth(q.y),y=fract(q.y/.3)*.3,s=o.y/max(ojo.y,.03),lejos=clamp(aa*5.-.35,0.,1.);
  float cara=smoothstep(0.,aa+.004,y)*(1.-smoothstep(.2-aa,.204,y));
  float hondo=clamp(s>0.?(.3-y)/s:(.2-y)/min(s,-.001),0.,.16),fondo=hondo>=.159?.10:mix(.62,.16,hondo/.16);
  float bisel=.90+.16*smoothstep(.0,.03,y)*(1.-smoothstep(.17,.2,y));
  float junta=1.-.35*(1.-smoothstep(.008,.008+fwidth(q.x)+.004,abs(mod(q.x+floor(q.y/.3)*1.7,4.8)-2.4)))*clamp(1.3-aa*14.,0.,1.);
  float lama=mix(mix(fondo,bisel*junta,cara),.70,lejos);
  lama*=.95+.10*azar(vec2(floor(q.y/.3),3.));
  outgoingLight=diffuseColor.rgb*E*${glsl(PERILLAS.techo)}*lama+cieloAlto(vLocal.xz,.01);
 }else{
  // Placas blancas de 1,20 m y bala empotrada con aro.
  vec2 f=fwidth(vLocal.xz),k=abs(mod(vLocal.xz,1.2)-.6),j=smoothstep(vec2(.594)-f,vec2(.598),k);
  float junta=1.-.20*max(j.x,j.y)*clamp(1.4-max(f.x,f.y)*16.,0.,1.),a=length(abs(mod(vLocal.xz,3.)-1.5)),w=f.x+f.y;
  float aro=smoothstep(.13,.13+w,a)*(1.-smoothstep(.19,.19+w,a))*clamp(1.4-w*6.,0.,1.);
  // La bala baña apenas la placa que la rodea.
  outgoingLight=diffuseColor.rgb*(.975+.05*azar(floor(vLocal.xz/1.2+.5)))*junta*mix(1.,.62,aro)*E*${glsl(PERILLAS.techoBajo)}+vec3(.05,.043,.033)*exp(-a*3.2)*diaNoche.y+cieloBajo(vLocal.xz,.004);
 }`
// Acabados. Todo el dibujo va en metros y se apaga cuando deja de caber en el
// píxel: w es la huella del píxel y ver(x) dice si un detalle de x metros se lee.
const general=`
 vec3 n=normalize(vNormalLocal),alb=diffuseColor.rgb,E=sumarLuz(vLuz)*${glsl(PERILLAS.muros)};
 int ac=int(vAcabado+.5);
 if(ac==10)outgoingLight=alb*${glsl(PERILLAS.luminoso)};
 else{
  E+=colorSol*solVentana(vLocal,n);
  bool plana=abs(n.y)>.7;
  vec2 tg=plana?vec2(1.,0.):normalize(vec2(-n.z,n.x)+1e-5);
  vec2 q=vec2(dot(vLocal.xz,tg),plana?vLocal.z:vLocal.y),fw=fwidth(q);
  float w=max(fw.x,fw.y);
  #define ver(x) clamp(1.5-w*2.5/(x),0.,1.)
  #define linea(d,a) (1.-smoothstep(a,a+w+.0005,d))*min(1.,(a)*2./w+.12)
  float difuso=1.,F0=.03,rug=.35,brillo=0.;vec3 tinte=vec3(1.),ojo=normalize(vLocal-camaraLocal),r=reflect(ojo,n);
  float huella=length(fwidth(r))*.9; // cuánto abarca un píxel en una superficie curva
  if(ac==1){ // láminas de 1,20 × 2,40 con junta y canto
   vec2 m=vec2(1.2,2.4),k=q/m,i=floor(k),d=min(fract(k),1.-fract(k))*m;float e=min(d.x,d.y);
   alb*=(.955+.07*azar(i))*(1.+.014*(ruido(q*vec2(3.,3.))-.5));
   alb*=1.-.58*linea(e,.004);alb*=1.+.09*(1.-smoothstep(.004,.016,e))*ver(.02);
   F0=.04;rug=.16;brillo=.8;
  }else if(ac==2){ // acero cepillado
   float c=ruido(vec2(q.x*4.,q.y*420.))*ver(.004)+ruido(vec2(q.x*1.5,q.y*70.))*ver(.02);
   difuso=.62;tinte=mix(vec3(1.),alb*1.35,.8);F0=.42;rug=.24+.06*c;brillo=1.;alb*=.94+.10*c;
  }else if(ac==3){ // madera: tablas de 16 cm, veta larga y poro
   float i=floor(q.y/.16),a=azar(vec2(i,floor((q.x+azar(vec2(i,5.))*2.)/2.)));
   float v=ruido(vec2(q.x*1.6+a*37.,q.y*34.+a*9.+1.6*ruido(vec2(q.x*.9,i))));
   alb*=.80+.16*a+.26*v*ver(.03)+.13*(1.-ver(.03))+.10*(ruido(vec2(q.x*9.,q.y*260.))-.5)*ver(.006);
   alb*=1.-.40*linea(abs(fract(q.y/.16)-.5)*-.16+.08,.0012);
   F0=.035;rug=.22;brillo=.7;
  }else if(ac==4){ // lámina dorada microperforada: el tamaño del hueco dibuja la mancha
   vec2 m=vec2(1.5,1.2),i=floor(q/m),d=min(fract(q/m),1.-fract(q/m))*m;
   float mancha=smoothstep(.32,.74,ruido(q*1.5)*.62+ruido(q*4.3+9.)*.38),r=mix(.0085,.0140,mancha);
   vec2 h=q/.042;h.x+=.5*mod(floor(h.y),2.);h=(fract(h)-.5)*.042;
   float hueco=1.-smoothstep(r-w*.7,r+w*.7+.0004,length(h)),medio=3.1416*r*r/.001764;
   alb*=(.94+.10*azar(i))*(1.-.66*mix(medio,hueco,ver(.042)))*(1.-.45*linea(min(d.x,d.y),.003));
   difuso=1.12;tinte=mix(vec3(1.),alb*1.7,.85);F0=.30;rug=.20;brillo=1.-.4*mancha;
  }else if(ac==5){ // tela: trama y roce
   vec2 h=q*3.1416/.0045;float t=abs(sin(h.x))*abs(sin(h.y+3.1416*.5*floor(h.x/3.1416)));
   alb*=.93+.16*(t-.4)*ver(.0045)+.12*ruido(q*38.)*ver(.03)+.05*ruido(q*7.);F0=.02;brillo=.18;rug=.6;
  }else if(ac==6){ // concreto a la vista: formaleta, nube y poro
   vec2 m=vec2(2.4,1.2),d=min(fract(q/m),1.-fract(q/m))*m,p=mod(q,m)-vec2(.6,.6);p.x=abs(p.x-.6)-.6;
   alb*=.84+.17*ruido(q*.9)+.10*ruido(q*3.7)+.07*ruido(q*17.)*ver(.06);
   alb*=1.-.35*smoothstep(.80,.93,ruido(q*64.))*ver(.016);alb*=1.-.35*linea(min(d.x,d.y),.003);
   alb*=1.-.5*(1.-smoothstep(.014,.014+w,length(p)))*ver(.03);F0=.02;rug=.5;brillo=.35;
  }else if(ac==7){F0=.05;rug=.09;brillo=1.;alb*=1.+.012*(ruido(q*2.)-.5);}
  else if(ac==8){ // caucho estriado
   float r=abs(fract(q.y/.014)-.5)*2.;alb*=mix(.92,.70+.42*smoothstep(.25,.6,r),ver(.014));F0=.035;rug=.42;brillo=.7;
  }else if(ac==9){ // granito pulido en piezas de 60 cm
   vec2 i=floor(q/.6),d=min(fract(q/.6),1.-fract(q/.6))*.6;float g=azar(floor(q/.006))*ver(.006)+.5*(1.-ver(.006));
   alb*=(.94+.10*azar(i))*(.86+.24*g+.14*(ruido(q*36.)-.5)*ver(.03)+.10*(ruido(q*4.)-.5));alb*=1.-.35*linea(min(d.x,d.y),.002);F0=.045;rug=.05;brillo=1.;
  }else alb*=1.+.022*(ruido(q*5.)-.5)+.03*(ruido(q*90.)-.5)*ver(.011); // pintura a rodillo
  outgoingLight=alb*E*difuso;
  if(brillo>0.){
   float f=(F0+(1.-F0)*(ac==2?.45:.62)*pow(1.-clamp(-dot(ojo,n),0.,1.),5.)*(1.-rug))*brillo*${glsl(PERILLAS.reflejos)}*smoothstep(0.,.13,vLuz.g+vLuz.a*.7);
   outgoingLight=outgoingLight*(1.-f*.6)+entorno(vLocal,r,rug,huella,E)*tinte*f;
  }
 }`
// Lo que se mueve toma la luz de la sonda más cercana.
const movil=`
 vec3 nM=normalize(vNormalLocal);
 outgoingLight=diffuseColor.rgb*sumarLuz(vLuz)*(.92+.30*nM.y+.08*abs(nM.x));`

export function materialesInterior(T,mats){
 if(mats.interiorDorado)return mats.interiorDorado
 const u={diaNoche:{value:new T.Vector4(1,1,0,0)},solLocal:{value:new T.Vector3(0,1,0)},colorSol:{value:new T.Color(1.5,1.4,1.2)},colorCielo:{value:new T.Color(.9,.98,1.08)},camaraLocal:{value:new T.Vector3()},
  conMapa:{value:0},mapaPiso:{value:null},mapaSondas:{value:null},nivelPiso:{value:[0,1,2].map(()=>new T.Vector4())}}
 // vertice: cómo llega la luz. Horneada por vértice, cruda (opacidad) o de sonda.
 const HORNO='vLuz=luz*luz*2.;',SONDA=`
  #ifdef USE_INSTANCING
   vec3 pM=(instanceMatrix*vec4(position,1.)).xyz;vNormalLocal=normalize(mat3(instanceMatrix)*normal);
  #else
   vec3 pM=position;
  #endif
  vLocal=pM;vLuz=vec4(.24,.23,.205,.13);
  if(conMapa>.5){
   vec2 g=clamp((pM.xz-vec2(-84.,-93.))/3.,vec2(0.),vec2(100.9,60.9));float c=pM.y<3.6?0.:pM.y<9.2?1.:2.;
   vLuz=textureLod(mapaSondas,(g+vec2(.5,.5+62.*c))/vec2(102.,186.),0.);vLuz*=vLuz*2.;
  }`
 const hacer=(clave,codigo,props={},vertice='vLuz=luz;')=>{
  const m=new T.MeshBasicMaterial({vertexColors:true,...props}),general=clave==='muro'
  m.customProgramCacheKey=()=>'interiorDorado-'+clave
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,u)
   s.vertexShader=(vertice===SONDA?'uniform sampler2D mapaSondas; uniform float conMapa;':'attribute vec4 luz;')+(general?'attribute float acabado; flat varying float vAcabado;':'')+' varying vec3 vLocal; varying vec4 vLuz; varying vec3 vNormalLocal;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vLocal=position; vNormalLocal=normal; ${general?'vAcabado=acabado;':''} ${vertice}`)
   s.fragmentShader=(general?'flat varying float vAcabado;':'')+'varying vec3 vNormalLocal; uniform vec3 camaraLocal; uniform highp sampler2D mapaPiso; uniform float conMapa; uniform vec4 nivelPiso[3];\n'+comunes+s.fragmentShader.replace('#include <opaque_fragment>',codigo+'\n#include <opaque_fragment>')
  }
  return m
 }
 const lista={
  muro:hacer('muro',general,{},HORNO),piso:hacer('piso',piso,{},HORNO),cielo:hacer('cielo',cielo,{},HORNO),
  // El vidrio se ve casi limpio desde adentro y refleja el cielo desde afuera.
  vidrio:hacer('vidrio',`
   vec3 oV=normalize(vLocal-camaraLocal);float cV=abs(dot(oV,normalize(vNormalLocal)));
   float fV=pow(max(0.,1.-cV),3.5);bool fuera=dot(oV,vNormalLocal)<0.&&diffuseColor.r<.5;
   outgoingLight=fuera?mix(diffuseColor.rgb*.5,colorCielo*(.55+.35*diaNoche.x),.30+.6*fV):colorCielo*.5*diaNoche.x+vec3(.05);
   diffuseColor.a=fuera?.34+.5*fV:.03+.24*fV;`,{transparent:true,depthWrite:false,side:T.DoubleSide}),
  // Barandas, tabiques y esmerilados: el color trae la opacidad en la luz.
  tabique:hacer('tabique',`
   vec3 oV=normalize(vLocal-camaraLocal);float fV=pow(max(0.,1.-abs(dot(oV,normalize(vNormalLocal)))),3.);
   outgoingLight=diffuseColor.rgb*(.26*diaNoche.y+.34*diaNoche.x)+vec3(.16)*fV;diffuseColor.a=min(1.,vLuz.a+.35*fV);`,{transparent:true,depthWrite:false,side:T.DoubleSide}),
  rotulo:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  // Piezas móviles: peldaños, marcos y maletas.
  movil:hacer('movil',movil,{},SONDA),hoja:new T.MeshBasicMaterial({color:0x9fb4b2,transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide})
 }
 lista.uniformes=u
 // Mallas entregadas antes de que llegara el horneado: se completan de a una.
 lista.pendientes=[];lista.horneado={si:0,no:[]}
 let turno=null
 cargarHorneado().then(h=>{
  if(!h)return
  const tex=(d,w,a)=>{const t=new T.DataTexture(d,w,a,T.RGBAFormat,T.UnsignedByteType);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.unpackAlignment=1;t.needsUpdate=true;return t}
  const {nu,nv}=h.red,s=new Uint8Array(nu*nv*12)
  for(let c=0;c<3;c++)for(let k=0;k<nu*nv;k++){
   const S=h.sondas[c],q=k*14,o=(c*nu*nv+k)*4;let L=0,D=0;for(let d=0;d<6;d++){L+=S[q+d]**2;D+=S[q+6+d]**2}
   L=sqrt(L/6)*255/127;const r=S[q+12],b=S[q+13]
   s[o]=min(255,L*r/32);s[o+1]=min(255,L*VERDE[r<<6|b]);s[o+2]=min(255,L*b/32);s[o+3]=min(255,sqrt(D/6)*255/127)
  }
  u.mapaSondas.value=tex(s,nu,nv*3);u.mapaPiso.value=tex(h.pixeles,h.mapa.w,h.mapa.h)
  h.mapa.niveles.forEach((n,i)=>u.nivelPiso.value[i].set(n.u,n.v,n.fila,n.y))
  u.conMapa.value=1
 })
 const eje=new T.Vector3(0,1,0)
 // Día, sol y cámara en los ejes de la terminal, una vez por cuadro.
 lista.actualizar=(scene,camara)=>{
  if(horno&&(turno||lista.pendientes.length)){turno??=alumbrar(lista,lista.pendientes.pop());const fin=performance.now()+1.5;while(performance.now()<fin)if(turno.next().done){turno=null;break}}
  const noche=mats.noche?.value??0,sol=mats.sonda?.sol?.value
  u.diaNoche.value.set(1-.62*noche,.94+.16*noche,noche,0)
  if(sol)u.solLocal.value.copy(sol).applyAxisAngle(eje,GIRO)
  const luzSol=scene.children?.find(o=>o.isDirectionalLight),cieloT=scene.children?.find(o=>o.isHemisphereLight)
  if(luzSol)u.colorSol.value.copy(luzSol.color).multiplyScalar(luzSol.intensity/Math.PI)
  if(cieloT){u.colorCielo.value.copy(cieloT.color).multiplyScalar(cieloT.intensity*.78);u.colorCielo.value.r*=1.10;u.colorCielo.value.b*=.88}
  if(camara){
   const x=camara.position.x+9847,z=camara.position.z-2443.9
   u.camaraLocal.value.set(x*cos(GIRO)+z*sin(GIRO),camara.position.y,z*cos(GIRO)-x*sin(GIRO))
  }
 }
 return mats.interiorDorado=lista
}

// --- Mallas -------------------------------------------------------------------
// Acumula caras en ejes locales (u, cota, v) y las entrega por material y zona.
// Escribir en bloques tipados evita realocar los arreglos grandes de toda
// la zona en una sola cara y convertirlos de golpe al entregarlos a Three.
// Llena la luz de una malla: horneada si coincide, de sondas o fórmula si no.
// b: 0 si el vértice trae su propia luz, 64 si va normal.
export function* alumbrar(lista,{g,clave,b}){
 const p=g.attributes.position.array,n=g.attributes.normal.array,a=g.attributes.luz
 if(horno&&hornear(clave,p,a.array,b))lista.horneado.si++
 else{
  if(horno)lista.horneado.no.push(clave)
  for(let v=0;v<b.length;v++)if(b[v]){
   const k=v*3,o=v*4,e=luz(p[k],p[k+1],p[k+2],n[k],n[k+1],n[k+2]),f=b[v]/64
   for(let j=0;j<4;j++)a.array[o+j]=byte(e[j]*(j<3?f*f:1))
   if(v%600===599)yield
  }
 }
 a.needsUpdate=true
}
function bloque(m){
 return {p:new Float32Array(3072),n:new Float32Array(3072),c:new Float32Array(3072),
  luz:m==='rotulo'?new Float32Array(2048):new Uint8Array(4096),a:new Uint8Array(1024),b:new Uint8Array(1024),i:new Uint32Array(2048),vertices:0,indices:0}
}
// Acabado de cada superficie: el sombreador le pone juntas, veta, trama o brillo.
export const ACABADO={liso:0,panel:1,metal:2,madera:3,perforado:4,tela:5,concreto:6,laminado:7,goma:8,piedra:9,luminoso:10}
// Contrato para los módulos que dibujan:
//  o.acabado=ACABADO.x  vale para todo lo que siga, o ex.acabado en una sola cara.
//  o.fino=true          lo que siga es detalle menor: va en mallas de 24 m que
//                       sólo se dibujan a menos de ALCANCE_FINO metros.
export const ALCANCE_FINO=46
export class Obra{
 constructor(T){this.T=T;this.zonas=new Map();this.caras=0;this.color=new T.Color();this.acabado=0;this.fino=false}
 zona(m,u,y,v){
  const l=this.fino?24:62,k=m+(this.fino?'·fino':'')+'|'+floor((u+90)/l)+'|'+floor((v+95)/l)+'|'+(y<F2-.4?1:2)
  let z=this.zonas.get(k)
  if(!z)this.zonas.set(k,z={m,fino:this.fino,bloques:[],vertices:0,indices:0})
  return z
 }
 // q: cuatro (o tres) puntos; n: normal hacia afuera; ex: {luz, uv, alfa, brillo}
 // n puede ser una normal para toda la cara o una por punto (superficies curvas).
 cara(m,q,n,color,ex={}){
  // Un muro grande se parte para que la luz varíe a lo largo; las piezas
  // angostas aguantan tramos más largos.
  if(m==='muro'&&q.length===4&&!this.fino){
   const l=(a,b)=>hypot(q[a][0]-q[b][0],q[a][1]-q[b][1],q[a][2]-q[b][2]),a=max(l(0,1),l(2,3)),b=max(l(1,2),l(3,0)),L=min(a,b)<.15?6:min(a,b)<.6?3.6:2.3
   const x=Math.ceil(a/L-.02),y=Math.ceil(b/L-.02)
   if(x*y>1){
    const mezcla=(p,s,t)=>[0,1,2].map(e=>(p[0][e]*(1-s)+p[1][e]*s)*(1-t)+(p[3][e]*(1-s)+p[2][e]*s)*t),varias=Array.isArray(n[0])
    for(let i=0;i<x;i++)for(let j=0;j<y;j++){
     const c=[[i/x,j/y],[(i+1)/x,j/y],[(i+1)/x,(j+1)/y],[i/x,(j+1)/y]]
     this.cuadro(m,c.map(e=>mezcla(q,...e)),varias?c.map(e=>mezcla(n,...e)):n,color,ex)
    }
    return
   }
  }
  this.cuadro(m,q,n,color,ex)
 }
 cuadro(m,q,n,color,ex){
  const z=this.zona(m,q[0][0],(q[0][1]+q[2][1])/2,q[0][2]),b=z.vertices,c=this.color.set(color),varias=Array.isArray(n[0]),N=varias?n[0]:n
  let r=z.bloques.at(-1)
  if(!r||r.vertices+q.length>1024)z.bloques.push(r=bloque(m))
  const [A,B,C]=q,ax=B[0]-A[0],ay=B[1]-A[1],az=B[2]-A[2],bx=C[0]-A[0],by=C[1]-A[1],bz=C[2]-A[2]
  const alDerecho=(ay*bz-az*by)*N[0]+(az*bx-ax*bz)*N[1]+(ax*by-ay*bx)*N[2]>=0,cruda=m==='tabique'||m==='vidrio'
  for(let k=0;k<q.length;k++){
   const p=q[k],v=r.vertices++,a=3*v,e=varias?n[k]:n
   r.p[a]=p[0];r.p[a+1]=p[1];r.p[a+2]=p[2]
   r.n[a]=e[0];r.n[a+1]=e[1];r.n[a+2]=e[2]
   r.c[a]=c.r;r.c[a+1]=c.g;r.c[a+2]=c.b
   if(m==='rotulo'){r.luz[2*v]=ex.uv[k*2];r.luz[2*v+1]=ex.uv[k*2+1];continue}
   r.a[v]=ex.acabado??this.acabado
   // Vidrios y tabiques sólo llevan opacidad. Lo demás se alumbra al entregar.
   if(cruda)r.luz[v*4+3]=min(1,ex.alfa??0)*255
   else if(ex.luz&&!horno)for(let j=0;j<4;j++)r.luz[v*4+j]=byte(ex.luz[j]*(ex.brillo??1))
   r.b[v]=ex.luz&&!cruda&&!horno?0:min(255,sqrt(ex.brillo??1)*64)
  }
  for(let j=2;j<q.length;j++){
   r.i[r.indices++]=b
   r.i[r.indices++]=b+(alDerecho?j-1:j)
   r.i[r.indices++]=b+(alDerecho?j:j-1)
  }
  z.vertices+=q.length;z.indices+=3*(q.length-2)
  this.caras+=q.length-2
 }
 // Pared de (u,v) a (U,V), con normal a la izquierda del recorrido si lado=1.
 pared(m,u,v,U,V,y0,y1,color,lado=1,paso=4,ex){
  const l=hypot(U-u,V-v);if(l<.01||y1<=y0)return
  const nu=(V-v)/l*lado,nv=-(U-u)/l*lado,k=max(1,Math.ceil(l/paso)),h=max(1,Math.ceil((y1-y0)/3.4))
  for(let i=0;i<k;i++)for(let j=0;j<h;j++){
   const a=i/k,b=(i+1)/k,c=y0+(y1-y0)*j/h,d=y0+(y1-y0)*(j+1)/h
   this.cara(m,[[u+(U-u)*a,c,v+(V-v)*a],[u+(U-u)*b,c,v+(V-v)*b],[u+(U-u)*b,d,v+(V-v)*b],[u+(U-u)*a,d,v+(V-v)*a]],[nu,0,nv],color,ex)
  }
 }
 // Caja recta. sin: caras que no se dibujan ('a' abajo, 't' techo).
 caja(u0,v0,u1,v1,y0,y1,color,sin='a',ex){
  const w=6
  this.pared('muro',u0,v0,u1,v0,y0,y1,color,1,w,ex);this.pared('muro',u1,v0,u1,v1,y0,y1,color,1,w,ex)
  this.pared('muro',u1,v1,u0,v1,y0,y1,color,1,w,ex);this.pared('muro',u0,v1,u0,v0,y0,y1,color,1,w,ex)
  if(!sin.includes('t'))this.cara('muro',[[u0,y1,v0],[u1,y1,v0],[u1,y1,v1],[u0,y1,v1]],[0,1,0],color,ex)
  if(!sin.includes('a'))this.cara('muro',[[u0,y0,v0],[u1,y0,v0],[u1,y0,v1],[u0,y0,v1]],[0,-1,0],color,ex)
 }
 // Caja girada con centro (u,v), ancho w a lo largo de a y fondo d.
 bloque(u,v,a,w,d,y0,y1,color,ex,omitir='a'){
  const c=cos(a),s=sin(a),p=(x,z)=>[u+x*c-z*s,v+x*s+z*c],q=[p(-w/2,-d/2),p(w/2,-d/2),p(w/2,d/2),p(-w/2,d/2)]
  for(let i=0;i<4;i++){const e=q[i],f=q[(i+1)%4];this.pared('muro',e[0],e[1],f[0],f[1],y0,y1,color,1,6,ex)}
  this.cara('muro',q.map(e=>[e[0],y1,e[1]]),[0,1,0],color,ex)
  if(!omitir.includes('a'))this.cara('muro',q.map(e=>[e[0],y0,e[1]]),[0,-1,0],color,ex)
 }
 cilindro(u,v,r,y0,y1,color,k=14,r1=r,ex,tapa=false){
  for(let i=0;i<k;i++){
   const a=i/k*2*Math.PI,b=(i+1)/k*2*Math.PI,alto=max(1,Math.ceil((y1-y0)/4))
   for(let j=0;j<alto;j++){
    const f=j/alto,g=(j+1)/alto,A=r+(r1-r)*f,B=r+(r1-r)*g,c=y0+(y1-y0)*f,d=y0+(y1-y0)*g
    this.cara('muro',[[u+A*cos(a),c,v+A*sin(a)],[u+A*cos(b),c,v+A*sin(b)],[u+B*cos(b),d,v+B*sin(b)],[u+B*cos(a),d,v+B*sin(a)]],[[cos(a),0,sin(a)],[cos(b),0,sin(b)],[cos(b),0,sin(b)],[cos(a),0,sin(a)]],color,ex)
   }
   if(tapa)this.cara('muro',[[u,y1,v],[u+r1*cos(a),y1,v+r1*sin(a)],[u+r1*cos(b),y1,v+r1*sin(b)]],[0,1,0],color,ex)
  }
 }
 // Barra entre dos puntos [u,y,v].
 barra(A,B,r,color,k=5,ex){
  const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=sqrt(d[0]**2+d[1]**2+d[2]**2)||1,t=d.map(e=>e/l)
  const e=abs(t[1])>.9?[1,0,0]:[0,1,0]
  const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  let s=cruz(t,e);const m=hypot(...s);s=s.map(q=>q/m);const w=cruz(t,s)
  const n=a=>s.map((q,i)=>q*cos(a)+w[i]*sin(a)),p=(O,q)=>[O[0]+q[0]*r,O[1]+q[1]*r,O[2]+q[2]*r]
  for(let i=0;i<k;i++){const a=n(i/k*6.2832),b=n((i+1)/k*6.2832);this.cara('muro',[p(A,a),p(A,b),p(B,b),p(B,a)],[a,b,b,a],color,ex)}
 }
 // Polígono horizontal cortado en cuadros para que la luz horneada varíe.
 *plano(m,r,y,ny,color,paso=3,ex){
  const T=this.T,tri=T.ShapeUtils.triangulateShape(r.map(([u,v])=>new T.Vector2(u,v)),[])
  let k=0
  for(const t of tri)for(const q of cortar(t.map(i=>r[i]),paso)){
   for(let i=2;i<q.length;i++)this.cara(m,[q[0],q[i-1],q[i]].map(([u,v])=>[u,y,v]),[0,ny,0],color,ex)
   if(++k%50===0)yield
  }
 }
 *entregar(grupo,lista){
  const T=this.T
  for(const [clave,z] of this.zonas){
   this.zonas.delete(clave)
   const g=new T.BufferGeometry(),n=z.vertices,rotulo=z.m==='rotulo',ancho=rotulo?2:4
   const p=new Float32Array(n*3),normal=new Float32Array(n*3),c=new Float32Array(n*3)
   const luz=rotulo?new Float32Array(n*2):new Uint8Array(n*4),acabado=new Uint8Array(rotulo?0:n),brillo=new Uint8Array(n)
   const indices=n>65535?new Uint32Array(z.indices):new Uint16Array(z.indices)
   let v=0,i=0
   for(const r of z.bloques){
    p.set(r.p.subarray(0,r.vertices*3),v*3)
    normal.set(r.n.subarray(0,r.vertices*3),v*3)
    c.set(r.c.subarray(0,r.vertices*3),v*3)
    luz.set(r.luz.subarray(0,r.vertices*ancho),v*ancho)
    if(!rotulo)acabado.set(r.a.subarray(0,r.vertices),v);brillo.set(r.b.subarray(0,r.vertices),v)
    indices.set(r.i.subarray(0,r.indices),i)
    v+=r.vertices;i+=r.indices
   }
   g.setAttribute('position',new T.BufferAttribute(p,3))
   g.setAttribute('normal',new T.BufferAttribute(normal,3))
   g.setAttribute('color',new T.BufferAttribute(c,3))
   g.setAttribute(rotulo?'uv':'luz',new T.BufferAttribute(luz,ancho,!rotulo))
   if(!rotulo)g.setAttribute('acabado',new T.BufferAttribute(acabado,1))
   g.setIndex(new T.BufferAttribute(indices,1))
   if(z.m==='muro'||z.m==='piso'||z.m==='cielo'){
    const q={g,clave,b:brillo}
    // El piso lee su mapa de luz; la malla sólo importa mientras no llega.
    if(!(horno&&z.m==='piso'))yield* alumbrar(lista,q)
    if(!horno&&lista.pendientes&&z.m!=='piso')lista.pendientes.push(q)
   }
   g.computeBoundingBox();g.computeBoundingSphere()
   const o=new T.Mesh(g,lista[z.m]);o.name='El Dorado interior · '+z.m+(z.fino?' · fino':'');o.userData.fino=z.fino;o.userData.clave=clave
   o.castShadow=o.receiveShadow=false;o.matrixAutoUpdate=false
   if(z.m==='vidrio'||z.m==='tabique')o.renderOrder=z.m==='vidrio'?4:3
   grupo.add(o);yield
  }
  this.zonas.clear()
 }
}
function mitad(p,a,b,c){ // conserva a·x+b·y<=c
 const s=[];for(let i=0;i<p.length;i++){
  const A=p[i],B=p[(i+1)%p.length],f=a*A[0]+b*A[1]-c,g=a*B[0]+b*B[1]-c
  if(f<=0)s.push(A)
  if(f<0&&g>0||f>0&&g<0){const t=f/(f-g);s.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}
 }
 return s
}
export function* cortar(p,paso){
 const us=p.map(e=>e[0]),vs=p.map(e=>e[1])
 for(let i=floor(min(...us)/paso);i*paso<max(...us);i++){
  const f=mitad(mitad(p,-1,0,-i*paso),1,0,(i+1)*paso);if(f.length<3)continue
  for(let j=floor(min(...vs)/paso);j*paso<max(...vs);j++){
   const q=mitad(mitad(f,0,-1,-j*paso),0,1,(j+1)*paso);if(q.length>2)yield q
  }
 }
}
