import {efectosVista} from './preferenciasVista.js'
// Pasadas reducidas del posproceso: oclusión con rebote de color, haces de
// sol, resplandor en pirámide e iris. film.js las compone con una sola lectura
// por efecto.
//
//  todos los cuadros oclusión (1/k) → limpieza espacio-temporal (1/k)
//  uno de cada dos   destellos + haces de sol (1/2k) → 1/8k → suma (1/2k)
//                    y en uno de cada dos: 1/32k → iris y sol visto (1×1)
//
// Cada pasada cuesta en Metal unas decenas de µs fijas además de sus píxeles:
// por eso son pocas, sin mezcla y sin una copia reducida previa (las muestras
// dispersas leen el cuadro mismo). La oclusión no se turna: reproyectarla mueve
// con la calle la sombra de lo que avanza con la cámara (el carro propio, el
// jugador) y la hace vibrar. El resplandor es difuso y sólo sigue el giro.
// k es 2, 3 desde 2,6 Mpx y 4 desde 5 Mpx: en pantallas Retina el píxel es la
// mitad de ancho y el detalle angular resulta el mismo.
import * as T from './three.module.min.js'
import {uniformsLejana,solLejanoGLSL} from './sombraLejana.js'
import {propioGLSL} from './propio.js'
import {uniformesAire} from './atmosfera.js'
import {cota} from './soloProfundidad.js'

const vertice='void main(){gl_Position=vec4(position.xy,0.,1.);}'
// Límite de la zona útil en texeles: la reserva puede ser mayor que la vista.
const lector=`
 uniform sampler2D origen;
 uniform vec4 util;
 vec4 leer(vec2 p){return textureLod(origen,min(p*util.xy,util.zw),0.);}`

// Lectura en film.js: factorLuz(pixel,z) multiplica el color por la pérdida de luz
// indirecta y luces(st) suma resplandor y haces.
export const composicionGLSL=`
 uniform sampler2D oclusionTex,lucesTex;
 uniform vec4 utilLuces,utilOclusion;
 uniform int paso;
 uniform ivec2 ultimo;
 vec3 factorLuz(vec2 px,float z){
  // Una lectura bilineal basta si los texeles que rodean al píxel están en su
  // mismo plano. Si no, los cuatro por separado, pesados por cercanía en
  // pantalla y en profundidad para no cruzar siluetas.
  vec2 q=(px-.5-float(paso/2))/float(paso);
  vec4 junto=textureLod(oclusionTex,min((q+.5)*utilOclusion.xy,utilOclusion.zw),0.);
  if(abs(junto.a-z)<.006*z)return junto.rgb;
  vec2 b=floor(q),f=q-b;
  ivec2 i=ivec2(b);
  vec4 A=texelFetch(oclusionTex,clamp(i,ivec2(0),ultimo),0);
  vec4 B=texelFetch(oclusionTex,clamp(i+ivec2(1,0),ivec2(0),ultimo),0);
  vec4 C=texelFetch(oclusionTex,clamp(i+ivec2(0,1),ivec2(0),ultimo),0);
  vec4 D=texelFetch(oclusionTex,clamp(i+1,ivec2(0),ultimo),0);
  vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y)+.02;
  vec4 d=abs(vec4(A.a,B.a,C.a,D.a)-z)/z;
  w/=.004+d;
  // Sin ningún texel del mismo plano (un cable, o algo que se movió desde el
  // cuadro que calculó la oclusión) es mejor no oscurecer que inventar.
  float cerca=min(min(d.x,d.y),min(d.z,d.w));
  return mix((A.rgb*w.x+B.rgb*w.y+C.rgb*w.z+D.rgb*w.w)/dot(w,vec4(1.)),vec3(1.),smoothstep(.03,.12,cerca));
 }
 vec3 luces(vec2 uv){return textureLod(lucesTex,min(uv*utilLuces.xy,utilLuces.zw),0.).rgb;}`

// Mapa de sombras cercano de Three (la forma de leer su cota la pone `pase`) y, fuera
// de él, el lejano de sombraLejana.js.
const solGLSL=`
 #include <packing>
 uniform sampler2D mapaSol;
 uniform mat4 vistaASol,vistaAMundo;
 uniform float haySol;
 uniform vec3 solVista;
 ${solLejanoGLSL}
 // x: al sol, y: confianza (0 fuera de los mapas). q en el mapa cercano,
 // m en el mundo.
 vec2 alSol(vec3 q,vec3 m){
  vec2 b=abs(q.xy-.5);
  float dentro=haySol*(1.-smoothstep(.43,.49,max(b.x,b.y)));
  vec2 r=vec2(0.);
  if(dentro>0.)r=vec2(step(q.z,unpackRGBAToDepth(textureLod(mapaSol,q.xy,0.))),dentro);
  if(dentro<1.&&ajusteLejano.x>.5)r=vec2(mix(solLejano(m),r.x,dentro),1.);
  return r;
 }`

// Oclusión por sectores visibles (Therrien y otros, 2023): cada muestra tapa
// un tramo del arco con grosor finito, así un cable o una rama no oscurecen
// lo que tienen detrás. Los sectores se reparten por coseno. Lo que se tapa
// devuelve el color de lo que tapa: rebote de un salto, sin otra pasada.
const oclusionGLSL=`
 uniform sampler2D frameTex,depthTex;
 uniform vec2 stepUV,frustum,distances,muestra;
 uniform vec3 arriba,luzCielo,luzSuelo,luzSol;
 uniform int paso;
 uniform ivec2 limite,ultimo;
 uniform float fase,fuerza,rebote,radio;
 ${solGLSL}
 const vec3 luma=vec3(.2126,.7152,.0722);
 vec3 ojo(ivec2 p,float z){return vec3(((vec2(p)+.5)*stepUV*2.-1.+muestra)*frustum,1.)*z;}
 vec3 fino(ivec2 p){
  p=clamp(p,ivec2(0),limite);
  float d=texelFetch(depthTex,p,0).r;
  return ojo(p,distances.x*distances.y/(distances.y-d*(distances.y-distances.x)));
 }
 // Una farola o un destello no alumbran el suelo como si fueran un muro claro.
 vec3 rebotable(vec3 c){return c*min(1.,.75/max(.75,dot(c,luma)));}
 float cuenta(uint v){
  v-=(v>>1u)&0x55555555u;
  v=(v&0x33333333u)+((v>>2u)&0x33333333u);
  return float((((v+(v>>4u))&0x0F0F0F0Fu)*0x01010101u)>>24u);
 }
 void main(){
  ivec2 yo=ivec2(gl_FragCoord.xy),c0=min(yo*paso+paso/2,limite);
  vec3 p=fino(c0);
  float cerca=1.-smoothstep(170.,340.,p.z);
  if(cerca<=0.){gl_FragColor=vec4(1.,1.,1.,p.z);return;}
  // Normal con el vecino más parecido de cada eje, a resolución completa.
  vec3 hu=fino(c0+ivec2(1,0))-p,hd=p-fino(c0-ivec2(1,0)),vu=fino(c0+ivec2(0,1))-p,vd=p-fino(c0-ivec2(0,1));
  vec3 n=cross(abs(vu.z)<abs(vd.z)?vu:vd,abs(hu.z)<abs(hd.z)?hu:hd);
  n*=inversesqrt(max(1.e-26,dot(n,n)));
  if(dot(n,p)>0.)n=-n;
  vec3 V=-normalize(p);
  vec3 base=p+(n+V)*(.0012*p.z+.007);
  // Radio en texeles reducidos. De cerca se limita para no saltar la caché.
  float px=1./(2.*frustum.y*stepUV.y*float(paso)*p.z);
  // A pocos metros el radio completo rodea a una persona con un cerco de dos pasos.
  float alcance=clamp(radio*mix(.3,1.,smoothstep(4.,20.,p.z))*px,3.,float(ultimo.y)*.17);
  float grosor=.55+.012*p.z;
  // Nueve fases ordenadas: la limpieza de 3×3 las promedia completas.
  ivec2 m=yo%3;
  float orden=float((m.x*4+m.y*7)%9),otro=float((m.x*2+m.y*3+1)%9);
  float giro=(orden/9.+fase)*PI/float(CORTES),corre=fract(otro/9.+fase*7.31+.05);
  float visto=0.,pesos=0.;
  vec3 color=vec3(0.);
  for(int i=0;i<CORTES;i++){
   float phi=giro+float(i)*PI/float(CORTES);
   vec2 dir=vec2(cos(phi),sin(phi));
   vec3 lado=vec3(dir,0.);
   lado=normalize(lado-V*dot(lado,V));
   vec3 eje=cross(lado,V);
   vec3 plano=n-eje*dot(n,eje);
   float largo=length(plano)+1.e-5;
   float cn=dot(plano,V)/largo,sn=dot(plano,lado)/largo;
   uint tapado=0u;
   vec3 trae=vec3(0.);
   for(int s=0;s<2;s++){
    float signo=s==0?1.:-1.;
    for(int j=0;j<PASOS;j++){
     float t=(float(j)+corre)/float(PASOS);
     ivec2 q=yo+ivec2(floor(.5+dir*signo*(1.+alcance*t*t)));
     if(any(lessThan(q,ivec2(0)))||any(greaterThan(q,ultimo)))break;
     ivec2 donde=min(q*paso+paso/2,limite);
     vec3 v=fino(donde)-base,atras=v-V*grosor;
     vec2 co=vec2(dot(v,V)*inversesqrt(dot(v,v)+1.e-9),dot(atras,V)*inversesqrt(dot(atras,atras)+1.e-9));
     vec2 si=signo*sqrt(max(vec2(0.),1.-co*co));
     vec2 a=si*cn-co*sn,b=co*cn+si*sn;
     a=.5+.5*vec2(b.x<0.?signo:a.x,b.y<0.?signo:a.y);
     float desde=min(a.x,a.y),hasta=max(a.x,a.y);
     uint ancho=uint((hasta-desde)*32.+.5);
     if(ancho==0u)continue;
     uint sectores=(ancho>=32u?0xFFFFFFFFu:((1u<<ancho)-1u))<<uint(min(31.,desde*32.));
     uint nuevos=sectores&~tapado;
     tapado|=sectores;
     if(nuevos!=0u)trae+=rebotable(texelFetch(frameTex,donde,0).rgb)*cuenta(nuevos);
    }
   }
   visto+=largo*(1.-cuenta(tapado)/32.);
   color+=trae*(largo/32.);
   pesos+=largo;
  }
  float ao=pow(clamp(visto/pesos,0.,1.),fuerza);
  // Pierde luz la parte que llega del cielo: en sombra la oclusión se nota
  // entera y al sol queda un cuarto, lo justo para asentar un contacto.
  vec3 ambiente=mix(luzSuelo,luzCielo,.5+.5*dot(n,arriba));
  float directo=max(0.,dot(n,solVista));
  if(directo>0.){
   vec4 w=vec4(p.xy+n.xy*.06,-(p.z+n.z*.06),1.);
   vec2 s=alSol((vistaASol*w).xyz-vec3(0.,0.,.0006),(vistaAMundo*w).xyz);
   // Fuera de los mapas decide el brillo del propio píxel.
   directo*=s.y<1.?mix(smoothstep(.22,.75,dot(texelFetch(frameTex,c0,0).rgb,luma)),s.x,s.y):s.x;
  }
  float amb=dot(ambiente,luma);
  float parte=amb/(amb+dot(luzSol,luma)*directo);
  parte=mix(.22,1.,parte);
  vec3 f=vec3(ao)+rebote*PI*(color/pesos)/ambiente;
  gl_FragColor=vec4(mix(vec3(1.),min(f,vec3(2.)),parte*cerca),p.z);
 }`

const limpiarGLSL=`
 ${propioGLSL}
 uniform sampler2D cruda,previa;
 uniform vec4 utilPrevia;
 uniform vec2 stepUV,frustum;
 uniform mat4 anterior;
 uniform float valido,memoria;
 uniform int paso;
 uniform ivec2 ultimo;
 void main(){
  ivec2 yo=ivec2(gl_FragCoord.xy);
  vec4 c=texelFetch(cruda,yo,0);
  vec3 suma=vec3(0.),lo=c.rgb,hi=c.rgb;
  float pesos=0.;
  vec3 cuadrado=vec3(0.);
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
   vec4 q=texelFetch(cruda,clamp(yo+ivec2(i,j),ivec2(0),ultimo),0);
   float w=max(0.,1.-abs(q.a-c.a)*(14./c.a))+.0001;
   suma+=q.rgb*w;cuadrado+=q.rgb*q.rgb*w;pesos+=w;
   if(w>.3){lo=min(lo,q.rgb);hi=max(hi,q.rgb);}
  }
  suma/=pesos;
  // Lo que se aparta de la media de los vecinos es de otro momento: el suelo
  // que un carro o una persona acaba de dejar no conserva su mancha.
  vec3 margen=.9*sqrt(max(vec3(0.),cuadrado/pesos-suma*suma))+.02;
  lo=max(lo,suma-margen);hi=min(hi,suma+margen);
  if(valido>.5){
   vec2 st=(vec2(yo*paso+paso/2)+.5)*stepUV;
   vec4 v=vec4(vec3((st*2.-1.)*frustum,-1.)*c.a,1.),q=anterior*v;
   // Alrededor del carro o la figura del jugador la oclusión viaja con ellos:
   // allí el histórico es fiable y promedia el ruido en vez de recortarlo.
   float viaja=0.;
   if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))&&all(lessThan(abs((cajaPropio*v).xyz),haloPropio))){q=anteriorHalo*v;viaja=1.;}
   vec2 uv=.5+.5*q.xy/q.w;
   if(q.w>0.&&all(lessThan(abs(uv-.5),vec2(.5)))){
    // Centro del texel reducido, no de la vista completa.
    vec2 r=(uv/stepUV-float(paso/2)-.5)/float(paso)+.5;
    vec4 h=textureLod(previa,clamp(r*utilPrevia.xy,.5*utilPrevia.xy,utilPrevia.zw),0.);
    float igual=1.-smoothstep(.02,.07,abs(h.a-q.w)/q.w);
    suma=mix(suma,clamp(h.rgb,lo-.1*viaja,hi+.1*viaja),mix(memoria,.9,viaja)*igual);
   }
  }
  gl_FragColor=vec4(suma,c.a);
 }`

// Primer descenso: trece lecturas en cinco grupos pesados por su propio
// brillo (Karis), para que un destello de un píxel no lata en la pirámide.
// Alfa baja con el logaritmo de la luminancia sin umbral, para el iris.
const destellosGLSL=haces=>`
 layout(location=0) out highp vec4 nivel;
 layout(location=1) out highp vec4 haz;
 uniform sampler2D origen,depthTex;
 uniform vec4 util;
 uniform vec2 distances;
 uniform int paso;
 uniform ivec2 limite;
 vec4 leer(vec2 p){return min(textureLod(origen,min(p*util.xy,util.zw),0.),vec4(24.));}
 ${haces}
 uniform vec2 umbral;
 float peso(vec3 c){return 1./(1.+max(c.r,max(c.g,c.b)));}
 vec3 filtrar(vec3 c){
  float l=max(c.r,max(c.g,c.b));
  float s=clamp(l-umbral.x+umbral.y,0.,2.*umbral.y);
  return c*(max(s*s/(4.*umbral.y+1.e-4),l-umbral.x)/max(l,1.e-4));
 }
 void main(){
  vec2 p=gl_FragCoord.xy*2.;
  vec3 a=leer(p+vec2(-2.,2.)).rgb,b=leer(p+vec2(0.,2.)).rgb,c=leer(p+vec2(2.,2.)).rgb;
  vec3 d=leer(p+vec2(-2.,0.)).rgb,e=leer(p).rgb,f=leer(p+vec2(2.,0.)).rgb;
  vec3 g=leer(p+vec2(-2.,-2.)).rgb,h=leer(p+vec2(0.,-2.)).rgb,i=leer(p+vec2(2.,-2.)).rgb;
  vec3 j=leer(p+vec2(-1.,1.)).rgb,k=leer(p+vec2(1.,1.)).rgb,l=leer(p+vec2(-1.,-1.)).rgb,m=leer(p+vec2(1.,-1.)).rgb;
  vec3 A=(j+k+l+m)*.25,B=(a+b+d+e)*.25,C=(b+c+e+f)*.25,D=(d+e+g+h)*.25,E=(e+f+h+i)*.25;
  float pa=.5*peso(A),pb=.125*peso(B),pc=.125*peso(C),pd=.125*peso(D),pe=.125*peso(E);
  nivel=vec4(filtrar((A*pa+B*pb+C*pc+D*pd+E*pe)/(pa+pb+pc+pd+pe)),
   log2(clamp(dot(A,vec3(.2126,.7152,.0722)),.01,4.)));
  float z=texelFetch(depthTex,min(ivec2(p)*paso,limite),0).r;
  z=distances.x*distances.y/(distances.y-z*(distances.y-distances.x));
  // El cielo ya trae su propia luz dispersa.
  haz=vec4(haces(z)*(z>9000.?.3:1.),1.);
 }`
// Un cuarto por eje: dieciséis lecturas bilineales cubren ocho texeles.
const bajarGLSL=`
 ${lector}
 void main(){
  vec2 p=gl_FragCoord.xy*4.;
  vec4 s=vec4(0.);
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){
   vec2 o=vec2(i,j)*2.-3.;
   s+=leer(p+o)*exp(-.09*dot(o,o));
  }
  gl_FragColor=s/7.3853;
 }`
// Los tres niveles en una sola pasada. Cada uno se amplía con una B-spline
// cúbica de cuatro lecturas, que no deja ver sus texeles; los haces se
// promedian completos sobre su trama de 4×4.
const sumarGLSL=`
 uniform sampler2D n0,n1,n2,rayos;
 uniform vec4 u0,u1,u2;
 uniform vec3 pesos;
 uniform float hayRayos;
 vec3 leer(sampler2D t,vec4 u,vec2 p){return textureLod(t,min(p*u.xy,u.zw),0.).rgb;}
 vec3 suave(sampler2D t,vec4 u,vec2 p){
  p-=.5;
  vec2 b=floor(p),f=p-b,g=1.-f;
  vec2 w0=g*g*g/6.,w1=2./3.-.5*f*f*(2.-f),w3=f*f*f/6.,w2=1.-w0-w1-w3;
  vec2 a=w0+w1,c=w2+w3,x=b-.5+w1/a,y=b+1.5+w3/c;
  return (leer(t,u,x)*a.x+leer(t,u,vec2(y.x,x.y))*c.x)*a.y+(leer(t,u,vec2(x.x,y.y))*a.x+leer(t,u,y)*c.x)*c.y;
 }
 void main(){
  vec2 p=gl_FragCoord.xy;
  vec3 c=leer(n0,u0,p)*pesos.x+suave(n1,u1,p*.25)*pesos.y+suave(n2,u2,p*.0625)*pesos.z;
  if(hayRayos>.5)c+=.25*(leer(rayos,u0,p+1.5)+leer(rayos,u0,p+vec2(-.5,1.5))+leer(rayos,u0,p+vec2(1.5,-.5))+leer(rayos,u0,p-.5));
  gl_FragColor=vec4(c,1.);
 }`

// Marcha corta contra los mapas de sombra. Sólo suma la luz dispersada en
// los tramos al sol; la bruma general la pone la perspectiva aérea.
const hacesGLSL=`
 uniform vec2 pasoVista,frustum;
 uniform vec3 colorRayo;
 uniform float densidad,alcanceRayo;
 ${solGLSL}
 vec3 haces(float z){
  if(colorRayo.g<=0.)return vec3(0.);
  vec2 st=gl_FragCoord.xy*pasoVista;
  vec3 r=vec3((st*2.-1.)*frustum,1.);
  float largo=length(r),fin=min(z*largo,alcanceRayo);
  vec3 d=r/largo;
  // Henyey-Greenstein g=.62 más un fondo bajo a los lados.
  float mu=dot(d,solVista),faseSol=.0493/pow(1.3844-1.24*mu,1.5)+.004;
  vec4 e=vec4(d.xy,-d.z,0.);
  vec3 a=vistaASol[3].xyz,b=(vistaASol*e).xyz,A=vistaAMundo[3].xyz,B=(vistaAMundo*e).xyz;
  ivec2 k=ivec2(gl_FragCoord.xy)&3;
  int c=k.x^k.y;
  float trama=(float((c&1)*8+(k.y&1)*4+(c&2)+(k.y>>1))+.5)/16.;
  float suma=0.;
  for(int i=0;i<HACES;i++){
   // Tramos crecientes: el detalle cercano manda en la pantalla.
   float u=(float(i)+trama)/float(HACES),s=fin*u*(.35+.65*u);
   vec2 x=alSol(a+b*s,A+B*s);
   suma+=x.x*x.y*(.35+1.3*u);
  }
  // La perspectiva aérea ya cuenta un aire todo al sol. Aquí se resta buena
  // parte de ese fondo: queda el contraste entre el haz y la sombra, no bruma.
  suma=max(0.,suma/float(HACES)-mix(.62,.52,smoothstep(.75,.98,mu)));
  return colorRayo*(faseSol*(1.-exp(-densidad*suma*fin)));
 }`

// Iris: media logarítmica del último nivel, con más peso al centro y a la
// mitad inferior. Guarda la compensación en pasos (EV) en un texel. En verde,
// cuánto disco solar se ve: doce muestras del cuadro reducido alrededor suyo.
const irisGLSL=`
 uniform sampler2D origen,previa;
 uniform vec4 util;
 uniform vec2 ritmo,limites;
 uniform float referencia,ganancia,ritmoSol;
 uniform sampler2D frameTex,depthTex;
 uniform vec4 marcoUV;
 uniform float fondoZ;
 uniform vec3 solEn;
 uniform vec2 frustum;
 void main(){
  float suma=0.,pesos=0.;
  for(int j=0;j<6;j++)for(int i=0;i<9;i++){
   vec2 q=vec2((float(i)+.5)/9.,(float(j)+.5)/6.);
   vec2 d=(q-vec2(.5,.42))*vec2(1.7,1.9);
   float w=exp(-dot(d,d))*mix(1.,.22,smoothstep(.5,.72,q.y));
   suma+=w*textureLod(origen,q*util.zw,0.).a;pesos+=w;
  }
  float meta=clamp((referencia-suma/pesos)*ganancia,limites.x,limites.y);
  float antes=texelFetch(previa,ivec2(0),0).r;
  // Abre despacio y cierra más rápido, como el ojo. Un cambio menor de un
  // vigésimo de paso (un carro que cruza) no mueve nada.
  float falta=meta-antes;
  falta=sign(falta)*max(0.,abs(falta)-.05*(1.-step(1.,ritmo.x)));
  float sol=0.;
  vec2 borde=(1.-smoothstep(vec2(.42),vec2(.5),abs(solEn.xy-.5)))*solEn.z;
  if(borde.x*borde.y>0.)for(int i=0;i<12;i++){
   float a=float(i)*2.4,r=.0028*sqrt(float(i)+.3);
   vec2 q=min((solEn.xy+r*vec2(cos(a)*frustum.y/frustum.x,sin(a)))*marcoUV.xy,marcoUV.zw);
   // El plano lejano: allí la profundidad es prácticamente 1.
   sol+=min(1.,dot(textureLod(frameTex,q,0.).rgb,vec3(.04)))*step(abs(textureLod(depthTex,q,0.).r-fondoZ),.00001);
  }
  float solAntes=texelFetch(previa,ivec2(0),0).g;
  gl_FragColor=vec4(antes+falta*(falta>0.?ritmo.x:ritmo.y),mix(solAntes,sol*borde.x*borde.y/12.,ritmoSol),suma/pesos,1.);
 }`

export function posproceso(renderer,u,{camera,sun,hemi,dibujar,propio}){
 const flotante={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}
 const nearest={minFilter:T.NearestFilter,magFilter:T.NearestFilter},lineal={minFilter:T.LinearFilter,magFilter:T.LinearFilter}
 const opciones={ao:1,brillo:1,rayos:.5,iris:1,velo:1}
 const comun={
  paso:{value:2},limite:{value:new T.Vector2()},ultimo:{value:new T.Vector2()},
  mapaSol:{value:null},vistaASol:{value:new T.Matrix4()},vistaAMundo:{value:camera.matrixWorld},haySol:{value:0},
  solVista:u.solVista,frustum:u.frustum,mapaLejano:uniformsLejana.mapaLejano,matrizLejana:uniformsLejana.matrizLejana,ajusteLejano:uniformsLejana.ajusteLejano
 }
 const delSol='textureLod(mapaSol,q.xy,0.)'
 const pase=(codigo,uniforms,mas={})=>new T.ShaderMaterial({vertexShader:vertice,fragmentShader:codigo.replace(`unpackRGBAToDepth(${delSol})`,cota(delSol)),uniforms,depthTest:false,depthWrite:false,...mas})
 const v4=()=>({value:new T.Vector4()})
 const ocluir=pase('#include <common>\n'+oclusionGLSL,{...comun,frameTex:u.frameTex,depthTex:u.depthTex,stepUV:u.stepUV,distances:u.distances,muestra:u.muestra,
  arriba:{value:new T.Vector3()},luzCielo:{value:new T.Color()},luzSuelo:{value:new T.Color()},luzSol:{value:new T.Color()},
  fase:{value:0},fuerza:{value:2.28},rebote:{value:.36},radio:{value:3.6}},{defines:{CORTES:1,PASOS:5}})
 const limpiar=pase(limpiarGLSL,{...propio?.uniforms,cruda:{value:null},previa:{value:null},utilPrevia:v4(),stepUV:u.stepUV,frustum:u.frustum,anterior:null,
  valido:{value:0},memoria:{value:.8},paso:comun.paso,ultimo:comun.ultimo})
 const destellos=pase(destellosGLSL(hacesGLSL),{...comun,origen:u.frameTex,depthTex:u.depthTex,distances:u.distances,util:v4(),umbral:{value:new T.Vector2(1.05,.45)},
  pasoVista:{value:new T.Vector2()},colorRayo:{value:new T.Color()},densidad:{value:.0008},alcanceRayo:{value:220}},{glslVersion:T.GLSL3,defines:{HACES:8}})
 const bajadas=[0,1].map(()=>pase(bajarGLSL,{origen:{value:null},util:v4()}))
 const sumar=pase(sumarGLSL,{n0:{value:null},n1:{value:null},n2:{value:null},u0:v4(),u1:v4(),u2:v4(),
  pesos:{value:new T.Vector3()},rayos:{value:null},hayRayos:{value:1}})
 const medir=pase(irisGLSL,{origen:{value:null},previa:{value:null},util:v4(),ritmo:{value:new T.Vector2(1,1)},limites:{value:new T.Vector2(-.45,.45)},
  referencia:{value:-3.85},ganancia:{value:.36},ritmoSol:{value:1},
  frameTex:u.frameTex,depthTex:u.depthTex,fondoZ:u.fondoZ,marcoUV:u.marcoUV,solEn:{value:new T.Vector3()},frustum:u.frustum})
 // Uniforms que lee la composición de film.js.
 const uniforms={oclusionTex:{value:null},lucesTex:{value:null},utilLuces:v4(),utilOclusion:v4(),paso:comun.paso,ultimo:comun.ultimo,
  hayAo:{value:1},irisTex:{value:null},hayIris:{value:1},hayLuces:{value:1},solEn:{value:new T.Vector2()},colorVelo:{value:new T.Color()},
  // 1: las luces son del cuadro anterior y se leen siguiendo sólo el giro.
  edad:{value:0}}
 // Proyección de la última oclusión, para reproyectar su historial.
 const vpOclusion=new T.Matrix4(),haciaOclusion={value:new T.Matrix4()}
 limpiar.uniforms.anterior=haciaOclusion
 let base=null,ojos=null,cuadro=0,vueltas=0,conOclusion=false,conLuces=false,antes=0,corte=true
 const destino=(w,h,filtro,nombre,count=1)=>{const rt=new T.WebGLRenderTarget(w,h,{...flotante,...filtro,count});rt.texture.name=nombre;return rt}
 function soltar(){
  base?.todos.forEach(rt=>rt.dispose())
  ojos?.forEach(rt=>rt.dispose())
  base=ojos=null;conOclusion=conLuces=false;corte=true
 }
 let reducida=1
 function reservar(W,H){
  // Con la vista reducida, contar los píxeles por los de la pantalla: si no, la
  // oclusión se calculaba en más puntos que a resolución completa.
  const n=W*H/reducida,paso=n>5e6?4:n>2.6e6?3:2
  if(base&&base.W===W&&base.H===H&&base.paso===paso)return
  base?.todos.forEach(rt=>rt.dispose())
  conOclusion=conLuces=false
  const a=Math.ceil(W/paso),b=Math.ceil(H/paso),mitad=x=>Math.max(1,Math.ceil(x/2)),cuarto=x=>Math.max(1,Math.ceil(x/4))
  const x=mitad(a),y=mitad(b)
  base={W,H,paso,cruda:destino(a,b,nearest,'Oclusión'),
   a:destino(a,b,lineal,'Oclusión limpia'),b:destino(a,b,lineal,'Oclusión limpia'),
   n0:destino(x,y,lineal,'Destellos y haces',2),n1:destino(cuarto(x),cuarto(y),lineal,'Resplandor'),
   n2:destino(cuarto(cuarto(x)),cuarto(cuarto(y)),lineal,'Resplandor'),luces:destino(x,y,lineal,'Luces sumadas')}
  // Sin alfa que guardar, 11 y 10 bits flotantes: la mitad de memoria.
  for(const t of [base.n0.textures[1],base.luces.texture]){t.format=T.RGBFormat;t.internalFormat='R11F_G11F_B10F'}
  base.todos=['cruda','a','b','n0','n1','n2','luces'].map(k=>base[k])
  if(!ojos){ojos=[destino(1,1,nearest,'Iris'),destino(1,1,nearest,'Iris')];corte=true}
 }
 function zona(rt,w,h){
  rt.viewport.set(0,0,w,h);rt.scissor.set(0,0,w,h);rt.scissorTest=rt.width!==w||rt.height!==h
  rt.util=(rt.util||new T.Vector4()).set(1/rt.width,1/rt.height,(w-.5)/rt.width,(h-.5)/rt.height)
  rt.w=w;rt.h=h
 }
 // El primer cuadro recorre todos los programas, también los apagados, para
 // que ninguno se enlace a mitad de juego.
 function preparar(hdr,w,h,valido,ms,escala=1){
  reducida=escala
  reservar(hdr.width,hdr.height)
  const {paso,cruda,n0,n1,n2,luces}=base,todo=!cuadro++
  const a=Math.ceil(w/paso),b=Math.ceil(h/paso),x=Math.ceil(a/2),y=Math.ceil(b/2)
  for(const rt of [cruda,base.a,base.b])zona(rt,a,b)
  zona(n0,x,y);zona(luces,x,y)
  zona(n1,Math.ceil(x/4),Math.ceil(y/4));zona(n2,Math.ceil(n1.w/4),Math.ceil(n1.h/4))
  comun.paso.value=paso
  comun.limite.value.set(w-1,h-1);comun.ultimo.value.set(a-1,b-1)
  comun.mapaSol.value=sun.shadow.map?.texture??null;comun.haySol.value=comun.mapaSol.value?(sun.shadow.intensity??1):0
  const quiereAo=opciones.ao*efectosVista.ao.value>0||todo,quiereLuces=opciones.brillo>0||opciones.rayos>0||opciones.iris>0||opciones.velo>0||todo
  // Sin un cuadro anterior que reproyectar se calcula todo.
  const tocaAo=quiereAo
  const tocaLuces=quiereLuces&&(cuadro&1||!valido||!conLuces||!quiereAo)
  if(tocaAo||tocaLuces)comun.vistaASol.value.multiplyMatrices(sun.shadow.matrix,camera.matrixWorld)
  if(tocaAo){
   const o=ocluir.uniforms,l=limpiar.uniforms
   o.arriba.value.set(0,1,0).transformDirection(camera.matrixWorldInverse);o.arriba.value.z*=-1
   o.luzCielo.value.copy(hemi.color).multiplyScalar(hemi.intensity)
   o.luzSuelo.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity)
   o.luzSol.value.copy(sun.color).multiplyScalar(sun.intensity)
   o.fase.value=++vueltas*.61803399%1
   dibujar(ocluir,cruda)
   haciaOclusion.value.multiplyMatrices(vpOclusion,camera.matrixWorld)
   vpOclusion.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   l.cruda.value=cruda.texture;l.previa.value=base.a.texture;l.utilPrevia.value.copy(base.a.util)
   l.valido.value=valido&&conOclusion?1:0
   dibujar(limpiar,base.b)
   const t=base.a;base.a=base.b;base.b=t
   uniforms.oclusionTex.value=base.a.texture
   uniforms.utilOclusion.value.copy(base.a.util)
  }
  conOclusion=quiereAo
  const sv=u.solVista.value,f=u.frustum.value
  // El sol de costado puede tener z=0. Anular el velo no elimina un NaN.
  if(sv.z>.05)uniforms.solEn.value.set(.5+.5*sv.x/(sv.z*f.x),.5+.5*sv.y/(sv.z*f.y))
  else uniforms.solEn.value.set(-1,-1)
  if(tocaLuces){
   const d=destellos.uniforms
   d.util.value.set(paso/hdr.width,paso/hdr.height,u.marcoUV.value.z,u.marcoUV.value.w);d.pasoVista.value.set(2*paso/w,2*paso/h)
   d.colorRayo.value.copy(sun.color).multiplyScalar(sun.intensity*opciones.rayos*uniformesAire.solEnAire.value)
   dibujar(destellos,n0)
   const bajar=(m,de,a)=>{m.uniforms.origen.value=de.texture;m.uniforms.util.value.copy(de.util);dibujar(m,a)}
   bajar(bajadas[0],n0,n1)
   // El nivel más ancho y el iris van en una de cada dos: entre dos medidas no
   // cambia nada visible.
   let recien=0
   if(corte||cuadro&2){
    bajar(bajadas[1],n1,n2)
    const m=medir.uniforms,dt=Math.min(1e3,Math.max(0,ms-antes))/1e3,ritmo=t=>corte?1:Math.min(.99,1-Math.exp(-dt/t))
    antes=ms
    m.origen.value=n2.texture;m.util.value.copy(n2.util);m.previa.value=ojos[0].texture
    m.ritmo.value.set(ritmo(.52),ritmo(.22));m.ritmoSol.value=ritmo(.07)
    m.solEn.value.set(uniforms.solEn.value.x,uniforms.solEn.value.y,sv.z>.05?1:0)
    dibujar(medir,ojos[1])
    ojos.reverse()
    // La composición lee el valor anterior y no espera a esta pasada.
    recien=corte?0:1
    corte=false
   }
   uniforms.irisTex.value=ojos[recien].texture
   const s=sumar.uniforms
   s.n0.value=n0.textures[0];s.rayos.value=n0.textures[1];s.n1.value=n1.texture;s.n2.value=n2.texture
   s.u0.value.copy(n0.util);s.u1.value.copy(n1.util);s.u2.value.copy(n2.util)
   s.pesos.value.set(.035,.045,.05).multiplyScalar(opciones.brillo)
   s.hayRayos.value=opciones.rayos>0?1:0
   dibujar(sumar,luces)
   uniforms.lucesTex.value=luces.texture
   uniforms.utilLuces.value.set(w/(2*paso*luces.width),h/(2*paso*luces.height),luces.util.z,luces.util.w)
  }
  conLuces=quiereLuces
  uniforms.edad.value=tocaLuces?0:1
  uniforms.colorVelo.value.copy(sun.color).multiplyScalar(sv.z>.05?sun.intensity*opciones.velo:0)
  uniforms.hayAo.value=opciones.ao
  uniforms.hayIris.value=opciones.iris
  uniforms.hayLuces.value=opciones.brillo>0||opciones.rayos>0?1:0
 }
 return {preparar,soltar,dibujar,uniforms,opciones,cortar(){corte=true},pases:{ocluir,limpiar,destellos,bajadas,sumar,medir},
  get base(){return base},get ojos(){return ojos}}
}
