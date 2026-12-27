import {autoCentro} from './autoCentro.js'
import {autoNorte} from './autoNorte.js'
import {autoSur} from './autoSur.js'
import {fichaAuto,frenteAuto} from './frentesAuto.js'
import {obraQuince} from './obraQuince.js'
import {clinicaCountry} from './clinicaCountry.js'
import {frente85} from './frentes85.js'
import {dibujarLiceo} from './revision100.js'
import {idEstacion,estacion69} from './estacion69.js'
import {perfilCorredor,relieveFrente} from './corredores.js'
import {cinemania} from './detalleNorte.js'
import {andino,unilago,noroccidente,hacienda,santafe,edificioBonaventto} from './sedes.js'
import {torre,torreGenerica,pielTorre,aspectoTorre,azoteaTorre} from './torres.js'
import {T,mats,addMat} from './render.js'
import {brillo} from './brillo.js'
import {perfilNorte,vestirNorte} from './fachadasNorte.js'
import {altura as terreno} from './relieve.js'
import {fachadasNuevas,patinaActiva} from './patina.js'

// Cobertura del píxel por una línea aislada o por franjas que se repiten.
// Medir la huella antes de fract/mod evita derivadas espurias al cruzar la junta.
const coberturaGLSL=`
float bandaU(float distancia,float radio,float paso){
 return clamp(min(2.*radio,radio+.5*paso-abs(distancia))/paso,0.,1.);
}
float franjasU(float fase,float radio,float paso){
 // Integral de un pulso de ancho 2*radio en los dos extremos del píxel.
 float ancho=2.*radio;
 vec2 extremos=fase+radio+vec2(-.5,.5)*paso;
 vec2 area=floor(extremos)*ancho+min(fract(extremos),vec2(ancho));
 float cobertura=clamp((area.y-area.x)/paso,0.,1.);
 return mix(cobertura,ancho,smoothstep(.34,.85,paso));
}
`

// Ladrillo a la vista de Bogotá: piezas de 24 × 6 cm con junta de 1 cm, en
// soga. Devuelve lo que multiplica al pigmento del muro. Las piezas y el
// mortero convergen a su media antes de llegar al subpíxel.
const ladrilloGLSL=`
vec3 ladrilloReal(vec2 m,vec2 paso,vec3 pigmento,float grano,float mancha){
 vec2 h=m*vec2(4.,14.286),w=paso*vec2(4.,14.286);
 h.x+=.5*mod(floor(h.y),2.);
 float a=fract(sin(dot(mod(floor(h),512.),vec2(12.99,78.23)))*437.58),b=fract(a*57.31);
 float ver=1.-smoothstep(.3,.9,max(w.x,w.y));
 // Una de cada diez piezas sale tizón: más oscura y menos roja.
 float tizon=step(.9,b+.25*mancha);
 vec3 tono=mix(vec3(1.),(.88+.24*a)*mix(vec3(1.06,.97,.88),vec3(.95,1.02,1.1),fract(b*7.1))*mix(vec3(1.),vec3(.68,.71,.78),tizon),ver);
 tono*=(.84+.16*grano)*(1.-.26*ver*franjasU(fract(h.y)-.96,.04,max(.1,w.y)));
 float jx=franjasU(fract(h.x)-.02,.02,max(.05,w.x)),jy=franjasU(fract(h.y)-.07,.07,max(.13,w.y));
 vec3 mortero=vec3(.35,.325,.29)/max(pigmento,vec3(.045));
 return mix(tono*.9,mortero,.62*(jy+jx*(1.-jy)));
}
`
// Las fachadas genéricas suman 16 al número de plantas, que en este código
// nunca pasa de 15. Todo lo hecho a la medida queda sin la marca y conserva
// exactamente el sombreado anterior.
const nuevas=typeof fachadasNuevas==='undefined'||fachadasNuevas,MARCA=8192

// Un solo lote por sector. U guarda los ejes de fachada y el tipo de frente.
// En V caben hasta 15 plantas, su total, el uso y el acabado. Los valores
// negativos se reservan a cubiertas, barandas, remates y torres.
const fachada=`
if(vModulo.y>=0.){
 float pisosU=floor(vModulo.y/512.);
 ${nuevas?'bool nuevaU=pisosU>=16.;if(nuevaU)pisosU-=16.;':'const bool nuevaU=false;'}
 float tipo=floor(mod(vModulo.y,512.)/16.);
 float uso=floor(tipo*.25), acabado=mod(tipo,4.);
 float altura=mod(vModulo.y,16.)-.25;
 float modo=mod(floor(vModulo.x/256.),4.), serie=mod(floor(vModulo.x/1024.),8.);
 float eje=mod(vModulo.x,256.)-128.;
 // En ladera la altura se codifica desde el plano de los pisos,
 // con margen para el muro de contención bajo la planta baja.
 if(vModulo.x>=32768.)altura=2.*altura-12.;
 float nivelU=floor(altura), bahia=floor(eje);
 vec2 q=fract(vec2(eje,altura));
 vec2 pasoU=max(fwidth(vec2(vModulo.x,altura)),vec2(.001));
 vec2 aa=clamp(pasoU*.6,vec2(.00065),vec2(.16));
 vec3 nU=inverseTransformDirection(normal,viewMatrix);
 vec2 metros=vec2(dot(vW.xz,vec2(-nU.z,nU.x)),nuevaU?vW.y:altura*3.12);
 vec2 pasoM=max(fwidth(metros),vec2(.0001));
 float distanciaU=length(vW-cameraPosition);
 vec3 vista=(vW-cameraPosition)/max(distanciaU,.001);
 bool frente=modo<.5;
 bool oficina=uso==2.;
 bool industrial=uso==6.;
 bool vivienda=uso<2.||uso==5.;
 bool tienda=(uso==3.||oficina)&&frente&&nivelU==0.;
 bool puerta=frente&&nivelU==0.&&bahia==0.;
 bool garaje=frente&&nivelU==0.&&(vivienda||industrial)&&bahia==1.&&vModulo.x<16384.;
 bool balcon=uso<2.&&frente&&nivelU>0.&&mod(bahia+12.+acabado,3.)==0.;
 bool ladrillo=(vivienda&&acabado!=3.)||(uso==4.&&acabado<2.)||(uso==3.&&acabado==0.);
 // Oficinas pintadas con pigmento de ladrillo: Allianz, Bavaria y vecinas.
 if(oficina&&acabado==0.&&vColor.r>2.3*vColor.b)ladrillo=true;
 // En las genéricas el pigmento decide: lo rojizo es ladrillo y lo demás, pañete.
 if(nuevaU)ladrillo=!oficina&&!industrial&&vColor.r>2.6*vColor.b;
 bool cinta=(oficina&&serie!=1.)||(uso==4.&&acabado==2.);
 float grupoU=mod(bahia+serie+8.,4.);
 bool torreU=pisosU>=5.;
 bool nucleoU=vivienda&&torreU&&grupoU==0.&&serie!=1.&&!balcon&&nivelU>0.;
 float finezaU=1.-smoothstep(.014,.074,max(aa.x,aa.y));
 float coronacionU=pisosU-altura;
 vec3 materialU;
 // Luz que llega al muro, para las piezas de concreto de otro color.
 vec3 luzMuroU=outgoingLight/max(diffuseColor.rgb,vec3(.03));
 //patina:campos
 if(ladrillo&&nuevaU){
   materialU=ladrilloReal(metros,pasoM,diffuseColor.rgb,texture2D(cementoU,metros*.61).g*5.8,${typeof patinaActiva==='undefined'||patinaActiva?'mP.b':'0.'});
 }else if(ladrillo){
   vec2 tc=metros*vec2(.36,.38);
   if(acabado==1.)materialU=texture2D(arcillaU,tc).rgb*vec3(3.4,5.2,6.1);
   else materialU=texture2D(ladrilloU,tc).rgb*vec3(3.7,5.3,6.5);
   materialU=clamp(materialU*.58+.45,vec3(.35),vec3(1.8));
   materialU=mix(materialU,vec3(dot(materialU,vec3(.3,.56,.14))),.61);
   vec2 hilada=metros*vec2(4.15,12.);
   hilada.x+=.5*mod(floor(hilada.y),2.);
   vec2 pasoH=pasoM*vec2(4.15,12.);
   float juntasX=franjasU(fract(hilada.x)-.0147,.0147,max(.039,pasoH.x));
   float juntasY=franjasU(fract(hilada.y)-.03675,.03675,max(.097,pasoH.y));
   float junta=(juntasY+juntasX*(1.-juntasY))*(1.-smoothstep(.003,.016,aa.y));
   // El tono de cada pieza converge al promedio antes de llegar al subpíxel.
   vec2 hiladaEntera=floor(hilada);
   float colorPieza=fract((hiladaEntera.x+hiladaEntera.y*.321)*(.611+.08*fract(hiladaEntera.y*.73)));
   materialU*=1.+(.244*colorPieza-.122)*(1.-smoothstep(.25,.84,max(pasoH.x,pasoH.y)));
   materialU=mix(materialU,vec3(1.19,1.48,1.62),junta*.63);
 //patina:ladrillo
 }else{
   materialU=texture2D(cementoU,metros*.37).rgb;
   materialU=nuevaU?.80+materialU*.66:.66+materialU*1.36;
 }
 outgoingLight*=materialU*(.61+.39*smoothstep(.03,.51,altura));
 //patina:desgaste
 // Cadenas de amarre y dinteles. Las sombras también se ven en el LOD
 // intermedio, donde los balcones físicos ya no forman parte de la malla.
 if(nuevaU&&nivelU>0.&&coronacionU>.1&&!oficina&&!industrial){
  // Canto de la placa a la vista, en concreto, o dilatación del pañete.
  float placaN=franjasU(q.y-.036,.036,max(.012,pasoU.y));
  if(mod(serie,4.)<2.)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.36,.345,.315)*(ladrillo?.92:materialU.g),.86*placaN);
  outgoingLight*=1.-(mod(serie,4.)<2.?.34:.22)*franjasU(q.y-(mod(serie,4.)<2.?.988:.012),.012,max(.012,pasoU.y));
 }
 if(nucleoU&&!nuevaU)outgoingLight*=serie<4.?vec3(.67,.64,.62):vec3(.43,.48,.5);
 if(torreU&&vivienda){
  float chapaU=1.-smoothstep(.082,.132,min(q.y,1.-q.y));
  float vueloU=1.-smoothstep(.715,.971,q.y);
  if(serie==2.||serie==6.)outgoingLight*=1.-.18*chapaU;
  if(balcon)outgoingLight*=.69+.31*vueloU;
 }
 if(coronacionU<.36){
  float canal=1.-smoothstep(.008,.204,coronacionU);
  float albardilla=1.-smoothstep(-.043-aa.y,-.04+aa.y,coronacionU);
  outgoingLight*=1.-.48*canal+.35*albardilla;
 }
 if(altura<.22){
   float pie=nuevaU?0.:1.-smoothstep(.135+.018*mod(serie,4.),.147+.018*mod(serie,4.),altura);
   outgoingLight=mix(outgoingLight,outgoingLight*.17+vec3(.065,.063,.058)*(1.-.65*timeOfDay),pie);
 }
 if(nuevaU&&altura<.4){
   // Zócalo: enchape de piedra, o la franja pintada de las casas de barrio.
   float altoN=.15+.045*mod(serie,4.),pieN=1.-smoothstep(altoN-aa.y,altoN+aa.y,altura);
   vec3 zocaloN=ladrillo||serie<3.?luzMuroU*mix(vec3(.17,.165,.155),vec3(.27,.255,.23),step(4.,serie))*(ladrillo?.9:materialU.g):outgoingLight*vec3(.44,.42,.42);
   outgoingLight=mix(outgoingLight,zocaloN,pieN);
 }
 // En una medianera se conservan los paños ciegos. Las juntas, el
 // cambio de material al pie y los rastros de humedad dejan leer su escala.
 if(modo>1.5||altura<0.){
   float ladoU=metros.x/(3.45+.19*serie)+.13*serie;
   float costura=min(fract(ladoU),1.-fract(ladoU));
   float placaU=min(q.y,1.-q.y);
   float visibleU=1.-smoothstep(.017,.068,max(aa.x,aa.y));
   float vigaU=1.-smoothstep(.016,.031,placaU);
   float pilarU=1.-smoothstep(.016,.034,costura);
   float vetaU=texture2D(cementoU,vec2(metros.x*.64,metros.y*.082)).g;
 //patina:bloque
 //patina:placas
   outgoingLight*=.86+.27*vetaU+.057*fract(floor(ladoU)*.618+serie);
   outgoingLight*=1.-visibleU*(.16*vigaU+.13*pilarU);
   outgoingLight*=1.-.21*(1.-smoothstep(.0,.16,q.y))*visibleU;
   if(altura<.92)outgoingLight*=mix(vec3(.54,.61,.63),vec3(1.),smoothstep(.66,.68,altura));
   // Los muros de servicio que dan al espacio público llevan respiraderos
   // altos y bajantes. Los locales y medianeras cortas siguen siendo ciegos.
   if(modo>2.5&&altura>0.){
    float apoyo=mod(bahia+serie+2.,3.);
    float grupo=step(.5,apoyo);
    vec2 bordeU=vec2(.31-abs(q.x-.5),.091-abs(q.y-.724));
    vec2 panoU=smoothstep(-aa,aa,bordeU);
    float lumbrera=panoU.x*panoU.y*grupo;
    float celosia=franjasU(28.*q.y-.5,.35,max(.1,28.*pasoU.y));
    vec3 huecoU=vec3(.029,.043,.05)*(.97-.63*timeOfDay);
    outgoingLight=mix(outgoingLight,huecoU+outgoingLight*(.106+.42*celosia*finezaU),lumbrera);
    float gotero=1.-smoothstep(.011-aa.x,.017+aa.x,abs(q.x-.11));
    outgoingLight*=1.-.54*gotero*finezaU*(1.-grupo);
   }
 }
 if(modo<1.5&&altura>=0.){
   float azar=fract(sin(dot(vec2(bahia,nivelU),vec2(12.51,37.22))+tipo*4.37+serie*5.91+1.7)*712.24);
   float margen=oficina?.015:uso==7.?.3:acabado==0.?.18:acabado==1.?.095:.145;
   float base=industrial?.59:uso==7.?.17:acabado==1.?.22:.31;
   float tope=industrial?.8:uso==7.?.89:.806+mod(serie,3.)*.024;
   if(vivienda){
     if(serie==1.||serie==5.)margen+=.063;
     if(serie==6.||serie==3.){margen=.05;base=.24;}
     if(mod(serie,2.)==0.&&mod(bahia+8.,3.)==1.){margen+=.05;base+=.081;}
     if(nivelU==0.)base=max(base,.34);
     if(nivelU>0.&&serie==3.&&q.y<.106)outgoingLight*=.66;
   }
   if(cinta){margen=.012;base=serie==0.||serie==4.?.12:.216;tope=serie==6.?.878:.894;}
   if(!frente){
    margen=max(margen,oficina?.16:.235);base=max(.34,base);
    if(vivienda){
     if(grupoU==2.){margen=torreU?.121:.156;base=.264;tope=.844;}
     if(grupoU==1.&&serie!=5.){margen=.306;base=.547;tope=.799;}
     if(grupoU==3.&&serie<4.){margen=.174;base=.277;tope=.805;}
     if(serie>4.&&grupoU==0.)outgoingLight*=.746;
    }
    if(oficina&&torreU&&serie!=1.){margen=.031;base=.269;tope=.832;}
    // Oficinas de ladrillo: ventana corrida y antepecho macizo a mitades.
    if(oficina&&torreU&&ladrillo){base=.42;tope=.86;}
   }
   if(nucleoU&&nivelU>1.){margen=.296;base=.157;tope=.863;}
   if(oficina&&torreU&&nivelU>0.){
    float entrepiso=1.-smoothstep(base-.064,base,q.y);
    float viga=1.-smoothstep(.017,.112,min(q.y,1.-q.y));
    outgoingLight*=1.-.37*viga;
    if(serie==0.||serie==4.)outgoingLight*=mix(vec3(1.),vec3(.27,.36,.41),entrepiso);
    if(serie==6.&&grupoU==0.)outgoingLight*=vec3(.76,.78,.8);
   }
   if(balcon){base=.038;margen=.092;}
   if(tienda||garaje||puerta){margen=puerta?.145:garaje?.066:.035;base=.044;tope=.806;}
   vec2 dU=vec2(.5-abs(q.x-.5)-margen,min(q.y-base,tope-q.y));
   // Desplazamiento del vidrio detrás de la mampostería al mirar en
   // diagonal. Las ventanas cuyo vidrio está hundido en la malla usan 0.
   float angulo=1.-max(0.,dot(nU,-vista));
   float tangente=dot(vista.xz,vec2(-nU.z,nU.x));
   float fondoU=(puerta||mod(vModulo.x,16384.)>=8192.)?0.:(oficina?.021:nuevaU?.062:.049);
   vec2 vidrioU=q+vec2(tangente,vista.y)*fondoU/max(.19,1.-angulo);
   vec2 retiroU=vec2(.5-abs(vidrioU.x-.5)-margen,min(vidrioU.y-base,tope-vidrioU.y));
   vec2 visibleXY=smoothstep(-aa,aa,retiroU);
   float visibleV=min(visibleXY.x,visibleXY.y);
   vec2 borde=smoothstep(-aa,aa,dU);
   float hueco=borde.x*borde.y;
 //patina:alfeizar
   float marca=1.-smoothstep(.0,.022+aa.y,abs(q.y-.925));
   if(cinta||industrial||acabado==3.)outgoingLight*=1.-.29*marca;
   if(uso==4.&&acabado==3.)outgoingLight*=mix(vec3(1.),vec3(.35,.7,.78),step(.86,q.y));
   if(tienda&&q.y>.81)outgoingLight*=vec3(.17,.21,.23);
   outgoingLight*=mix(nuevaU?.78:.46,1.,smoothstep(.0,.04,-min(dU.x,dU.y)));
   float resalte=(1.-smoothstep(.013,.07,aa.x))*step(0.,dU.x+.026);
   if(nuevaU){
    // Alféizar de concreto, filtrado, y sólo bajo las ventanas.
    if(!balcon&&!puerta&&!garaje&&!tienda)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.37,.355,.325),resalte*bandaU(q.y-base+.0155,.0155,max(.004,pasoU.y)));
   }else if(!balcon&&q.y<base&&q.y>base-.031)outgoingLight=mix(outgoingLight,vec3(.21,.19,.17)*(1.-.7*timeOfDay),resalte);
   // Dintel fundido sobre los vanos de media familia de fachadas.
   if(nuevaU&&vivienda&&!balcon&&mod(serie,2.)==0.)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.34,.325,.295),.8*resalte*bandaU(q.y-tope-.03,.03,max(.008,pasoU.y)));
   if(q.y>base-.067&&q.y<base-.031)outgoingLight*=1.-resalte*.37;
   // Los paños coplanares comparten la normal del vidrio.
   // Las superficies opacas conservan la iluminación de su material.
   if(hueco>.001){
   float solU=clamp(reflectedLight.directDiffuse.g/max(.014,diffuseColor.g),0.,1.);
   vec3 perfilU=(acabado==0.&&vivienda)?vec3(.32,.31,.29):vec3(.027,.035,.041);
   if(nuevaU){float p=mod(serie+acabado,4.);if(oficina)p=1.+step(2.5,p);perfilU=p<1.?vec3(.37,.37,.355):p<2.?vec3(.045,.047,.05):p<3.?(oficina?vec3(.13,.135,.14):vec3(.25,.255,.26)):vec3(.10,.062,.04);}
   vec3 cristal;
   // En las casas las hojas de madera o lámina dejan un fijo lateral
   // y una sobreluz. Sólo el vidrio consulta el reflejo de la calle.
   bool porton=puerta&&uso==5.&&serie>1.&&serie!=4.&&abs(q.x-.5)<.277&&q.y<.65;
   if(porton){
     vec2 veta=vec2(metros.x*1.26,metros.y*.113);
     float fibra=texture2D(cementoU,veta).r;
     float junta=franjasU((q.y-.13)*10.,.033,max(.046,10.*pasoU.y));
     float luzPuerta=1.-smoothstep(.018-aa.x,.024+aa.x,abs(q.x-.5));
     vec3 chapa=serie==5.?vec3(.043,.054,.061):vec3(.103,.056,.031);
     cristal=chapa*(.62+.91*fibra)*(.61+.49*solU)*(1.-.78*timeOfDay)+outgoingLight*.067;
     cristal*=1.-.61*luzPuerta-.42*finezaU*junta;
     if(q.y<.136||q.y>.63)cristal=perfilU*.41;
   }else if(!garaje){
   vec3 rayoU=reflect(vista,nU);
   if(nuevaU){
    // Ningún vidrio corriente queda a plomo: cada hoja se inclina y ondula.
    float ondaN=.0035*sin(metros.x*4.7+azar*31.)+.003*sin(metros.y*6.1+azar*17.);
    rayoU=normalize(rayoU+vec3(-nU.z,0.,nU.x)*((azar-.5)*.05+ondaN)+vec3(0.,(fract(azar*9.7)-.5)*.045+ondaN,0.));
   }
   vec3 entorno=reflejarCalle(vW,nU,rayoU);
   float lateralU=angulo*angulo;
   float fresnelU=lateralU*lateralU*angulo;
   float capaU=nuevaU?(oficina?.125:tienda?.085:.055):oficina?.235:tienda?.157:.114;
   float reflejo=mix(capaU+.038*azar,nuevaU?.62:.84,fresnelU)+(nuevaU?.05:.094)*lateralU;
   vec3 tinteU=oficina?vec3(.69,.86,.96):vec3(.82,.92,.97);
   if(nuevaU){
    // Recoger las luces altas: el cielo reflejado no puede brillar más que el cielo.
    entorno/=1.+.55*dot(entorno,vec3(.2126,.7152,.0722));
    if(oficina)tinteU=serie<2.?vec3(.86,.78,.68):serie<4.?vec3(.72,.88,.82):vec3(.72,.83,.92);
   }
   vec3 cieloU=min(entorno,vec3(1.6))*tinteU*(.83+.17*solU);
${brillo.activo?`  // Cada hoja queda girada unas milésimas: el sol salta de ventana en ventana.
  cieloU=cieloU*(1.+.35*timeOfDay)+directLight.color*destelloVidrio(normalize(rayoU+vec3(nU.z,1.,-nU.x)*(azar-.5)*.022),solEscena)*(nuevaU?.55:1.);`:''}
   float persiana=puerta||tienda?0.:smoothstep(.61,.79,azar)*smoothstep(.95-.62*azar-aa.y,.96-.62*azar+aa.y,q.y);
   float luzU=step(.61,fract(azar*7.4))*prendidas(timeOfDay);
   // Conservar la luminancia media cuando ya no se resuelven las lamas.
   float contraste=1.-smoothstep(.15,.62,pasoM.y*10.);
   float lineas=(1.-smoothstep(.016,.09,aa.y))*(.5+.5*contraste*sin(metros.y*62.8));
   cristal=mix(vec3(.014,.023,.028),vec3(.165,.15,.129)*(.72+lineas*.45),persiana);
   if(nuevaU&&!tienda&&!puerta){
    // De día se alcanza a ver el cuarto, y casi toda ventana tiene velo,
    // blackout o cortina de otro color.
    float telaN=fract(azar*13.7);
    vec3 panoN=telaN<.45?vec3(.40,.385,.35):telaN<.7?vec3(.33,.28,.21):telaN<.88||oficina?vec3(.22,.225,.23):vec3(.23,.17,.125);
    cristal=mix(oficina?vec3(.034,.041,.045):vec3(.036,.037,.035),panoN*(oficina?.62:.8)*(1.+.25*lineas),persiana);
    if(vivienda&&nivelU>0.){
     float xN=mix(vidrioU.x,1.-vidrioU.x,step(.5,azar)),anchoN=telaN<.3?2.:.2+.35*fract(azar*3.71);
     float veloN=step(.18,azar)*(1.-smoothstep(anchoN-.012,anchoN+.02,xN));
     float pliegueN=.84+.16*mix(cos(xN*113.),0.,smoothstep(.12,.5,18.*pasoU.x));
     cristal=mix(cristal,panoN*pliegueN*(telaN<.3?.62:.9),veloN*(1.-persiana));
    }
   }else if(vivienda&&nivelU>0.){
    // Las cortinas se recogen hacia un lado y quedan detrás de la perfilería.
    float xTela=mix(vidrioU.x,1.-vidrioU.x,step(.5,azar));
    float anchoTela=.13+.29*fract(azar*3.71);
    float vela=smoothstep(.17,.42,azar)*(1.-smoothstep(anchoTela-.012,anchoTela+.028,xTela));
    float relieve=smoothstep(.09,.55,abs(fract(xTela*18.)-.5));
    float pliegue=.78+.21*mix(relieve,.36,smoothstep(.22,.72,18.*pasoU.x))*finezaU;
    cristal=mix(cristal,vec3(.265,.222,.185)*pliegue,vela*(1.-persiana));
   }else if(oficina&&!tienda){
    float techoU=bandaU(vidrioU.y-.748-.053*vista.y,.020,max(.018,pasoU.y));
    float difusor=techoU*step(.3,azar)*finezaU;
    cristal+=vec3(.198,.205,.202)*difusor;
    cristal*=.74+.4*fract(floor(bahia*.33)*.497+nivelU*.891);
   }
   cristal*=(.82+.46*solU)*(1.-.81*timeOfDay);
   cristal+=vec3(.43,.25,.105)*luzU*(.38+.62*azar)*(.76+.24*lineas);
   if((nivelU<2.&&distanciaU<133.)||(distanciaU<64.&&finezaU>0.)){
     float giroU=tangente/(1.22-angulo);
     // En una vitrina el fondo continúa detrás de varios vidrios.
     float ejeSala=tienda?eje*.124+serie*.147:(q.x-.5)*.211+azar;
     vec2 mirada=vec2(clamp(giroU,-1.58,1.58)*.108+ejeSala,.47+(q.y-.36)*.28+vista.y*.12);
     // Cada vano alto comparte el plano de su piso. Conservar vitrinas
     // corridas y puertas, que pueden abarcar más de un módulo.
     float volumen=(tienda||puerta||industrial)?0.:finezaU*(1.-smoothstep(38.,64.,distanciaU));
     float luzSala=1.;
     if(volumen>0.){
       vec3 pared=salaInterior(vidrioU,vec2(tangente,vista.y)*vec2(.88,1.09)/max(.09,1.-angulo),azar);
       mirada=mix(mirada,pared.xy,volumen);
       luzSala=mix(1.,pared.z,volumen);
     }
     float mip=clamp(log2(max(.5,242.*max(pasoU.x,pasoU.y))),0.,7.);
     vec3 sala=textureLod(map,mirada,mip).rgb*luzSala;
     sala=mix(sala,vec3(dot(sala,vec3(.3,.58,.12))),.44);
     float intensidad=(puerta?.145:tienda?.115+.026*azar:oficina?.047:.081)*(1.-smoothstep(67.,133.,distanciaU));
     if(nivelU>=2.)intensidad*=volumen;
     cristal+=sala*(1.-persiana)*intensidad*(.65+.5*azar+.59*luzU)*(1.+1.25*volumen);
     if(tienda)cristal=mix(cristal,vec3(.33,.34,.33),.5*bandaU(q.y-.374,.011,pasoU.y));
   }
   float dintelU=smoothstep(.0,.143,min(dU.x,tope-q.y));
   cristal*=.56+.44*dintelU;
   cristal=mix(cristal,cieloU*(1.-.26*timeOfDay),reflejo);
   float parteluz=abs(vidrioU.x-.5);
   if(!puerta&&(tienda||oficina||balcon))parteluz=abs(parteluz-.16);
   if(vivienda&&nivelU>0.&&!balcon&&grupoU==2.)parteluz=abs(vidrioU.x-.379);
   if(nucleoU)parteluz=.5;
   if(oficina&&serie==1.)parteluz=abs(vidrioU.x-.5);
   if(uso==7.)parteluz=.5;
   float grosor=puerta?.016:.009;
   vec2 bordes=1.-smoothstep(vec2(grosor)-aa,vec2(grosor)+aa,retiroU);
   vec2 marco=vec2(bandaU(parteluz,grosor,pasoU.x),bandaU(vidrioU.y-(tope-.145),grosor/1.32,pasoU.y));
   vec2 perfiles=max(bordes,marco)*(1.-.8*smoothstep(vec2(.018),vec2(.12),aa));
   float metal=max(perfiles.x,perfiles.y);
   vec3 aluminioU=perfilU*(.77+.41*solU)*(1.-.77*timeOfDay)+outgoingLight*.08;
   cristal=mix(cristal,aluminioU+cieloU*(.018+.051*lateralU),metal);
   if(vivienda&&nivelU==0.&&!garaje&&!puerta&&serie<4.){
     float barrote=franjasU(q.x*12.-.5,.0725,max(.065,12.*pasoU.x));
     cristal=mix(cristal,vec3(.038,.035,.03),barrote*(1.-smoothstep(.002,.016,aa.x)));
   }
   }else{
     float liston=serie>3.?metros.y*8.:metros.x*5.6;
     float pasoListon=serie>3.?pasoM.y*8.:pasoM.x*5.6;
     float canal=(1.-smoothstep(.0,.021,aa.x))*franjasU(fract(liston)-.925,.075,max(.08,pasoListon));
     cristal=(acabado==1.?vec3(.104,.059,.033):vec3(.049,.059,.061))*(1.-.5*timeOfDay);
     cristal=(cristal+outgoingLight*.18)*(1.-.74*canal)*(.59+.41*smoothstep(.04,.17,q.y));
   }
   // Luz indirecta bajo los dinteles y el vuelo de los balcones.
   float sombraU=smoothstep(.01,.135,min(retiroU.x,tope-vidrioU.y));
   cristal*=.65+.35*sombraU;
   if(puerta){
     cristal*=.57+.35*smoothstep(.0,.23,min(dU.x,tope-q.y));
     if(q.y<.129)cristal=perfilU*.53;
   }
   if(balcon&&q.y<.12)outgoingLight*=.62+.38*smoothstep(.015,.12,.12-q.y);
   vec3 cantoU=outgoingLight*(.55+.23*step(.5,q.x));
   outgoingLight=mix(outgoingLight,mix(cantoU,cristal,visibleV),hueco);
   }
   outgoingLight*=.59+.41*smoothstep(.032,.143,altura);
 }
}
${pielTorre}
else if(vModulo.y<= -12. && vModulo.y> -13.5){
 // Teja de barro del Liceo. Cada plano orienta las canales aguas abajo.
 vec2 teja=vec2(vModulo.x,(-vModulo.y-12.)*(10./.365));
 vec2 pasoT=max(fwidth(teja),vec2(.0001));
 float canal=.5+.5*cos(6.283185*teja.x);
 float traslapo=franjasU(teja.y,.044,pasoT.y);
 float grano=fract(sin(dot(floor(teja),vec2(17.13,43.7)))*1489.);
 float detalleT=1.-smoothstep(.24,.85,max(pasoT.x,pasoT.y));
 outgoingLight*=.94-.32*traslapo+detalleT*(.34*(canal-.5)+.22*(grano-.5));
}
else if(vModulo.y< -9.5){
 // Rejilla y tapajuntas del cuarto de máquinas.
 vec2 stA=vec2(vModulo.x,vModulo.y+11.);
 float viseraA=1.-smoothstep(.86,.915,stA.y);
 float rejillaA=step(.22,stA.x)*step(stA.x,.78)*step(.248,stA.y)*step(stA.y,.741);
 outgoingLight*=.61+.39*viseraA-.39*rejillaA;
}
else if(vModulo.y< -7.5){
 float tejaU=fract(vModulo.x),limiteU=1.-smoothstep(.3,.81,fwidth(vModulo.x));
 outgoingLight*=.915+.085*limiteU*sin(tejaU*6.28318);
}
// Sólo las caras del acceso del nivel cercano reciben esta fila de UV.
// Cada ranura se integra sobre la huella del píxel para evitar centelleos.
else if(vModulo.y>=-5.01&&vModulo.y<=-3.99){
 vec2 p=vec2(vModulo.x,vModulo.y+5.);
 vec2 dp=max(fwidth(p),vec2(.0001));
 if(p.x>3.5){
   // Juntas y goterón del enchape. Los módulos cierran a ambos extremos.
   float junta=franjasU(p.x,.006,dp.x);
   float gotero=bandaU(p.y-.911,.017,dp.y);
   float tono=fract(floor(p.x)*.618);
   outgoingLight*=(.94+.12*tono)*(1.-.56*junta-.51*gotero)*(.71+.29*smoothstep(.01,.46,p.y));
 }else if(p.x>1.5){
   // Acanalado vertical en las dos jambas del zaguán.
   float ranura=franjasU(p.x*5.,.106,dp.x*5.);
   float canto=franjasU(p.x*5.-.16,.056,dp.x*5.);
   outgoingLight*=.98-.65*ranura+.91*canto;
   outgoingLight+=vec3(.039,.04,.041)*canto*(1.-.61*timeOfDay);
 }else{
   // Portero eléctrico de 13 a 17 cm, con altavoz, lente y teclado.
   vec2 q=abs(p-vec2(.5,.84))*vec2(.5,1.);
   float fino=1.-smoothstep(.055,.25,dp.x);
   float lente=1.-smoothstep(.047-.37*dp.y,.047+.37*dp.y,length(q));
   float rejilla=franjasU(p.y*45.,.22,dp.y*45.);
   float altavoz=bandaU(p.y-.669,.065,dp.y)*bandaU(p.x-.5,.35,dp.x);
   vec2 teclas=vec2(3.8,8.9);
   float teclado=bandaU(p.y-.285,.224,dp.y)*bandaU(p.x-.5,.393,dp.x)
     *(1.-franjasU((p.x-.5)*teclas.x-.5,.125,dp.x*teclas.x))
     *(1.-franjasU((p.y-.285)*teclas.y,.118,dp.y*teclas.y));
   float led=bandaU(p.x-.5,.19,dp.x)*bandaU(p.y-.554,.012,dp.y);
   outgoingLight*=.82+.22*p.x+.23*teclado-.79*max(altavoz*rejilla,lente);
   outgoingLight+=vec3(.018,.32,.199)*led+vec3(.057,.081,.095)*lente*fino;
 }
}
else if(vModulo.y< -1.5)outgoingLight*=.65+texture2D(cementoU,vW.xz*.24).rgb;
`
// Lo llama cada cuadra antes de su primera malla: hay módulos que usan `urbano` donde no queda ningún edificio genérico.
export function preparar(){
 if(mats.urbano)return
 const mat=addMat('urbano','wooden_lounge',{},fachada,{reflejoU:mats.sonda,ladrilloU:mats.brick.map,arcillaU:mats.clay.map,cementoU:mats.cement.map})
 mat.userData.espejo=mat.userData.urbano=true
 mat.defines={...mat.defines,VIDRIO_URBANO:1}
 const patch=mat.onBeforeCompile
 mat.onBeforeCompile=s=>{
   patch(s)
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','')
   s.vertexShader='varying vec2 vModulo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvModulo=uv;')
   s.fragmentShader=coberturaGLSL+ladrilloGLSL+'varying vec2 vModulo;\n'+s.fragmentShader
 }
}

const paletas=[
 [0x9e7460,0xad7958,0x865849,0xc1b9aa],
 [0xb28569,0x936353,0xa68272,0xcbc9c0],
 [0xa9aba8,0x616567,0xc6c6bf,0x838580],
 [0x9c7158,0xd1c9b7,0x8b908f,0xc4c4bf],
 [0xab7c63,0x8b614f,0xb4af9f,0xe0dfdb],
 [0xab8971,0x956345,0xae795b,0xc5bcb5],
 [0x8d9392,0xbcbdb5,0xd2ccc5,0x909396],
 [0xa99173,0xc8b594,0xaaa598,0xcdc1a5]
]
// Vista desde los cerros, la cubierta pesa más que el alzado. Los tonos
// de teja, impermeabilizante, metal y mortero se conservan en cada LOD.
const azoteas=[
 [0x95796a,0x86665a,0x6e7477,0x999388],
 [0x886956,0x81776e,0x68727a,0x999386],
 [0x72777c,0x77706a,0x5a6874,0x9c9d97],
 [0x8f6c60,0x858073,0x617078,0x94908a],
 [0x937964,0x8d6352,0x727d78,0xa49b8e],
 [0x9a604d,0x8e6d55,0x844c42,0x788080],
 [0x74817f,0x8d775f,0x64717c,0xa6a49c],
 [0x8d755d,0x887466,0x6c676a,0x9f936b]
]
// Pigmentos de las fachadas genéricas, por uso: qué parte va en ladrillo a la
// vista y con qué tonos. El resto lleva pañete pintado, graniplast o concreto.
const ladrillos=[0xba7d5c,0xb07052,0x9e5c46,0xb47a58,0x96604e,0xb28c69,0x80574a,0xbd8766]
const panetes=[0xdcd5c6,0xe2dfd6,0xd8c8a4,0xc9b592,0xb4b3ae,0xe0ddd2,0xa9a69f,0xb5c0ae,0xaebac0,0xd6b79c,0xdbc698,0xcfc8ba]
const parteLadrillo=[.56,.74,0,.36,.6,.46,0,.4]
// Todo lo que no tiene ficha, medida ni módulo propio.
function esGenerico(id,pisos){
 return nuevas&&!acabadosMedidos.has(id)&&!acabadosPrioritarios.has(id)&&!parque11A.has(id)&&
  (Math.round(pisos)<16||typeof torreGenerica==='function'&&torreGenerica(id))&&id!==704565217&&id!==331177648&&id!==1140360789&&
  !(typeof perfilNorte==='function'&&perfilNorte(id))&&!(typeof perfilCorredor==='function'&&perfilCorredor(id)?.hito)&&
  !(typeof fichaAuto==='function'&&fichaAuto(id))
}
const alturas=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
const modulos=[3.45,3.86,3.18,4.15,3.52,3.09,5.32,3.3]
const toldos=[0x87352d,0x1e4b47,0x213e56,0xab7029,0x364341,0x783d31]
const techo=[0,-2,0,-2,0,-2], liso=[0,-1,0,-1,0,-1,0,-1]
const oscuro=0x303437, aluminio=0x747a79, piedra=0xbab6ad
// La categoría automática de oficina también incluía edificios altos sobre
// la quebrada La Vieja, sin locales registrados en estas plantas bajas.
const ladera=new Set([1687462590,796570190,705440057,1393267786,788200080,2092582005,
 742116589,1078847998,1564771979,1876997733,1671919547,187437072,1768127719,2106643848,837423392])
const tonos=paletas.map(fila=>fila.map(hex=>Array.from({length:16},(_,i)=>new T.Color(hex).multiplyScalar(.74+i*.029))))
const torreConReferencia=(id,pisos)=>Math.round(pisos)>=16||id===704565217||id===331177648||id===1140360789
// Inicio de acabados generados por source/cotejo96.py
const acabadosMedidos=new Map([
 [1515339189,[2,0xaca7ab,1]],
 [986306374,[2,0x807c80,0]],
 [893183812,[0,0x6e6c73,0]],
 [1879735192,[1,0x6d6463,0]],
 [1407383443,[2,0x757173,1]],
 [1172759830,[2,0xbdbbc0,1]],
 [1881099570,[1,0x6c6b72,0]],
 [266629384,[2,0xaeadb3,1]],
 [2002843989,[1,0xacaab0,0]],
 [410776696,[0,0x857e7e,0]],
 [2131910598,[1,0x7c8271,0]],
 [1992465580,[1,0x826767,0]],
 [1266026359,[0,0x665456,0]],
 [2085387751,[2,0xafadb2,0]],
 [1353938323,[2,0x827b7c,0]],
 [1305873997,[2,0x89656a,0]],
 [659025687,[2,0x8b858b,0]],
 [1013282188,[1,0x5a585d,0]],
 [1820844274,[2,0x837d80,1]],
 [1179027839,[2,0xa29ea4,0]],
 [120420242,[1,0x675153,0]],
 [1263241280,[2,0x6b676c,0]],
 [347641997,[1,0x6b6566,0]],
 [602841192,[1,0xa29c9d,0]],
 [568555704,[1,0x6d6666,0]],
 [147564116,[2,0xb2b2bb,1]],
 [656472263,[2,0x6e6767,0]],
 [1096768166,[0,0x666061,0]],
 [48599742,[1,0x726560,0]],
 [1948091810,[2,0x776c71,0]],
 [206869833,[2,0x8f898b,0]],
 [761908817,[2,0x5d5758,0]],
 [623537536,[1,0x796e73,0]],
 [2106830133,[2,0x745c5c,0]],
 [1523226473,[2,0x969092,0]],
 [1371697611,[0,0x736e71,0]],
 [1004380577,[0,0x948986,0]],
 [1482474279,[0,0x676368,0]],
 [1773345105,[0,0x716c6d,0]],
 [2142941149,[2,0x714a4f,0]],
 [639309220,[0,0x6f6a6c,0]],
 [880364155,[2,0x6a6567,0]],
 [278742029,[1,0x897d77,0]],
 [2092724732,[1,0x716c6d,0]],
 [63681315,[0,0x654f57,0]],
 [239822384,[0,0xb6aeae,0]],
 [653996717,[1,0xb2aeb4,0]],
 [2031092557,[2,0xa19a9a,0]],
 [1808493463,[1,0x8d8786,0]],
 [1747863626,[0,0x817775,0]],
 [1468778677,[1,0x6d686a,0]],
 [206677306,[1,0x747873,0]],
 [62924537,[1,0x7d7677,0]],
 [359584359,[0,0x5c5659,0]],
 [577064873,[0,0x686364,0]],
 [2051671937,[2,0x7a777c,0]],
 [79903484,[2,0x5b5e5f,0]],
 [1166627302,[0,0x696468,0]],
 [1832522256,[2,0x684f54,0]],
 [1301543024,[0,0x8b868b,0]],
 [29967181,[1,0xafaaac,0]],
 [2043887097,[0,0x645f61,0]],
 [337623532,[2,0xc1bcc0,0]],
 [233702304,[2,0x5d595d,0]],
 [715137667,[1,0xa6a2a7,0]],
 [1363643099,[0,0x9c9290,0]],
 [874759838,[0,0x605259,0]],
 [482274149,[0,0x9a9598,0]],
 [1546959366,[1,0xbcbbc6,0]],
 [1567419414,[1,0x686365,0]],
 [1589572063,[1,0xb1abb0,0]],
 [1622120490,[1,0x716c6d,0]],
 [206875306,[0,0x989192,0]],
 [272432096,[1,0xb4aeb3,0]],
 [1752992431,[1,0x696366,0]],
 [931028077,[0,0x5f505b,0]],
 [169258306,[2,0x6f6a69,0]],
 [1880657390,[0,0x5b5759,0]],
 [1490340657,[0,0x656062,0]],
 [2122456437,[2,0x766e6e,0]],
 [303527428,[1,0x714d50,0]],
 [15016204,[1,0x786865,0]],
 [1871602450,[1,0x726c6e,0]],
 [1947812939,[0,0x7e706b,0]],
 [606547402,[0,0x5e5758,0]],
 [1584545294,[1,0x6b666a,0]],
 [1794815629,[2,0x605b5f,0]],
 [362796275,[0,0xada6aa,0]],
 [973300166,[2,0x8e878e,0]],
 [506869701,[0,0x7f7e7b,0]],
 [1967117248,[2,0xc1bebe,1]],
 [1844581708,[1,0x787378,0]],
 [1732939058,[2,0x726567,0]],
 [1550344326,[2,0x625d5f,0]],
 [765407885,[2,0x72717c,0]],
 [262041418,[1,0xa09ba1,0]]
])
// Fin de acabados generados
// Cotejos separados de la revisión 100: las cubiertas se midieron en la
// ortoimagen distrital 2025. El estilo conserva el perfil anterior.
const acabadosPrioritarios=new Map([
 [54616444,[1,0x575a5a,0]],[54610181,[1,0x997672,0]],
 [54605954,[1,0x9a7371,0]],[54605952,[1,0x93706e,0]],
 [54597533,[1,0x996f6c,0]],[54597862,[1,0x976f6e,0]],
 [54598117,[1,0x885f5d,0]],[54617816,[1,0x8d6352,0]],
 [54616930,[1,0x8d6352,0]],[54598112,[1,0x888386,0]],
 [54618125,[1,0x8d6352,0]],
 [177919271,[1,0xb1a9a6,0]],[752153979,[1,0x5f5b60,0]]
])
export function entrepiso(id,perfil){
 return alturas[perfil===2&&ladera.has(id)?1:perfil]
}
export function aspectoEdificio(id,perfil,pisos=0){
 const uso=perfil===2&&ladera.has(id)?1:perfil
 const semilla=Math.imul(id|0,0x9e3779b1)>>>0
 const ref=acabadosMedidos.get(id)??acabadosPrioritarios.get(id)
 const estilo=ref?ref[0]:semilla>>>30
 // En el perfil de oficinas la serie 1 interrumpe el paño de vidrio.
 const variante=(semilla>>>20)&7,serie=ref?.[2]&&variante===1?2:variante
 const torre=torreConReferencia(id,pisos)?aspectoTorre(id,uso):null
 const generico=esGenerico(id,pisos),azarG=Math.imul(id^0x5bd1e995,0x85ebca6b)>>>0
 const enLadrillo=(azarG>>>8&1023)<parteLadrillo[uso]*1024,muestrario=enLadrillo?ladrillos:panetes
 const color=torre?.tinte!==undefined?new T.Color(torre.tinte):generico&&uso!==2&&uso!==6?
  new T.Color(muestrario[(azarG>>>18)%muestrario.length]).multiplyScalar(.84+((semilla>>>12)&15)*.018):tonos[uso][estilo][(semilla>>>12)&15]
 const azotea=torre?azoteaTorre:ref?ref[1]:azoteas[uso][estilo]
 const ladrillo=generico&&uso!==2&&uso!==6?enLadrillo:torre?[6,7,8,11].includes(torre.tipo):
  (uso<=1||uso===5)&&estilo!==3||uso===4&&estilo<2||uso===3&&estilo===0
 return {uso,semilla,estilo,serie,color,azotea,ladrillo,generico}
}
const luz=[.76,-14,.76,-14,.76,-14,.76,-14],ladoToldo=liso.slice(0,6)
// Fachadas propias del costado de la 11A. Mantener sus detalles originales.
const parque11A=new Set([1207644048,676873370,1901016592,1479487751])
const citofono=[0,-5,0,-4,1,-4,1,-5],jamba=[2,-5,2,-4,3,-4,3,-5]
// Batch copia los ocho valores antes de recibir el siguiente tramo.
const enchape=[4,-5,4,-4,0,-4,0,-5]
function cubierta(b,ring,alto,color,azotea,plantas,uso,serie,nivel,principal){
 // Cubiertas de teja en lotes pequeños convexos. Se sustituyen los dos
 // triángulos planos. La altura de cumbrera depende del ancho efectivo.
 if(uso===5&&serie<4&&ring.length===4){
  const o=((principal<0?0:principal)+(serie&1))%4
  const a=ring[o],e=ring[(o+1)%4],f=ring[(o+2)%4],g=ring[(o+3)%4]
  const largo=(a,e)=>Math.hypot(a[0]-e[0],a[1]-e[1])
  const giro=(a,e,f)=>(e[0]-a[0])*(f[1]-a[1])-(e[1]-a[1])*(f[0]-a[0])
  const ancho=largo(a,e),fondo=largo(e,f),otro=largo(f,g)
  if(ancho>3&&ancho<19&&fondo>3&&fondo<31&&otro>ancho*.67&&otro<ancho*1.51&&
     giro(a,e,f)>1&&giro(e,f,g)>1&&giro(f,g,a)>1&&giro(g,a,e)>1){
   const A=[a[0],alto,a[1]],B=[e[0],alto,e[1]],C=[f[0],alto,f[1]],D=[g[0],alto,g[1]]
   const h=alto+Math.min(1.46,.31+.082*Math.min(ancho,otro))
   const M=[(a[0]+e[0])*.5,h,(a[1]+e[1])*.5],N=[(g[0]+f[0])*.5,h,(g[1]+f[1])*.5]
   const material=serie===0?0x625e58:serie===1?0x885849:serie===2?0x6b4640:0x92543e
   const n=Math.round(fondo/.193)
   b.face('urbano',[A,M,B],color,techo)
   b.face('urbano',[C,N,D],color,techo)
   b.face('urbano',[A,D,N,M],material,[0,-9,n,-9,n,-8,0,-8])
   b.face('urbano',[M,N,C,B],material,[0,-8,n,-8,n,-9,0,-9])
   return
  }
 }
 const caras=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])
 const tecnico=nivel&&(plantas>=9||nivel===2&&plantas>=5&&serie!==4)
 let radio=0,x,z,u,v
 for(const [i,j,k] of caras){
  const a=ring[i],c=ring[j],d=ring[k]
  const dx=c[0]-a[0],dz=c[1]-a[1],area=Math.abs(dx*(d[1]-a[1])-dz*(d[0]-a[0]))
  // En las huellas cuantizadas a 10 cm hay vértices colineales.
  if(area<.00001)continue
  b.face('urbano',[[d[0],alto,d[1]],[c[0],alto,c[1]],[a[0],alto,a[1]]],azotea,techo)
  if(!tecnico)continue
  const w=Math.hypot(c[0]-d[0],c[1]-d[1]),h=Math.hypot(d[0]-a[0],d[1]-a[1]),l=Math.hypot(dx,dz),s=w+h+l
  if(area/s<=radio)continue
  // El incentro garantiza apoyo incluso en una azotea muy cóncava.
  radio=area/s;x=(a[0]*w+c[0]*h+d[0]*l)/s;z=(a[1]*w+c[1]*h+d[1]*l)/s
  u=dx/l;v=dz/l
 }
 if(radio<1.12)return
 const r=Math.min(radio,uso===2?7.4:4.7),w=.72*r,f=.58*r
 const h=alto+.718+.197*(serie%3)+Math.min(1.49,r*.24)
 const P=(a,e,y)=>[x+a*u+e*v,y,z+a*v-e*u]
 const A=P(-w,f,h),B=P(w,f,h),C=P(w,-f,h),D=P(-w,-f,h)
 const tapa=[A,B,C,D],borde=uso===2?0x56606a:serie%2?0x89837b:0xa19c93
 for(let i=0;i<4;i++){
  const a=tapa[i],e=tapa[(i+1)%4]
  b.face('urbano',[[a[0],alto,a[2]],a,e,[e[0],alto,e[2]]],borde,[0,-11,0,-10,1,-10,1,-11])
 }
 b.face('urbano',[D,C,B,A],0x5e6263,liso)
}
// Índice local de predios, vegetación y calzadas. La consulta de una
// puerta usa la misma lista de vecinos que la del costado de su edificio.
// Sólo existe durante la construcción del nivel cercano.
// Al cruzar los patios con el catastro completo, estas fachadas llegaron
// a otro predio, generalmente de la celda vecina. Se conserva el muro
// aunque el vecino aún no se haya cargado.
const medianeras=new Set([
 25500050,84659995,141620804,146556583,227105222,239906388,289871753,351931429,
 355879870,361750222,450555801,452021716,516122786,522888770,605215017,667797153,
 708169225,711974785,712873031,727706331,731305988,732879757,784951722,800899119,
 812421505,814947440,824843906,826015652,870184153,941650350,999218773,1033896048,
 1052459804,1087394541,1088897175,1163207867,1246855456,1272561135,1312978599,1326633414,
 1347323515,1348448346,1360947749,1363913662,1394978603,1411061571,1412076294,1420856478,
 1429087948,1444294287,1446482453,1574780185,1652291195,1800521611,1815056044,1831007461,
 1844206666,1846838131,1881490053,1890284366,1959893521,2050967278,2062427860
])
const indices=new WeakMap(),celda=42,ladosCortos=new Uint8Array(128)
const clave=(x,z)=>Math.floor(x/celda)+Math.floor(z/celda)*4096
function alta(indice,k,item,a,h,e,t,margen){
 const x0=Math.floor((a-margen)/celda),x1=Math.floor((e+margen)/celda)
 const z0=Math.floor((h-margen)/celda),z1=Math.floor((t+margen)/celda)
 for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
  const id=i+j*4096
  let q=indice.get(id)
  if(!q){q={lotes:[],vias:[],bordes:[],arboles:[]};indice.set(id,q)}
  q[k].push(item)
 }
}
function registrarPredio(indice,r,acceso=false){
 let a=Infinity,e=-Infinity,c=Infinity,h=-Infinity
 for(let i=0;i<r.length;i++){
  const x=r[i][0],z=r[i][1]
  a=Math.min(a,x);e=Math.max(e,x);c=Math.min(c,z);h=Math.max(h,z)
 }
 alta(indice,'lotes',{a,c,e,h,r,acceso},a,c,e,h,13)
}
function vecindad(b,d){
 let indice=indices.get(b)
 if(indice)return indice
 indice=new Map()
 for(const p of d[1])registrarPredio(indice,p[3])
 for(const p of d[3])alta(indice,'arboles',p,p[0],p[1],p[0],p[1],12)
 const linea=(r,k,w)=>{
  for(let j=1;j<r.length;j++){
   const a=r[j-1][0],h=r[j-1][1],e=r[j][0],t=r[j][1],dx=e-a,dz=t-h
   const l=Math.sqrt(dx*dx+dz*dz)
   if(l<.01)continue
   alta(indice,k,{a,h,u:dx/l,v:dz/l,l,w},Math.min(a,e),Math.min(h,t),Math.max(a,e),Math.max(h,t),13+w)
  }
 }
 for(const p of d[0])linea(p[3],'vias',p[0]*.01)
 for(const p of d[2])if(p[0]===7)linea(p[1],'vias',1.3)
 for(const r of d[4])linea(r,'bordes',2.55)
 if(d[1].some(p=>p[0]===597275023))for(const p of d[2])if(p[0]===6)linea(p[1],'bordes',.812)
 indices.set(b,indice)
 return indice
}
// La fachada compartida permanece ciega. Para admitir un acceso a patio
// se comprueba el espacio realmente libre delante del tramo central,
// también contra los demás brazos de la propia huella si es cóncava.
function exposicion(ring,i,indice){
 const [x,z]=ring[i],[a,h]=ring[(i+1)%ring.length]
 const dx=a-x,dz=h-z,L=Math.sqrt(dx*dx+dz*dz)
 if(L<3.11)return 1
 const X=(x+a)*.5,Z=(z+h)*.5,u=dx/L,v=dz/L
 const R=Math.min(L*.344,7.86),f=7.66
 const entorno=indice.get(clave(X,Z))
 if(!entorno)return 1
 let luz=2
 for(const item of entorno.lotes){
  if(item.acceso||item.a>X+12||item.c>Z+12||item.e<X-12||item.h<Z-12)continue
  const r=item.r
  let S=(r[0][0]-X)*u+(r[0][1]-Z)*v
  let F=(r[0][0]-X)*v-(r[0][1]-Z)*u
  for(let j=0;j<r.length;j++){
   const p=r[(j+1)%r.length],A=p[0]-X,H=p[1]-Z
   const s=A*u+H*v,d=A*v-H*u
   if((ring!==r||i!==j)&&Math.max(s,S)>-R&&Math.min(s,S)<R&&
      Math.max(F,d)>-.129&&Math.min(F,d)<f){
    const k=s-S
    const t0=Math.abs(k)<.001?0:Math.max(0,(-R*Math.sign(k)-S)/k)
    const t1=Math.abs(k)<.001?1:Math.min(1,(R*Math.sign(k)-S)/k)
    const D=F+(d-F)*t0,E=F+(d-F)*t1
    if(Math.max(D,E)>-.129&&Math.min(D,E)<f){
     if(Math.min(D,E)<.54&&Math.max(D,E)>-.129&&ring!==r)return 0
     luz=1
    }
   }
   S=s;F=d
  }
 }
 return luz
}
// La línea del alero gira por la bisectriz. Así los dos frentes de una
// esquina dejan de acabar en sendos planos separados por una muesca.
function vuelta(ring,i,L,d,lados){
 const n=ring.length,[x,z]=ring[i],[X,Z]=ring[(i+1)%n]
 const u=(X-x)/L,v=(Z-z)/L
 const bisectriz=(a,h,s)=>{
  const l=Math.sqrt(a*a+h*h)
  const q=(a*v-h*u)/(l-s*(a*u+h*v))
  return Number.isFinite(q)?Math.min(1.31,Math.max(-1.31,q))*d:0
 }
 const ant=(i+n-1)%n,sig=(i+1)%n
 const [a,h]=ring[ant],[e,t]=ring[(i+2)%n]
 const inicio=lados[ant]===3?bisectriz(a-x,h-z,1):0
 const fin=lados[sig]===3?bisectriz(e-X,t-Z,-1):0
 return [inicio,L-fin]
}
function cornisaExterior(b,P,ring,lados,i,L,alto,d,c){
 const t=alto-.213,h=t+.219
 const [a,e]=vuelta(ring,i,L,d,lados)
 const A=P(a,t,d),B=P(e,t,d)
 b.face('urbano',[A,P(a,h,d),P(e,h,d),B],c,liso)
 b.face('urbano',[P(0,t,0),A,B,P(L,t,0)],c,liso)
}
// Un bajante en el extremo del costado cierra el zócalo de esquina.
function costadoAbierto(b,P,L,alto,serie){
 if(L<8.9||serie%3===1)return
 const t=alto-.213,s=serie%2?L-.316:.194,r=s+.119
 b.face('urbano',[P(s,.097,.1),P(s,t,.1),P(r,t,.1),P(r,.097,.1)],0x434341,liso)
 const l=serie%2?r:s,f=serie%2?.1:0
 b.face('urbano',[P(l,.097,f),P(l,t,f),P(l,t,.1-f),P(l,.097,.1-f)],0x5c5c58,liso)
}
// La calzada viene descontada del andén. Intersecar la normal del vano
// con el borde interior, 2,55 m desde el sardinel. La cara corta se
// amolda a la dirección del tramo sin cubrir la guía de adoquines.
function acceso(d,b,x,z,u,v,w,garaje,sendero=false){
 if(!d||!b||x>-107&&x<176&&z>-243&&z<18)return
 let largo=8.8,giro,espacio
 const indice=vecindad(b,d),entorno=indice.get(clave(x,z))
 if(!entorno)return
 for(const p of entorno.bordes){
  if(sendero!==(p.w<1))continue
  const c=u*p.u+v*p.v
  if(c<.76)continue
  const g=v*p.u-u*p.v
  const q=((z-p.h)*p.u-(x-p.a)*p.v-p.w)/c
  if(q<-.37||q>=largo)continue
  const s=(x-p.a)*p.u+(z-p.h)*p.v+q*g
  if(s<0||s>p.l)continue
  largo=q;giro=g/c;espacio=Math.min(s,p.l-s)*c
 }
 if(giro===undefined||largo<.79||espacio<w||largo-w*Math.abs(giro)<.38)return
 // Dejar libres árboles, alcorques y la franja completa de ciclorruta.
 for(const [a,h] of entorno.arboles){
  const s=u*(a-x)+v*(h-z)
  if(Math.abs(s)>w+.85)continue
  const f=v*(a-x)-u*(h-z)
  if(f>-.85&&f<largo+s*giro+.85*Math.hypot(1,giro))return
 }
 const X=x+v*largo*.5,Z=z-u*largo*.5
 const radio=1.3+Math.hypot(w,largo*.5+w*Math.abs(giro))
 for(const p of entorno.vias){
  const a=X-p.a,h=Z-p.h,t=Math.min(p.l,Math.max(0,a*p.u+h*p.v))
  if((a-t*p.u)**2+(h-t*p.v)**2<(radio-1.3+p.w)**2)return
 }
 for(const item of entorno.lotes){
  if(item.a>X+radio||item.c>Z+radio||item.e<X-radio||item.h<Z-radio)continue
  // Rechazar cruces con muros y esquinas, incluso de la propia fachada
  // si el acceso está en un retranqueo. La base de la puerta puede tocar.
  const r=item.r
  let dentro=false,S,F
  for(let j=-1;j<r.length;j++){
   const [a,h]=r[j<0?r.length-1:j]
   const s=u*(a-x)+v*(h-z),f=v*(a-x)-u*(h-z)
   if(S!==undefined){
    if((s>0)!==(S>0)&&f+(F-f)*s/(s-S)>largo*.5)dentro=!dentro
    if(Math.max(f,F)>.001&&Math.min(s,S)<w&&Math.max(s,S)>-w&&Math.min(f-s*giro,F-S*giro)<largo)return
   }
   S=s;F=f
  }
  if(dentro)return
 }
 const A=[x-u*w,z-v*w],B=[x+u*w,z+v*w]
 registrarPredio(indice,[A,B,[B[0]+v*(largo+w*giro),B[1]-u*(largo+w*giro)],
                            [A[0]+v*(largo-w*giro),A[1]-u*(largo-w*giro)]],true)

 // Las luminarias de este lote consultan el ancho libre en el andén.
 if(!sendero)(b.accesos??=[]).push([x,z,u,v,w,largo,giro,garaje])
 const losas=Math.ceil(largo/(x>880?1.48:4.15))
 const punto=(s,t,y)=>[x+u*s+v*(largo+s*giro)*t,y,z+v*s-u*(largo+s*giro)*t]
 const color=garaje?0x9dafc5:0xbfd4ea,ajuste=sendero?-.066:.043
 for(let i=0;i<losas;i++){
  const a=i/losas,e=(i+1)/losas
  const A=punto(-w,a,.223+ajuste*a),B=punto(w,a,.223+ajuste*a)
  const C=punto(-w,e,.223+ajuste*e),D=punto(w,e,.223+ajuste*e)
  b.face('paving',[C,A,B,D],color,[0,largo*e/3,0,largo*a/3,2*w/3,largo*a/3,2*w/3,largo*e/3])
  b.face('paving',[punto(-w,a,.018),A,C,punto(-w,e,.018)],0x8291a5)
  b.face('paving',[punto(w,e,.018),D,B,punto(w,a,.018)],0x8291a5)
 }
}
// El suelo se tesela cada 2 o 4 m, mientras una sola pared puede superar
// los 40 m. Sólo cerrar el zócalo bajo los vanos donde la curva del terreno
// pasa por debajo de la cuerda que une ambas esquinas del paño.
function cimentar(b,A,B,L){
 const x=A[0],z=A[2],u=B[0]-x,v=B[2]-z
 const paso=x>1070?5.61:x>640?9.12:12.62
 const m=Math.ceil(L/paso)
 if(m<=1)return
 const a=terreno(x,z),d=terreno(x+u,z+v)-a
 let caida=0
 for(let k=1;k<m;k++){
   const q=k/m
   caida=Math.max(caida,a+q*d-terreno(x+q*u,z+q*v))
 }
 if(caida<(x>1070?.098:.189))return
 const y=-caida-(x>640?.59:.38)
 if(y>A[1]-.02)return
 b.face('urbano',[[x,y,z],A,B,[B[0],y,B[2]]],0x554f49,liso)
}
// Sobre el frente medido por los compiladores. Respeta la modulación del
// shader, los locales existentes y la posición de las puertas transitables.
function carpinteria(f,{pieza,panel,cornisa,L,n,entrada,inicio,ancho,paso,plantas,alto,dintel,franjas,id}){
 if(L<4.5||!n||f.hito)return
 const variante=Math.imul(id,0x5bd1e995)>>>24
 const metal=[0x26343b,0x414343,0x5c4f43,0x30383b][variante%4]
 const piedra=[0xd3c7b3,0xb7afa3,0xa8927e,0xd1cdc4][(variante>>3)%4]
 const madera=[0x845334,0x5e4434,0xac7850][variante%3]
 const vidrio=['torre','cristal','bandas'].includes(f.tipo)
 const viga=(x,y,w,h,d,c,q=0)=>pieza(x,y,w,h,d,c,q,true)
 if(!franjas.length&&inicio>=0&&ancho>1.34){
  // Cielo raso bajo el voladizo, perfil vierteaguas y apliques en la jamba.
  const w=Math.min(4.6,ancho*.94,2*Math.min(entrada,L-entrada)-.04)
  const saliente=vidrio?1.52:1.04+.11*(variante%3)
  viga(entrada,dintel+.184,w,.124,saliente,metal)
  for(let k=0;k<5;k++)viga(entrada,dintel+.11,w*.94,.035,saliente*(k+1)/5,madera,saliente*(k+.1)/5)
  for(const k of [-1,1]){
   const x=entrada+k*ancho*.403
   viga(x,1.97,.135,.37,.439,metal,.11)
   panel(x-.044,x+.044,1.87,2.07,.445,0xffedbf)
  }
  const x=entrada-ancho*.403
  viga(x,1.354,.17,.30,.40,0x55595b,.14)
  panel(x-.062,x+.062,1.36,1.466,.404,0x152224)
  for(let i=-1;i<=1;i++)panel(x-.048,x+.048,1.287+i*.025,1.297+i*.025,.405,0xb7b8af)
 }
 // Las carpinterías de las plantas altas cambian por familia y crujía.
 if(plantas<2)return
 if(vidrio){
  const m=Math.min(12,n)
  for(let k=0;k<m;k++){
   const x=(k+.5)*L/m
   pieza(x,(alto+paso)*.5,.059,alto-paso-.44,.197,metal)
  }
  for(let j=1;j<plantas;j++){
   const y=.16+j*paso
   cornisa(.09,L-.09,y+.34,.074,.39,metal)
   if((j+variante)%3===0)cornisa(.09,L-.09,y+paso*.78,.084,.66,piedra)
  }
  viga(L/2,alto-.12,L,.16,.64,piedra)
 }else{
  const ritmo=Math.max(1,Math.ceil(n/5))
  const desplazamiento=variante%ritmo
  for(let k=desplazamiento;k<n;k+=ritmo){
   const s=(k+.5)*ancho,w=ancho*.76
   if(f.detalle==='balcones'&&(s<5||s>L-5))continue
   const marco=(k+variante)%3===0
   for(let j=1;j<plantas;j++){
    const y=.16+j*paso
    viga(s,y+.55,w,.106,.29,piedra)
    if(marco){
     pieza(s-w*.46,y+paso*.53,.085,paso*.68,.24,metal)
     pieza(s+w*.46,y+paso*.53,.085,paso*.68,.24,metal)
     cornisa(s-w*.5,s+w*.5,y+paso*.85,.12,.32,piedra)
    }else if((j+k+variante)%3===0){
     viga(s,y+.81,w*.76,.39,.49,madera,.18)
     for(let i=-2;i<=2;i++){
      const h=.19+((j+i+variante)%4)*.065
      pieza(s+i*w*.14,y+1+h*.5,w*.158,h,.42,[(0x516637),0x6e7e45,0x3e5636][(i+2+j)%3],.18,true)
     }
    }
   }
  }
  if(plantas>=3){
   const s=(variante&1)?.24:L-.24
   pieza(s,(alto+paso)/2,.086,alto-paso-.13,.39,metal,.24)
   for(let j=1;j<plantas;j+=2)viga(s,.16+j*paso+.22,.157,.051,.42,metal)
  }
 }
}

export function edificios(b,datos,nivel,locales=[],sector,suelo,diferir=false){
 preparar()
 for(const [id,pisos,perfil,ring,frentes] of datos){
   if(id>=3800091000&&id<3800091004)continue
   if(ring.length<3)continue
   if(id>=54597533&&id<=54618125){
     const colegio=dibujarLiceo(b,id,pisos,ring,nivel,T,diferir&&datos.length===1)
     if(colegio===true)continue
     if(colegio)return colegio
   }
   const porPasos=diferir&&datos.length===1
   const especial=typeof clinicaCountry==='function'&&clinicaCountry(T,mats,b,id,nivel,ring,porPasos)||
     typeof obraQuince==='function'&&obraQuince(T,mats,b,id,nivel,ring,porPasos)||
     typeof autoSur==='function'&&autoSur(T,mats,b,id,nivel,ring,porPasos)||
     typeof autoNorte==='function'&&autoNorte(T,mats,b,id,nivel,ring,porPasos)||
     typeof autoCentro==='function'&&autoCentro(T,mats,b,id,nivel,ring,porPasos)||
     typeof frente85==='function'&&frente85(T,mats,b,id,nivel,porPasos)
   if(especial===true)continue
   if(especial)return especial
   if(id===idEstacion){estacion69(b,nivel);continue}
   if(id===147818341&&typeof cinemania==='function'&&cinemania(T,mats,b,id,ring,nivel))continue
   const usaquen=typeof hacienda==='function'&&hacienda(T,mats,b,id,pisos,ring,nivel,frentes,porPasos)
   if(usaquen===true)continue
   if(usaquen)return usaquen
   if(typeof santafe==='function'&&santafe(T,mats,b,id,pisos,ring,nivel))continue
   if(typeof edificioBonaventto==='function'&&edificioBonaventto(b,id,ring,nivel))continue
   const noroeste=noroccidente?.(T,mats,b,id,pisos,ring,nivel,porPasos)
   if(noroeste===true)continue
   if(noroeste)return noroeste
   if(id===290958839||id===1021602355||id===1371193890||id===1906796595){
     const construir=id===290958839||id===1021602355?andino:unilago
     const pasos=construir(T,mats,b,id,ring,nivel,diferir&&datos.length===1)
     if(pasos)return pasos
     continue
   }
   const aspecto=aspectoEdificio(id,perfil,pisos)
   const {uso,semilla,azotea}=aspecto
   // Los perfiles de calle no sustituyen un modelo propio o un acabado medido.
   const protegido=acabadosMedidos.has(id)||acabadosPrioritarios.has(id)||parque11A.has(id)||torreConReferencia(id,pisos)
   const ficha=protegido?null:perfilCorredor(id)
   const norte=protegido?null:perfilNorte(id)
   // Respetar las fichas ya medidas y los hitos especializados.
   const autopista=typeof fichaAuto==='function'&&!protegido&&!ficha?.hito&&!norte?fichaAuto(id):null
   const individual=ficha?.hito
   const piel=individual?ficha:norte
   const color=piel?new T.Color(piel.color).multiplyScalar(piel.intensidad):aspecto.color
   const estilo=piel?.acabado??aspecto.estilo
   const serie=piel?.piel===2&&aspecto.serie===1?4:aspecto.serie
   const plantas=Math.max(1,Math.min(127,Math.round(pisos))), paso=alturas[uso]
   if(torreConReferencia(id,plantas)){
     torre(T,b,id,plantas,uso,ring,frentes,nivel,color,serie,mats,aspecto.generico)
     continue
   }
   const bajo=.16, alto=bajo+paso*plantas+.27, v0=plantas*512+(aspecto.generico?MARCA:0)+((piel?.piel??uso)*4+estilo)*16+.25, v1=v0+(alto-bajo)/paso
   // Extender el paño sin cambiar su código de material en las UV.
   // Las celdas lejanas usan una retícula de suelo hasta cuatro veces mayor.
   const base=nivel===2?-.361:nivel?-.638:-1.456
   const cota=v0-Math.min(.219,(.019-base)/paso)
   // En huellas escalonadas hay una sola puerta, en el tramo más ancho.
   let principal=-1, mayor=0
   for(const j of frentes){
     const [a,c]=ring[j],[d,e]=ring[(j+1)%ring.length], l=(d-a)**2+(e-c)**2
     if(l>mayor){principal=j;mayor=l}
   }
   cubierta(b,ring,alto,color,azotea,plantas,uso,serie,nivel,principal)
   const indice=nivel===2&&sector&&suelo?vecindad(suelo,sector):null
   const patio=indice&&principal===-1&&plantas>1&&uso!==6
   // El lote consume los códigos de todos los lados antes de pasar al
   // siguiente predio. Reutilizar el vector evita una asignación por casa.
   const lados=nivel===2?(ring.length<=128?ladosCortos:new Uint8Array(ring.length)):null
   if(lados)for(let j=0;j<ring.length;j++){
     const [a,c]=ring[j],[d,e]=ring[(j+1)%ring.length],l=(d-a)**2+(e-c)**2
     if(l>=4.41&&frentes.includes(j)){lados[j]=3;continue}
     const libre=indice&&l>12.25?exposicion(ring,j,indice):1
     lados[j]=libre===2&&l>44.89&&plantas>1?3:libre
     if(!patio||l<17.6||l<=mayor||libre!==2)continue
     principal=j;mayor=l
   }
   if(patio&&principal>=0){
     if(medianeras.has(id)){lados[principal]=0;principal=-1}
     // La franja de entrada de estos patios ya contiene árboles.
     else if(id===1261788210||id===1018919777||id===729207836)principal=-1
     else lados[principal]=3
   }
   const oficina=uso===2&&plantas>=4,remate=estilo===2?oscuro:piedra
   const alero=oficina?.314:uso===5?.37:.14+.047*(serie%4)
   let medio,planta
   if(nivel===2&&ring[0][0]>850){
     let min=Infinity,max=-Infinity
     for(const [x,z] of ring){const h=terreno(x,z);min=Math.min(min,h);max=Math.max(max,h)}
     if(max-min>1.87){medio=(min+max)*.5;planta=Math.max(3.4,Math.min(pisos*2.9,max-min+1.4))}
   }
   for(let i=0;i<ring.length;i++){
     const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length], L=Math.hypot(X-x,Z-z)
     if(L<.001)continue
     const calle=(frentes.includes(i)||patio&&i===principal)&&L>=2.1
     const n=Math.max(1,Math.min(110,Math.round(L/(piel?.modulo??modulos[uso]*(.84+.046*serie)))))
     const inicio=i!==principal?-2:n<=2?0:Math.floor(n*((semilla&1024) ? .61 : .33))
     const costado=L>=4.8&&((i+estilo)%3||plantas>=5&&L>9.4)||plantas>=5&&uso<=1&&L>2.84&&i%3!==0
     const libre=lados?lados[i]:1
     const esquina=oficina&&libre===3&&!calle&&L>10&&(patio||frentes.includes((i+1)%ring.length))
     const modo=calle||esquina?0:libre===0?2:costado||libre>=2?1:L>8.8&&uso!==7?3:2
     // La esquina sobre la quebrada desemboca en un sendero de 1,74 m.
     // Su puerta da al parque y el módulo contiguo es una ventana.
     const peatonal=patio||id===597275023&&i===51
     const u0=(peatonal?16384:0)+serie*1024+modo*256+128-inicio,u1=u0+n
     const enAutopista=autopista?.caras.includes(i)
     if(enAutopista)frenteAuto(b,nivel,autopista.tipo,x,z,(X-x)/L,(Z-z)/L,L,plantas,paso,alto)
     if(nivel<2||!calle){
       if(planta){
         // La cota del vértice inferior puede variar decenas de metros
         // entre extremos. Alinear cada piso con el techo, no con la loma.
         const y=L>20?-6.92:-2.68,a=u0+32768,e=u1+32768
         const A=terreno(x,z)-medio,B=terreno(X,Z)-medio
         const pendiente=Math.max(0,1-(alto-bajo)/planta)
         const t=h=>v0+6+(alto-bajo+h*pendiente)*.5/paso
         const f=h=>v0+Math.max(0,6+(h+y-bajo)*.5/paso)
         b.face('urbano',[[x,y,z],[x,alto,z],[X,alto,Z],[X,y,Z]],color,
           [a,f(A),a,t(A),e,t(B),e,f(B)])
       }else{
         const A=[x,base,z],B=[X,base,Z]
         b.face('urbano',[A,[x,alto,z],[X,alto,Z],B],color,[u0,cota,u0,v1,u1,v1,u1,cota])
         if(L>(nivel?5.61:13.2)&&(nivel||x>640))cimentar(b,A,B,L)
       }
       if(libre===3&&!enAutopista){
         const u=(X-x)/L,v=(Z-z)/L
         const P=(s,y,d)=>[x+u*s+v*d,y,z+v*s-u*d]
         cornisaExterior(b,P,ring,lados,i,L,alto,alero,remate)
         costadoAbierto(b,P,L,alto,serie)
         if(esquina&&!planta){
          const t=bajo+paso*.816
          const a=P(0,t,.281),e=P(L,t,.281)
          b.face('urbano',[a,P(0,t+.349,.281),P(L,t+.349,.281),e],oscuro,liso)
          b.face('urbano',[P(0,t,0),a,e,P(L,t,0)],oscuro,liso)
         }
       }
       continue
     }
     const u=(X-x)/L,v=(Z-z)/L,ancho=L/n,entrada=(inicio+.5)*ancho
     // En ladera, el MDT es curvo y un vano comparte la arista con
     // varios paños. Usar la misma recta de referencia a ambos lados
     // de la junta evita rendijas de cielo entre pisos consecutivos.
     const h0=planta?terreno(x,z):0,pend=planta?(terreno(X,Z)-h0)/L:0
     const punto=(s,y,d)=>{
       const a=x+u*s+v*d,h=z+v*s-u*d
       if(planta&&y>bajo+.43&&y<bajo+planta){
         const real=terreno(a,h),delta=h0+s*pend-real
         const ajuste=Math.min(.77,delta/Math.max(.5,planta+medio-real))*(planta+bajo-y)
         y+=Math.max(-.58*(y-bajo),ajuste)
       }
       return [a,y===bajo?.019:y,h]
     }
     // Una tienda especializada sustituye los salientes estándar solo en su vano.
     const franjas=[]
     for(const [tx,tz,ang,w] of locales){
       if(Math.abs((tx-x)*v-(tz-z)*u)>.74||Math.cos(ang)*u+Math.sin(ang)*v<.98)continue
       const s=(tx-x)*u+(tz-z)*v
       if(s>-.2&&s<L+.2)franjas.push([s,w])
     }
     const ocupado=(s,w)=>franjas.some(([a,l])=>Math.abs(s-a)<(l+w)*.5+.05)
     const fondo=inicio>=0?-Math.min(.84,ancho*.246,.49+.095*(serie%4)):0
     const plano=(a,e,l,h,d=0,vidrio=false)=>{
       if(e-a<.001)return
       const U=u0+(vidrio?8192:0),A=U+a/ancho,B=U+e/ancho,r=l===bajo?cota:v0+(l-bajo)/paso,t=v0+(h-bajo)/paso
       const C=punto(a,l,d),D=punto(e,l,d)
       if(l===bajo)C[1]=D[1]=base
       b.face('urbano',[C,punto(a,h,d),punto(e,h,d),D],color,[A,r,A,t,B,t,B,r])
       if(l===bajo&&e-a>5.61)cimentar(b,C,D,e-a)
     }
     // Segundo piso del frente principal. Se repiten las dimensiones
     // del material, así se conserva la silueta entre niveles de detalle.
     const vanos=inicio>=0&&plantas>1&&n<=7&&(uso<2||uso===5)
     const corte=vanos?bajo+paso:alto
     if(vanos){
       const fin=corte+paso
       const retorno=color.clone().multiplyScalar(.57)
       for(let j=0;j<n;j++){
         const bahia=j-inicio,inicioJ=j*ancho,finJ=inicioJ+ancho
         if(uso!==5&&(bahia+12+estilo)%3===0){
           plano(inicioJ,finJ,corte,fin);continue
         }
         let margen=[.18,.095,.145,.145][estilo],base=estilo===1?.22:.31
         if(serie===1||serie===5)margen+=.063
         if(serie===6||serie===3){margen=.05;base=.24}
         if(serie%2===0&&(bahia+8)%3===1){margen+=.05;base+=.081}
         const a=inicioJ+margen*ancho,e=finJ-margen*ancho
         const l=corte+base*paso,h=corte+(.806+serie%3*.024)*paso,r=-.167
         plano(inicioJ,finJ,corte,l);plano(inicioJ,finJ,h,fin)
         plano(inicioJ,a,l,h);plano(e,finJ,l,h);plano(a,e,l,h,r,true)
         b.face('urbano',[punto(a,l,0),punto(a,h,0),punto(a,h,r),punto(a,l,r)],retorno,liso)
         b.face('urbano',[punto(e,l,r),punto(e,h,r),punto(e,h,0),punto(e,l,0)],retorno,liso)
         b.face('urbano',[punto(a,h,r),punto(a,h,0),punto(e,h,0),punto(e,h,r)],oscuro,liso)
         b.face('urbano',[punto(a,l,.082),punto(a,l,r),punto(e,l,r),punto(e,l,.082)],piedra,liso)
       }
       plano(0,L,fin,alto)
     }
     if(franjas.length){
       // El sombreado de los vanos genéricos solo se corta a nivel de
       // calle. Conserva el módulo superior y el ladrillo entre locales.
       const tope=Math.min(bajo+paso,corte)
       if(corte>tope+.01)plano(0,L,tope,corte)
       for(let j=0;j<n;j++){
         const s=j*ancho
         if(!ocupado(s+ancho/2,ancho-.06)){plano(s,s+ancho,bajo,tope);continue}
         const a=u0+j+512,e=a+1,h=v0+(tope-bajo)/paso
         b.face('urbano',[punto(s,base,0),punto(s,tope,0),punto(s+ancho,tope,0),punto(s+ancho,base,0)],color,[a,cota,a,h,e,h,e,cota])
       }
     }else if(inicio<0)plano(0,L,bajo,corte)
     else{
       const a=entrada-ancho*.355,e=entrada+ancho*.355,y=bajo+paso*.806
       // La entrada empotrada corta sólo la primera planta. El paño
       // superior comparte la misma referencia de altura de extremo a extremo.
       const t=Math.min(bajo+paso,corte)
       plano(0,a,bajo,t);plano(e,L,bajo,t);plano(a,e,y,t);plano(a,e,bajo,y,fondo)
       if(corte>t+.01)plano(0,L,t,corte)
       b.face('urbano',[punto(a,bajo,0),punto(a,y,0),punto(a,y,fondo),punto(a,bajo,fondo)],aluminio,liso)
       b.face('urbano',[punto(e,bajo,fondo),punto(e,y,fondo),punto(e,y,0),punto(e,bajo,0)],aluminio,liso)
       b.face('urbano',[punto(a,y,fondo),punto(a,y,0),punto(e,y,0),punto(e,y,fondo)],piedra,liso)
     }
     // Chapas y montantes enrasados en la fachada. La cara posterior
     // queda contra el muro y los montantes rematan bajo el dintel.
     const cara=(p,c,uv=liso)=>b.face('urbano',p,c,uv)
     const panel=(a,e,l,h,d,c,uv=liso)=>cara([punto(a,l,d),punto(a,h,d),punto(e,h,d),punto(e,l,d)],c,uv)
     const cornisa=(a,e,y,h,d,c)=>{
       panel(a,e,y,y+h,d,c)
       cara([punto(a,y,0),punto(a,y,d),punto(e,y,d),punto(e,y,0)],c)
     }
     const pieza=(s,y,w,h,d,c,atras=0,tapas=false,uv=liso)=>{
       const a=s-w*.5,e=s+w*.5,l=y-h*.5,t=y+h*.5
       const A=punto(a,l,d),B=punto(a,t,d),C=punto(e,t,d),D=punto(e,l,d)
       const E=punto(a,l,atras),F=punto(a,t,atras),G=punto(e,t,atras),H=punto(e,l,atras)
       cara([A,B,C,D],c,uv);cara([E,F,B,A],c);cara([D,C,G,H],c)
       if(tapas){cara([B,F,G,C],c);cara([E,A,D,H],c)}
     }
     const dintel=bajo+.806*paso,comercio=uso===3||uso===2
     // Una planta comercial conserva sus avisos y accesos. Los relieves
     // de los pisos superiores pueden rematar por encima de los locales.
     const superior=individual&&plantas>1&&['franjas','balcones','aletas'].includes(ficha.detalle)
     // Resolver la prioridad por arista. Un hito del norte puede abarcar
     // varios costados de una esquina o los retranqueos de la misma fachada.
     const frenteNorte=norte&&(i===(norte.frente<0?principal:norte.frente)||
         id===1155321583&&(i===3||i===7||i===11)||
         id===759592110&&(i===4||i===6)||id===1850989635&&i===8||
         id===265130075&&i===5||id===1332542490&&L>6)
     const personalizado=!enAutopista&&ficha&&i===ficha.frente&&(individual||!frenteNorte)&&(!franjas.length||superior)
     if(personalizado)relieveFrente(ficha,{id,cara,punto,pieza,panel,cornisa,L,n,paso,plantas,alto,entrada,estilo,serie,acceso:inicio>=0})
     const adornar=!parque11A.has(id)
     cornisaExterior(b,punto,ring,lados,i,L,alto,alero,remate)
     if(!franjas.length&&inicio>=0){
       // En estos tres linderos el predio que cierra el paso se carga
       // con el sector adyacente y no figura en el índice local.
       if(!patio&&(uso<2||uso===5)&&id!==469596227&&id!==1494699634&&id!==828664263){
         acceso(sector,suelo,x+u*entrada,z+v*entrada,u,v,Math.min(1.19,ancho*.374),false,peatonal)
         if(!peatonal&&inicio+1<n)acceso(sector,suelo,x+u*(entrada+ancho),z+v*(entrada+ancho),u,v,Math.min(1.85,ancho*.425),true)
       }
       const marco=estilo===1?0x573e30:oscuro
       const paño=ancho*.71,a=entrada-paño*.5,e=a+paño
       const profundo=plantas>=5&&serie%2===0
       const anchoJ=profundo?.29:.143,retorno=profundo?.36:.191
       // En los bloques entre la 11 y la Séptima, partir los vanos anchos
       // según la luz útil de la huella. Las hojas quedan detrás del lindero.
       const px=x+u*entrada,pz=z+v*entrada
       const doble=!patio&&uso<=2&&plantas>=5&&paño>=2.08&&pz> -335&&pz<58&&
         px>652&&px<1158+Math.max(0,-pz-55)*.186
       const hoja=Math.min(oficina?.98:.891,paño*.38)
       for(const lado of [-1,1]){
         pieza(entrada+lado*(paño*.5+anchoJ*.33),(dintel+.064)*.5,anchoJ,dintel-.064,retorno,marco,0,false,adornar?jamba:liso)
         pieza(entrada+lado*.09,1.39,.032,.56,fondo+.071,aluminio,fondo)
         if(doble){
           const montante=entrada+hoja*lado,h=dintel-.409
           const metal=oficina?0x505b62:estilo===1?0x785941:0x3b4042
           pieza(montante,(h+.378)*.5,.057,h-.378,fondo+.064,metal,fondo)
           const centro=entrada+hoja*lado*.5
           panel(centro-hoja*.452,centro+hoja*.452,.389,.558,fondo+.034,metal)
           panel(centro-hoja*.452,centro+hoja*.452,1.218,1.267,fondo+.021,0xabaeaa)
           panel(montante-.016,montante+.016,h-.39,h-.098,fondo+.071,0xffe4b2,luz)
         }
       }
       const vuelo=oficina?1.29:comercio?.94:plantas>2?.72+.08*(serie%4):.47
       const borde=profundo?.28:.16
       pieza(entrada,dintel+.061,paño+2*borde,.144,vuelo,marco,0,true)
       panel(a-borde,e+borde,dintel+.083,dintel+.123,vuelo+.018,remate)
       // Luz lineal bajo el voladizo y peldaño continuo hasta el zaguán.
       cara([punto(entrada-.47,dintel-.019,.143),punto(entrada-.47,dintel-.019,.284),
          punto(entrada+.47,dintel-.019,.284),punto(entrada+.47,dintel-.019,.143)],0xffe4b2,luz)
       cara([punto(entrada-.62,.383,.194),punto(entrada-.62,.383,fondo+.064),
          punto(entrada+.62,.383,fondo+.064),punto(entrada+.62,.383,.194)],0x302f2a)
       panel(a,e,dintel-.455,dintel-.403,fondo+.052,marco)
       pieza(entrada,.198,paño+.142,.358,.396,0x96928a,fondo,true)
       // Alinear la placa con la cara de la jamba. Así no flota en los
       // predios estrechos ni invade el módulo del garaje contiguo.
       if(adornar){
         const inter=e+anchoJ*.33,w=profundo?.087:.065
         panel(inter-w,inter+w,1.382,1.713,retorno+.016,oscuro)
         panel(inter-w+.008,inter+w-.008,1.392,1.703,retorno+.024,0x8c9091,citofono)
       }else{
         const inter=e+(profundo?.333:.21)
         panel(inter-.079,inter+.079,1.406,1.695,.052,oscuro)
         panel(inter-.054,inter+.054,1.597,1.67,.059,0x989e9f)
       }
     }
     const zocalo=serie%2?0x685f56:0x535455
     const baseP=(a,e)=>{
       if(e-a<=.18)return
       const t=comercio?.271:.493+.045*(serie%3)
       enchape[4]=enchape[6]=4+Math.max(1,Math.round((e-a)/(oficina?1.29:.862)))
       panel(a,e,.011,t,.074,zocalo,adornar?enchape:liso)
       cara([punto(a,t,.074),punto(a,t,0),punto(e,t,0),punto(e,t,.074)],0x827d76)
     }
     if(inicio<0)baseP(0,L)
     else{
       baseP(0,entrada-ancho*.38)
       baseP(entrada+ancho*(!peatonal&&(uso<2||uso===5||uso===6)?1.48:.38),L)
     }
     // Los predios cotejados conservan su material y su modulación. El
     // relieve sigue los vanos del shader, incluso donde cambia el antepecho.
     if(i===principal&&(acabadosMedidos.has(id)||acabadosPrioritarios.has(id))){
       const cinta=oficina&&serie!==1||uso===4&&estilo===2
       const perfileria=[0x4d5658,0x575758,0x6e7472,0x374349][serie%4]
       if(!franjas.length&&ancho>2.28){
         // Plafón, tirantes y dos luminarias empotradas sobre el zaguán.
         const vuelo=oficina?1.29:comercio?.94:plantas>2?.72+.08*(serie%4):.47
         for(const lado of [-1,1]){
           const s=entrada+lado*ancho*.283
           pieza(s,dintel+.29,.047,.336,.08,perfileria,0,true)
           const y=dintel+.134,h=y+.29
           const t=vuelo*.85
           for(const d of [-.019,.019]){
             const puntos=[punto(s+d,h,.054),punto(s+d,h+.04,.054),punto(s+d,y+.04,t),punto(s+d,y,t)]
             cara(d>0?puntos:puntos.reverse(),perfileria)
           }
           const a=s-.081,e=s+.081
           cara([punto(a,dintel-.015,t-.14),punto(a,dintel-.015,t),punto(e,dintel-.015,t),punto(e,dintel-.015,t-.14)],0xffe5b2,luz)
         }
       }
       if(cinta){
         // Tapajuntas verticales y pequeñas sombras entre ventanales.
         const y=bajo+paso+.05
         if(plantas>1){
           for(let j=1;j<n;j++){
             if(serie%3===0&&j%2||oficina&&n>4&&(j===1||j===n-1))continue
             pieza(j*ancho,(y+alto)*.5,.064,alto-y,.104,perfileria)
           }
           for(let f=1;f<plantas;f++){
             const c=bajo+paso*(f+(serie===0||serie===4?.12:.216))
             cornisa(.045,L-.045,c-.077,.075,.117,perfileria)
           }
         }
       }else if(uso===3&&plantas>1){
         // La galería comercial deja libres las vitrinas y sus avisos.
         for(let f=1;f<plantas;f++){
           const y=bajo+paso*f
           pieza(L*.5,y+.14,L-.08,.16,.25,perfileria,0,true)
           panel(.04,L-.04,y+.167,y+.202,.26,aluminio)
         }
         for(let j=1;j<n;j+=2){
           const y=bajo+paso+.24
           pieza(j*ancho,(y+alto)*.5,.091,alto-y,.138,perfileria)
         }
       }else if(uso<2||uso===5){
         // Repisas y pasamanos con retorno lateral. Evitar superponer
         // repisas al vano rehundido o a la caja vertical de escaleras.
         for(let j=0;j<n;j++){
           const modulo=j-inicio,centro=(j+.5)*ancho
           const balcon=uso!==5&&(modulo+12+estilo)%3===0
           if(balcon){
             const w=ancho*(serie%2?.858:.947),d=.626+.099*(serie%4)
             for(let f=1;f<Math.min(plantas,10);f++){
               const y=bajo+paso*(f+.038)+1.046
               pieza(centro,y,w+.045,.058,d+.002,perfileria,d-.077,true)
             }
             continue
           }
           let margen=[.18,.095,.145,.145][estilo],pie=estilo===1?.22:.31
           if(serie===1||serie===5)margen+=.063
           if(serie===6||serie===3){margen=.05;pie=.24}
           if(serie%2===0&&(modulo+8)%3===1){margen+=.05;pie+=.081}
           const w=Math.min(ancho-.05,ancho*(1-2*margen)+.138)
           if(plantas>=5&&(modulo+serie+8)%4===0&&serie!==1)continue
           for(let f=vanos?2:1;f<Math.min(plantas,7);f++){
             pieza(centro,bajo+paso*(f+pie)-.045,w,.086,.122,estilo===1?0xc1b9aa:0x999b9a,0,true)
           }
         }
       }
     }
     if(enAutopista)continue
     const perfil=frenteNorte&&norte.eje?norte:ficha?.eje&&i===ficha.frente?ficha:null
     if(perfil&&adornar&&(perfil.eje!==7||z>=-2950&&z<=2780))
       carpinteria(perfil,{pieza,panel,cornisa,L,n,entrada,inicio,ancho,paso,plantas,alto,dintel,franjas,id})
     if(personalizado)continue
     if(frenteNorte){
       vestirNorte(norte,{id,cara,punto,pieza,panel,cornisa,L,n,paso,plantas,alto,entrada,acceso:inicio>=0,locales:franjas.length})
       continue
     }
     if(plantas>2&&serie%3===0)for(let j=1;j<n;j+=2){
       pieza(j*ancho,(alto+bajo+paso)*.5,oficina?.29:.16,alto-bajo-paso,.171,serie===0?oscuro:piedra)
     }
     if(comercio){
       const toldo=toldos[(semilla>>>9)%toldos.length]
       cornisa(0,L,dintel+.143,.384,oficina?.344:.173,oficina||serie%2===0?oscuro:toldo)
       if(oficina&&serie!==1){
         // Viseras horizontales sobre la cinta de ventanas y aletas en los extremos.
         const salto=serie===2||serie===6?1:3
         for(let f=2;f<plantas;f+=salto)cornisa(0,L,bajo+paso*f-.181,.122,.345,remate)
         if(n>4)for(const j of [1,n-1]){
           pieza(j*ancho+.14,(alto+bajo+paso)*.5,.225,alto-bajo-paso,.43,remate)
         }
       }
       for(let j=0;j<n;j++){
         const s=(j+.5)*ancho
         if(!oficina&&j!==inicio&&serie!==4&&serie!==1&&!ocupado(s,ancho)){
           const a=s-ancho*.448,e=s+ancho*.448,h=dintel+.089,t=h-.308,d=.589+.095*(serie%3)
           const A=punto(a,h,0),B=punto(e,h,0),C=punto(e,t,d),D=punto(a,t,d)
           cara([D,A,B,C],toldo);cara([C,B,A,D],toldo)
           panel(a,e,t-.128,t,d,toldo)
           cara([punto(a,t-.128,0),A,D],toldo,ladoToldo);cara([punto(e,t-.128,0),C,B],toldo,ladoToldo)
         }
         if(j>0&&!ocupado(j*ancho,.12))pieza(j*ancho,(.033+dintel)*.5,oficina?.264:.126,dintel-.033,oficina?.311:.187,aluminio)
       }
     }else if(uso<=1||uso===5){
       if(plantas>1&&(serie%2||plantas<3))cornisa(0,L,bajo+paso-.09,.132,.186,remate)
       if((serie===2||serie===6)&&plantas>2)for(let f=1;f<Math.min(plantas,10);f++)
         cornisa(0,L,bajo+paso*f-.074,.15,.202,remate)
       if(!peatonal&&inicio>=0&&inicio+1<n&&!ocupado(entrada+ancho,ancho))cornisa(entrada+ancho*.538,entrada+ancho*1.462,dintel,.17,.21,estilo===1?0x573e30:oscuro)
       for(let j=0;j<n;j++){
         if((j-inicio+12+estilo)%3!==0||uso===5)continue
         const s=(j+.5)*ancho,w=ancho*(serie%2?.858:.947),a=s-w*.5,e=s+w*.5
         const d=.626+.099*(serie%4),r=d-.042,m=Math.max(2,Math.round(w/1.196))
         const cristal=estilo===1?0x5d625e:0x54676b,k0=aspecto.generico?1024:0
         for(let f=1;f<Math.min(plantas,10);f++){
           const y=bajo+paso*(f+.038),h=y+1.026
           cornisa(a,e,y-.154,.154,d,remate)
           panel(a,e,y,h,r,cristal,[k0,-7,k0,-6,k0+m,-6,k0+m,-7])
           for(const [q,r1,r2] of [[a,0,r],[e,r,0]]){
             cara([punto(q,y,r1),punto(q,h,r1),punto(q,h,r2),punto(q,y,r2)],cristal,[k0,-7,k0,-6,k0+1,-6,k0+1,-7])
             cara([punto(q,y-.154,r1),punto(q,y,r1),punto(q,y,r2),punto(q,y-.154,r2)],remate)
           }
         }
       }
     }else if(uso===7||uso===4){
       for(let j=1;j<n;j++)pieza(j*ancho,(alto+.029)*.5,.232,alto-.029,.196,remate)
     }
   }
 }
}
