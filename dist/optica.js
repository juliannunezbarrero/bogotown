import {topeEspejos} from './nivelGrafico.js'
import {luzReflejo,sereno} from './luzDelDia.js'
import {lejana} from './sombraLejana.js'
// El color y la distancia pertenecen al mismo cuadro, tanto en el espejo
// de fachada como en las seis caras de la sonda situada en el ojo real.
// propio: el material traza siempre a resolución completa (vehículos:
// curvos, cercanos y en movimiento; ver cars.js). 'postes': también, pero de
// lejos y en marcha usan el reflejo sereno, como las fachadas.
// Cuántas fachadas pueden tener espejo exacto a la vez.
export const ESPEJOS=topeEspejos
// Datos de los espejos que comparten todos los vidrios.
export function datosEspejos(T){
 const n=ESPEJOS,serie=f=>Array.from({length:n},f)
 return {imagen:{value:null},plano:{value:serie(()=>new T.Vector4(0,0,1,1e6))},vista:{value:serie(()=>new T.Matrix4())},
  peso:{value:serie(()=>0)},escala:{value:serie(()=>new T.Vector2(1,1))},corrido:{value:serie(()=>new T.Vector3())}}
}
export function conectar(shader,sonda,propio=false){
 const e=sonda.espejos||{imagen:{value:null},plano:{value:[]},vista:{value:[]},peso:{value:Array(ESPEJOS).fill(0)},escala:{value:[]}}
 Object.assign(shader.uniforms,{
  calleViva:sonda,
  solEscena:sonda.sol||{value:[0,1,0]},
  cieloCalle:sonda.cielo||sonda,
  mallaCalle:sonda.triangulos||{value:null},
  trazado:sonda.trazado||{value:[0,0,0,0]},
  cristales:e.imagen,
  planoEspejo:e.plano,
  vistaEspejo:e.vista,
  aporteEspejo:e.peso,
  escalaEspejo:e.escala,
  corridoEspejo:e.corrido||{value:Array.from({length:ESPEJOS},()=>[0,0,0])},
  cotaCalle:sonda.suelo,
  ojoCalle:sonda.ojo||{value:[0,0,0,-1]},
  serenoRef:sereno,
  vivoSiempre:{value:propio===true?1:0}
 },luzReflejo)
 // Pasada reducida del trazado (trazoReducido.js). Sin ella, modo 0: cada
 // fragmento traza como siempre. En la pasada previa el material entrega el
 // impacto en lugar de su color.
 const rt=(propio?sonda.rt?.propio:sonda.rt)||{modo:{value:0},imagen:{value:null},marco:{value:[1,1,1,1]}}
 const historia=sonda.rt?.historia||{vista:{value:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},peso:{value:0}}
 Object.assign(shader.uniforms,{modoRT:rt.modo,reflejoRT:rt.imagen,marcoRT:rt.marco,vistaRT:historia.vista,memoriaRT:historia.peso})
 shader.fragmentShader=shader.fragmentShader.replace(/\}\s*$/,'\n if(modoRT>.5&&(modoRT<1.5||modoRT>2.5))gl_FragColor=salidaRT;\n}\n'+solImpactoGLSL(lejana.instalada))
}
// El impacto de un rayo lee la sombra lejana, que ya está enlazada en todos los
// materiales iluminados: no cuesta otro muestreador. Va al final del programa
// porque su declaración llega con los fragmentos de three.
const solImpactoGLSL=lejos=>`float solImpacto(vec3 p){
 ${lejos?'return ajusteLejano.x<.5?.86:mix(.04,1.,solLejano(p));':'return .86;'}
}
`
export const vidrioGLSL=`#define ESPEJOS ${ESPEJOS}
uniform samplerCube calleViva;
// Un espejo por capa. Con una textura por espejo no cabían más de tres: el
// navegador da 16 por material.
uniform highp sampler2DArray cristales;
uniform vec2 escalaEspejo[ESPEJOS];
// Cuánto se movió el ojo reflejado desde que se pintó cada espejo.
uniform vec3 corridoEspejo[ESPEJOS];
uniform vec4 planoEspejo[ESPEJOS];
uniform mat4 vistaEspejo[ESPEJOS];
uniform float aporteEspejo[ESPEJOS],cotaCalle;
// Un texel por vértice de la malla de la calle. Los dos primeros
// texeles de cada nodo contienen su caja, su salto y su número de caras.
uniform highp sampler2D mallaCalle;
uniform samplerCube cieloCalle;
uniform vec4 trazado;
uniform vec3 solEscena;
uniform vec3 solRef,cieloRef,sueloRef;
uniform float topeRef;
// Desde dónde se capturó el cubo (puede ser del cuadro anterior) y, en w, la
// marcha: 0 a pie, 1 desde unos 40 km/h. Negativo: el cubo es de este ojo.
uniform vec4 ojoCalle;
uniform vec4 serenoRef;
uniform float vivoSiempre;
float solImpacto(vec3 p);
vec3 ojoCubo(){return ojoCalle.w<0.?cameraPosition:ojoCalle.xyz;}
// 0: trazar aquí. 1: pasada reducida, el material escribe salidaRT.
// 2: leer el impacto de la pasada reducida. 3: pasada reducida para un
// material que traza por su cuenta: no traza y no deja dato.
// En la imagen: rgb, luz del impacto; a, distancia más dos (0 sin dato,
// 1 recorrido incompleto, 2 sin impacto, más de 2 impacto a a-2 metros).
uniform float modoRT;
uniform sampler2D reflejoRT;
uniform vec4 marcoRT;
// Pasada reducida anterior: su cámara y cuánto pesa.
uniform mat4 vistaRT;
uniform float memoriaRT;
vec4 salidaRT=vec4(0.);
// Lectura ligera, en línea recta y sin bucles: una versión con bucle y
// prueba de profundidad por vecino costaba casi lo mismo que trazar (presión
// de registros en un programa ya grande). Los texeles con dato del bloque 2×2
// se reparten con pesos bilineales entre los que tocaron algo y los que
// salieron al cielo. Elegir uno solo hacía saltar el borde de un edificio
// reflejado de texel en texel (cuatro píxeles) al avanzar.
vec4 texelRT(vec2 texel){return texelFetch(reflejoRT,ivec2(clamp(texel,vec2(0.),1./marcoRT.zw-1.)),0);}
void leerRT(out float t,out vec3 luz,out float cobertura){
 vec2 q=gl_FragCoord.xy*marcoRT.xy-.5,b=floor(q),f=q-b;
 vec4 m00=texelRT(b),m10=texelRT(b+vec2(1.,0.)),m01=texelRT(b+vec2(0.,1.)),m11=texelRT(b+1.);
 vec4 a=vec4(m00.a,m10.a,m01.a,m11.a);
 vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y)+1.e-4;
 float datos=dot(w,step(vec4(1.5),a));
 w*=step(vec4(2.015),a);
 float total=dot(w,vec4(1.));
 luz=vec3(0.);cobertura=0.;t=datos>0.?0.:-1.;
 if(total>0.){
  luz=(m00.rgb*w.x+m10.rgb*w.y+m01.rgb*w.z+m11.rgb*w.w)/total;
  t=dot(a,w)/total-2.;
  cobertura=total/datos;
 }
}
// Los rayos reducidos se acumulan. En un vidrio plano la imagen de un punto fijo
// también es un punto fijo, detrás del vidrio: proyectarlo con la cámara
// anterior da el texel exacto donde estaba, a cualquier velocidad.
vec3 acumularRT(vec3 luz,vec3 mirada,float d,float t){
 if(memoriaRT<=0.)return luz;
 vec4 q=vistaRT*vec4(cameraPosition+mirada*(d+t),1.);
 vec2 s=.5+.5*q.xy/max(q.w,1.e-4);
 if(q.w<=0.||any(greaterThan(abs(s-.5),vec2(.499))))return luz;
 vec4 antes=textureLod(reflejoRT,s*marcoRT.xy,0.);
 if(antes.a<2.015)return luz;
 return mix(luz,antes.rgb,memoriaRT*(1.-smoothstep(.04,.12,abs(antes.a-2.-t)/(4.+t))));
}
// Seguir el rayo desde el cristal hasta la primera pared, techo o suelo
// de una habitación unitaria. Desplegar las caras en el panorama existente.
// En las esquinas las dos proyecciones coinciden. Z atenúa los encuentros.
vec3 salaInterior(vec2 ventana,vec2 rayo,float centro){
 vec2 p=clamp(ventana,0.,1.)-.5;
 vec2 salida=(.5-sign(rayo)*p)/max(abs(rayo),vec2(.0001));
 float t=min(1.,min(salida.x,salida.y));
 vec2 punto=p+t*rayo;
 vec2 uv=punto*vec2(.236,.366)*(2.-t)+vec2(.24+centro*.52,.49);
 float lateral=1.-smoothstep(.0,.12,salida.x-t);
 float suelo=1.-smoothstep(.0,.12,salida.y-t);
 float ganancia=.98-.29*lateral-.38*suelo*(.5-punto.y);
 return vec3(uv,ganancia*(.72+.28*t));
}
vec4 leerCalle(int i){
 return texelFetch(mallaCalle,ivec2(i&1023,i>>10),0);
}
// Devuelve la primera intersección del rayo lanzado desde el vidrio.
// Un valor negativo indica recorrido incompleto, no se acepta un
// resultado parcial porque podría haber una superficie más cercana.
float primerImpacto(vec3 p,vec3 r,vec3 normalVidrio,float limite,out vec3 color,out vec3 normalHit,out float tipo){
 color=vec3(0.);normalHit=vec3(0.);tipo=0.;
 vec3 inv=mix(vec3(-1.),vec3(1.),greaterThanEqual(r,vec3(0.)))/max(abs(r),vec3(1.e-8));
 int k=0,fin=int(trazado.x);
 float mejor=limite;
 for(int paso=0;paso<256;paso++){
  if(k>=fin)break;
  vec4 lo=leerCalle(k),hi=leerCalle(k+1);
  vec3 a=(lo.xyz-p)*inv,b=(hi.xyz-p)*inv;
  vec3 ini=min(a,b),sal=max(a,b);
  float t0=max(max(ini.x,ini.y),max(.023,ini.z));
  float t1=min(min(sal.x,sal.y),min(mejor,sal.z));
  if(t0>t1){k=int(lo.w);continue;}
  k+=2;
  int cantidad=int(hi.w);
  for(int j=0;j<6;j++){
   if(j>=cantidad)break;
   vec4 A=leerCalle(k),B=leerCalle(k+1),C=leerCalle(k+2);
   k+=3;
   vec3 ab=B.xyz-A.xyz,ac=C.xyz-A.xyz;
   vec3 q=cross(r,ac),s=p-A.xyz;
   float det=dot(ab,q);
   if(abs(det)<1.e-7)continue;
   float u=dot(s,q)/det;
   if(u<-.00001||u>1.00001)continue;
   vec3 h=cross(s,ab);
   float v=dot(r,h)/det;
   if(v<-.00001||u+v>1.00001)continue;
   float t=dot(ac,h)/det;
   if(t<=.023||t>=mejor)continue;
   vec3 n=normalize(cross(ab,ac))*sign(det);
   float clase=floor(A.w*.25);
   if(clase==8.&&t*abs(dot(r,normalVidrio))<.50&&abs(dot(n,normalVidrio))>.995)continue;
   mejor=t;normalHit=n;tipo=clase;
   color=vec3(A.w-4.*clase,B.w,C.w);
  }
 }
 if(k<fin)return -1.;
 return mejor<limite?mejor:0.;
}
// Media de red_bricks_04, la textura que entorno.js pone en esas caras. El
// índice de rayos no guarda UV: sin ella el ladrillo salía unas 15 veces más
// claro que en el espejo y que en el cubo.
const vec3 ladrilloMedio=vec3(.126,.050,.019);
// Mismo sombreado que entorno.js, con cada textura reemplazada por su media.
// Cuando la superficie también es visible desde el ojo, la captura aporta el
// detalle, sólo si la profundidad coincide.
vec3 luzImpacto(vec3 punto,float recorrido,vec3 r,vec3 n,vec3 color,float tipo){
 float luz=trazado.z;
 if(tipo==4.)color*=ladrilloMedio;
 float directo=max(0.,dot(n,normalize(solEscena)));
 if(directo>.004)directo*=solImpacto(punto+.9*normalize(solEscena));
 vec3 c=color*(mix(sueloRef,cieloRef,.5+.5*n.y)+directo*solRef);
 // Ventanas del lote urbano: 45,9 % de la fachada.
 if(tipo==7.)c=.594*c+vec3(.042,.059,.072)+luz*vec3(.043,.025,.008);
 if(tipo==8.||tipo==11.){
  vec3 otra=reflect(r,n);
  c=vec3(.025,.042,.062)+.27*c+min(textureLod(cieloCalle,otra,1.15).rgb,vec3(4.))*
    mix(vec3(.61,.78,.91),vec3(.39,.34,.52),luz)*smoothstep(-.01,.32,otra.y)*(.39+.46*pow(1.-clamp(abs(dot(r,n)),0.,1.),2.));
 }
 c=min(c,vec3(topeRef));
 vec3 desdeOjo=punto-ojoCubo();
 float d=length(desdeOjo);
 if(d>=.02){
  // Al mirar la superficie casi de canto desde el ojo, un solo texel
  // del cubo cubre varios metros. No alternar su color con el del impacto.
  float frente=smoothstep(.045,.32,abs(dot(n,desdeOjo))/d);
  vec4 vista=textureLod(calleViva,desdeOjo,0.);
  float error=abs(vista.a-d/(16.+d));
  c=mix(c,min(vista.rgb,vec3(4.)),frente*(1.-smoothstep(.003,.010,error)));
 }
 // El índice llega a 175 m de su centro y se rehace al avanzar. Fundir lo último con
 // el horizonte para que las torres no aparezcan de golpe dentro del vidrio.
 float lejos=smoothstep(140.,190.,recorrido);
 if(lejos>0.)c=mix(c,textureLod(cieloCalle,vec3(r.x,max(r.y,.03),r.z),3.).rgb,lejos);
 return c;
}
// Inversa de la distancia radial codificada en entorno.js. El cielo da cero.
float inversaCalle(float a){return (1.-a)/max(16.*a,.4);}
vec2 uvCalle(vec3 r,mat4 vista){
 vec4 q=vista*vec4(r,0.);
 return q.w>.0001?.5+.5*q.xy/q.w:vec2(-1.);
}
float margenCalle(vec2 st){
 vec2 borde=min(st,1.-st);
 return smoothstep(.002,.037,min(borde.x,borde.y));
}
// Elegir por geometría y cobertura antes de leer ninguna textura.
// datos.xy guarda la proyección, z la separación y w el peso de mezcla.
float candidatoVidrio(vec3 p,vec3 n,vec3 r,vec3 v,vec4 plano,float aporte,mat4 vista,out vec4 datos){
 datos=vec4(0.);
 vec3 N=plano.xyz;
 float salida=dot(r,N);
 if(aporte>.001&&salida>.0001&&dot(v,N)<0.){
  // Un espejo sólo vale en su propia cara. Los vidrios algo adelantados
  // se excluyeron del pase planar hasta 50 cm, los demás podrían verse a sí mismos.
  float paralelo=smoothstep(.996,.9999,abs(dot(n,N)));
  float h=dot(plano,vec4(p,1.));
  // En una fachada urbana, la mampostería comparte malla con el vidrio.
  // Allí sólo se garantiza el recorte de los primeros 23 mm.
  #ifdef VIDRIO_URBANO
   float limite=smoothstep(.008,.022,h);
  #else
   float limite=smoothstep(.30,.49,h);
  #endif
  float peso=aporte*paralelo*(1.-limite)*(1.-smoothstep(1.48,2.05,-h));
  if(peso>.001){
   vec2 st=uvCalle(r,vista);
   // Un paño desplazado puede ver un punto dentro de la captura aunque
   // la dirección sin corregir caiga fuera. Reservarlo como último recurso.
   float margen=margenCalle(st);
   bool propio=abs(h)<=.022&&paralelo>.999;
   float score=peso*(propio?1.8*margen:max(margen,.02));
   if(score>.001){
    datos=vec4(st,h,peso);
    return score-.0002*abs(h);
   }
  }
 }
 return 0.;
}
// trayectoria = distancia ojo-vidrio, distancia vidrio-impacto y peso del BVH.
vec4 proyectarVidrio(vec4 datos,vec3 r,vec3 v,vec3 trayectoria,vec4 plano,mat4 vista,int capa,vec2 escala,out float apoyo){
 vec2 st=datos.xy;
 vec3 corrido=corridoEspejo[capa];
 bool viejo=dot(corrido,corrido)>1.e-8;
 float peso=datos.w;
 float t=trayectoria.y,rt=t>0.?trayectoria.z:0.;
 float rango=trayectoria.x+t;
 bool desplazado=abs(datos.z)>.022;
 apoyo=0.;
 if(desplazado){
  vec3 N=plano.xyz;
  // Vector del ojo virtual al vidrio. Al sumar el tramo trazado se
  // obtiene la posición de la primera superficie, incluso en una esquina.
  vec3 origen=v+2.*dot(plano,vec4(cameraPosition,1.))*N;
  vec3 objetivo=origen+r*t;
  if(rt>0.)rango=length(objetivo);
  if(rt>.999){
   // Una superficie entre dos hojas queda detrás del recorte de la
   // cámara auxiliar. Conservar el impacto trazado en vez de su fondo.
   if(datos.z+t*dot(r,N)<=.023)return vec4(0.);
   st=uvCalle(objetivo,vista);
  }else{
   float margen=margenCalle(st);
   if(margen<=.001)return vec4(0.);
   peso*=margen;
   float alfa=textureLod(cristales,vec3(st*escala,float(capa)),0.).a;
   // Sin impacto disponible, aproximar el objeto por una pared lateral
   // al mirar de rasante y por un frente paralelo al mirar de frente.
   // La antigua división por cos(ángulo) divergía en las esquinas.
   float coseno=dot(r,N);
   float largo=mix(trayectoria.x,dot(origen,N)/max(.2,coseno),smoothstep(.2,.57,coseno));
   vec3 dir=r+(origen-r*largo)*inversaCalle(alfa);
   if(viejo)dir+=corrido*inversaCalle(alfa);
   if(rt>0.)dir=mix(normalize(dir),objetivo/max(.001,rango),rt);
   st=uvCalle(dir,vista);
  }
 }
 else if(viejo){
  // La imagen tiene uno o más cuadros: su alfa dice a qué distancia está lo que se ve, y con eso se corrige
  // la dirección. Sin esto el reflejo avanzaba a saltos al manejar.
  float alfa=textureLod(cristales,vec3(st*escala,float(capa)),0.).a;
  st=uvCalle(normalize(r)+corrido*inversaCalle(alfa),vista);
 }
 peso*=margenCalle(st);
 if(peso<=.001)return vec4(0.);
 vec4 muestra=textureLod(cristales,vec3(st*escala,float(capa)),0.);
 if(t>0.){
  float error=muestra.a-rango/(16.+rango);
  // Una captura exacta conserva tráfico y vegetación delante de la
  // arquitectura. Una vista desplazada requiere coincidencia de profundidad.
  apoyo=peso*(1.-smoothstep(.005,.019,desplazado?abs(error):error));
 }
 return vec4(muestra.rgb,peso);
}
// El espejo que mejor cubre este punto. Devuelve su puntaje; capa=-1 si ninguno.
float elegirEspejo(vec3 p,vec3 n,vec3 r,vec3 v,out vec4 datos,out int capa){
 float mejor=0.;
 datos=vec4(0.);capa=-1;
 for(int i=0;i<ESPEJOS;i++){
  // Descartar por peso y orientación antes de proyectar.
  if(aporteEspejo[i]<=.001||abs(dot(n,planoEspejo[i].xyz))<.99)continue;
  vec4 q;
  float s=candidatoVidrio(p,n,r,v,planoEspejo[i],aporteEspejo[i],vistaEspejo[i],q);
  if(s>mejor){mejor=s;datos=q;capa=i;}
 }
 return mejor;
}
vec3 reflejoVivo(vec3 p,vec3 n,vec3 r){
 vec3 v=p-cameraPosition;
 float d=length(v),apoyo=0.;
 vec4 a,espejo=vec4(0.);
 int capa;
 // Sólo el propio paño puede puntuar más de 1. Su proyección no
 // depende del impacto. Leerla una sola vez antes de recorrer el BVH.
 float mejor=elegirEspejo(p,n,r,v,a,capa),profundidad=1.;
 float pesoRT=trazado.y*(1.-smoothstep(115.,165.,d));
 if(mejor>1.){
  vec4 muestra=textureLod(cristales,vec3(a.xy*escalaEspejo[capa],float(capa)),0.);
  profundidad=muestra.a;
  espejo=vec4(muestra.rgb,mejor/1.8);
  // Mezclar al entrar/salir de la captura en vez de conmutar de golpe.
  // En completo conservar rayos para completar el fondo lejano y el
  // cielo. En alfa, 56 y 84 m se codifican como 56/72 y 84/100.
  float cerca=trazado.w>1.5?1.-smoothstep(56./72.,.84,profundidad):1.;
  pesoRT*=1.-cerca*smoothstep(1.08,1.798,mejor);
  if(pesoRT<.001&&espejo.a>.999)return espejo.rgb;
 }
 float t=-1.,clase=0.,cobertura=1.;
 vec3 albedo=vec3(0.),N=vec3(0.),luzRT=vec3(0.);
 bool conLuz=false;
 if(pesoRT>.001&&abs(n.y)<.08&&modoRT<2.5){
  r=normalize(r);
  // Con la pasada reducida nunca se traza aquí: los pocos fragmentos sin
  // dato (una malla recién llegada) frenaban a toda la vista. Usan el
  // respaldo del cubo hasta el siguiente marcado (trazoReducido.js).
  if(modoRT>1.5){leerRT(t,luzRT,cobertura);conLuz=t>0.;}
  else{
   t=primerImpacto(p,r,n,225.,albedo,N,clase);
   if(modoRT>.5&&modoRT<1.5){
    if(t>0.){luzRT=acumularRT(luzImpacto(p+r*t,t,r,N,albedo,clase),v/d,d,t);conLuz=true;}
    salidaRT=vec4(luzRT,t+2.);
   }
  }
 }
 if(mejor>1.){
  if(t>0.)apoyo=espejo.a*(1.-smoothstep(.005,.019,profundidad-(d+t)/(16.+d+t)));
 }else{
  if(capa>=0)espejo=proyectarVidrio(a,r,v,vec3(d,t,pesoRT),planoEspejo[capa],vistaEspejo[capa],capa,escalaEspejo[capa],apoyo);
 }
 if(t>=0.){
  vec3 dirRT=r;
  if(t>0.){
   if(apoyo>.999)return espejo.rgb;
   vec3 impacto=conLuz?luzRT:luzImpacto(p+dirRT*t,t,dirRT,N,albedo,clase);
   vec3 resultado=mix(impacto,espejo.rgb,apoyo);
   float toque=pesoRT*cobertura;
   if(toque>.999)return resultado;
   espejo.a=mix(espejo.a,1.,toque);
   espejo.rgb=mix(espejo.rgb,resultado,toque/max(.0001,espejo.a));
  }else cobertura=0.;
  if(cobertura<.999&&dirRT.y>.04&&espejo.a<.999){
   // Un rayo que sale por encima de las cubiertas ve el cielo en su
   // dirección real. No arrastrar el árbol que está al lado del jugador.
   // Cerca del horizonte quedan los cerros y la ciudad más allá del BVH.
   float peso=(1.-espejo.a)*pesoRT*(1.-cobertura)/max(.0001,1.-pesoRT*cobertura)*smoothstep(.04,.30,dirRT.y);
   vec3 fondo=textureLod(cieloCalle,dirRT,.4).rgb;
   espejo.a+=peso;
   espejo.rgb=mix(espejo.rgb,fondo,peso/max(.0001,espejo.a));
  }
 }
 if(espejo.a>.999)return espejo.rgb;
 // Otros frentes. Estimar el fondo desde la sonda de este cuadro, por
 // encima del tráfico y con filtrado espacial. Proyectar el rayo del vidrio
 // contra ese frente o contra la rasante si la alcanza primero.
 vec3 dir=r;
 if(abs(n.y)<.08){
  // Paralaje respecto al punto donde se capturó el cubo: si se reutiliza un
  // cuadro, a 50 km/h la imagen vibraba 23 cm uno sí y otro no.
  vec3 vc=p-ojoCubo();
  vec3 frente=dot(vc,n)<0.?n:-n;
  vec3 eje=vec3(normalize(frente.xz)*.96,.28).xzy;
  float alfa=textureLod(calleViva,eje,3.).a;
  float invK=inversaCalle(alfa)/.96;
  float invT=max(0.,dot(frente,r))*invK/(1.-dot(frente,vc)*invK);
  float piso=max(0.,-r.y)/max(.2,p.y-cotaCalle);
  float pesoLocal=1.-smoothstep(.12,.58,r.y);
  dir+=vc*(max(invT,piso)*pesoLocal);
 }
 // El cubo no tiene suavizado: en marcha, un mip más grueso promedia los
 // bordes que se arrastran de texel en texel.
 vec3 ambiente=min(textureLod(calleViva,dir,.14+1.3*max(0.,ojoCalle.w)+smoothstep(42.,175.,d)*1.65).rgb,vec3(4.));
 return mix(ambiente,espejo.rgb,espejo.a);
}
// Con la luz entera del entorno las fachadas parecían espejos; muy abajo se veían
// apagadas. Lo oscuro baja algo más que las nubes, para que el vidrio tenga fondo.
vec3 moderar(vec3 c){
 float k=serenoRef.w,l=dot(c,vec3(.2126,.7152,.0722));
 return c*k*mix(mix(.84,1.02,smoothstep(.10,1.1,l)),1.,smoothstep(.8,1.,k));
}
// Reflejo de una fachada sin espejo: el cielo con sus nubes, a distancia infinita, y
// los edificios de enfrente como silueta. Sale sólo de la ventana, el ángulo y la
// luz. Aquí no entra el cubo que rodea al jugador: arrastraba el árbol que uno tiene
// al lado a vidrios de media cuadra más allá, y cambiaba con cada paso.
// tono es la misma vista sin detalle: el color que el cielo le da al vidrio.
vec3 reflejoSereno(vec3 p,vec3 n,vec3 r,float d,out vec3 tono){
 r=normalize(r);
 float plano=max(.001,length(r.xz)),haciaFrente=abs(dot(r.xz,n.xz))/(plano*max(.05,length(n.xz)));
 // El frente opuesto queda a unos 22 m; de canto, el rayo llega mucho más lejos.
 float largo=22./max(.14,haciaFrente);
 // La cota de la calle es la del jugador: lejos de él sólo cuenta el ángulo.
 float alto=mix(p.y-cotaCalle,5.,smoothstep(60.,200.,d))+r.y/plano*largo;
 // El rayo que baja nunca llega al cielo: si pasa por encima del frente, cae en las
 // cubiertas de más allá. Desde el aire los pisos altos se volvían celestes al acercarse.
 alto=mix(alto,min(alto,2.),smoothstep(0.,.10,-r.y/plano));
 vec3 rumboR=vec3(r.x,max(r.y,.02),r.z),sol=normalize(solEscena);
 vec3 cielo=textureLod(cieloCalle,rumboR,.7*max(0.,ojoCalle.w)).rgb;
 vec3 bruma=textureLod(cieloCalle,vec3(r.x,.10*plano,r.z),5.).rgb;
 vec3 frente=vec3(.075,.072,.07)*(mix(sueloRef,cieloRef,.5)+.45*max(0.,-dot(r.xz,sol.xz)/plano)*solRef)+.07*bruma;
 vec3 piso=vec3(.04,.04,.039)*(cieloRef+.45*max(0.,sol.y)*solRef);
 vec3 c=mix(cielo,frente,1.-smoothstep(2.,13.,alto));
 c=mix(c,piso,1.-smoothstep(-4.,1.5,alto));
 tono=mix(textureLod(cieloCalle,rumboR,6.).rgb,mix(frente,piso,1.-smoothstep(-4.,1.5,alto)),.75*(1.-smoothstep(0.,16.,alto)));
 return min(c,vec3(4.));
}
// El espejo de la fachada de al lado, sin rayos ni cubo detrás. Alfa: cuánto vale.
vec4 espejoCercano(vec3 p,vec3 n,vec3 r,float d){
 vec3 v=p-cameraPosition;
 vec4 a;
 int capa;
 float nada;
 elegirEspejo(p,n,r,v,a,capa);
 if(capa<0)return vec4(0.);
 return proyectarVidrio(a,r,v,vec3(d,-1.,0.),planoEspejo[capa],vistaEspejo[capa],capa,escalaEspejo[capa],nada);
}
// Al alejarse de una ventana la nitidez baja una sola vez: espejo hasta 250 m,
// fundido hasta 450 y de ahí en adelante el sereno. La velocidad no lo cambia.
// Los vehículos conservan el vivo: están junto al cubo.
vec3 reflejarCalle(vec3 p,vec3 n,vec3 r){
 if(vivoSiempre>.5)return reflejoVivo(p,n,r);
 if(serenoRef.x>1.e5)return moderar(reflejoVivo(p,n,r));
 float d=distance(p,cameraPosition);
 vec3 tono,c=reflejoSereno(p,n,r,d,tono);
 float cerca=(1.-smoothstep(serenoRef.x,serenoRef.y,d));
 if(cerca>.002){
  vec4 e=espejoCercano(p,n,r,d);
  c=mix(c,min(e.rgb,vec3(4.)),e.a*cerca);
 }
 // Un vidrio de ventana no es un espejo: parte de lo que devuelve es sólo color.
 return moderar(mix(c,min(tono,vec3(4.)),.2));
}
// Las luces de adentro se prenden cuando oscurece, no a media tarde: con el sol
// alto, un cuarto alumbrado se veía como una ventana pintada de amarillo.
float prendidas(float tarde){return tarde*(1.-smoothstep(.04,.28,normalize(solEscena).y));}
// Los locales del primer piso sí tienen la luz prendida de día.
float prendidasLocal(float tarde,float y){return mix(tarde,prendidas(tarde),smoothstep(4.2,5.4,y-cotaCalle));}
`
