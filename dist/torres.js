import {reflejar} from './metal.js'
import {altura as terreno} from './relieve.js'
import {sigma,torre90,teleport,jardineras,columnasW} from './sedes.js'
// Las torres usan el mismo material y lote que su sector. Las coordenadas
// negativas menores de -15 codifican el nivel, el paño y sus divisiones.
export const pielTorre=`
else if(vModulo.y< -15.){
 float tipoT=floor(vModulo.x/256.), columna=mod(vModulo.x,256.);
 // Las torres sin modelo propio suman 32 al tipo (ver fachadasNuevas).
 bool nuevaT=tipoT>=32.;if(nuevaT)tipoT-=32.;
 float pisoT=-16.-vModulo.y;
 vec2 cuad=vec2(columna,pisoT),f=fract(cuad);
 vec2 pasoT=max(fwidth(vModulo),vec2(.0015));
 vec2 filtro=clamp(pasoT*.65,vec2(.001),vec2(.22));
 vec2 sep=.5-abs(f-.5);
 vec2 celdaT=floor(cuad);
 float variacion=fract(sin(dot(celdaT,vec2(127.1,311.7)))*43758.54);
 bool bloqueT=tipoT==8.||tipoT==11.||tipoT==12.||tipoT==14.;
 bool viviendaT=(tipoT>=5.&&tipoT<10.)||bloqueT;
 bool acceso=pisoT<1.12;
 bool hotel=tipoT==4.;
 bool pedregalT=tipoT==15.;
 bool museoT=tipoT==16.;
 bool hiltonT=tipoT==17.;
 bool wtcT=tipoT==18.;
 bool cintaHotel=hotel&&(pisoT<3.||pisoT>=10.&&pisoT<12.||pisoT>=16.);
 bool placa=(viviendaT||hotel&&!cintaHotel)&&!acceso;
 vec3 nT=inverseTransformDirection(normal,viewMatrix);
 vec3 dirT=normalize(vW-cameraPosition);
 float lateral=1.-clamp(dot(-dirT,nT),0.,1.);
 // Fresnel de Schlick sobre vidrio revestido. Se filtra la leve variación
 // por hoja al alejarse, antes de consultar el cubo de entorno.
 float visibleT=1.-smoothstep(.044,.184,max(filtro.x,filtro.y));
 float hojaT=(variacion-.5)*visibleT;
 float rasanteT=lateral*lateral;
 float fresnelT=.055+.945*rasanteT*rasanteT*lateral;
 vec3 tangenteT=vec3(nT.z,0.,-nT.x);
 vec3 rayoT=reflect(dirT,nT);
 if(nuevaT)rayoT=normalize(rayoT+visibleT*(tangenteT*((variacion-.5)*.03)+vec3(0.,(fract(variacion*9.7)-.5)*.03,0.)));
 vec3 paisaje=reflejarCalle(vW,nT,rayoT);
 paisaje/=1.+.84*max(max(paisaje.r,paisaje.g),paisaje.b);
 // La luz ambiental y la sombra de la geometría afectan más al interior
 // que a la imagen reflejada. Se conserva la luz propia de ventanas de noche.
 float luzT=dot(outgoingLight,vec3(.2126,.7152,.0722));
 float albedoT=max(.044,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
 float exposicionT=smoothstep(.13,1.41,luzT/albedoT);
 float diaT=1.-.83*timeOfDay;
 vec3 tinte=tipoT==1.?vec3(.046,.078,.119):tipoT==3.?vec3(.035,.06,.082):vec3(.065,.091,.108);
 if(tipoT==0.||tipoT==10.)tinte=vec3(.101,.139,.154);
 if(tipoT==13.)tinte=vec3(.027,.04,.044);
 if(pedregalT)tinte=vec3(.09,.126,.127);
 if(museoT)tinte=vec3(.082,.174,.164);
 if(tipoT==19.)tinte=vec3(.018,.113,.146);
 if(hiltonT)tinte=vec3(.023,.035,.05);
 if(wtcT)tinte=vec3(.033,.086,.16);
 if(tipoT==1.)tinte*=vec3(.69,.81,.85);
 if(placa)tinte=vec3(.053,.052,.047);
 else if(nuevaT)tinte=vec3(.066,.080,.086);
 vec3 interiorT=tinte*(.63+.37*exposicionT+.12*hojaT)*diaT;
 float persianaT=smoothstep(.62,.84,variacion)*smoothstep(.923-variacion*.47-filtro.y,.955-variacion*.47+filtro.y,f.y);
 if(placa&&nuevaT){
  // Velos y cortinas de vivienda, cada una a su altura y de su color.
  float telaT=fract(variacion*13.7);
  vec3 panoT=telaT<.45?vec3(.29,.278,.25):telaT<.75?vec3(.235,.2,.155):vec3(.15,.155,.16);
  float corridaT=smoothstep(.62-filtro.x,.62+filtro.x,abs(f.x-step(.5,variacion))+.45*fract(variacion*5.1));
  interiorT=mix(interiorT,panoT*(.6+.4*exposicionT)*diaT,mix(.4,max(persianaT,.75*corridaT),visibleT));
 }else if(nuevaT&&!acceso)interiorT=mix(interiorT,vec3(.17,.172,.165)*diaT,persianaT*.24*visibleT);
 else if(placa)interiorT=mix(interiorT,vec3(.216,.201,.175)*diaT,persianaT*.81);
 // En oficinas la iluminación agrupa varios módulos. Sólo los primeros
 // pisos usan la textura de fondo. Se mira al interior según el ángulo.
 float oficinaT=fract(floor(celdaT.x*.25)*.381966+celdaT.y*.73607+tipoT*.091);
 if(pisoT<3.4&&visibleT>.02){
  float tangT=dot(dirT,tangenteT);
  vec2 salaT=vec2(.119*columna,.284+.408*f.y)
            +vec2(.159*tangT,.115*dirT.y)/max(.39,1.-lateral);
  salaT.x+=.38*celdaT.y+.14*tipoT;
  vec3 salaColorT=texture2D(map,salaT).rgb;
  float aporteSala=visibleT*(acceso?.141:.054)*(1.-persianaT*.72);
  interiorT+=salaColorT*aporteSala*(.31+.52*exposicionT);
 }
 float encendidaT=step(.713,placa?variacion:oficinaT)*prendidas(timeOfDay);
 if(!placa&&!acceso){
  float antepecho=1.-smoothstep(.081-filtro.y,.081+filtro.y,sep.y);
  float lampara=bandaU(f.y-.781-.055*dirT.y,.016,max(.002,pasoT.y));
  float difusor=smoothstep(.095,.201,sep.x)*lampara*visibleT;
  interiorT*=mix(.824,1.153,oficinaT)*(1.-.39*antepecho);
  interiorT+=vec3(1.,.92,.74)*difusor*(.053*step(.38,oficinaT)+.81*encendidaT);
  encendidaT*=.51*(1.-antepecho);
 }
 interiorT+=mix(vec3(.27,.193,.123),vec3(.39,.252,.133),f.y)*encendidaT;
 float capaT=(pedregalT?.412:museoT?.35:wtcT?.405:hiltonT?.213:tipoT==3.?.219:placa?.176:.266)+.03*hojaT;
 if(nuevaT)capaT=(placa?.075:.095)+.05*hojaT;
 float brilloT=mix(capaT,nuevaT?.64:.81,fresnelT)*(.7+.3*exposicionT);
 vec3 vidrioT=interiorT*(1.-.78*fresnelT)+paisaje*vec3(.84,.927,1.)*brilloT*(1.-.39*timeOfDay);
 // El vidrio corrido remata contra el canto opaco de la losa. Las franjas
 // de sombra quedan en el interior aun si la fachada devuelve cielo claro.
 if(tipoT==1.||tipoT==2.||tipoT==13.){
  float alturaT=tipoT==13.?.177:tipoT==1.?.104:.079;
  float sueloT=1.-smoothstep(alturaT-filtro.y,alturaT+filtro.y,sep.y);
  float caraT=fract(celdaT.y*.342+tipoT*.11);
  vec3 bordeT=tipoT==13.?vec3(.028,.032,.033):vec3(.042,.061,.074);
  vidrioT=mix(vidrioT,bordeT*diaT+vidrioT*.33,sueloT*(.88+.12*caraT));
  vidrioT*=.86+.21*smoothstep(.075,.24,sep.y);
  if(tipoT==1.)vidrioT*=.81+.19*smoothstep(.07,.38,fract(pisoT*.1666667));
 }
 float grosorT=placa?.021:.015;
 // La junta ocupa la misma fracción del paño al cruzar el límite de un píxel.
 vec2 unionT=1.-vec2(franjasU(f.x,grosorT,pasoT.x),franjasU(f.y,grosorT,pasoT.y));
 vec3 metalT=vec3(.018,.023,.026)*diaT+min(outgoingLight,vec3(.52))*.09;
 vidrioT=mix(metalT,vidrioT,unionT.x*unionT.y);
 if(museoT||tipoT==19.){
  // Perfiles de aluminio sobre cristal verde y paneles opacos entre apartamentos.
  vec3 aluminio=vec3(.37,.435,.423)*diaT;
  float cortina=step(.77,variacion)*smoothstep(.05,.18,sep.x);
  vidrioT=mix(vidrioT,vec3(.29,.41,.39)*diaT,.52*cortina);
  vidrioT=mix(vidrioT,aluminio,.82*max(1.-unionT.x,franjasU(f.y-.081,.014,pasoT.y)));
 }
 if(pedregalT)vidrioT*=.96+.04*unionT.x;
 if(!acceso){
  if(tipoT==0.){
   float bandaT=1.-smoothstep(.19-filtro.y,.19+filtro.y,sep.y);
   vidrioT*=1.-.51*bandaT;
  }
  if(tipoT==3.){
   float lama=franjasU(f.y*4.-.5,.044,pasoT.y*4.);
   vidrioT=mix(vidrioT,metalT,lama*.94);
  }
  if(placa){
   vec2 vanoT=tipoT==5.?vec2(.015,.211):hotel?vec2(.194,.249):vec2(.138,.186);
   if(tipoT==9.)vanoT=vec2(.342,.235);
   float crujiaT=mod(celdaT.x,4.);
   if(bloqueT){
    // Vanos estrechos del núcleo de escaleras, alcobas pareadas y logias.
    if(tipoT==11.)vanoT=vec2(.162,.193);
    else if(tipoT==12.)vanoT=vec2(.033,.082);
    else if(crujiaT==0.)vanoT=vec2(.301,.128);
    else if(crujiaT==2.)vanoT=vec2(.059,.108);
    else vanoT=tipoT==14.?vec2(.125,.238):vec2(.115,.172);
   }
   if(tipoT==7.&&mod(floor(columna),3.)==1.)vanoT=vec2(.061,.106);
   vec2 v=smoothstep(vanoT-filtro,vanoT+filtro,sep);
   float sombraT=smoothstep(vanoT.y-.06,vanoT.y,sep.y);
   vec3 baseT=outgoingLight*(.8+.2*sombraT);
   if(tipoT==6.||tipoT==7.)baseT*=.72+.76*texture2D(arcillaU,vec2(columna*1.21,pisoT*1.38)).rgb;
   if(bloqueT){
    vec2 distanciaT=sep-vanoT;
    float bordeHuecoT=min(distanciaT.x,distanciaT.y);
    float pasoPerfil=distanciaT.x<distanciaT.y?pasoT.x:pasoT.y;
    float perfilT=bandaU(bordeHuecoT,.0175,max(.011,pasoPerfil));
    float reflejoMarcoT=bandaU(f.y-.694,.012,max(.012,pasoT.y));
    float pendienteT=1.-smoothstep(-.009,.147,distanciaT.y);
    vidrioT*=.78+.22*visibleT-.29*pendienteT;
    vidrioT=mix(vidrioT,metalT,reflejoMarcoT*.64*visibleT);
    if(nuevaT){
     if(vColor.r>2.6*vColor.b)baseT*=ladrilloReal(vec2(dot(vW.xz,tangenteT.xz),vW.y),max(fwidth(vec2(dot(vW.xz,tangenteT.xz),vW.y)),vec2(.0001)),diffuseColor.rgb,1.,0.);
     baseT=mix(baseT,outgoingLight/max(diffuseColor.rgb,vec3(.03))*vec3(.33,.315,.29),.85*franjasU(f.y-.03,.03,pasoT.y));
    }else if(tipoT==11.||tipoT==8.)baseT*=.78+.54*texture2D(arcillaU,vec2(columna*1.23,pisoT*1.16)).rgb;
    if(tipoT==12.||crujiaT==0.&&tipoT!=11.)baseT=mix(baseT,metalT*1.42,.86);
    if(tipoT==14.)baseT*=mix(.79,1.12,step(.17,sep.y));
    baseT*=1.-.39*perfilT*visibleT;
    vidrioT*=1.-.43*perfilT*visibleT;
   }
   if(!hotel)vidrioT*=1.-.4*bandaU(f.x-.5,.008,pasoT.x);
   if(tipoT==5.)baseT*=.55+.45*smoothstep(.014,.053,abs(f.y-.14));
   vidrioT=mix(baseT,vidrioT,v.x*v.y);
  }
 }
 outgoingLight=vidrioT;
}
// Barandas de vidrio gris con pasamanos y montantes. Toda la división
// comparte una cara del lote urbano, sin polígonos por cada varilla.
else if(vModulo.y>=-7.01&&vModulo.y<=-5.99){
 vec2 uvB=vec2(vModulo.x,vModulo.y+7.);
 vec2 pasoB=max(fwidth(uvB),vec2(.001));
 vec2 aaB=clamp(.57*pasoB,vec2(.001),vec2(.22));
 float tuboB=franjasU(fract(uvB.x),.014,pasoB.x);
 float rielB=smoothstep(.913-aaB.y,.919+aaB.y,uvB.y);
 float pieB=1.-smoothstep(.073-aaB.y,.08+aaB.y,uvB.y);
 vec3 barandaB=outgoingLight*(.47+.34*uvB.y)+vec3(.016,.027,.038)*(1.-.69*timeOfDay);
 vec3 vistaB=vW-cameraPosition;
 // Los balcones genéricos suman 1024 al paño: vidrio menos espejado.
 float mateB=vModulo.x>=1000.?.5:1.;
 float pesoB=1.-smoothstep(37.,74.,length(vistaB));
 if(pesoB>.001){
   vistaB=normalize(vistaB);
   vec3 normalB=inverseTransformDirection(normal,viewMatrix);
   float angB=1.-clamp(dot(-vistaB,normalB),0.,1.);
   vec3 paisajeB=reflejarCalle(vW,normalB,reflect(vistaB,normalB));
   barandaB=mix(barandaB,min(paisajeB,vec3(1.17))*vec3(.76,.87,.94),
     pesoB*mateB*(.218+.48*angB*angB)*(1.-.23*timeOfDay));
 }
 vec3 tuboColorB=vec3(.018,.021,.026)*(1.-.72*timeOfDay)+.12*outgoingLight;
 outgoingLight=mix(barandaB,tuboColorB,max(max(tuboB,pieB),rielB));
 outgoingLight+=vec3(.09,.097,.098)*smoothstep(.964-aaB.y,.982+aaB.y,uvB.y);
}
// Perfiles LED del acceso. El signo de U distingue azul frío y blanco cálido.
else if(vModulo.y< -13.5){
 vec3 luzAcceso=vModulo.x<0.?vec3(.058,.193,1.):vec3(1.,.81,.61);
 outgoingLight+=luzAcceso*abs(vModulo.x)*timeOfDay;
}
`

// La huella de la Séptima se distribuye en seis polígonos catastrales.
// Republic y Madero son aproximaciones del proyecto, aún en obra en fotos de calle.
const modelos=new Map()
for(const [tipo,ids] of [
 [2,[1143187344]],                                      // Envolvente de vidrio de la 3 con 19
 [0,[1104197653]],                                        // Sigma
 [1,[1673392210,1373921335,710998736,566870216,442500872,417684513]],
 [3,[1559119938,1776668749,1258164935]],                             // Teleport y W
 [4,[577342218]],                                         // Torre 90
 [5,[2087977615,1271902904,406274527]],                   // San José A, B, C
 [6,[1381744442,363033016,275390283]],                    // La Floresta
 [7,[2097167899,1778442208,1446634557,671733431]],        // Republic 116
 [19,[1524035820]],                                     // Quintessence Virrey
 [17,[331177648]],                                       // Hilton, carrera 7
 [18,[1140360789]]                                       // WTC y NH Collection, calle 100
])for(const id of ids)modelos.set(id,tipo)
const paleta=[0x96a1ac,0x4a6374,0x5b5f61,0x5c6970,0x545055,0xd5d3cf,0xb19072,0xc98b65]
// Torres de 16 pisos o más sin modelo, sin tinte propio y sin planta especial.
const conDiseno=new Set([1399195166,1300921932,1434505048,595031758,704565217,1546875844,2106459775,1698965284])
export const torreGenerica=id=>!modelos.has(id)&&!conDiseno.has(id)
export const azoteaTorre=0x818280
export function aspectoTorre(id,perfil){
 const tipo=modelos.get(id)??(perfil===2||perfil===3?2:8)
 const tinte=tipo===19?0x386170:tipo===17?0x33434e:tipo===18?0x4c79a1:id===1399195166?0xb58065:id===1300921932?0xb29a8c:id===1434505048?0x999795:id===595031758?0xb3977a:paleta[tipo]
 return {tipo,tinte}
}
const liso=[0,-1,0,-1,0,-1,0,-1],techo=[0,-2,0,-2,0,-2],grafito=0x272e37,plata=0xacb3b8
const largo=([x,z],[a,h])=>Math.hypot(x-a,z-h)
const arista=(r,j)=>largo(r[j],r[(j+1)%r.length])
// La huella catastral deja fuera jardineras, columnas y directorios.
// Sus límites se registran con el sector y no cambian al variar el detalle.
export function obstaculosTorres(id,ring,rectangulo){
 if(id!==1546875844&&id!==704565217&&id!==1104197653&&id!==577342218&&id!==1559119938&&id!==1776668749&&id!==1258164935&&id!==417684513)return
 const lado=i=>{
  const [x,z]=ring[i],[a,c]=ring[(i+1)%ring.length],L=arista(ring,i)
  const u=(a-x)/L,v=(c-z)/L,g=Math.atan2(v,u)
  return (s,d,w,f)=>rectangulo(x+u*s+v*d,z+v*s-u*d,w,f,g)
 }
 if(id===1546875844){
  // AC Hotel. completar85 orienta la primera arista hacia la calle 85.
  const sur=lado(0)
  sur(13.45,1.865,1.3,.31)
  for(const s of [15.6,19.3,23])sur(s,1.63,3.65,.92)
  for(const [s,d] of [[2.45,.89],[10.6,.76],[13.23,.76],[23.7,1.06]])sur(s,d,.78,.68)
  return
 }
 if(id===704565217){
  for(const j of [0,1])lado(0)(arista(ring,0)*.584+j*2.374,2.148,.225,.225)
  return
 }
 if(id===417684513){
  const i=0,m=arista(ring,i)*.4375,d=5.83
  for(const signo of [-1,1])lado(i)(m+8.36*signo,d+.12,4.752,1.652)
  return
 }
 if(id===1104197653){
  const sur=lado(4)
  for(const s of [2.28,9.84,16.83,24.55])sur(s,1.71,1.76,1.61)
  sur(18.16,4.99,17.84,1.02)
 }else if(id===577342218){
  const sur=lado(7),esquina=lado(9),L=arista(ring,7),M=arista(ring,0)
  sur(32.952,1.029,2.566,.567)
  sur(35.02,1.079,1.276,.319)
  sur(27.17,1.29,.711,.62)
  for(let j=-1;j<=1;j++)sur(26.74+j*5.146,.369,.334,.772)
  sur(10.145,1.376,19.81,.62)
  sur((L+34.78)*.5,1.376,L-35.04,.62)
  lado(0)(M*.5,1.376,M-.28,.62)
  esquina(1.43,2.04,2.62,.62)
  esquina(3.915,1.87,1.93,.87)
 }else if(id===1258164935){
  for(let i=0;i<2;i++){
   const L=arista(ring,i),d=i?.646:.904,w=Math.min(5.42,L*.252)
   if(L>9)lado(i)((L+w)*.5,d*.5,L-w,d)
  }
 }else{
  const w=id===1559119938,occidente=lado(1)
  jardineras(w,(x,z)=>rectangulo(x,z,1.47,4.32))
  if(w){
   occidente(30.55,.467,4.92,.888)
   for(const s of columnasW){
    const d=s<31?.738:1.09
    occidente(s,d*.5,1.079,d)
   }
   occidente(63.4,.238,46,.476)
  }else{
   const L=arista(ring,1),m=L*.563
   occidente((m-2.67)*.5,.399,m-2.67,.798)
   occidente((m+2.67+L)*.5,.399,L-m-2.67,.798)
  }
 }
}
// Para cubiertas cóncavas, el incentro del triángulo más holgado siempre
// descansa sobre cubierta. El radio limita el tamaño de la caseta y el mástil.
function apoyo(r,caras){
 let mejor=0,p
 for(const [i,j,k] of caras){
  const a=r[i],b=r[j],c=r[k],u=largo(b,c),v=largo(a,c),w=largo(a,b),s=u+v+w
  const radio=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/s
  if(radio>mejor){
   mejor=radio
   p=[(a[0]*u+b[0]*v+c[0]*w)/s,(a[1]*u+b[1]*v+c[1]*w)/s,Math.min(radio,6)]
  }
 }
 return p
}
// El MDT sube hasta siete metros entre la Novena y el fondo de Teleport.
// En la fachada baja, se invierte el estiramiento de ciudad.construir para
// que la talanquera y las puertas conserven sus medidas sobre el suelo.
// La corrección se desvanece antes del primer nivel horizontal completo.
function accesoEnPendiente(b,ring,plantas,atrio=false){
 let min=Infinity,max=-Infinity
 for(const [x,z] of ring){
  const h=terreno(x,z)
  min=Math.min(min,h);max=Math.max(max,h)
 }
 const base=Math.min(plantas*2.9,max-min+1.4),medio=(min+max)*.5
 if(base<4.5)return b
 const cuatro=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],tres=cuatro.slice(0,3)
 let X,Z,escala
 return {face(m,pts,c,uv,norms){
  const r=pts.length===4?cuatro:tres
  for(let j=0;j<pts.length;j++){
   const a=pts[j],x=a[0],y=a[1],z=a[2],v=r[j]
   v[0]=x;v[1]=y;v[2]=z
   if(y<=.16||y>=base+.16)continue
   if(atrio&&y<4.64){
    const delta=medio-terreno(x,z)
    v[1]=y-.16>=base+delta?y-delta:.16+(y-.16)*base/(base+delta)
    continue
   }
   if(X!==x||Z!==z){
    X=x;Z=z
    const delta=Math.max(0,medio-terreno(x,z))
    escala=delta/(base+delta)
   }
   v[1]-=(y-.16)*escala*Math.min(1,(base+.16-y)/(base-4.04))
  }
  b.face(m,r,c,uv,norms)
 }}
}
// UAECD Construcción, lotes 008307045008, 008307048020 y 008307040029.
// Se recuperan los cambios de planta que desaparecían al unir los volúmenes
// del lote. Contornos interiores simplificados en los mismos ejes que ring.
// El primer piso siempre conserva todo el contorno empleado en colisiones.
function retirosChico(cuerpo,r,novena,museo){
 if(novena){
  cuerpo(r,0,1,false)
  cuerpo([[897.4,62.8],[926.6,62.7],[926.7,94.7],[897.5,94.9]],1,14,false)
  cuerpo([[898.9,64.5],[924.8,64.4],[924.9,87.1],[926.2,87.1],[926.2,94.7],[899,94.8]],14,15,false)
  // Las dos terrazas laterales tienen distinta profundidad y escalonan
  // en sentidos opuestos. La esquina suroriental termina en el piso 18.
  for(const [piso,z] of [[16,82.5],[17,86.1],[18,90.3]]){
   const este=piso===18?[[923.4,94.7]]:[[923.4,87.2],[926.1,87.2],[926.1,94.7]]
   cuerpo([[901.6,68.5],[923.3,68.5],...este,[899.1,94.8],[899.1,z],[901.7,z]],piso-1,piso,false)
  }
  cuerpo([[901.7,68.6],[923.2,68.6],[923.3,89.6],[918.7,89.6],[918.7,94.6],[901.8,94.7]],18,21,true)
 }else if(museo){
  // Quintessence Museo. La fachada oblicua mira al parque. El vestíbulo
  // de doble altura da a la 92. Se respeta la cota catastral de 21 pisos.
  cuerpo(r,0,6,false)
  // La terraza sobre el sexto piso retrocede en el ala occidental.
  cuerpo([[1068,98.98],[1069.5,76.9],[1101,85.31],[1101.1,80.73],[1121.38,86.16],[1121.43,98.95]],6,10,false)
  cuerpo([[1073.1,79.5],[1078.4,80.9],[1098.1,85.2],[1121.3,90.2],[1121.4,98.9],[1071.6,99]],10,19,false)
  cuerpo([[1097.8,85.3],[1121.2,90.3],[1121.3,98.8],[1097.8,98.8]],19,21,true)
 }else{
  cuerpo(r,0,1,false)
  cuerpo([[759.8,-409.3],[780.1,-409.3],[779.9,-349.1],[759.5,-349.2]],1,7,false)
  cuerpo([[759.9,-404.8],[780,-404.7],[779.8,-349.2],[759.6,-349.3]],7,16,false)
  cuerpo([[760,-404.7],[776.6,-404.6],[776.4,-349.3],[759.7,-349.4]],16,19,true)
 }
}
export function torre(T,b,id,plantas,perfil,ring,frentes,nivel,color,serie,mats,generica=false){
 // Glorieta de la 3 con 19. Las huellas 1143187344 y 755579528 ya
 // incluyen estos frentes (152 y 103 m coplanares). Evitar dibujar
 // dos pieles en la misma profundidad sin tocar el catastro de colisiones.
 if(id===2106459775||id===1698965284)return
 const {tipo,tinte}=aspectoTorre(id,perfil)
 // Las seis particiones contiguas pertenecen a 5_-4. La envolvente
 // y cubierta se dibujan en una sola pieza. Las colisiones conservan
 // cada lindero original del catastro.
 if(tipo===1&&id!==417684513)return
 const novena=id===1399195166,museo=id===1300921932,decima=id===1434505048
 const chico=novena||museo||decima
 const hilton=tipo===17,wtc=tipo===18
 if(tipo===3||tipo===1||museo)b=accesoEnPendiente(b,ring,plantas,tipo===1||museo)
 const sancho=id===704565217,ciien=id===595031758
 const c=tinte??color
 const paso=hilton?3.42:wtc?3.68:tipo===4?3.43:tipo<4?3.62:3.09
 const principal=frentes.reduce((a,j)=>arista(ring,j)>arista(ring,a)?j:a,frentes[0]??0)
 const altura=f=>.16+paso*f
 const cara=(pts,tinte,uv=liso)=>b.face('urbano',pts,tinte,uv)
 function caja([x,z],u,v,ancho,fondo,base,h,col){
  const p=(s,o)=>[x+(u*s*ancho+v*o*fondo)*.5,z+(v*s*ancho-u*o*fondo)*.5]
  const r=[p(-1,1),p(1,1),p(1,-1),p(-1,-1)]
  for(let j=0;j<4;j++){
   const [a,d]=r[j],[e,f]=r[(j+1)%4]
   cara([[a,base,d],[a,base+h,d],[e,base+h,f],[e,base,f]],col)
  }
  cara(r.slice().reverse().map(([a,d])=>[a,base+h,d]),col)
  if(fondo>.22&&h<.4)cara(r.map(([a,d])=>[a,base,d]),col)
 }
 function cuerpo(r,desde,hasta,ultimo,oficinasWtc=false){
  const caras=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
  const bajo=altura(desde),alto=altura(hasta)
  if(sancho&&desde)for(const [i,j,k] of caras)cara([i,j,k].map(a=>[r[a][0],bajo-.184,r[a][1]]),0xb3b2a9,techo)
  for(const [i,j,k] of caras)cara([k,j,i].map(a=>[r[a][0],alto,r[a][1]]),azoteaTorre,techo)
  for(let i=0;i<r.length;i++){
   const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=arista(r,i)
   if(L<.04)continue
   const u=(X-x)/L,v=(Z-z)/L
   const p=(s,d)=>[x+u*s+v*d,z+v*s-u*d]
   const pieza=(s,d,w,q,y,h,col)=>caja(p(s,d),u,v,w,q,y,h,col)
   // Sólo se vacía la zona del acceso. Conservamos la numeración de paños
   // alrededor del hueco para que el ritmo de la torre no cambie entre niveles.
   const zaguán=nivel===2&&!desde&&(
    tipo===0&&i===4?4.53:tipo===4&&i===7?5.48:
    i===1&&id===1559119938?5.6:i===1&&id===1776668749?4.1:
    i===0&&id===1258164935?3.919:0)
   const inicio=zaguán||bajo
   // El vidrio de los accesos comparte un material en la celda. Hay un
   // solo plano transparente y mobiliario opaco situado detrás en metros.
   const portal=(a,e,y,h,d,f,piso,muro,cielo,cristal=true)=>{
    const P=(s,Y,D)=>{const [x,z]=p(s,D);return [x,Y,z]}
    const pared=(a,e,y,h,d,c)=>cara([P(a,y,d),P(a,y+h,d),P(e,y+h,d),P(e,y,d)],c)
    const losa=(a,e,s,t,Y,c,f=0)=>cara([P(a,Y,s),P(a,Y,t),P(e,Y,t),P(e,Y,s)],c,f?[f,-14,f,-14,f,-14,f,-14]:liso)
    const t=y+h
    pared(a,e,y,h,-f,muro)
    // Sobre el MDT de la Novena una sola diagonal de 10 m levantaba el
    // suelo unos 7 cm en el centro y ocultaba las guías del parqueadero.
    const n=tipo===3&&!cristal?4:1,ds=(e-a)/n,dd=(d+f)/n
    for(let j=0;j<n;j++)for(let k=0;k<n;k++)
     losa(a+j*ds,a+(j+1)*ds,d-k*dd,d-(k+1)*dd,y,piso)
    losa(a,e,-f,d,t,cielo,id===1559119938?-.067:0)
    for(const [l,r,s] of [[a,d,-f],[e,-f,d]])
     cara([P(l,y,r),P(l,t,r),P(l,t,s),P(l,y,s)],muro)
    if(cristal){
     if(!mats.lobbyTorre)mats.lobbyTorre=reflejar(new T.MeshPhongMaterial({
      color:0x738490,vertexColors:true,transparent:true,opacity:.296,depthWrite:false,
      specular:0x747879,shininess:104,envMap:mats.env,reflectivity:.71
     }),mats.sonda)
     b.face('lobbyTorre',[P(a,y,d),P(a,t,d),P(e,t,d),P(e,y,d)],0xffffff)
    }
    return {pared,losa}
   }
   const paño=(a,e,t,d=0,arranque=inicio,cima=alto,tinte=c)=>{
    const modulo=t===19?1.49:t===15?1.12:t===16||t===17?1.74:t===18?2.05:t<=3||t===10||t===13?1.45:t===11?2.61:t===12?2.12:t===4?4.28:t===5?3.26:t===9?2.83:3.12
    const u0=(t+(generica?32:0))*256+1,u1=u0+Math.max(1,Math.min(250,Math.round((e-a)/modulo)))
    const v0=-16-desde-(arranque-bajo)/paso,v1=cima===alto?-16-hasta:-16-desde-(cima-bajo)/paso
    if(t===1&&!desde){
     // La cuerda entre los extremos de la fachada occidental quedaba
     // 4,1 m por encima del terreno. Dividir sin reiniciar las UV.
     const n=Math.ceil((e-a)/(nivel===2?3.4:nivel?6:12))
     const base=nivel===2?-.086:nivel?-.194:-.492
     for(let j=0;j<n;j++){
      const l=a+j*(e-a)/n,h=l+(e-a)/n,o=u0+(u1-u0)*j/n,g=o+(u1-u0)/n
      cara([P(l,base,d),P(l,alto,d),P(h,alto,d),P(h,base,d)],c,[o,v0,o,v1,g,v1,g,v0])
     }
     return
    }
    const [A,B]=p(a,d),[C,D]=p(e,d)
    const M=[A,arranque,B],N=[C,arranque,D]
    cara([M,[A,cima,B],[C,cima,D],N],tinte,[u0,v0,u0,v1,u1,v1,u1,v0])
    // El primer nivel de vidrio arranca por encima de la losa del andén.
    // El basamento opaco tapa la diferencia entre el arco del terreno
    // y la arista recta, sin desplazar las bandas de ventanas de los pisos.
    if(!desde&&!zaguán&&arranque===inicio){
     const base=x>640?-2.74:-1.39
     cara([[A,base,B],M,N,[C,base,D]],0x55575a)
    }
   }
   // Los cantos de forjado y la cara inferior dan profundidad al alero.
   // Los laterales se cierran solo cuando termina antes de la esquina.
   const P=(s,y,d)=>[x+u*s+v*d,y,z+v*s-u*d]
   const volado=(a,e,y,h,d,col,tapas=false)=>{
    cara([P(a,y,d),P(a,y+h,d),P(e,y+h,d),P(e,y,d)],col)
    cara([P(a,y,0),P(a,y,d),P(e,y,d),P(e,y,0)],col)
    if(tapas)for(const [s,f,g] of [[a,0,d],[e,d,0]])
     cara([P(s,y,f),P(s,y+h,f),P(s,y+h,g),P(s,y,g)],col)
   }
   const baranda=(a,e,y,d,col)=>{
    const n=Math.max(2,Math.round((e-a)/1.32))
    cara([P(a,y,d),P(a,y+.946,d),P(e,y+.946,d),P(e,y,d)],col,[0,-7,0,-6,n,-6,n,-7])
   }
   if(tipo===19){
    // Carrera 7A. En las esquinas escalonadas, el paño lateral retrocede
    // por detrás de los balcones corridos que miran al oriente.
    const balcon=i===1&&desde>=14
    const d=balcon?-1.14:0
    paño(0,L,19,d)
    if(balcon){
     for(const [s,f,g] of [[0,0,d],[L,d,0]])
      cara([P(s,bajo,f),P(s,alto,f),P(s,alto,g),P(s,bajo,g)],0x66747a)
    }
    if(L<3)continue
    if(nivel){
     for(let k=desde+1;k<=hasta;k++){
      const y=altura(k)
      if(balcon){
       pieza(L/2,-.56,L,1.24,y-.185,.18,0x79868a)
       baranda(.04,L-.04,y-paso+.018,.02,0x427683)
      }else if(nivel===2){
       volado(0,L,y-.155,.133,.07,0xafb9b9)
      }
     }
     if(!desde&&i===2){
      // Marquesina de entrada frente al acceso de la carrera 7A.
      const entrada=L*.63
      pieza(entrada,.205,6.8,.512,3.01,.21,0x59676d)
      for(const s of [-1,1])pieza(entrada+s*2.67,.152,.23,.318,.14,2.82,plata)
     }
    }
    if(nivel&&(!desde?i===1||i===2||i===8:i!==2)){
     for(const s of [.016,L-.506])cara([P(s,bajo,d+.043),P(s,alto,d+.043),P(s+.49,alto,d+.043),P(s+.49,bajo,d+.043)],0x7c8588)
     if((desde?i===0:i===1)&&nivel===2)for(const f of [.335,.67])pieza(f*L,.04,.17,.128,bajo,alto-bajo,0x526470)
     if(nivel&&!ultimo&&hasta>1)baranda(.08,L-.08,alto,.007,0x507782)
    }
    continue
   }
   if(hilton){
    paño(0,L,17)
    if(L<3)continue
    const piedra=0x393b3d
    volado(0,L,bajo,altura(2)-bajo,.091,0x2e3133)
    if(nivel&&frentes.includes(i)&&L>10){
     const a=L*.12,e=L*.85
     paño(a,e,17,.125,bajo+.28,altura(1)-.16,0x354041)
     const y=altura(1)-.036
     cara([P(a,y-.006,.115),P(a,y-.006,1.7),P(e,y-.006,1.7),P(e,y-.006,.115)],0xb21f30)
     volado(a,e,y,.254,1.7,grafito,true)
    }
    const marco=L>11?Math.min(1.15,L*.064):L*.13
    for(const a of [0,L-marco])volado(a,a+marco,altura(2),alto-altura(2),.13,piedra)
    if(L>10){
     const a=L*(i%2?.29:.21),e=L*(i%2?.94:.76),p=L*(i%2?.61:.55)
     for(const [l,h,piso] of [[0,e,3],[a,L,7],[0,p,10],[a,L,13]])
      volado(l,h,altura(piso)-.21,.62,.143,piedra)
     for(const [s,piso,fin] of [[a,3,8],[p,7,13],[e,3,11]])
      volado(s,s+marco*.85,altura(piso),altura(fin)-altura(piso),.148,piedra)
     if(i===5||i===8){
      const a=L*.321,e=Math.min(L-.1,a+2.36)
      volado(a,e,altura(7)-1.27,2.68,.164,0xb4342d,true)
     }
    }
    volado(0,L,alto-.49,.516,.198,0x373b3c)
    continue
   }
   if(wtc){
    paño(0,L,18)
    if(!desde||oficinasWtc){
     for(let k=desde+1;k<=hasta;k++){
      const ancho=altura(k)-(oficinasWtc?1.43:.54)
      volado(0,L,ancho,oficinasWtc?1.23:.42,.14,0xc4c8ca)
     }
    }else{
     volado(0,L,alto-.52,.558,.168,0x3a4853)
     if((u<-.9||u>.9)&&L>17)volado(L*.14,L*.14+1.53,alto-1.66,1.18,.181,0xba313e,true)
    }
    continue
   }
   if(chico){
    // Apartamentos (OSM). Logias y herrajes son una interpretación de
    // fachada. Todo queda dentro del plano exterior del predio, incluso
    // los pasamanos. Los vanos conservan el módulo al cambiar de detalle.
    const sur=u<-.94,norte=u>.91,oeste=v<-.94
    const piedra=museo?0xc1a99a:decima?0xb1aca1:0x93614f
    const perfil=museo?0x687975:decima?0x3f4446:0x4b3d36
    const fijo=novena?11:decima?14:5
    const panel=(a,e,l,h,d,col,uv)=>cara([P(a,l,d),P(a,h,d),P(e,h,d),P(e,l,d)],col,uv)
    const hueco=(a,e,d,tope=alto)=>{
     for(const [s,f,g] of [[a,0,d],[e,d,0]])
      cara([P(s,bajo,f),P(s,tope,f),P(s,tope,g),P(s,bajo,g)],piedra)
    }
    if(museo&&norte&&L>15){
     // Vista norte del proyecto. En cada ala, la logia se abre hacia el
     // núcleo central y las esquinas reciben un parasol de lamas cortas.
     const derecha=x>1090,alero=0xb7c6c3,logia=desde>=10||desde===6&&derecha
     const a=logia?(derecha?1.29:.36):.61,e=L-(logia&&!derecha?1.29:.48)
     const huecoIzq=logia&&derecha
     const h0=huecoIzq?a:e-(e-a)*.31,h1=huecoIzq?a+(e-a)*.31:e
     const d=nivel?-1.54:0
     panel(0,a,bajo,alto,0,0xd7ad99)
     panel(e,L,bajo,alto,0,0xd7ad99)
     if(logia){
      paño(huecoIzq?h1:a,huecoIzq?e:h0,16,nivel?-.18:0)
      paño(h0,h1,16,d)
      if(nivel)hueco(h0,h1,d)
     }else{
      paño(a,e,16,d)
      if(nivel)hueco(a,e,d)
     }
     if(!nivel)continue
     for(let k=desde;k<hasta;k++){
      const y=altura(k),l=logia?h0:a,r=logia?h1:e
      const faja=logia?.27:k<6?.97:.81
      panel(a,e,y,y+faja,0,logia?0x779694:0xd3b09e)
      if(nivel<2)continue
      cara([P(l,y,d),P(l,y,0),P(r,y,0),P(r,y,d)],perfil)
      if(logia){
       baranda(l,r,y+.27,-.065,0x92b1ab)
       panel(a,e,y+.24,y+.317,-.009,alero)
       const s=derecha?e-2.33:a
       for(let j=1;j<4;j++)panel(s,s+2.33,y+paso*j/4,y+paso*j/4+.082,-.055,alero)
      }else{
       panel(a,e,y+faja,y+faja+.078,-.009,alero)
       if(k>=6&&derecha){
        const m=a+(e-a)*.62
        panel(m,e,y+.06,y+.97,-.025,0x75928e)
        panel(m-.055,m+.055,y,y+paso,-.013,alero)
       }
      }
     }
     if(nivel===2){
      baranda(a,e,alto,-.085,0x83a5a2)
      if(logia){
       const t=huecoIzq?h1:h0
       panel(t-.079,t+.079,bajo,alto,0,alero)
      }
     }
     continue
    }
    if(museo&&desde>=10&&i===0&&L<7){
     panel(0,L,bajo,alto,0,0xd7ae9c)
     continue
    }
    const ingreso=!desde&&(novena?i===10:museo?i===3:i===5)
    if(ingreso&&nivel){
     const centro=L*(novena?.49:museo?.413:.526),w=novena?3.25:museo?5.73:4.31
     const a=centro-w,e=centro+w,d=museo?-1.98:-1.37,t=museo?altura(2)-.24:alto-.14
     paño(0,a,fijo);paño(a,e,13,d,bajo,t);paño(e,L,fijo)
     hueco(a,e,d,t)
     // El vidrio queda detrás del umbral. Sobre el acceso de doble
     // altura de Quintessence se recupera el ritmo de los apartamentos.
     if(museo)paño(a,e,fijo,0,t+.127)
     cara([P(a,bajo,0),P(a,bajo,d),P(e,bajo,d),P(e,bajo,0)],piedra)
     cara([P(a,t,d),P(a,t,0),P(e,t,0),P(e,t,d)],perfil)
     panel(a,e,t,museo?t+.127:alto,0,perfil)
     for(const lado of [-1,1]){
      const s=centro+(w-.248)*lado
      pieza(s,-.264,.41,.498,bajo,t-bajo,piedra)
      if(nivel<2)continue
      const q=centro+lado*1.31
      pieza(q,d+.094,.109,.168,bajo,2.57,perfil)
      pieza(centro+lado*.111,d+.16,.034,.059,1.04,.93,plata)
      panel(s-.028,s+.028,.58,t-.285,-.009,0xffeac5,[.76,-14,.76,-14,.76,-14,.76,-14])
     }
     if(nivel===2){
      panel(a,e,2.71,2.838,d+.201,perfil)
      panel(centro-.033,centro+.033,bajo,2.71,d+.103,perfil)
      panel(a,e,.211,.345,d+.088,perfil)
     }
     continue
    }
    const tramos=museo?(norte&&L>15?desde?Math.ceil(L/25):1:sur?2:0):
     decima?(oeste?3:sur?1:0):sur&&L>12?1:v>.94&&L>17?1:0
    if(!tramos||!desde&&!museo||L<10||!nivel&&hasta-desde<=2){
     paño(0,L,L<6?9:fijo)
     continue
    }
    // El render del proyecto tiene machones de piedra visibles entre las
    // bandas de vidrio; el módulo anterior dejaba estrecho el central.
    const ancho=L/tramos,mitad=ancho*(museo?(desde?.375:.36):decima?.265:.219)
    const d=nivel?(museo?-1.59:decima?-1.08:-.93):0
    let izq=0
    for(let j=0;j<tramos;j++){
     const centro=ancho*(j+(novena?.587:.5)),a=centro-mitad,e=centro+mitad
     paño(izq,a,fijo);paño(a,e,museo?16:12,d,inicio,alto,museo?0x658c86:c)
     izq=e
     if(!nivel)continue
     hueco(a,e,d)
     for(let k=desde;k<hasta;k++){
      const y=altura(k)
      panel(a,e,y,y+(museo&&!desde?.739:.209),0,piedra)
      if(nivel===2){
       cara([P(a,y,d),P(a,y,0),P(e,y,0),P(e,y,d)],perfil)
       baranda(a,e,y+.205,-.078,museo?0x758984:0x4f5d67)
      }
     }
    }
    paño(izq,L,fijo)
    continue
   }
   if(ciien&&desde&&L>19){
    // El frente alterna ladrillo, columnas de ventanas y balcones apilados.
    const n=L>38?3:2
    volado(.034,1.085,bajo,alto-bajo,.129,0x343238,true)
    volado(L-1.085,L-.034,bajo,alto-bajo,.129,0x343238,true)
    for(let j=0;j<n;j++){
     const a=j*L/n,e=(j+1)*L/n,t=a+(e-a)*(i===3?.565:.618)
     paño(a,t,11)
     paño(t,e,12)
     // Machones oscuros que enmarcan las pilas de balcones del abrigo.
     const machon=Math.min(1.76,(e-a)*.125)
     const pier=t-machon*.5
     volado(pier-machon*.5,pier+machon*.5,bajo,alto-bajo,.115,0x343238,true)
     for(let k=desde;k<hasta;k++){
      const y=altura(k)
      if(nivel===2){
       volado(t,e,y-.122,.16,.884,0x454646,true)
       baranda(t,e,y+.031,.829,0x4b5b60)
      }else if(nivel)baranda(t,e,y,.29,0x4b5b60)
     }
    }
   }else if(tipo===0&&(i===2||i===3)){
    // La arista de vidrio claro interrumpe las bandas laterales.
    const corte=L*(i===2?.66:.34)
    paño(0,corte,i===2?0:10)
    paño(corte,L,i===2?10:0)
    pieza(corte,.095,.27,.26,bajo,alto-bajo-1.8,grafito)
   }else if(tipo===1&&desde){
    // El vidrio instalado se interrumpe en los extremos de la obra.
    const margen=L>20?Math.min(1.76,L*.043):0
    paño(margen,L-margen,15,0,inicio,alto,0x879895)
    if(margen)for(const [a,e] of [[0,margen],[L-margen,L]]){
     cara([P(a,bajo,-.63),P(a,alto,-.63),P(e,alto,-.63),P(e,bajo,-.63)],0x393e3e)
     for(let k=desde;k<hasta;k++)volado(a,e,altura(k),.265,.024,0x7f827c)
    }
   }else paño(0,L,ciien?(desde?11:13):tipo===8&&serie%2?14:(tipo===6||tipo===7)&&L<6?9:tipo)
   if(ciien){
    if(desde){
     if(L>7){
      volado(0,L,alto-.32,.456,.51,0x32383a)
      if(nivel)volado(0,L,alto+.164,.138,.572,0xb7b0a3)
     }
    }else if(L>7){
     volado(0,L,altura(1)+.55,alto-altura(1)-.508,.294,0xb7b4aa,true)
     if(nivel){
      baranda(.1,L-.1,alto+.034,.168,0x52635f)
      volado(0,L,altura(1)-.17,.236,.458,0x666359)
      if(nivel===2){
       const n=Math.ceil(L/7.27)
       for(let k=0;k<n;k++)pieza((k+.5)*L/n,.165,.283,.416,bajo,alto-bajo-.596,0x393636)
      }
     }
    }
   }else if(tipo===8&&L>11&&nivel){
    // Tramos de vivienda alta. Mantener la alternancia de crujías del vidrio.
    const n=Math.max(1,Math.round(L/3.12)),w=L/n
    if(ultimo)volado(0,L,alto-.458,.45,.36,serie%2?plata:grafito)
    if(i===principal||frentes.includes(i)&&L>26){
     for(let j=3;j<n;j+=4)pieza(j*w,.095,.31,.314,bajo+paso,alto-bajo-paso,grafito)
     if(nivel===2&&n>2){
      const a=(n>6?5:1)*w
      for(let k=desde+1;k<hasta;k++){
       const y=altura(k)
       volado(a,a+w,y+.183,.154,.682,grafito,true)
       baranda(a,a+w,y+.331,.642,0x576568)
      }
     }
    }
   }
   if(sancho){
    if(desde){
     volado(0,L,bajo-.213,.34,.244,0x3b464a)
     volado(0,L,alto-.619,.694,.232,0x313b3e)
     if(nivel){
      volado(0,L,alto+.091,.19,.235,plata)
      for(const a of [.091,L-.091])pieza(a,.069,.153,.148,bajo,alto-bajo,0x596368)
      if(nivel===2)for(let k=2;k<hasta;k++)volado(0,L,altura(k)-.094,.116,.105,0x444e50)
      // Pórtico de concreto claro. Los ejes de las columnas quedan bajo
      // la torre y el primer piso de cristal se retira dos metros.
      const n=L>25?5:3
      for(let k=0;k<n;k++){
       const s=(k+.5)*L/n
       pieza(s,-.753,.665,.716,.024,bajo-.172,0xdad9cf)
       if(nivel===2)pieza(s,-.753,.758,.808,.022,.331,0x6b6b67)
      }
      if(nivel===2&&i===0){
       for(const j of [0,1]){
        const s=L*.584+j*2.374
        pieza(s,2.148,.074,.074,.075,6.457,plata)
        pieza(s,2.148,.225,.225,.049,.355,0x555654)
        const tejido=(t,f)=>P(s-t*1.923,6.404-f*1.338-.189*t,2.148+.125*Math.sin(8*t))
        for(const [a,e,c] of (j?[[0,.5,0xbb272c],[.5,1,0x286342]]:
          [[0,.5,0xfcc413],[.5,.75,0x123575],[.75,1,0xba2d34]])){
         for(let k=0;k<4;k++){
          const l=.25*k,h=l+.25
          const pts=[tejido(h,e),tejido(h,a),tejido(l,a),tejido(l,e)]
          cara(pts,c);cara(pts.reverse(),c)
         }
        }
       }
      }
     }
    }else if(nivel===2){
     for(const s of [.08,L-.08])pieza(s,.07,.127,.179,.029,alto-.082,0x6e6e66)
     if(i===0){
      const m=L*.837
      pieza(m,1.34,5.76,2.921,2.954,.152,0x5b5c58)
      pieza(m,2.801,5.807,.057,3.017,.099,0xd7d6ca)
      pieza(m,.131,3.44,.148,2.619,.154,grafito)
      pieza(m,.08,.061,.144,.16,2.452,grafito)
      for(const q of [-1,1]){
       pieza(m+q*1.616,.11,.176,.205,.077,2.742,0x797d7a)
       pieza(m+q*.128,.173,.046,.088,.972,.997,plata)
      }
      cara([P(m-1.961,2.946,1.924),P(m-1.961,2.946,2.064),
        P(m+1.961,2.946,2.064),P(m+1.961,2.946,1.924)],0xffe9c5,[.88,-14,.88,-14,.88,-14,.88,-14])
     }
    }
    continue
   }
   // Atrio occidental de la torre y entrada por la 53. Los extremos de
   // las jardineras dejan libre la línea central de la puerta y el andén.
   if(!desde&&(id===417684513&&i===0||ciien&&i===6)){
    const m=L*(ciien?.5:.4375),d=5.83
    if(ciien&&nivel){
      const t=altura(1)-.416
      pieza(m,.705,6.67,1.63,t,.197,0x373333)
      pieza(m,1.531,6.67,.039,t+.099,.091,0x926957)
      for(const signo of [-1,1]){
       pieza(m+signo*1.617,.116,.164,.263,.027,t-.027,0x373333)
       pieza(m+signo*.117,.147,.056,.113,1.038,.82,plata)
      }
      pieza(m,.068,.07,.114,.173,t-.182,0x3c3935)
      if(nivel===2)for(const signo of [-1,1]){
       const a=m+signo*1.644
       cara([P(a-.026,.723,.251),P(a-.026,2.712,.251),P(a+.026,2.712,.251),P(a+.026,.723,.251)],
         0xe1d4b4,[.91,-14,.91,-14,.91,-14,.91,-14])
      }
    }
    if(!ciien&&nivel){
     for(const signo of [-1,1]){
      const c=m+8.36*signo
      pieza(c,d,4.64,1.29,.027,.667,0x8b8479)
      pieza(c,d+.755,4.54,.37,.5,.124,0x956344)
      if(nivel!==2)continue
      pieza(c,d,4.752,1.407,.693,.103,0xb4afa7)
      pieza(c,d,4.468,1.122,.795,.032,0x49392d)
      const uv=[.004,.004,.496,.004,.496,.496,.004,.496]
      const verde=[0x46614a,0x536341,0x9dab71,0xacbb82]
      const n=[0,1,0],ns=[n,n,n,n]
      for(let k=-2;k<=2;k++){
       const s=c+.839*k,h=1.49+.117*Math.cos(k*4.41+signo)
       // Dos ejes de la copa de arbusto en el atlas compartido de calle.
       for(const [a,e] of [[.67,.243],[.395,-.472]]){
        b.face('follaje',[P(s-a,.814,d-e),P(s+a,.814,d+e),
          P(s+a*.913,h,d+e*.94),P(s-a*.913,h+.095,d-e*.94)],verde,uv,ns)
       }
      }
     }
    }
    if(!ciien&&nivel===2){
     const largo=10.89
     for(let j=-5;j<5;j++)for(let k=0;k<4;k++){
      const a=m+j*2.34,e=a+2.34,D=k*largo*.25,F=D+largo*.25
      const h=.179+.024*Math.min(1,k*.5)
      const t=.179+.024*Math.min(1,(k+1)*.5)
      const X=a*.29,Z=e*.29,U=D*.29,V=F*.29
      b.face('paving',[P(a,t,F),P(a,h,D),P(e,h,D),P(e,t,F)],
        j===-5||j===4||k===3?0x8f918c:0xc5c1b3,[X,V,X,U,Z,U,Z,V])
      if(j===-5||j===4){
       const s=j<0?a:e
       const pts=[P(s,.02,D),P(s,h,D),P(s,t,F),P(s,.02,F)]
       cara(j<0?pts:pts.reverse(),0x747572)
      }
      if(k===3)cara([P(a,.02,F),P(a,t,F),P(e,t,F),P(e,.02,F)],0x797a77)
     }
    }
   }
   if(tipo===1){
    // Una sola piel sobre las seis huellas de El Pedregal. Las plantas
    // superiores se retiran respecto al zócalo, igual en los tres niveles.
    if(!desde){
     const n=Math.max(2,Math.round(L/7.68))
     volado(0,L,alto-.62,.675,.474,0x263641)
     if(nivel){
      volado(0,L,alto+.071,.147,.539,plata)
      for(let k=1;k<n;k++)pieza(k*L/n,.146,.319,.404,.016,alto-.651,0x61686c)
      if(nivel===2&&L>16){
       // El paño inferior acompaña el suelo con montantes de tres
       // plantas. Entre el extremo occidental y el oriental hay 10 m.
       for(let k=1;k<n*3;k++)if(k%3){
        const t=k*L/(n*3)
        cara([P(t,.021,.065),P(t,alto-.62,.065),P(t+.104,alto-.62,.065),P(t+.104,.021,.065)],0x80929b)
       }
       if(i===0||i===3){
        const m=L*(i===0?.4375:.5),w=Math.min(12.96,L*.245)
        const t=bajo+3.86
        pieza(m,.871,w,1.842,t,.328,0x26333b)
        pieza(m,1.81,w,.061,t+.221,.069,plata)
        for(const q of [-1,1]){
         pieza(m+q*w*.41,.272,.504,.641,.014,t-.014,0x626564)
         pieza(m+q*1.47,.166,.132,.166,.018,t-.018,plata)
         pieza(m+q*.113,.177,.057,.112,1.043,.953,plata)
        }
        pieza(m,.109,3.11,.222,t-.853,.149,grafito)
        pieza(m,.115,.055,.18,.122,t-.981,grafito)
        cara([P(m-2.31,t-.016,.998),P(m-2.31,t-.016,1.159),
              P(m+2.31,t-.016,1.159),P(m+2.31,t-.016,.998)],0xfbe7c9,[.95,-14,.95,-14,.95,-14,.95,-14])
       }
      }
     }
    }else{
     volado(0,L,alto-.217,.293,.286,0x757970)
     if(nivel){
      // La coronación provisional de la obra deja ver tubos y parales.
      for(const y of [.58,1.32])pieza(L*.5,.053,L,.061,alto+y,.066,0x878b81)
      const n=Math.ceil(L/3.44)
      for(let k=0;k<n;k++)pieza(L*k/n,.053,.066,.076,alto,1.388,0x717871)
     }
    }
    continue
   }
   // Montantes de Teleport, aletas de concreto y viseras de los apartamentos.
   if(tipo===3&&L>16){
    const m=Math.ceil(L/12)
    for(let k=1;k<m;k++)pieza(L*k/m,.105,.184,.31,inicio,alto-inicio,plata)
   }
   if(tipo===5&&L>6||tipo===8&&!ciien&&L>12){
    pieza(.306,.096,.61,.3,bajo,alto-bajo,c)
    if(tipo===5&&nivel&&L>7)for(let f=desde+2;f<hasta;f++)
     pieza(L*.5,.17,L,.36,altura(f)-.42,.28,0xc5c5c2)
   }
   if(nivel&&L>7&&tipo===7&&i===principal){
    for(let f=desde+1;f<hasta;f++){
     pieza(L*.5,.48,L*.76,.99,altura(f),.2,0xd5cfc1)
     pieza(L*.5,.93,L*.76,.091,altura(f)+.19,.81,0x536269)
    }
   }
   if(L>6&&(tipo===4||tipo===0||tipo===3||nivel&&L>=12))pieza(L*.5,.054,L,.19,alto-.36,.39,tipo===5?plata:grafito)
   const especial=tipo===0?sigma:tipo===3?teleport:tipo===4?torre90:null
   if(especial&&especial({T,b,mats,id,ring,r,i,L,p,pieza,cara,bajo,alto,paso,altura,desde,hasta,principal,nivel,frentes,portal}))continue
   // La segunda huella oriental aportaba la marquesina hacia la 19.
   const acceso19=id===755579528&&i===29
   if(nivel<2||desde||(!acceso19&&i!==principal)||!frentes.length||L<4.8)continue
   // El vestíbulo solo se genera en la celda de máxima resolución.
   const w=Math.min(9,L*.79),m=L*.5
   pieza(m,.81,w+.31,1.84,bajo+paso*.974,.17,grafito)
   pieza(m,1.709,w+.36,.07,bajo+paso*1.02,.052,plata)
   for(const k of [-1,1]){
    pieza(m+k*w*.43,1.42,.196,.196,bajo,paso*.978,plata)
    pieza(m+k*1.05,.071,.101,.117,bajo,paso*.92,grafito)
    pieza(m+k*.09,.186,.04,.061,bajo+1.01,.86,plata)
   }
   pieza(m,.042,.064,.093,bajo,paso*.954,grafito)
   pieza(m,.37,2.69,.75,bajo+.086,.083,0xb6b3aa)
  }
  if(!ultimo)return
  if(tipo===19){
   caja([1050.4,482.5],1,0,5.22,4.2,alto,3.95,0x545e65)
   caja([1038.2,481.7],1,0,8.8,5.6,alto,1.24,0x7f8889)
   if(nivel===2)for(let k=1;k<13;k++)caja([1050.4,480.38],1,0,5.21,.08,alto+k*.292,.058,plata)
   return
  }
  if(chico){
   // La ortofoto urbana de 2025 distingue la franja de servicio alargada
   // de la Décima y un remate azul sobre el núcleo de la Novena.
   if(decima){
    caja([768, -376.8],1,0,8.15,41.3,alto,.62,0xd6d1c6)
    if(nivel)for(const z of [-393.1,-360.4])caja([768,z],1,0,5.94,6.51,alto+.62,.61,0xa19c95)
   }else if(museo){
    // El proyecto remata en una terraza con núcleo técnico y pérgola.
    // La masa baja y las vigas quedan dentro de la huella de la torre.
    caja([1103.8,94.6],1,0,10.3,5.5,alto,2.08,0xc1a99a)
    if(nivel){
     caja([1116.6,94.8],1,0,5.3,4.9,alto,3.5,0xc8b7a9)
     caja([1105.1,94.6],1,0,6.52,3.42,alto+3.81,.14,0x825238)
     for(const [x,z] of [[1102.1,93.1],[1108.1,93.1],[1102.1,96.1],[1108.1,96.1]])
      caja([x,z],1,0,.13,.13,alto+2.08,1.58,0x655647)
    }
   }else{
    caja([911.4,76.9],1,0,5.13,5.77,alto,.92,0x54708f)
    if(nivel)for(let k=-2;k<=2;k++)caja([911.4+k,76.9],1,0,.092,5.77,alto+.92,.121,plata)
   }
   return
  }
  const a=apoyo(r,caras)
  if(!a||a[2]<.5)return
  const w=a[2],h=tipo===4?.55:1.1+serie*.133
  caja(a,1,0,w*1.48,w*1.04,alto,h,tipo===5?plata:0x696e73)
  if(tipo===0||tipo===3||tipo===2&&serie%3===0){
   caja(a,1,0,w*.88,w*.69,alto+h,.74,plata)
   caja(a,1,0,.165,.165,alto+h+.74,3.6+serie*.49,0x58636c)
  }
 }
 if(tipo===19){
  // El podio respeta el polígono completo. Los pisos habitados se
  // retranquean en tres pasos hasta el remate técnico de cubierta.
  cuerpo(ring.map(([x,z])=>[x>1055&&x<1056?x+.22:1044+(x-1044)*.976,482+(z-482)*.978]),0,1,false)
  const bloque=(x,X,z,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
  cuerpo(bloque(1026.75,1064.6,470.88,492.67),1,14,false)
  cuerpo(bloque(1027.71,1064.1,471.37,491.95),14,16,false)
  cuerpo(bloque(1029.7,1062.66,472.1,491.23),16,18,false)
  cuerpo(bloque(1032.2,1060.82,473,490.7),18,19,true)
 }else if(chico){
  retirosChico(cuerpo,ring,novena,museo)
 }else if(sancho){
  // Torre Sancho, calle 98 con novena. El vestíbulo da al extremo de
  // las escaleras peatonales y los once pisos conservan la huella catastral.
  cuerpo(ring.map(([x,z])=>[990.6+(x-990.6)*.762,-823.65+(z+823.65)*.886]),0,1,false)
  cuerpo(ring,1,plantas,true)
 }else if(tipo===1){
  const contorno=[[1183.7,-1127.5],[1183.4,-1190.9],[1194.3,-1194.9],[1254.8,-1196.8],[1251.6,-1127.6],[1218,-1126.4]]
  const retiro=(sx,sz)=>contorno.map(([x,z])=>[1218+sx*(x-1218),-1161+sz*(z+1161)])
  cuerpo(contorno,0,3,false)
  cuerpo(retiro(.966,.889),3,plantas,true)
 }else if(wtc){
  cuerpo(ring,0,2,false)
  // El NH Collection es el volumen alto de cortina de vidrio; el ala
  // horizontal del World Trade Center queda por debajo del hotel.
  cuerpo([[924.2,-957.8],[951.3,-956.8],[966.7,-947.4],[1005.6,-946.7],[1005.1,-919.8],[923.9,-918.1]],2,15,true,true)
  cuerpo([[1010,-953.6],[1037.8,-953.2],[1034.5,-920.3],[1009.8,-920.4]],2,11,true)
 }else if(ciien){
  // Dos torres sobre el zócalo de la calle 100. Los ejes se ajustan a
  // las dos huellas residenciales del extracto OSM dentro del catastro.
  cuerpo(ring,0,2,false)
  cuerpo([[-1573,-660],[-1559.45,-664.43],[-1549,-632.34],[-1562.5,-627.9]],2,plantas,true)
  cuerpo([[-1565,-678.7],[-1525,-691],[-1521.8,-681.2],[-1561.8,-668.9]],2,plantas,true)
 }else if(tipo===4){
  // Calle 90. Bloque de hotel, plantas de cristal y tres terrazas escalonadas.
  let inicio=0
  for(const [fin,sx,sz] of [[10,1,1],[12,.914,.84],[16,.817,.73],[18,.734,.66],[19,.625,.52]]){
   cuerpo(ring.map(([x,z])=>[-36+(x+36)*sx,267+(z-267)*sz]),inicio,fin,fin===plantas)
   inicio=fin
  }
 }else if(id===1559119938){
  // El cuerpo bajo se prolonga sobre la Novena hacia el norte.
  cuerpo(ring,0,13,false)
  cuerpo(ring.map(([x,z])=>[982+(x-982)*.94,-2447+(z+2445)*.565]),13,plantas,true)
 }else cuerpo(ring,0,plantas,true)
}
