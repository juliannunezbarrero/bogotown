import {museoTM,interior127,andenVerde} from './sedes.js'
import {prepararCupe} from './coupe.js'
import {inflar} from './inflar.js'
import {altura} from './relieve.js'
import {invasionTM} from './carrilTM.js'
import {bloqueoTM} from './pisoTM.js'
import {hueco94,islote94} from './hundido.js'
import {excavado} from './desniveles.js'
import {rutaPeatonal} from './carriles.js'
import {separadores} from './franjaSeparador.js'
import {bloqueo,carrilParalelo,fueraCalzada} from './espacio.js'
import {cambios,tocaPoste} from './calzadaCerrada.js'
import {enCorredor} from './cierreBavaria.js'
import {T,scene,mobile,hour} from './render.js'
import {cars,sports} from './cars.js'
import {modeloPersona,escenaEditable,personaDe,anticiparPersona} from './modelosPersonas.js'
import {entraAlTren,pasosTren} from './calzadaCerrada.js'

export async function bytes(file,signal){
 const r=await fetch('calle/'+file+'.bin'+(file==='coupe'?'?m=cpe2':''),{signal})
 if(!r.ok)throw Error(file+' '+r.status)
 const buf=await r.arrayBuffer()
 if(new Uint8Array(buf)[0]!==31)return buf
 return inflar(buf)
}
let iniciado=false,cargaCoche=0
function coche(p){
 const q=cars[0]
 if(q.sport||cargaCoche>performance.now())return
 // El cupé se descarga por separado. Prepararlo antes del umbral de los
 // autos detallados para que no llegue tarde al volver a la Carrera 16.
 const x=q.x-p.x,z=q.z-p.z,r=mobile?86:118
 if(x*x+z*z>r*r){
  const avance=p.seat?(p.v||0)*2:0
  if(!avance||(x-avance*sin(p.a))**2+(z+avance*cos(p.a))**2>r*r)return
 }
 cargaCoche=Infinity
 Promise.all([fetch('coupe.json?m=cpe2').then(r=>r.json()),bytes('coupe')])
  .then(([info,data])=>prepararCupe(info,data))
  .then(sports)
  .catch(e=>{console.warn(e);cargaCoche=performance.now()+10000})
}
// Rutas de andén. Los dos primeros perfiles se comparten en la 16.
// Los perfiles de oficina se incorporan al salir hacia la 15 o la 17.
const rutas=[
 [0,5.49,-202,5.51,-150],[1,-5.39,-119,-5.38,-75],[1,5.23,-16,5.4,-75],[0,-5.76,-58,-5.55,-16],
 [2,-95.42,-175,-96.19,-114],[3,-83.34,-99,-82.19,-172],[1,-85.12,-56,-84.52,-12],[3,-94.98,-209,-95.3,-185],
 [0,-73,-5.92,-15,-5.45],[2,-9,5.59,-56,5.02],[3,20,-5.35,60,-5.1],[0,82,6.8,42,6.3],
 [1,-10,-234.04,-67,-234.07],[2,-76,-223.53,-26,-223.78],[0,21,-223.53,72,-223.2],[3,76,-234.31,35,-234.46],
 [2,103.86,-220,103.43,-149],[1,105.7,-158,105.94,-221],[3,86.81,-181,86.64,-219],[0,85.92,-216,85.54,-165],
 [1,103.6,-118,103.9,-67],[2,105.51,-19,105.5,-76],[0,86.9,-20,87.16,-96],[3,85.06,-80,85.36,-36],
 [2,87.72,-101,87.89,-158],[1,101.04,-96,101.04,-96],[0,101.5,-175,101.5,-175],[3,82.88,-9,82.88,-9],
 [1,6.39,-9.53,6.39,-9.53],
 [0,387,-148.45,402,-148.45],[1,419,-148.49,407,-148.49],[3,424,-148.34,443,-148.34],
 [2,397,-133.08,432,-133.08],[1,412.3,-133.74,412.3,-133.74],[0,422,-132.74,422,-132.74],
 [3,434,-133.22,445,-133.22],[0,452,-148.33,474,-148.33],[2,466,-147.35,455,-147.35],
 [2,108,-133.26,136,-133.26],[1,123,-143.96,108,-143.96],[3,106,-144,106,-144]
].map(([tipo,x,z,u,v],i)=>({tipo,x,z,u,v,suelo:x>350?(z< -140?.314:.315):x>105&&z< -128&&z> -146?.31:
  x>4&&x<8?.32:x>82&&x<108?.316:z> -9||z< -222?.299:.304,len:Math.hypot(u-x,v-z),f:((i*.618+.22)%1),vel:1.035+(i%7)*.065}))
// Conversación en la acera comercial de la 93A. Los pasos se desfasan aunque
// compartan dirección y velocidad para que las dos figuras no marchen al unísono.
const pareja93=rutas.find(q=>q.x===434&&q.z===-133.22)
Object.assign(pareja93,{par:7,lado:-1,vel:1.11})
rutas.push({...pareja93,tipo:2,z:-132.53,v:-132.53,lado:1})
// Casaloma: el andén de andenes16 está a 32,5 cm y la baldosa a 34,2.
// A 30,4 cm quedaba enterrada incluso la sombra de contacto.
const casaloma=rutas.find(q=>q.x===-5.39&&q.z===-119)
casaloma.suelo=.325
// Bordillos opuestos de la 15. La fase peatonal empieza después de
// despejar las dos calzadas y no avanza al descargar el sector.
for(const [cruce,x,z] of [[0,87.2,-7.3],[1,87.9,-222.1]]){
 rutas.push({tipo:cruce,x,z,u:x+15.4,v:z,len:15.4,f:0,vel:1.65,suelo:.305,cruce})
}
// Esta usuaria espera en el andén y recorre los últimos metros hasta
// la puerta del taxi sólo después de que éste se ha detenido.
rutas.push({tipo:2,x:101.6,z:-99.6,u:100.17,v:-102.8,len:3.51,f:0,vel:1.23,suelo:.309,pasajera:true})
const plantillas=new Map(),clases=new Map()
// Cada peatón conserva su clase en q.tipo (medidas y paso) y usa la plantilla
// q.modelo: una persona realista de esa clase o, si no hay, el modelo anterior.
const plantillaDe=q=>q.modelo??=personaDe(q.tipo,Math.imul(Math.round(q.x*137+q.z*197+q.u*167+q.v*31),2654435761)>>>7)
let deps,pendiente=null,prox=0,sombra
async function cargar(k){
 pendiente=k
 try{
  deps??=import('./BufferGeometryUtils.js')
  const [{mergeGeometries},modelo]=await Promise.all([deps,modeloPersona(k)])
  // El modelo realista ya llega unido. Clonar los huesos, compartir la
  // geometría inmutable y la textura con los demás usos del mismo personaje.
  const gltf={...modelo,scene:modelo.asset?.extras?.realista?modelo.clone(modelo.scene):escenaEditable(modelo)}
  mergeGeo=mergeGeometries
  let inicio=performance.now()
  const unido=await unir(gltf,mergeGeo,()=>{
   if(performance.now()-inicio<4)return
   return new Promise(r=>setTimeout(r,0)).then(()=>{inicio=performance.now()})
  })
  plantillas.set(k,{gltf,clone:modelo.clone,ciclos:ciclos(gltf),...unido})
  if(unido.realista)void cargarLejos(k)
  clases.set(gltf.asset?.extras?.realista?gltf.asset.extras.tipo??0:k,k)
 }catch(e){console.warn(e);prox=performance.now()+10000}finally{pendiente=null}
}

// Nivel lejano de la persona realista (source/personas/lejos.mjs): ~1.300
// triángulos con los mismos vértices, la misma piel y la misma textura; solo
// cambia el índice. Se usa a más de LEJOS m. ?peatonesLejos=m lo cambia.
const LEJOS=Number(new URLSearchParams(globalThis.location?.search||'').get('peatonesLejos')||40)
async function cargarLejos(k){
 try{
  const r=await fetch('calle/'+k+'.lejos.bin',{priority:'low'})
  if(!r.ok)return
  const indice=new Uint16Array(await r.arrayBuffer()),p=plantillas.get(k)
  const cuerpo=p?.gltf.scene.getObjectByProperty('isSkinnedMesh',true)
  if(!cuerpo)return
  const geo=new T.BufferGeometry()
  for(const [n,a] of Object.entries(cuerpo.geometry.attributes))geo.setAttribute(n,a)
  geo.setIndex(new T.BufferAttribute(indice,1))
  p.cerca=cuerpo.geometry;p.lejos=geo
 }catch{}
}

// brazos() reemplaza por completo los giros del húmero y del codo.
// Al caminar, apoyar() también resuelve muslo, tibia y pie. Mantener
// las piernas del clip de reposo y los tiempos originales de ambos.
function ciclos(gltf){
 const clips={}
 for(const c of gltf.animations){
  if(c.name!=='Walk'&&c.name!=='Idle')continue
  const pistas=c.tracks.filter(({name})=>
   !/^(Upper|Lower)Arm_[LR]\.quaternion$/.test(name)&&
   (c.name!=='Walk'||!/^(UpperLeg|LowerLeg|Foot)_[LR]\.quaternion$/.test(name)))
  clips[c.name]=new T.AnimationClip(c.name,c.duration,pistas,c.blendMode)
 }
 return clips
}

// Una sola malla animada por peatón conserva los UV originales y la trama de cada prenda.
const camisetas=[0x486785,0x8a3432,0x2b554e,0xe5ddd0,0x292838,0xc57c3e,0x335066,0x514b49]
const prendas=[0xd49834,0x792d41,0xe0d7cb,0x527063,0x456090,0xb45d4a,0x343340,0x978078]
const sastres=[0x343840,0x394b60,0x243146,0x574e4c,0x2c3034,0x454957,0x625d56,0x533143]
const pelo=[0x36291e,0x4c382c,0x683921,0x241d19,0x915d3c,0x392623,0x483027,0x756357]
const telas={hair:1,denim:2,oxford:2,jersey:3,rib:3,suiting:3,mesh:4,leather:4}
const paleta=(a,s)=>a[s%a.length]
// El ancho del filtro también depende de la huella del píxel en el tejido.
// Así se pierden primero las costuras, luego el dibujo y por último el color.
const costura=`
float ribete(float x,float r,float aa){
 return (1.-smoothstep(max(0.,r-aa),r+aa,abs(x)))*min(1.,r/aa);
}
vec3 confeccion(vec3 c){
 float x=corte.x,y=corte.y,z=corte.z,a=abs(x),zona=floor(corte.w+.5);
 float aa=max(.00055,.56*max(fwidth(y),fwidth(x)));
 float cerca=1.-smoothstep(.007,.024,aa);
 if(cerca<=0.&&zona!=9.)return c;
 float h=moda.w-y;
 float frente=smoothstep(.018,.06,z);
 float puno=moda.z-(a*.643-y*.766);
 vec3 tela=c;
 if(zona==1.||zona==2.){
   bool manga=zona==2.;
   float cuello=h+min(.081,4.2*x*x);
   float bajo=moda.x==1.?.956:.998;
   float distancia=manga?puno:min(y-bajo,cuello);
   float borde=manga?(moda.x==1.?.054:.019):(h<.16?.048:.031);
   float goma=1.-smoothstep(borde-aa,borde+aa,distancia);
   if(moda.y==4.){
     // Chaqueta abierta. La camiseta interior asoma entre las dos cremalleras.
     float bordeCierre=.046+.03*smoothstep(.17,.45,h)+.024*(1.-smoothstep(.04,.16,h));
     float abertura=frente*(1.-smoothstep(bordeCierre-aa,bordeCierre+aa,a));
     tela=mix(tela,vec3(.64,.61,.56),abertura);
     tela*=1.-.38*frente*ribete(a-bordeCierre-.009,.009,aa);
     tela=mix(tela,hilo,.74*frente*ribete(a-bordeCierre,.0033,aa));
     tela*=1.-.4*frente*ribete(a-.146+.19*(h-.38),.004,aa)*ribete(h-.38,.055,aa);
   }else if(moda.y==1.){
     // Greca tejida alrededor del canesú y dos vueltas en los puños.
     float arco=h-.38*a;
     float v=manga?puno-.023:arco-.126;
     float hiloV=ribete(abs(v)-(manga?.011:.035),.0037,aa);
     if(!manga){
       float diamante=abs(fract(x*18.+.5)-.5)+abs(v)*18.;
       hiloV=max(hiloV,ribete(diamante-.39,.092,aa*22.));
       hiloV=max(hiloV,ribete(diamante,.105,aa*22.));
     }
     tela=mix(tela,hilo,.83*hiloV);
   }else if(moda.y==2.){
     float nivel=manga?(moda.x==1.?.596:.258)-puno:h;
     float banda=ribete(nivel-.191,.038,aa)+ribete(nivel-.245,.006,aa);
     tela=mix(tela,hilo,.72*banda);
   }else if(moda.y==3.&&!manga){
     float cierre=frente*(1.-smoothstep(.135,.145,h));
     tela*=1.-.37*frente*ribete(a-.019,.002,aa)*cierre;
     tela=mix(tela,hilo,.76*frente*cierre*ribete(length(vec2(x,mod(h,.044)-.022)),.0054,aa));
   }else if(!manga&&moda.y==0.){
     float bolsillo=max(abs(x-.087),abs(h-.232)-.014);
     tela*=1.+frente*(.15*(1.-smoothstep(.044,.047,bolsillo))-.35*ribete(bolsillo-.045,.002,aa));
   }
   tela*=1.-.26*goma-.31*ribete(distancia-borde,.0027,aa);
   tela+=hilo*.058*ribete(distancia-borde-.005,.0014,aa);
 }else if(zona==3.){
   float largo=moda.x==1.?.96:1.005;
   float arriba=largo-y;
   float costado=ribete(z+.024,.004,aa)*smoothstep(.09,.12,a);
   float bolsillo=ribete(arriba+.91*a-.211,.003,aa)*frente*smoothstep(.089,.104,a);
   float lavado=exp(-24.*(arriba-.205)*(arriba-.205))*frente;
   float rodilla=abs(y-.445+.27*(a-.09));
   tela*=1.+.61*lavado+.29*(1.-smoothstep(0.,.084,rodilla))-.28*ribete(arriba-.036,.006,aa);
   tela+=vec3(.25,.16,.088)*max(bolsillo,costado);
 }else if(zona==4.||zona==9.){
   float cruce=moda.x==2.?.278:.230;
   float interior=.06-h*.197;
   float solapa=a-interior-.042+.015*ribete(h-.073,.009,aa);
   float escote=1.-smoothstep(cruce,cruce+.035,h);
   float abertura=frente*(1.-escote);
   vec3 saco=tonos[4]*(1.+frente*escote*(.31*(1.-smoothstep(-.004,.005,solapa))-.51*ribete(solapa,.0035,aa)));
   if(zona==9.){
     float linea=a-.031-h*.45;
     float cuello=smoothstep(-.004,.004,min(.079-h-.95*a,linea));
     vec3 blusa=c*(.90+.29*cuello-.34*ribete(linea,.0025,aa)*(1.-smoothstep(.02,.063,h)));
     tela=mix(blusa,saco,smoothstep(interior-.002,interior+.001,a));
     tela*=1.-.32*ribete(a-interior,.0028,aa);
     return tela;
   }
   tela=saco;
   tela*=1.-.54*abertura*ribete(x+.016,.003,aa);
   float boton=length(vec2(x-.006,abs(h-cruce-.087)-.043));
   tela=mix(tela,hilo,.36*abertura*ribete(boton,.0083,aa));
   float bolsillo=ribete(a-.126,.048,aa)*ribete(h-.43+.13*a,.011,aa);
   tela*=1.-.35*frente*bolsillo;
   if(moda.y==2.)tela+=hilo*frente*.64*ribete(x-.125,.03,aa)*ribete(h-.197-.18*x,.007,aa);
 }else if(zona==5.)tela*=1.-.43*ribete(puno-.018,.0036,aa);
 else if(zona==6.)tela*=1.-.23*frente*ribete(a-.102,.004,aa);
 else if(zona==7.)tela*=1.-.29*ribete(y-.534,.004,aa);
 else if(zona==8.){
   if(moda.y>0.)tela=mix(tela,hilo,.42*ribete(mod(y-.61*x,.038)-.019,.003,aa));
   tela*=1.-.41*ribete(y-1.491,.003,aa);
 }
 return mix(c,tela,cerca);
}
`
function vestir(m,q,modelo){
 if(modelo.realista){
  // La persona realista trae cara, piel y ropa en su textura: no lleva
  // confección ni rasgos generados. Solo varía un poco la exposición.
  m.userData.tejidos=modelo.maps
  m.color.setScalar(.93+(q.id%15)*.01)
  q.holgura=0;q.guino={value:0};q.peinado=new T.Vector2(1,0)
  return
 }
 const s=q.id,indice=(s>>>6)%8,tonos=modelo.base.map(a=>a.color.clone())
 // Cada plantilla tiene pigmentación propia, horneada en el mapa de la
 // cara y en el color de las manos. Convertir ambas al mismo tono objetivo.
 const paletaPiel=[0xeebd98,0xb87452,0xe3ab83,0x754535,0xf0c5aa,0xa56548,0xd19168,0x603c31,
  0xedb592,0x995b43,0xd79b7e,0x774937,0xbd896a,0xe1b193,0xc6835a,0x8e5f49,0xd8a777]
 const piel=new T.Color(paleta(paletaPiel,s>>>1)).multiplyScalar(.93+.017*((s>>>14)%9))
 const original=tonos[0]
 tonos[1].setRGB(piel.r/original.r,piel.g/original.g,piel.b/original.b)
 tonos[0].copy(piel)
 tonos[2].setHex(paleta(pelo,s>>>10))
 if(q.tipo<2){
  tonos[3].multiplyScalar((q.tipo?1.57:.87)*(.72+(s%5)*.22))
  tonos[4].setHex((q.tipo?prendas:camisetas)[indice])
  tonos[5].setHex(q.tipo?paleta([0xb58258,0x53372f,0x3a3332],s>>>9):paleta([0xdedede,0x303238,0x746961],s>>>10))
 }else{
  tonos[3].setHex(paleta([0xf3f1e9,0xc5d8e3,0xe5d8df,0xe6e8f0],s>>>3))
  tonos[4].setHex(sastres[indice])
  if(q.tipo===2)tonos[5].setHex(paleta([0x862b38,0x244679,0x6f553c,0x285453],s>>>9))
 }
 while(tonos.length<10)tonos.push(new T.Color())
 const mapas=modelo.maps
 m.userData.tejidos=mapas
 const facciones=new T.Vector4(((s>>>3)%17-8)/8,((s>>>8)%17-8)/8,
   q.tipo%2?0:paleta([.52,.29,0,0,.62,.13,0],s>>>21),((s>>>13)%17-8)/8)
 // Las proporciones se mantienen con la misma semilla al recargar el sector.
 const cuerpo=new T.Vector4(.79+((s>>>4)%43)*.01,.82+((s>>>11)%37)*.01,
   .78+((s>>>19)%45)*.01,((s>>>25)%9)/8)
 q.holgura=Math.max(0,cuerpo.x-1,cuerpo.y-1,cuerpo.z-1)*.34
 tonos[2].lerp(new T.Color(0x96938e),Math.max(0,cuerpo.w-.68)*2.1)
 facciones.x*=1.65;facciones.y*=1.65;facciones.w*=1.55
 const k=q.tipo
 const moda=new T.Vector4(k,(s>>>16)%(k<2?5:4),[-.8086,-.4213,-.4761,-.4687][k],[1.502,1.416,1.502,1.421][k])
 const hilo=new T.Color(tonos[4].g>.34?0x4d4b54:paleta([0xd0b692,0xbec6c6,0xe3d9bf,0xc3b7ac],s>>>22))
 q.guino={value:0}
 q.peinado=new T.Vector2(.68+((s>>>18)%9)*.084,0)
 m.onBeforeCompile=shader=>{
  shader.uniforms.tonos={value:tonos}
  shader.uniforms.guino=q.guino
  shader.uniforms.rasgos={value:facciones}
  shader.uniforms.moda={value:moda}
  shader.uniforms.hilo={value:hilo}
  shader.uniforms.peinado={value:q.peinado}
  shader.uniforms.cuerpo={value:cuerpo}
  for(let j=1;j<5;j++)shader.uniforms['tejido'+j]={value:mapas[j]}
  const comun='uniform vec4 rasgos,moda; varying vec4 vestir,corte; varying vec3 materialPersona;\n'
  shader.vertexShader=comun+'attribute vec3 prenda,acabado; uniform vec2 peinado; uniform vec4 cuerpo; uniform vec3 tonos[10];\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    // Atenuar la deformación antes de llegar a los antebrazos del rig.
    float ax=abs(position.x),alturaBase=position.y+(1.-step(1.46,moda.w))*.072;
    float ancho=1.-smoothstep(.19,.31,ax);
    float hombro=smoothstep(1.27,1.43,alturaBase)*(1.-smoothstep(1.46,1.54,alturaBase));
    float torso=smoothstep(.91,1.08,alturaBase)*(1.-smoothstep(1.30,1.46,alturaBase));
    float cadera=smoothstep(.66,.91,alturaBase)*(1.-smoothstep(.93,1.08,alturaBase));
    float dy=(alturaBase-1.08)*5.2,abdomen=exp(-dy*dy);
    float tronco=(cuerpo.x-1.)*torso,pelvis=(cuerpo.y-1.)*cadera;
    transformed.x*=1.+ancho*(tronco+pelvis+(cuerpo.z-1.)*hombro);
    transformed.z+=ancho*(position.z*(tronco*.83+pelvis*.61)+
      .115*tronco*abdomen*smoothstep(-.04,.08,position.z));
    materialPersona=acabado;
    vestir=vec4(tonos[int(prenda.x)],prenda.y);
    // La confección se fija al patrón en reposo, antes de aplicar la animación.
    corte=vec4(position,prenda.z);
    if(moda.y==4. && (prenda.z==1.||prenda.z==2.)){
     float pliegue=sin(position.y*94.+position.x*16.)*.003;
     transformed+=normal*(.012+pliegue)*smoothstep(.015,.07,moda.w-position.y);
    }
    if(prenda.y>4.5){
     float u=abs(uv.x-.5),mejilla=1.-smoothstep(.015,.14,abs(uv.y-.64));
     float nariz=mejilla*(1.-smoothstep(.008,.054,u));
     transformed.x*=1.+.068*rasgos.x*smoothstep(.56,.91,uv.y)+.18*rasgos.w*nariz
      +.20*(cuerpo.x-1.)*mejilla*smoothstep(.025,.10,u);
     transformed.y+=nariz*.0028*rasgos.y-.004*rasgos.w*smoothstep(.78,.96,uv.y);
     transformed.z+=nariz*.0037*rasgos.w;
     transformed.z+=.003*rasgos.y*exp(-110.*pow(abs(uv.y-.74),2.))*smoothstep(.075,.11,position.z);
    }else if(prenda.y>.5&&prenda.y<1.5){
     float alto=max(0.,normal.y),frente=smoothstep(.047,.096,position.z);
     float raya=position.x-.029*rasgos.x+.23*position.z;
     float onda=sin(92.*raya+4.*rasgos.y);
     float volumen=peinado.x*(.007+.003*rasgos.w+.002*onda);
     transformed+=normal*alto*volumen;
     transformed.x+=alto*rasgos.y*.017*peinado.x;
     transformed.y-=frente*(.012+.005*onda)*peinado.x+.005*alto*alto*alto;
     transformed.z+=frente*(.006+.004*onda)*peinado.x;
     materialPersona.z*=.78+.22*alto+.10*onda;
     if(moda.x==1. && position.z<-.075){
       float cola=(1.-smoothstep(1.33,1.56,position.y))*smoothstep(.08,.12,-position.z);
       transformed.x+=cola*(peinado.y+.012*rasgos.y+position.x*.29);
       transformed.y+=cola*.047*rasgos.x;
     }
     if(moda.x==3.){
       float largo=1.-smoothstep(1.456,1.522,position.y);
       transformed.y-=largo*(.027+.036*rasgos.x);
       transformed.x+=largo*(.004*sign(position.x)+.005*rasgos.y);
     }
    }
   `)
  shader.fragmentShader=comun+'uniform sampler2D tejido1,tejido2,tejido3,tejido4; uniform float guino; uniform vec4 cuerpo; uniform vec3 hilo,tonos[10];\n'+costura+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=vMapUv;
   vec3 base=vestir.rgb;
   float brilloOjo=0.;
   if(vestir.w>4.5){
     vec2 uvC=st;
     float centro=abs(st.x-.5);
     vec2 d=vec2(centro-.063-.002*rasgos.w,st.y-.499);
     // Ajustar los párpados y las comisuras sobre los UV del modelo original.
     float ojo=1.-smoothstep(.51,1.,length(d*vec2(23.,15.)));
     float boca=1.-smoothstep(.55,1.,length(vec2(centro,st.y-.755)*vec2(13.,11.)));
     uvC.x-=sign(st.x-.5)*ojo*(.006+.002*rasgos.w+d.x*.128+.0016*rasgos.y);
     uvC.y-=ojo*d.y*(.16+.055*rasgos.x);
     uvC.y+=boca*(-.019+centro*(.19+.084*rasgos.y));
     uvC.x-=(st.x-.5)*.07*boca;
     vec3 cara=texture2D(map,uvC).rgb;
     vec3 piel=texture2D(map,vec2(st.x,.55)).rgb;
     float orbita=exp(-dot(d*vec2(28.,16.),d*vec2(28.,16.)));
     float borde=smoothstep(.003,.008,abs(st.y-.504+7.*d.x*d.x));
     cara=mix(cara,piel*mix(.47,1.,borde),ojo*guino);
     brilloOjo=(1.-smoothstep(.25,1.,length(d*vec2(59.,65.))))*(1.-guino);
     float mejilla=length(vec2(centro-.079,st.y-.618)*vec2(14.,11.));
     cara*=mix(vec3(1.),vec3(1.03,.89,.87),1.-smoothstep(.0,1.,mejilla));
     // Sombra de la ceja, pómulo y línea del pelo. El iris conserva el
     // destello del mapa y cambia a castaño o avellana según la persona.
     cara*=1.-(.18+.10*cuerpo.w)*orbita-.20*smoothstep(.415,.69,centro*1.73+abs(st.y-.5));
     float edad=cuerpo.w;
     cara*=1.-edad*.11*smoothstep(.52,.57,st.y)*(1.-smoothstep(.65,.72,st.y));
     float arruga=sin((st.y+.013*rasgos.x)*310.+centro*74.)*.5+.5;
     cara*=1.-edad*.075*arruga*smoothstep(.56,.61,st.y)*(1.-smoothstep(.65,.69,st.y));
     cara*=1.-.31*(1.-smoothstep(.14,.31,st.y));
     float iris=brilloOjo*smoothstep(.015,.08,cara.b)*(1.-smoothstep(.27,.54,cara.r));
     if(moda.x==1.)cara=mix(cara,vec3(.111+.072*rasgos.y,.059+.03*rasgos.w,.027),.91*iris);
     cara*=mix(vec3(1.),vec3(.97,.81,.83),boca*.58);
     // Conservar iris y blanco del ojo al corregir el color de la textura.
     base=mix(base,vec3(1.),ojo*(1.-guino));
     float barba=smoothstep(.68,.82,st.y+centro*min(.98,centro*7.))*(1.-smoothstep(.17,.238,centro));
     barba*=1.-smoothstep(.86,1.,st.y)*.42;
     barba*=1.-boca*.87;
     float vello=fract(sin(dot(floor(st*vec2(1024.,512.)),vec2(12.931,17.719)))*41758.);
     float detalle=1.-smoothstep(.004,.024,fwidth(st.y));
     cara=mix(cara,vec3(.049,.030,.02)/base,rasgos.z*barba*(.82+detalle*.36*(vello-.5)));
     cara*=1.+detalle*.026*(vello-.5);
     cara+=vec3(.29,.24,.22)*brilloOjo*(1.-smoothstep(.001,.004,length(vec2(d.x-.003,d.y+.003))));
     base*=cara;
   }else if(vestir.w>3.5){
     base*=texture2D(tejido4,st).rgb;
     base*=.91+.32*smoothstep(.01,.075,corte.y);
   }
   else if(vestir.w>2.5||corte.w>8.5)base=confeccion(base)*texture2D(tejido3,st).rgb;
   else if(vestir.w>1.5)base=confeccion(base)*texture2D(tejido2,st).rgb;
   else if(vestir.w>.5){
    float giro=sin(st.y*2.5+rasgos.x);
    vec3 hebra=texture2D(tejido1,st+vec2(.039*giro,0.)).rgb;
    float ondas=sin(st.x*19.+1.3*giro);
    float brillo=pow(max(0.,1.-abs(normalize(vNormal).y-.45)),6.);
    base*=hebra*(1.38+.29*ondas+.38*brillo);
    base+=hebra*vec3(.038,.025,.017)*brillo;
   }
   diffuseColor.rgb*=base*materialPersona.z;
  `).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(materialPersona.x,.31,brilloOjo);')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=materialPersona.y;')
 }
 m.customProgramCacheKey=()=> 'chico-persona-10'
}
// Tramos conexos medidos en las cuatro mallas originales. Los índices
// corresponden al inicio de cada pieza, antes de fusionar los materiales.
const patronPrenda=[
 [[0,1],[950,2]],                         // camiseta, mangas
 [[0,1],[876,2]],                         // punto, mangas
 [[0,4],[1137,6],[2509,5]],               // saco, pantalón, mangas
 [[0,4],[1162,5],[1944,7]]                // blazer, mangas, falda
]
function relieveCara(p,uv,j,mujer){
 const v=uv.getY(j),u=Math.abs(uv.getX(j)-.5)
 const sur=T.MathUtils.smoothstep(v,.66,.98)
 // Relieve en metros. Con los UV de las cuatro cabezas, un paso horizontal
 // del retículo son ~9 mm en el puente de la nariz y ~7 mm en las sienes.
 const volumen=(a,b,w,h)=>Math.exp(-(((u-a)/w)**2+((v-b)/h)**2))
 const seno=volumen(.064,.5,.036,.054),ceja=volumen(.066,.415,.062,.046)
 const pomulo=volumen(.083,.602,.048,.071),barbilla=volumen(0,.878,.072,.067)
 const labio=volumen(0,.764,.043,.032),nariz=volumen(0,.638,.031,.049)
 const alaNariz=volumen(.027,.657,.018,.027),surco=volumen(.043,.738,.012,.031)
 const ojeras=volumen(.064,.526,.047,.023),frente=volumen(0,.373,.12,.052)
 const x=p.getX(j)*(1+sur*(mujer?.247:.29)+.023*pomulo)+Math.sign(p.getX(j))*.0015*alaNariz
 const y=p.getY(j)+sur*.006-.0012*barbilla
 const z=p.getZ(j)+.021*sur+.0067*nariz+.0032*ceja-.0029*seno+.0034*pomulo+.0037*barbilla+.0023*labio-.0018*surco-.0011*ojeras+.0008*frente
 p.setXYZ(j,x,y,z)
 return 1-sur*.23-.12*seno-.09*volumen(0,.694,.035,.021)
}
// Utilizamos las 24 caras de la antigua corbata plana para seguir el perfil
// de la camisa. Cada fila hereda sus pesos de animación de la tapeta.
function ajustarCorbata(g,camisa){
 const a=g.attributes,b=camisa.attributes
 const filas=[1.491,1.466,1.450,1.430,1.409,1.389,1.368,1.347,1.327,1.306,1.286,1.265,1.245]
 const guia=filas.map((y,i)=>{
  y+=.031*paso((y-1.383)/.119)
  let mejor=Infinity,id=0
  for(let j=0;j<b.position.count;j++){
   const d=Math.abs(b.position.getY(j)-y)+Math.abs(b.position.getX(j))
   if(d<mejor){mejor=d;id=j}
  }
  return {id,y:b.position.getY(id),z:b.position.getZ(id)+(i<2?.009:.005),w:i===0?.019:i===12?.0006:.009+.0009*i}
 })
 let j=0
 function punto(i,lado){
  const {id,y,z,w}=guia[i]
  a.position.setXYZ(j,w*lado,y,z);a.uv.setXY(j,w*lado*20,y*20)
  a.skinIndex.copyAt(j,b.skinIndex,id);a.skinWeight.copyAt(j,b.skinWeight,id)
  j++
 }
 for(let i=0;i<12;i++){
  punto(i,-1);punto(i+1,-1);punto(i,1)
  punto(i,1);punto(i+1,-1);punto(i+1,1)
 }
 g.computeVertexNormals()
}
// Las dos piezas duplican vértices en el corte de la camisa. Copiar la
// normal del saco elimina el escalón de luz en los bordes de las solapas.
function unirSolapa(camisa,saco){
 const a=camisa.attributes,b=saco.attributes
 const esquinas=new Map(),clave=(p,i)=>p.getX(i)+','+p.getY(i)+','+p.getZ(i)
 for(let i=0;i<b.position.count&&b.prenda.getZ(i)===4;i++){
  const k=clave(b.position,i)
  if(!esquinas.has(k))esquinas.set(k,i)
 }
 for(let j=0;j<a.position.count;j++){
  if(a.prenda.getZ(j)!==9)continue
  const i=esquinas.get(clave(a.position,j))
  if(i===undefined)continue
  a.normal.copyAt(j,b.normal,i)
  a.position.copyAt(j,b.position,i)
  a.acabado.copyAt(j,b.acabado,i)
 }
}
// Cada mano original es una manopla de 119 vértices y 216 triángulos más
// un pulgar independiente. Redistribuir el mismo presupuesto entre palma y
// cuatro dedos mantiene los pesos de Hand_L / Hand_R y el pulgar original.
const manos=[
 [[576,998],[1043,1840]],[[300,506],[542,928]],
 [[262,450],[519,900]],[[227,382],[499,860]]
]
function perfilarManos(m,k){
 const g=m.geometry,{position:p,skinIndex}=g.attributes,tri=g.index.array
 const escala=[1.088,1,1.1,1.012][k],muñeca=new T.Vector3()
 for(const [inicio,cara] of manos[k]){
  const lado=Math.sign(p.getX(inicio))
  m.skeleton.bones[skinIndex.getX(inicio)].getWorldPosition(muñeca)
  let j=inicio,f=cara*3
  function punto(u,v,z){
   p.setXYZ(j,muñeca.x+lado*escala*(.643*u+.766*v),muñeca.y+escala*(.643*v-.766*u),muñeca.z+escala*z)
   return j++
  }
  function cara3(a,b,c){
   tri[f++]=a;tri[f++]=lado>0?b:c;tri[f++]=lado>0?c:b
  }
  function aro(n,u,v,z,r,s,previo){
   const base=j
   for(let h=0;h<n;h++){
    const a=2*PI*h/n,l=(h+1)%n
    punto(u,v+r*cos(a),z+s*sin(a))
    if(previo!==undefined){
     cara3(previo+h,previo+l,base+h)
     cara3(previo+l,base+l,base+h)
    }
   }
   return base
  }
  let fila=aro(10,-.019,0,0,.016,.024)
  fila=aro(10,.013,0,0,.018,.03,fila)
  fila=aro(10,.053,.001,0,.016,.039,fila)
  fila=aro(10,.084,0,0,.012,.037,fila)
  const base=punto(-.019,0,0),centro=punto(.09,0,0)
  for(let h=0;h<10;h++){
   const l=(h+1)%10
   cara3(base,inicio+l,inicio+h);cara3(centro,fila+h,fila+l)
  }
  for(const [largo,z,r] of [[.157,.027,.0099],[.166,.008,.0101],[.159,-.011,.0095],[.14,-.027,.0085]]){
   const raiz=aro(6,.063,0,z*.84,r*.73,r*.83)
   const medio=aro(6,largo*.713,0,z,r*.98,r*.95,raiz)
   const yema=aro(6,largo-.0045,-.008,z*1.05,r*.72,r*.74,medio)
   const punta=punto(largo,-.009,z*1.05)
   for(let h=0;h<6;h++)cara3(punta,yema+h,yema+(h+1)%6)
   for(let h=1;h<5;h++)cara3(raiz,raiz+h+1,raiz+h)
  }
  // El último vértice de la costura se reutiliza como centro del reverso.
  p.copyAt(j,p,base);tri[cara*3]=j
 }
}
function unir(gltf,merge,ceder){
 const trabajo=prepararUnion(gltf,merge)
 function avanzar(){
  let pieza=trabajo.next()
  while(!pieza.done){
   const pausa=ceder?.()
   if(pausa)return pausa.then(avanzar)
   pieza=trabajo.next()
  }
  return pieza.value
 }
 return avanzar()
}

function* prepararUnion(gltf,merge){
 const piezas=[]
 gltf.scene.traverse(m=>{if(m.isSkinnedMesh)piezas.push(m)})
 if(gltf.asset?.extras?.realista){
  // Una sola malla con su textura horneada: se usa tal como llega.
  const cuerpo=piezas[0]
  cuerpo.boundingSphere=new T.Sphere(new T.Vector3(0,.83,0),1.36)
  cuerpo.frustumCulled=true;cuerpo.receiveShadow=true
  return {base:[cuerpo.material],maps:[cuerpo.material.map],realista:true}
 }
 const mapas=[],base=piezas.map(p=>p.material),cuerpo=piezas[0]
 const mujer=base[1].name.includes('Woman'),alturas=piezas[1].geometry.boundingBox
 const menton=alturas.min.y
 const k=(mujer?1:0)+(base[1].name.includes('Business')?2:0)
 const piezasRopa=gltf.asset?.extras?.patronPrenda??patronPrenda[k],finManga=[-.8086,-.4213,-.4761,-.4687][k]
 function prepararPieza(m,i){
  const g=m.geometry,n=g.attributes.position.count,mapa=m.material.map
  const t=mapa?(i===1?5:telas[mapa.name]):0
  if(t===undefined)throw Error('Tejido sin índice '+mapa.name)
  if(t)mapas[t]=mapa
  if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(n*2),2))
  const prenda=new Uint8Array(3*n),acabado=new Uint8Array(3*n)
  const p=g.attributes.position,uv=g.attributes.uv,normal=g.attributes.normal
  if(i===0)perfilarManos(m,k)
  if(i===5&&k===2)ajustarCorbata(g,piezas[3].geometry)
  const rugosidad=t===1?.63:t===4?.52:i===0||i===1?.68:base[i].roughness
  let zona=i===3&&k<2?3:i===5&&k===2?8:0,tramo=0
  for(let j=0;j<n;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
   if(i===4&&tramo<piezasRopa.length&&j===piezasRopa[tramo][0])zona=piezasRopa[tramo++][1]
   if(k>=2&&i===3)zona=Math.abs(x)<.14?9:0
   let luz=1
   if(i===1){
    luz=relieveCara(p,uv,j,mujer)
   }else if(i===0&&Math.abs(x)<.113&&y>menton-.112&&y<menton+.047){
    const cuello=T.MathUtils.smoothstep(y,menton-.112,menton-.049)
    p.setX(j,x*(1-cuello*(mujer?.19:.161)))
    p.setZ(j,z*(1-cuello*.13))
    luz=.87-.35*cuello
   }else if(i===0&&Math.abs(x)>.42){
    // Ahuecar la mano en el eje del antebrazo sin desplazar el puño.
    const distancia=Math.abs(x)*.643-y*.766+[.403,.393,.407,.397][k]
    const curva=.038*Math.max(0,(distancia-.052)/.123)**2
    p.setXYZ(j,x-Math.sign(x)*1.02*curva,y-.18*curva,z+.15*curva)
    luz=1-.2*paso((distancia-.078)/.069)
   }else if(i>2){
    // Oclusión debajo del cuello, las mangas, los puños y el dobladillo.
    const cuello=Math.exp(-Math.pow(x*8,2)-Math.pow((y-menton+.071)*9,2))
    luz=1-.24*cuello-.13*(1-T.MathUtils.smoothstep(y,.04,.21))
    // Pliegues sobre los anillos del tejido en las zonas de compresión.
    // Se calculan una vez al cargar la plantilla y se deforman con su piel.
    let pliegue=0
    if(zona===1||zona===4&&y<1.18){
     const cintura=mujer?1.046:1.103
     const h=y-cintura+.023*sin(x*19+z*8)
     pliegue=(zona===1?.0042:.0027)*Math.exp(-h*h*62)*(.58+sin(h*82+.6*cos(x*21)))
     luz*=1-.14*paso((Math.abs(x)-.125)/.05)*paso((y-cintura-.06)/.13)
    }else if(zona===2||zona===5){
     const d=finManga-(Math.abs(x)*.643-y*.766)
     const cerca=k===0?.035:.077
     pliegue=.0042*Math.exp(-((d-cerca)**2)*152)*(.63+sin(d*91+z*27))
     if(k!==0)pliegue+=.0039*Math.exp(-((d-.23)**2)*190)*(.52+sin(d*79-z*32))
    }else if(zona===3||zona===6){
     const rodilla=y-(mujer?.464:.495)+.24*(Math.abs(x)-.1)
     pliegue=.003*Math.exp(-rodilla*rodilla*137)*(.38+sin(rodilla*97+z*13))
     if(y>.115)pliegue+=.0032*Math.exp(-((y-.186)**2)*285)*(.53+cos(y*89+x*33))
     luz*=.77+.23*paso((Math.abs(x)-.004)/.073)
    }
    if(Math.abs(pliegue)>.00001){
     p.setXYZ(j,x+normal.getX(j)*pliegue,y,z+normal.getZ(j)*pliegue)
     luz*=.97+pliegue*20
    }
    if(zona===4||zona===9){
     const centro=1-paso((Math.abs(x)-.048)/.142)
     const alza=mujer?.013:.031-.012*(1-paso((z+.05)/.068))
     p.setY(j,y+centro*alza*paso((y-(mujer?1.30:1.383))/.119))
    }else if(zona===2||zona===5){
     const hombro=paso((y-(mujer?1.195:1.28))/.136)
     p.setX(j,p.getX(j)-Math.sign(x)*.017*hombro)
     p.setY(j,p.getY(j)-.003*hombro)
    }else if(zona===3){
     const bajo=paso((y-(mujer?.892:.929))/.076)
     p.setZ(j,p.getZ(j)*(1-.24*bajo))
     p.setX(j,p.getX(j)*(1-.086*bajo))
    }else if(k===3&&i===5){
     const falda=paso((y-.516)/.112)
     p.setZ(j,z*(1-.19*falda));p.setX(j,x*(1-.079*falda))
    }
   }
   prenda[3*j]=i;prenda[3*j+1]=t;prenda[3*j+2]=zona
   acabado[3*j]=Math.round(255*rugosidad)
   acabado[3*j+1]=Math.round(255*base[i].metalness)
   acabado[3*j+2]=Math.round(255*Math.min(1,luz))
  }
  if(i===0){
   const previo=normal.array.slice()
   g.computeVertexNormals()
   for(let j=0;j<n;j++)if(Math.abs(p.getX(j))<.42){
    normal.setXYZ(j,previo[3*j],previo[3*j+1],previo[3*j+2])
   }
  }else if(i===1||i===4||i===3)g.computeVertexNormals()
  g.setAttribute('prenda',new T.BufferAttribute(prenda,3))
  g.setAttribute('acabado',new T.BufferAttribute(acabado,3,true))
  return g
 }
 const trozos=[]
 for(const [i,m] of piezas.entries()){
  trozos.push(prepararPieza(m,i))
  yield
 }
 if(k>=2)unirSolapa(trozos[3],trozos[4])
 yield
 cuerpo.geometry=merge(trozos)
 for(let i=1;i<piezas.length;i++)piezas[i].removeFromParent()
 // La misma envolvente de marcha que usan los reflejos. Incluye cabeza,
 // cabello, manos y pies extendidos. Cada cámara la prueba por separado.
 cuerpo.boundingSphere=new T.Sphere(new T.Vector3(0,.83,0),1.36)
 cuerpo.frustumCulled=true;cuerpo.receiveShadow=true
 cuerpo.material=new T.MeshStandardMaterial({map:mapas[5],roughness:.81,side:T.DoubleSide})
 return {base,maps:mapas}
}
// Piezas rígidas compartidas y ancladas al esqueleto.
const detalles=new Map()
let mergeGeo
function detalle(nombre,color){
 const key=nombre+color
 if(detalles.has(key))return detalles.get(key).clone()
 const partes=[]
 function volumen(x,y,z,w,h,d,c){
  parte(new T.SphereGeometry(1,14,9).scale(w,h,d).translate(x,y,z),c)
 }
 function parte(g,c){
  const n=g.attributes.position.count,rgb=new T.Color(c),a=new Float32Array(n*3)
  for(let i=0;i<n;i++)rgb.toArray(a,i*3)
  g.setAttribute('color',new T.BufferAttribute(a,3));partes.push(g)
 }
 function curva(puntos,r,c,cerrada=false){
  const linea=new T.CatmullRomCurve3(puntos.map(a=>new T.Vector3(...a)),cerrada)
  parte(new T.TubeGeometry(linea,Math.min(22,puntos.length*3),r,r<.005?4:6,cerrada),c)
 }
 function panel(x,y,z,w,h,d,r,c){
  const grande=Math.max(w,h,d)>.1
  const g=new T.BoxGeometry(w,h,d,grande?4:2,grande?5:2,grande?3:2),p=g.attributes.position,n=g.attributes.normal
  const a=new T.Vector3(w/2-r,h/2-r,d/2-r),b=a.clone().negate(),v=new T.Vector3(),u=v.clone()
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);u.copy(v).clamp(b,a);v.sub(u).normalize()
   n.setXYZ(i,v.x,v.y,v.z);u.addScaledVector(v,r);p.setXYZ(i,u.x,u.y,u.z)
  }
  parte(g.translate(x,y,z),c)
 }
 const negro=0x24252b,gris=0x50545b,metal=0xb4b5b0
 const tono=new T.Color(color)
 const vivo=tono.clone().multiplyScalar(1.54),oscuro=tono.clone().multiplyScalar(.55)
 if(nombre==='gorra'||nombre==='gorro'){
  const lana=nombre==='gorro'
  // La copa se ajusta al cráneo. El frente tiene el mismo eje +Z de la nariz.
  const h=lana?.13:.1,y=lana?.115:.122,z=.008
  const rx=lana?.105:.102,rz=.122
  parte(new T.SphereGeometry(1,20,10,0,2*PI,0,PI*.55).scale(rx,h,rz).translate(0,y,z),color)
  const costura=(t,n)=>{
   const a=n*1.616
   return [Math.sin(t)*Math.sin(a)*(rx+.0007),y+h*Math.cos(a),z+Math.cos(t)*Math.sin(a)*(rz+.0007)]
  }
  const count=lana?12:6
  for(let k=0;k<count;k++){
   const a=k*2*PI/count
   curva([.06,.25,.5,.75,1].map(j=>costura(a,j)),.00155,lana?vivo:oscuro)
  }
  if(lana){
   parte(new T.CylinderGeometry(.105,.106,.047,20).scale(1,1,1.181).translate(0,.12,z),vivo)
   for(const Y of [.099,.142])parte(new T.TorusGeometry(.104,.004,5,20).rotateX(PI/2).scale(1,1,1.193).translate(0,Y,z),color)
   panel(-.017,.123,.133,.038,.024,.005,.002,0xad8063)
   panel(-.017,.124,.136,.019,.004,.002,.0008,oscuro)
  }else{
   // Visera arqueada y costura de borde sobre la misma curva.
   const visera=new T.SphereGeometry(1,20,8),p=visera.attributes.position
   for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getZ(i)
    p.setXYZ(i,u*.099,.114+p.getY(i)*.005-.019*u*u-.005*v,.121+.069*v)
   }
   visera.computeVertexNormals();parte(visera,color)
   curva(Array.from({length:11},(_,j)=>{
    const u=Math.cos(j*PI/10),v=Math.sin(j*PI/10)
    return [.095*u,.115-.019*u*u-.005*v,.121+.065*v]
   }),.00135,vivo)
   volumen(0,.222,z,.009,.006,.009,oscuro)
   panel(0,.153,.124,.039,.008,.004,.0018,0xc4bcab)
   panel(0,.164,.119,.023,.005,.005,.002,0xc4bcab)
  }
 }else if(nombre==='audifonos'){
  const banda=Array.from({length:11},(_,j)=>[.101*Math.cos(j*PI/10),.073+.152*Math.sin(j*PI/10),.014])
  curva(banda,.009,color)
  curva(banda.slice(2,-2).map(([x,y,z])=>[x*.98,y-.005,z]),.011,negro)
  for(const k of [-1,1]){
   const rep=(x,r,h,d,c)=>volumen(x*k,.058,.008,r,h,d,c)
   rep(.094,.019,.05,.044,negro)
   rep(.109,.017,.048,.042,color)
   rep(.123,.006,.032,.029,oscuro)
   panel(k*.129,.058,.008,.003,.016,.006,.001,metal)
   panel(k*.101,.112,.012,.01,.043,.014,.004,gris)
  }
 }else if(nombre==='gafas'||nombre==='sol'){
  for(const k of [-1,1]){
   const aro=[]
   for(let i=0;i<14;i++){
    const t=i*Math.PI/7,x=.033+.027*Math.cos(t)
    aro.push([k*x,.019*Math.sin(t),.133-x*.3])
   }
   if(nombre==='sol'){
    const lente=new T.SphereGeometry(1,14,6).scale(.028,.0195,.0038).rotateY(.291*k)
    parte(lente.translate(.033*k,0,.1231),0x26333c)
    curva([[.025*k,.012,.129],[.035*k,.013,.126],[.045*k,.011,.122]],.00118,0x63737b)
   }
   curva(aro,nombre==='sol'?.0036:.0023,color,true)
   curva([[.058*k,.006,.116],[.079*k,.008,.085],[.087*k,.01,.013],[.084*k,.002,-.009]],.0026,color)
  }
  curva([[-.008,.004,.131],[0,.007,.133],[.008,.004,.131]],.0019,color)
 }else if(nombre==='morral'){
  panel(0,-.013,-.16,.314,.436,.157,.069,color)
  panel(0,-.091,-.24,.27,.195,.076,.031,color)
  panel(0,-.041,-.277,.229,.008,.005,.002,negro)
  panel(-.093,-.057,-.281,.008,.032,.006,.002,0xbcb8ab)
  panel(0,.103,-.238,.061,.042,.006,.002,0x9f714b)
  panel(0,.104,-.242,.034,.009,.003,.001,0x563928)
  curva([[-.144,-.026,-.198],[-.147,.104,-.187],[-.099,.181,-.18],[0,.195,-.183],[.099,.181,-.18],[.147,.104,-.187],[.144,-.026,-.198]],.004,oscuro)
  for(const k of [-1,1])panel(.149*k,-.129,-.161,.035,.141,.106,.015,oscuro)
  curva([[-.048,.193,-.153],[0,.236,-.153],[.048,.193,-.153]],.009,negro)
  for(const k of [-1,1]){
   curva([[.115*k,.141,-.16],[.118*k,.231,-.06],[.119*k,.211,.057],[.122*k,.127,.102],[.127*k,.01,.10],[.143*k,-.088,.047],[.142*k,-.157,-.143]],.021,color)
   panel(.119*k,.045,.112,.046,.023,.013,.005,negro)
  }
 }else if(nombre==='bandolera'){
  // La correa cruza el pecho y continúa detrás del hombro opuesto.
  curva([[-.148,-.126,.129],[-.106,-.035,.138],[.017,.069,.146],[.092,.163,.123],[.109,.247,.026],[.105,.233,-.077],[.061,.149,-.128],[-.041,.049,-.138],[-.109,-.078,-.111],[-.177,-.161,-.013],[-.148,-.126,.129]],.013,oscuro)
  panel(-.075,-.169,.137,.246,.177,.086,.031,color)
  panel(-.075,-.134,.173,.249,.107,.035,.016,vivo)
  panel(-.075,-.197,.184,.033,.087,.009,.003,oscuro)
  panel(-.075,-.179,.192,.043,.024,.014,.006,metal)
  panel(-.075,-.179,.201,.026,.01,.006,.002,gris)
  curva([[-.185,-.168,.191],[-.074,-.177,.192],[.035,-.168,.191]],.0017,0xc2a17e)
 }else if(nombre==='capota'){
  // Capota plegada sobre la espalda, anclada al cuello. La caída y los
  // cordones forman parte de la misma malla que el borde de la prenda.
  volumen(0,-.091,-.114,.158,.125,.062,color)
  curva([[-.104,.018,.015],[-.137,-.023,-.082],[0,-.09,-.163],[.137,-.023,-.082],[.104,.018,.015]],.028,vivo)
  curva([[-.119,.019,.024],[-.081,-.011,.084],[0,-.026,.099],[.081,-.011,.084],[.119,.019,.024]],.022,color)
  for(const k of [-1,1]){
   const y=k<0?-.187:-.154
   curva([[k*.047,-.019,.106],[k*.051,-.08,.132],[k*.061,y,.145]],.0034,0xcfc9ba)
   panel(k*.061,y,.145,.007,.022,.007,.002,metal)
  }
 }else if(nombre==='carnet'){
  for(const k of [-1,1]){
   curva([[.071*k,.234,-.068],[.079*k,.243,.016],[.069*k,.192,.104],[.052*k,.133,.144],[.005*k,.013,.145]],.0059,color)
  }
  panel(0,.016,.148,.018,.023,.009,.004,metal)
  panel(0,-.031,.15,.066,.091,.008,.003,gris)
  panel(0,-.032,.154,.059,.081,.004,.0017,0xf0efe7)
  panel(0,-.001,.157,.059,.014,.003,.001,color)
  panel(0,-.026,.157,.023,.025,.003,.001,0x6e8295)
  for(let j=0;j<2;j++)panel(0,-.049-j*.009,.157,.045-j*.014,.004,.003,.001,gris)
 }else{
  const lana=new T.TorusGeometry(.101,.034,9,20).rotateX(Math.PI*.5).scale(1,1,1.13)
  parte(lana.translate(0,.011,0),color)
  parte(lana.clone().rotateZ(.14).translate(0,-.038,.01),color)
  panel(-.034,-.139,.137,.084,.22,.023,.01,color)
  for(let j=0;j<2;j++)panel(-.034,-.209-.016*j,.149,.079,.007,.003,.001,vivo)
  curva([[-.111,-.013,.074],[-.08,-.019,.102],[0,-.029,.14],[.088,-.014,.098],[.118,.005,.062]],.006,oscuro)
  for(let j=0;j<6;j++)panel(-.064+j*.012,-.256,.137,.005,.039,.006,.002,color)
 }
 const g=mergeGeo(partes)
 // Un solo material para todas las variantes, conservando colores por vértice.
 const mat=detalle.material??=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x101010})
 const m=new T.Mesh(g,mat)
 m.receiveShadow=true;detalles.set(key,m)
 return m.clone()
}
function accesorios(q){
 if(plantillas.get(plantillaDe(q)).realista)return
 const s=q.id,k=q.tipo,f=k%2,formal=k>=2
 // Una sola malla decorativa por persona, con variación estable aunque cambie el sector.
 const variantes=formal?
  ['gafas','carnet','bandolera','morral','bufanda','carnet','gafas','sol','audifonos','','','']:
  ['morral','gorra','gafas','gorro','bufanda','morral','sol','audifonos','bandolera','gorra','capota','capota','','']
 const nombre=variantes[(s>>>13)%variantes.length]
 if(!nombre)return
 const colores={
  capota:[0x30495e,0x6f3943,0x34383d,0x526258],gafas:[0x28201d,0x54392d,0x50494a],sol:[0x171b1d,0x492c21],
  morral:[0x242938,0x834133,0x364d44,0x383736],bandolera:[0x864b31,0x383438,0x674933],
  gorra:[0x283852,0x91352c,0x3d5040,0xb9a786],gorro:[0x864533,0x424958,0x9b793f],
  bufanda:[0x872838,0x374852,0xae8a5c],audifonos:[0xd1cbc0,0x292a31],carnet:[0x234b70,0x7e2935]
 }
 const m=detalle(nombre,paleta(colores[nombre],s>>>5))
 const ojos=nombre==='gafas'||nombre==='sol'
 const cabeza=ojos||nombre==='gorra'||nombre==='gorro'||nombre==='audifonos'
 if(cabeza&&!ojos)q.peinado.x=.24
 const hueso=cabeza?q.cabeza:q.g.getObjectByName(nombre==='bufanda'||nombre==='capota'?'Neck':'Chest')
 // Alturas de ojos y coronilla medidas respecto de Head en las cuatro plantillas.
 if(ojos){
  m.position.y=[.0753,.0614,.0761,.0621][k]
  m.scale.setScalar(f?.94:1)
 }else if(cabeza){
  const h=[.206,.1826,.2127,.1899][k]
  m.scale.set(f?.94:1,h/.206,f?.944:1)
  if(nombre==='audifonos')m.scale.multiply(new T.Vector3(.925,.976,1))
 }else{
  m.scale.set(f?.917:1,f?.954:1,f?1.024:1)
  if(nombre==='morral'&&k===1)m.position.z=-.016
 }
 m.name=nombre
 hueso.add(m);q.detalle=m

}

const {sin,cos,PI,atan2,acos,min,max,hypot,abs}=Math
const paso=t=>t<0?0:t>1?1:t*t*(3-2*t)
function pierna(g,lado){
 const muslo=g.getObjectByName('UpperLeg_'+lado),tibia=g.getObjectByName('LowerLeg_'+lado),pie=g.getObjectByName('Foot_'+lado)
 const a=tibia.position,b=pie.position
 return {muslo,tibia,pie,A:hypot(a.y,a.z),B:hypot(b.y,b.z),alfa:atan2(a.z,-a.y),beta:atan2(b.z,-b.y),
  suela:g.getObjectByName('Hips').position.y+muslo.position.y+a.y+b.y}
}
// La velocidad de la ruta determina la duración de la zancada. Durante el apoyo,
// fijamos la planta en el mundo y resolvemos cadera, rodilla y tobillo en el plano sagital.
// Cada pierna: p=0 contacto del talón, despegue de la punta hacia .62, como en la
// marcha real (apoyo 60-62 %). La rodilla de apoyo cede ~18° en la respuesta a la
// carga; la pelvis cae ~3° del lado que oscila y se corre ~2 cm hacia el pie de apoyo.
// Parado (q.len=0): los dos pies quedan fijos y el peso pasa de una pierna a otra.
const ejeCadera=new T.Quaternion(),origen=new T.Vector3()
function apoyar(q,grad,lateral,t){
 // Quien espera en un cruce (pausa) se apoya como alguien parado.
 const c=q.cadera,anda=q.len>0&&!(q.pausa>.55),ancho=anda?q.ritmo*.62+.38:0
 const ciclo=anda?q.action.time/q.clip.duration:0
 // Peso: +1 sobre la pierna izquierda (+X), -1 sobre la derecha.
 const peso=anda?sin(2*PI*((ciclo+.765)%1-.05))*ancho:
  2*paso(.5+.9*sin(t*(.24+q.id%7*.03)+q.id%23))-1
 const columna=c.children.find(h=>h.name==='Spine')
 c.position.x+=(anda?.02:.026)*peso
 c.rotateZ((anda?.055:.05)*peso)
 // El tronco compensa la inclinación de la pelvis; postura y respiración por persona.
 columna?.rotateZ(-(anda?.045:.04)*peso)
 columna?.rotateX(q.postura+(anda?0:.012*sin(t*(1.25+q.id%5*.06))))
 let y=c.position.y
 ejeCadera.copy(c.quaternion).invert()
 for(let i=0;i<2;i++){
  const l=q.piernas[i],p=anda?(ciclo+.765+i*.5)%1:.25
  // El pie avanza entre .6 y .97 y aterriza casi en vertical, sin deslizar el talón.
  const vuelo=anda?paso((p-.6)/.4):0,avance=anda?paso((p-.61)/.36):0
  const punta=anda?.98*paso((p-.35)/.29)*(1-paso((p-.68)/.2)):0
  const talon=anda?-.4*(p>.84?paso((p-.84)/.16):1-paso(p/.1)):0
  const r=(punta+talon)*(.69+.31*ancho)
  const eje=(r>0?.195:-.076)*(q.tipo%2?.94:1)
  // Al andar los pies pisan más cerca de la línea media que las caderas.
  const x=l.muslo.position.x*(anda?.72:1)
  l.apoyo=anda?(.24-p+avance)*q.paso*ancho:(i?-1:1)*(((q.id>>>3)%7-3)*.011)
  const z=l.apoyo+eje*(1-cos(r))+l.suela*sin(r)
  // Despeje: la punta sube ~3 cm al despegar y el talón baja desde ~2 cm en p=.9.
  const elevacion=.028*paso(vuelo/.18)*(1-paso((vuelo-.4)/.25))+.018*paso((p-.8)/.08)*(1-paso((p-.89)/.11))
  l.aire=elevacion+Math.abs(eje*sin(r))
  const alto=grad*z+lateral*x+eje*sin(r)+l.suela*cos(r)+elevacion
  origen.copy(l.muslo.position).applyQuaternion(c.quaternion)
  l.z=z-origen.z-c.position.z;l.y=alto-origen.y;l.angulo=r-Math.atan(grad)
  l.roll=Math.atan2(x-origen.x-c.position.x,.805)
  // Flexión de rodilla que admite el apoyo, sobre la del reposo del rig (alfa-beta):
  // 5° al contacto, 18° en p≈.13, 4° en el apoyo medio; 3° parado.
  // Del preimpulso al vuelo medio (p .5-.75) la otra pierna sostiene la cadera y esta
  // rodilla se dobla al menos ~37°: si no alcanza, la punta pivota hacia adelante.
  const previo=anda&&p>.5&&p<.75
  const flexion=l.alfa-l.beta+(anda?.087+.227*paso(p/.13)*(1-paso((p-.13)/.27))+(previo?.55*paso((p-.5)/.13):0):.052)
  const largo=l.A*l.A+l.B*l.B+2*l.A*l.B*cos(flexion)
  l.alcance=previo?Math.sqrt(largo):0
  if(!previo)y=min(y,l.y+Math.sqrt(max(0,largo-l.z*l.z)))
 }
 c.position.y=y
 for(const l of q.piernas){
  const d=y-l.y
  if(l.alcance&&hypot(l.z,d)>l.alcance)l.z=Math.sign(l.z)*Math.sqrt(max(0,l.alcance*l.alcance-d*d))
  const L=hypot(l.z,d),a=atan2(l.z,d)
  const A=acos(max(-1,min(1,(l.A*l.A+L*L-l.B*l.B)/(2*l.A*L))))
  const B=acos(max(-1,min(1,(l.B*l.B+L*L-l.A*l.A)/(2*l.B*L))))
  const u=l.alfa-a-A,w=l.beta-a+B
  l.muslo.rotation.set(u,0,l.roll,'ZXY')
  l.muslo.quaternion.premultiply(ejeCadera)
  l.tibia.rotation.set(w-u,0,0)
  l.pie.rotation.set(l.angulo-w,l.muslo.position.x*.9,Math.atan(lateral)-l.roll)
 }
}
// El eje del codo se expresa en el espacio del húmero (la plantilla parte en A).
// Mantener el eje perpendicular al antebrazo evita que la muñeca se abra al andar.
function brazos(q,t){
 const ang=q.action.time/q.clip.duration*2*PI
 if(q.tipo===1)q.peinado.y=(q.len?.016:.004)*sin(ang-.72)
 const conversando=q.par?pasoCharla(t,q.par):0
 // El hombro y el antebrazo no cambian de sentido al mismo tiempo.
 const faseBrazo=ang-.11+.017*(q.id%11)
 // Braceo de ~15-20° adelante y atrás, mayor con la velocidad; el codo, casi
 // suelto, se dobla más cuando el brazo va adelante. Parado sólo acompaña la respiración.
 const paso=q.len&&!q.espera?(.19+q.vel*.09)*q.braceo*(.55+.45*q.ritmo):0
 for(const b of q.brazos){
  const k=b.k,vaiven=sin(faseBrazo)*k
  const gesto=conversando*.41*(.5+.5*sin(3.6*t+k))
  const descanso=q.len?0:.022*cos(t*(1.25+q.id%5*.06)+.3*k)
  const flex=.33+(q.id%9)*.021-.2*k*sin(faseBrazo-.48)+gesto+descanso
  const atras=vaiven*paso-.09-.08*gesto+descanso
  const giro=k*(-.64+q.holgura+.028*sin(ang+.8)+.034*gesto+.031*vaiven*paso)
  b.h.rotation.set(atras,k*.022,giro,'XZY')
  b.c.quaternion.setFromAxisAngle(b.eje,-flex)
  b.m.rotation.set(.058*k*cos(ang-.38)-.09*gesto,-k*(.24+.076*sin(ang+.51)),-k*.055)
 }
 if(conversando)q.cabeza.rotateY(q.lado*cos(PI*q.giro)*.24*conversando)
}
function pasoCharla(t,s){return paso((sin(.78*t+s)-.25)*2)}
// Un solo dibujo por caminante. La sombra de los edificios atenúa la proyección
// solar en el fragmento, conservando el contacto de las plantas con el andén.
const manchas=16
let atributosHuella,indicesHuella
function contacto(){
 if(!sombra){
  sombra=new T.ShadowMaterial({color:0x100e14,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
  sombra.onBeforeCompile=s=>{
   const v='varying vec4 vHuella;\n'
   s.vertexShader=v+'attribute vec2 fuerza;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vHuella=vec4(uv, fuerza);')
   s.fragmentShader=v+s.fragmentShader.replace('#include <tonemapping_fragment>',
    // A la sombra la proyección del sol se apaga y el contacto (w=0) queda solo: ahí pesa más.
    'gl_FragColor.a=min(.92,vHuella.z*(1.+mix(1.2,-.98,vHuella.w)*gl_FragColor.a))*(1.-smoothstep(.04,1.,dot(vHuella.xy,vHuella.xy)));\n#include <tonemapping_fragment>')
  }
  // Todas las poses usan los mismos cuadriláteros, UV y normales del andén.
  const normal=new Float32Array(12*manchas),uv=new Float32Array(8*manchas),indices=new Uint16Array(6*manchas)
  const esquinas=[-1,-1,-1,1,1,1,1,-1]
  for(let j=0;j<manchas;j++){
   normal[12*j+1]=normal[12*j+4]=normal[12*j+7]=normal[12*j+10]=1
   uv.set(esquinas,8*j)
   const k=4*j
   indices.set([k,k+1,k+2,k,k+2,k+3],6*j)
  }
  atributosHuella={normal:new T.BufferAttribute(normal,3),uv:new T.BufferAttribute(uv,2)}
  indicesHuella=new T.BufferAttribute(indices,1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(12*manchas),3).setUsage(T.DynamicDrawUsage))
 g.setAttribute('fuerza',new T.BufferAttribute(new Float32Array(8*manchas),2).setUsage(T.DynamicDrawUsage))
 g.setAttribute('normal',atributosHuella.normal)
 g.setAttribute('uv',atributosHuella.uv)
 g.setIndex(indicesHuella)
 g.boundingSphere=new T.Sphere(new T.Vector3(),0)
 const m=new T.Mesh(g,sombra)
 m.receiveShadow=true
 return m
}
const puntos=Array.from({length:18},()=>new T.Vector3()),invG=new T.Matrix4()
function sombraSuela(q,grad,lat,d,u,v){
 const geom=q.sombra.geometry,{position,fuerza}=geom.attributes
 const g=q.g,s=g.scale
 const dir=scene.userData?.reloj?.rumbo,dx=dir?-dir.x/dir.y:0,dz=dir?-dir.z/dir.y:0
 const ox=(v*dx-u*dz)*s.y/s.x,oz=(u*dx+v*dz)*s.y/s.z
 // El mapa solar de actores sustituye la proyección aproximada en su radio.
 const k=1/max(.68,1+ox*lat+oz*grad),luz=paso((42-d)/12)*(1-.24*hour)*(1-(g.userData.sombraSol||0))
 let n=0,j=0,radio2=0
 function mancha(x,z,X,Z,r,alpha,sol=1){
  const a=X-x,b=Z-z,L=Math.sqrt(a*a+b*b),tx=L>.0001?a/L:0,tz=L>.0001?b/L:1
  const cx=(x+X)*.5,cz=(z+Z)*.5,h=L*.57+r*.74
  for(let i=0;i<4;i++){
   const pm=i<2?-r:r,pz=i===1||i===2?h:-h
   const px=cx+pm*tz+pz*tx,py=cz-pm*tx+pz*tz
   const altura=.016+grad*py+lat*px
   radio2=max(radio2,px*px+altura*altura+py*py)
   position.setXYZ(n,px,altura,py);fuerza.setXY(n++,alpha*q.cobertura.value,sol)
  }
 }
 if(q.caida>.45)mancha(0,-.70,0,.65,.35,.44,0)
 else{
  mancha(0,-.35,0,.34,.42,.34,0)
  for(const l of q.piernas){
   const aire=q.len?l.aire:0,x=l.muslo.position.x,z=q.len?l.apoyo:.01
   mancha(x,z-.059+min(.165,aire),x,z+.18,.107,max(.045,.76-6*aire),0)
  }
 }
 if(luz>0){
  invG.copy(g.matrixWorld).invert()
  function punto(b,y=0,z=0){
   const p=puntos[j++].set(0,y,z).applyMatrix4(b.matrixWorld).applyMatrix4(invG)
   const h=(p.y-p.x*lat-p.z*grad)*k
   p.x+=h*ox;p.z+=h*oz
   return p
  }
  function tramo(a,b,r,w){mancha(a.x,a.z,b.x,b.z,r,w*luz)}
  const c=punto(q.cadera),h=punto(q.cabeza),P=punto(q.cabeza,.14)
  const pecho=punto(q.cabeza,-.21)
  tramo(c,pecho,.297,.42);tramo(pecho,h,.236,.28);tramo(h,P,.17,.36)
  for(let i=0;i<2;i++){
   const l=q.piernas[i],b=q.brazos[i]
   const rodilla=punto(l.tibia),pie=punto(l.pie),codo=punto(b.c)
   tramo(punto(l.muslo),rodilla,.154,.33);tramo(rodilla,pie,.115,.34)
   tramo(pie,punto(l.pie,-l.suela,.15),.102,.31)
   tramo(punto(b.h),codo,.118,.27);tramo(codo,punto(b.m),.103,.24)
  }
 }
 // Una sombra alargada puede quedar dentro de la vista aunque el cuerpo
 // ya haya salido. Su límite sigue todos los vértices de la pose actual.
 geom.boundingSphere.radius=Math.sqrt(radio2)+.01
 geom.setDrawRange(0,n*1.5)
 // Cada pose sobrescribe todo el prefijo dibujado, incluso si antes hubo
 // una versión más extensa que aún no llegó a la GPU.
 position.clearUpdateRanges();position.addUpdateRange(0,3*n);position.needsUpdate=true
 fuerza.clearUpdateRanges();fuerza.addUpdateRange(0,2*n);fuerza.needsUpdate=true
}
// La escena recorre los huesos una vez después de la simulación. En ese
// mismo recorrido se completa la sombra y se invalida la textura de huesos.
// El sol, la calle y las cámaras del vidrio comparten el esqueleto y, por
// tanto, la textura exacta de esta pose durante todas las vistas del cuadro.
function compartirPose(q,g){
 const piel=g.getObjectByProperty('isSkinnedMesh',true).skeleton
 const matrices=g.updateMatrixWorld,actualizar=piel.update
 let vigente=false
 piel.update=function(){
  if(vigente)return
  actualizar.call(this)
  vigente=true
 }
 g.updateMatrixWorld=function(forzar){
  if(!this.visible&&!this.userData.soloReflejo)return
  matrices.call(this,forzar)
  vigente=false
  if(q.proyectar){
   q.proyectar=false
   sombraSuela(q,q.grad,q.lat,q.distancia,q.seno,q.coseno)
  }
 }
}
const ponerPose=new T.Quaternion(),anguloPose=new T.Euler()
function mezclarGiro(hueso,x,y,z,peso){
 ponerPose.setFromEuler(anguloPose.set(x,y,z))
 hueso.quaternion.slerp(ponerPose,peso)
}
// Una alarma solo visita el grupo ya materializado. Se conserva la ruta de
// andén y se deja al controlador del cruce decidir si puede pisar la calzada.
function alarmar(q,x,z){
 if(!q.g||q.reaccion?.caida)return
 const a=q.alarma
 if(a){a.fin=max(a.fin,a.t+3);return}
 const dx=q.g.position.x-x,dz=q.g.position.z-z
 const corre=q.len&&!q.conductor&&!q.guion&&q.cruce==null&&!q.pasajera
 const sentido=dx*(q.u-q.x)+dz*(q.v-q.z)
 q.alarma={t:-(q.id%17)*.012,fin:4+(q.id%19)*.12,corre,signo:sentido>=0?1:-1,ritmo:1}
}
export function alarmaPeatones(x,z,radio=38){
 let oido=false
 for(const q of visibles){
  if(!q.g||q.reaccion?.caida)continue
  const dx=q.g.position.x-x,dz=q.g.position.z-z
  if(dx*dx+dz*dz>radio*radio)continue
  oido=true;alarmar(q,x,z)
 }
 return oido
}
function huir(q,a,dt){
 const t=1-abs(1-q.f)
 const f=a.signo>0?t:2-t,fin=a.signo>0?1:2
 a.ritmo=paso((a.t-.18)/.34)*(1+.96*paso((a.fin-a.t)/.84)*(a.cojea??1))
 if(a.ritmo>.1&&(fin-f)*q.len<.55&&seguir(q)){a.signo=1;return}
 const siguiente=min(fin,f+dt*q.vel*a.ritmo/q.len)
 const fase=1-abs(1-siguiente)
 q.espera=a.ritmo<.1||fin-f<.001||!!bloqueo(q.x+(q.u-q.x)*fase,q.z+(q.v-q.z)*fase,.28,null,true,q.nivel||0)
 if(!q.espera)q.f=siguiente
}
const sobresaltoDe=r=>r?paso(r.t/.095)*(1-paso((r.t-.13)/.58)):0
// La cadera del sobresalto se mueve en animar antes del IK: las rodillas ceden
// y los pies no se hunden ni resbalan.
function encoger(q){
 const s=max(sobresaltoDe(q.reaccion),q.resguardo||0),herido=q.salud<100&&!q.reaccion&&!q.caida
 // Herido huye encorvado; con el tiro en la pierna, cojea a cada paso.
 if(herido){
  q.cadera.rotateX(.17)
  if(q.pierna)q.cadera.position.y-=.035+.045*max(0,sin(q.action.time/q.action.getClip().duration*2*PI))
 }
 if(!s)return
 if(q.reaccion?.tiro){q.cadera.rotateX((q.reaccion.espalda?.3:-.3)*s);q.cadera.rotateY(.45*(q.lado||1)*s)}
 else q.cadera.rotateX(-.26*s)
 q.cadera.position.y-=.095*s
}
function poseReaccion(q){
 const r=q.reaccion
 const sobresalto=max(sobresaltoDe(r),q.resguardo||0)
 const golpe=r?.auto&&r.caida
 const apoyo=golpe?paso((r.t-7)/.46)*(1-paso((r.t-7.48)/.45)):0
 const lado=golpe?r.lado:1
 const duracion=golpe?.55-min(.16,r.fuerza*.009):.46
 const caida=r?.caida?paso((r.t-.12)/duracion)*(golpe?1-paso((r.t-7)/.93):1):0
 const sale=(q.conductor||q.guion)&&q.edad<.62?1-paso(q.edad/.62):0
 q.caida=caida
 // Una mano aprieta la herida mientras huye y al recibir el tiro.
 const aprieta=r?.tiro?sobresaltoDe(r)*(1-caida):q.salud<100&&!r&&!q.pierna?.9:0
 if(aprieta){
  const b=q.brazos[q.lado>0?0:1]
  mezclarGiro(b.h,-.5,b.k*.55,-b.k*.3,aprieta)
  ponerPose.setFromAxisAngle(b.eje,-1.75);b.c.quaternion.slerp(ponerPose,aprieta)
 }
 if(!sobresalto&&!caida&&!sale)return
 q.cadera.position.y-=.33*sale
 mezclarGiro(q.cadera,.28,0,0,sale)
 mezclarGiro(q.cadera,r?.espalda?1.48:-1.51+.32*apoyo,apoyo*.33*lado,.11*lado,caida)
 const piso=golpe ? .145+.105*apoyo : r?.espalda?.385:.25
 q.cadera.position.y+=(piso-q.cadera.position.y)*caida
 q.cabeza.rotateX(.29*sobresalto-.14*sale)
 mezclarGiro(q.cabeza,.21,.17,0,caida)
 for(let i=0;i<2;i++){
  const b=q.brazos[i],l=q.piernas[i]
  // Un tiro no se recibe con las dos manos arriba: el otro brazo se suelta hacia afuera.
  const peso=r?.tiro?0:max(sobresalto,sale)
  if(r?.tiro&&i!==(q.lado>0?0:1))mezclarGiro(b.h,-.5,0,-b.k*.95,sobresalto*(1-caida))
  mezclarGiro(b.h,sale?-1.12:-1.42+i*.38,b.k*.12,-b.k*.45,peso)
  ponerPose.setFromAxisAngle(b.eje,sale?-1.08:-1.39)
  b.c.quaternion.slerp(ponerPose,peso)
  mezclarGiro(l.muslo,-.71+i*.20,0,0,sale)
  mezclarGiro(l.tibia,1.24-i*.21,0,0,sale)
  mezclarGiro(l.pie,-.49,0,0,sale)
  const libre=b.k===lado
  const doblar=golpe?(libre?.35:.08)+apoyo*(libre?.9:.58):0
  mezclarGiro(b.h,-.12+i*.43+.57*apoyo,0,-b.k*(.36+(golpe&&libre?.28:0)),caida)
  ponerPose.setFromAxisAngle(b.eje,-.25-i*.63-.59*apoyo)
  b.c.quaternion.slerp(ponerPose,caida)
  mezclarGiro(l.muslo,-.13-i*.25-doblar*.56,0,b.k*.10,caida)
  mezclarGiro(l.tibia,.20+i*.25+doblar,0,0,caida)
  mezclarGiro(l.pie,-.08,0,0,caida)
 }
}
// En las vías peatonales el piso no queda siempre a la altura del andén: `pisos` lleva, a lo largo del tramo, cada
// distancia donde cambia y su altura (paseosPeatonales.js). El escalón se sube o se baja en medio metro.
function pisoDe({pisos,x:X,z:Z,desde},x,z){
 const s=desde+hypot(x-X,z-Z)
 let h=pisos[0]
 for(let i=1;i<pisos.length&&s>pisos[i]-.25;i+=2)h+=(pisos[i+1]-h)*min(1,2*(s-pisos[i]+.25))
 return h
}
function animar(q,dt,t,x,z,d){
 const g=q.g,extremo=Math.round(q.f),pl=plantillas.get(q.modelo)
 if(pl?.lejos){
  q.piel??=g.getObjectByProperty('isSkinnedMesh',true)
  const geo=d>(q.piel.geometry===pl.lejos?LEJOS-3:LEJOS)?pl.lejos:pl.cerca
  if(q.piel.geometry!==geo)q.piel.geometry=geo
 }
 q.giro=q.corrido&&!extremo?0:q.len?extremo-1+paso(.5+(q.f-extremo)*q.len/.94):0
 const a=q.reaccion?.a??q.rumbo??(q.len?atan2(q.u-q.x,q.v-q.z)+PI*q.giro-(q.sesgo||0):q.x>50?-1.3:2.99)
 const r=a-g.rotation.y
 g.rotation.y+=q.nuevo?r:atan2(sin(r),cos(r))*min(1,dt*(q.tramo?5:8))
 const u=sin(g.rotation.y),v=cos(g.rotation.y)
 const h=altura(x,z)
 g.position.set(x,(q.pisos?pisoDe(q,x,z):q.suelo)+h+(q===casaloma?.017*paso((z+82.1)/.36):0),z)
 // Mantener la postura de reposo sin actualizar huesos, IK y sombra.
 if(!q.nuevo&&q.reaccion?.auto&&q.caida===1&&q.reaccion.t>=1&&q.reaccion.t<=7&&q.reaccion.caida)return
 q.entre+=dt
 // El esqueleto tendido conserva su pose hasta la retirada.
 if(q.reaccion?.caida&&!q.reaccion.auto&&q.reaccion.t>1.2&&q.caida===1)return
 if(!q.nuevo&&!q.reaccion&&d>18&&q.entre<(d>45?.083:.041))return
 q.nuevo=false
 q.cabeza.quaternion.copy(q.mirada);q.cadera.quaternion.copy(q.pelvis);q.cadera.position.y=q.y
 if(q.idle){
  q.pausa+=((q.espera&&!q.reaccion?1:0)-q.pausa)*min(1,q.entre*9)
  q.idle.enabled=q.pausa>.001
  q.idle.weight=q.pausa;q.action.weight=1-q.pausa
 }
 const alarma=q.alarma
 q.resguardo=alarma&&!q.reaccion?paso(alarma.t/.16)*paso((alarma.fin-alarma.t)/.6)*(alarma.corre&&!q.espera?.42:.92):0
 q.action.timeScale=q.reaccion?(q.reaccion.caida?.025:.16):q.base*(q.len?.48+.52*q.ritmo:1)*(alarma?.ritmo??1)
 q.mix.update(q.entre);q.entre=0
 q.mirada.copy(q.cabeza.quaternion);q.pelvis.copy(q.cadera.quaternion);q.y=q.cadera.position.y
 const grad=(altura(x+u*.5,z+v*.5)-altura(x-u*.5,z-v*.5))*g.scale.z/g.scale.y
 const lat=(altura(x+v*.5,z-u*.5)-altura(x-v*.5,z+u*.5))*g.scale.x/g.scale.y
 encoger(q)
 apoyar(q,grad,lat,t*.001)
 const s=t*.001+(q.id%131)*.23
 q.cabeza.rotateY(.069*sin(s*1.28)+.19*sin(s*.92)*paso((sin(s*.68)+.36)*1.6))
 q.cabeza.rotateX(.031*cos(s*1.6)-.13*grad)
 q.guino.value=paso(1-Math.abs((s%(3.1+q.id%13*.12))-.08)/.08)
 if(q.alerta&&!q.reaccion)q.cabeza.rotateY(q.alerta)
 brazos(q,t*.001)
 poseReaccion(q)
 q.grad=grad;q.lat=lat;q.distancia=d;q.seno=u;q.coseno=v;q.proyectar=true
 if(q.detalle)q.detalle.visible=d<39&&q.cobertura.value>.9
}

// La silueta lejana entra gradualmente sin convertir la piel en un objeto
// transparente ni tocar el alphaTest del pelo. Una sola variante por piel.
function entradaLejana(m,q,realista){
 const anterior=m.onBeforeCompile
 q.cobertura={value:1}
 m.customProgramCacheKey=()=>realista?'persona-real-entrada':'chico-persona-11'
 m.onBeforeCompile=(shader,renderer)=>{
  anterior.call(m,shader,renderer)
  shader.uniforms.coberturaPeaton=q.cobertura
  shader.fragmentShader='uniform float coberturaPeaton;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   if(coberturaPeaton<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=coberturaPeaton)discard;
  `)
 }
}
// El material de un peatón realista, para enlazar su programa antes de que aparezca el primero.
export function muestraPersona(material){
 const m=material.clone();entradaLejana(m,{},true)
 return m
}
function crear(q){
 const modelo=plantillas.get(plantillaDe(q)),{gltf,clone}=modelo
 const g=clone(gltf.scene),mix=new T.AnimationMixer(g),clip=modelo.ciclos[q.len?'Walk':'Idle']
 q.id=Math.imul(Math.round(q.x*137+q.z*197+q.u*167+q.v*31),2654435761)>>>0
 // La persona realista ya trae su estatura: solo se varía un poco.
 const h=modelo.realista?.96+(q.id%81)*.001:.88+(q.id%181)*.001,w=modelo.realista?.96+((q.id>>>8)%91)*.001:.922+((q.id>>>8)%209)*.001
 g.scale.set(h*w,h,h*(.971+((q.id>>>13)%83)*.001))
 g.traverse(m=>{if(m.isSkinnedMesh){
  m.material=m.material.clone();q.material=m.material;vestir(m.material,q,modelo)
  entradaLejana(m.material,q,modelo.realista)
 }})
 q.sombra=contacto();g.add(q.sombra)
 q.brazos=['L','R'].map((lado,i)=>{
  const k=i?-1:1
  return {k,h:g.getObjectByName('UpperArm_'+lado),c:g.getObjectByName('LowerArm_'+lado),
   m:g.getObjectByName('Hand_'+lado),eje:new T.Vector3(cos(.68),k*sin(.68),0)}
 })
 q.cabeza=g.getObjectByName('Head');q.cadera=g.getObjectByName('Hips')
 q.mirada=q.cabeza.quaternion.clone();q.pelvis=q.cadera.quaternion.clone();q.y=q.cadera.position.y
 q.piernas=[pierna(g,'L'),pierna(g,'R')]
 // Zancada S (m) por largo real de pierna L (cadera a suela, de los huesos) y
 // velocidad: S/L=2.63·(v/√(gL))^.55, ~1.26-1.53 m de 1.05 a 1.5 m/s con L=.83
 // (100-118 pasos/min). Cada persona varía ±5 % la zancada (y la cadencia), el
 // braceo y la postura; las mayores dan pasos más cortos y bracean menos.
 const pie=q.piernas[0],L=(pie.A+pie.B+pie.suela)*g.scale.y,v=min(1.7,max(.8,q.vel))
 const edad=gltf.asset?.extras?.edad
 q.mayor=edad!==undefined?paso((edad-55)/15):modelo.realista?0:max(0,((q.id>>>25)%9)/8-.68)*3.1
 q.paso=2.63*L*(v/Math.sqrt(9.8*L))**.55*(1-.1*q.mayor)*(.95+((q.id>>>9)%11)*.01)/g.scale.z
 q.braceo=(.88+q.id%13*.018)*(1-.35*q.mayor)
 q.postura=.012+((q.id>>>5)%9)*.006+.07*q.mayor
 const action=mix.clipAction(clip);action.play();action.time=q.conductor?0:((q.f+(q.id%71)/83)%1)*clip.duration
 action.timeScale=q.len?q.vel*clip.duration/(q.paso*g.scale.z):.91+q.id%19*.01
 if(q.len&&modelo.ciclos.Idle){
  q.pausa=q.espera?1:0
  q.idle=mix.clipAction(modelo.ciclos.Idle);q.idle.play()
 }
 q.base=action.timeScale;q.action=action;q.clip=clip;q.nuevo=true;q.entre=0
 g.userData.peaton=g.userData.figuraSol=true
 compartirPose(q,g)
 scene.add(g);q.g=g;q.mix=mix;accesorios(q)
}
// Al caminar cambia la lista de celdas, no necesariamente su contenido.
// Conservamos el orden de las rutas (desempate de visibilidad) y un margen
// que cubre el radio de retirada incluso después de avanzar otros 12 m.
const caminantes=new Map(),proximas=[],cerca=[],visibles=[]
const limite=mobile?8:16,rad=mobile?46:69
// A 5,25 m/s hay más de tres segundos para decodificar antes del radio
// de dibujo. Nunca ampliar la espera de la pantalla inicial por ese margen.
const anticipo=rad+20,proteger=mobile?30:44
const conductores=[]
// Gente con guion propio (parqueaderos.js, genteNovena.js): su dueño mueve x, z y rumbo.
const guiados=[]
export function llamarGuiado({x,z,rumbo,suelo,modelo}){
 const tipos=[...clases.keys()].filter(k=>typeof k==='number'),h=Math.imul(Math.round(x*137+z*197)+guiados.length*7919+Math.round(tiempo*10),2654435761)>>>5
 const tipo=tipos.length?tipos[h%tipos.length]:h%4
 const q={guion:true,tipo,modelo:modelo??clases.get(tipo)??personaDe(tipo,h),nivel:0,suelo,x,z,u:x,v:z,len:1,f:.5,vel:1.2+h%5*.06,rumbo,edad:1,espera:false,sale:false,inicio:tiempo}
 guiados.push(q)
 return q
}
export function despedirGuiado(q){
 const i=guiados.indexOf(q)
 if(i<0)return
 guiados.splice(i,1)
 if(q.g)retirar(q)
}
let centroX=Infinity,centroZ=Infinity,tiempo=0
function salidaConductor(x,z,a,nivel){
 const u=sin(a),v=cos(a)
 let salida
 for(const lado of [-1,1])for(const frente of [.37,-.65,1.14]){
  const X=x+lado*1.55*v+frente*u,Z=z+lado*1.55*u-frente*v
  if(bloqueo(X,Z,.26,null,true,nivel))continue
  const dx=lado*.94*v-.342*u,dz=lado*.94*u+.342*v
  let len=0
  for(let d=.35;d<4.4;d+=.35){
   if(bloqueo(X+dx*d,Z+dz*d,.275,null,true,nivel))break
   len=d
  }
  const libre={x:X,z:Z,u:X+dx*len,v:Z+dz*len,len,rumbo:atan2(dx,dz)}
  if(len>=.7)return libre
  if(!salida||len>salida.len)salida=libre
 }
 return salida
}
export function bajarConductor(x,z,a,nivel=0){
 const salida=salidaConductor(x,z,a,nivel)
 if(!salida)return
 if(conductores.length===(mobile?1:2)){
  const anterior=conductores.shift()
  if(anterior.g)retirar(anterior)
 }
 const tipo=[0,2,1,3].find(k=>clases.has(k))??0
 conductores.push({...salida,conductor:true,tipo,modelo:clases.get(tipo)??personaDe(tipo,0),nivel,suelo:nivel,f:0,vel:2.22,edad:0,inicio:tiempo})
}
function apartar(q,dt){
 if(!plantillas.has(plantillaDe(q))||q.reaccion)return
 q.edad+=dt
 if(!q.len)return
 q.f=min(1,q.f+dt*q.vel/q.len*paso(q.edad/.66))
 if(q.f<1)return
 q.x=q.u;q.z=q.v;q.f=q.len=0
 if(!q.g)return
 q.action.stop()
 q.clip=plantillas.get(plantillaDe(q)).ciclos.Idle
 q.action=q.mix.clipAction(q.clip).play()
 q.base=1
}
function entradaRadio(x,y,z,u,v,w,r){
 const c=x*x+y*y+z*z-r*r
 if(c<=0)return 0
 const a=u*u+v*v+w*w
 const b=x*u+y*v+z*w
 const d=b*b-a*c
 if(!a||b>=0||d<0)return Infinity
 return c/(-b+Math.sqrt(d))
}
// El cilindro y sus dos extremos redondos se prueban por separado para
// comparar el primer contacto con otros objetos del mismo segmento.
export function tocarPeaton(x,y,z,tx,ty,tz,radio=0){
 const u=tx-x,v=ty-y,w=tz-z
 let t=Infinity,peaton,cabezazo=false
 for(const q of visibles){
  if(!q.g?.visible||q.cobertura.value<.25||q.reaccion?.caida)continue
  const p=q.g.position,s=q.g.scale.y,r=.28*s+radio
  const X=x-p.x,Y=y-p.y,Z=z-p.z
  const pie=.28*s,cabeza=(q.tipo%2?1.40:1.49)*s
  const lado=entradaRadio(X,0,Z,u,0,w,r),alto=Y+v*lado
  let h=min(entradaRadio(X,Y-pie,Z,u,v,w,r),entradaRadio(X,Y-cabeza,Z,u,v,w,r))
  if(alto>=pie&&alto<=cabeza)h=min(h,lado)
  if(h<=1&&h<t){t=h;peaton=q;cabezazo=Y+v*h>cabeza-.03*s}
 }
 if(!peaton)return null
 const g=peaton.g,L=hypot(u,w)
 const dx=L>1e-5?u/L:-sin(g.rotation.y),dz=L>1e-5?w/L:-cos(g.rotation.y)
 let usado=false
 const s0=g.scale.y
 return {t,cabeza:cabezazo,golpe(danio){
  if(usado||peaton.g!==g||!g.visible||peaton.reaccion?.caida||!(danio>0))return
  usado=true
  const primera=(peaton.salud??100)===100
  peaton.salud=max(0,(peaton.salud??100)-danio)
  const caida=peaton.salud===0
  // Por la espalda se va de frente; por delante, de espaldas. Nadie se voltea para caer.
  const espalda=sin(g.rotation.y)*dx+cos(g.rotation.y)*dz>.25
  const zona=(y+v*t-g.position.y)/s0
  peaton.pierna=zona<.85;peaton.lado=(peaton.id>>>3)%2?1:-1
  peaton.reaccion={t:0,caida,dx,dz,a:espalda?atan2(dx,dz):atan2(-dx,-dz),dist:caida?.7:.46,recorrido:0,tiro:radio<.15,espalda}
  if(caida)peaton.alarma=null
  else{
   alarmar(peaton,x,z)
   // Quien ya tiene un tiro no se calma en cuatro segundos; muy malherido, corre menos.
   if(peaton.alarma){peaton.alarma.fin=max(peaton.alarma.fin,peaton.alarma.t+16);peaton.alarma.cojea=peaton.pierna?.55:peaton.salud<45?.68:.9}
  }
  return caida?'bajaPeaton':primera?'peaton':'herida'
 }}
}
function desplazar(q,x,z,dt){
 const r=q.reaccion,dx=q.dx||0,dz=q.dz||0
 if(!r){
  const u=abs(dx)<.005?0:dx*(1-min(dt*.83,1)),v=abs(dz)<.005?0:dz*(1-min(dt*.83,1))
  if(!bloqueo(x+u,z+v,.275,null,true,q.nivel||0)){q.dx=u;q.dz=v}
  return
 }
 r.t+=dt
 // El golpe del carro empieza con la máxima velocidad y pierde impulso.
 // Avanzar en segmentos pequeños para no atravesar muros a pocos cuadros/s.
 const avance=r.dist*(r.auto?1-(1-min(1,r.t/(r.caida?.8:.38)))**2:paso((r.t-.03)/(r.caida?.47:.29)))
 while(r.recorrido<avance){
  const d=min(.16,avance-r.recorrido)
  const u=(q.dx||0)+d*r.dx,v=(q.dz||0)+d*r.dz
  if(bloqueo(x+u,z+v,.275,r.auto??null,true,q.nivel||0)){r.dist=r.recorrido;break}
  q.dx=u;q.dz=v;r.recorrido+=d
 }
 if(r.auto&&r.t>=(r.caida?7:.75)&&bloqueo(x+(q.dx||0),z+(q.dz||0),.275,null,true,q.nivel||0)){
  r.t=r.caida?7:.75;return
 }
 // Tras el choque se levanta si hay espacio. Si se agotó la salud,
 // conservar la caída hasta que el modelo salga de la vista.
 if(r.caida?r.auto&&r.t>=7.93:r.t>=.78)q.reaccion=null
}
// Los postes llegan con el detalle de la cuadra, a veces después de elegir la ruta: volver a elegirla si pasa por uno. A
// quien ya se está viendo no se le cambia de sitio; si se topa con el poste, se devuelve (cederPaso).
function rodearPostes(inicial){
 for(const nuevos of cambios.splice(0))for(const grupo of caminantes.values())for(const t of grupo){
  if(!t.rutas||!inicial&&t.rutas.some(q=>q.g?.visible))continue
  if(!nuevos.some(o=>o.x>t.x0&&o.x<t.x1&&o.z>t.z0&&o.z<t.z1&&t.rutas.some(q=>abs((o.x-q.x)*(q.v-q.z)-(o.z-q.z)*(q.u-q.x))<(.36+o.r)*q.len)))continue
  for(const q of t.rutas)if(q.g)retirar(q)
  t.rutas=t.linea=null;centroX=Infinity
 }
}
const estorbo=(x,z,r)=>bloqueo(x,z,r,null,false)||tocaPoste(x,z,r)
function aceras(vecinas,p){
 const dx=p.x-centroX,dz=p.z-centroZ
 if(dx*dx+dz*dz<144&&vecinas.length===caminantes.size){
  let estable=true
  for(const datos of vecinas)if(!caminantes.has(datos)){estable=false;break}
  if(estable)return proximas
 }
 centroX=p.x;centroZ=p.z
 for(const [datos,grupo] of caminantes)if(!vecinas.includes(datos)){
   for(const tramo of grupo)if(tramo.rutas)for(const q of tramo.rutas)if(q.g)retirar(q)
   caminantes.delete(datos)
 }
 for(const datos of vecinas)if(!caminantes.has(datos)){
  const grupo=[]
  const aceras=datos.paseos?datos[4].concat(datos.paseos):datos[4]
  const separador=separadores(datos[0],datos[4])
  for(const r of aceras)for(let i=1;i<r.length;i++){
    const [x,z]=r[i-1],[X,Z]=r[i],L=Math.hypot(X-x,Z-z)
    if(L<14)continue
    const n=Math.ceil(L/31),u=(X-x)/L,v=(Z-z)/L
    for(let h=0;h<n;h++){
     const semilla=Math.abs(Math.round(x*437-z*89+h*211)),pareja=semilla%6===0
     const a=h*L/n+1.64,b=(h+1)*L/n-1.64,medio=(a+b)/2
     if(!r.pisos&&separador(x+medio*u,z+medio*v,u,v))continue
     const ancho=pareja?.76:.89+semilla%5*.185
     const X0=x-v*ancho,Z0=z+u*ancho
     if(Math.abs(X0+a*u)<132&&Math.abs(Z0+a*v+115)<157||Math.abs(X0+a*u-415)<42&&Math.abs(Z0+a*v+140)<12)continue
     // Una ruta no puede salir del segmento [a,b] más el ancho máximo
     // del andén (2,11 m) y el segundo caminante de una pareja (0,87 m).
     const X1=x+a*u,X2=x+b*u,Z1=z+a*v,Z2=z+b*v
     grupo.push({x,z,u,v,a,b,ancho,pareja,semilla,inicio:tiempo,rutas:null,pisos:r.pisos,
      x0:min(X1,X2)-3,x1:max(X1,X2)+3,z0:min(Z1,Z2)-3,z1:max(Z1,Z2)+3})
    }
  }
  caminantes.set(datos,grupo)
 }
 proximas.length=0
 incluir(rutas)
 for(const grupo of caminantes.values())for(const t of grupo){
  if(!t.rutas){
   if(t.x0>centroX+margen||t.x1<centroX-margen||t.z0>centroZ+margen||t.z1<centroZ-margen)continue
   t.rutas=resolverTramo(t)
   const r=t.rutas[0]
   // Por dónde se puede seguir andando, aunque quien nació aquí ya se haya ido.
   t.linea=r&&!r.pisos?[[r.x,r.z],[r.u,r.v]]:null
   if(r&&!r.pisos&&!r.par)r.tramo=t
  }
  incluir(t.rutas)
 }
 return proximas
}
// Mantener la fecha de entrada de la celda y el orden de desempate aunque
// sólo se comprueben los obstáculos cuando la ruta puede entrar en el margen.
let margen=anticipo+12,extraVista=0
// Al crear las rutas, busca una línea de acera libre de excavaciones y buses.
function pasoOcupado(x,z,u,v){
 if(z< -2510&&z> -3720&&x> -2780&&x<1180&&interior127?.(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256),x,z,u,v))return true
 // En La Esperanza el andén va retirado: por el pasto del bordillo no se camina.
 if(x<-2090&&x>-5400&&z>4690&&z<6400&&andenVerde?.(x,z))return true
 // Los caminantes sin ruta subterránea permanecen en el bulevar.
 if(x>1408&&x<1664&&z>6669&&z<7181&&museoTM?.nivelMuseo(x,z)!=null)return true
 // Los caminantes de superficie no cambian de nivel. Desviarlos desde
 // donde empieza el recorte de la rampa (7 cm), antes de que floten.
 return hueco94(x,z)||islote94(x,z)||excavado(x,z,.38,.07)||invasionTM(x,z,.38)||bloqueoTM(x,z,.35,altura)||carrilParalelo(x,z,u,v)||enCorredor(x,z)||!!scene.userData?.bultos?.(x,z,.25)
}
function resolverTramo({x,z,u,v,a,b,ancho,pareja,semilla,inicio,pisos}){
 const {A,B,start,fin,ancho:linea}=rutaPeatonal(x,z,u,v,a,b,ancho,estorbo,pasoOcupado)
 if(fin-start<5.5)return []
 const T=semilla%4,f=(semilla%919)/460,vel=pareja?1.09+semilla%5*.042:1.03+(semilla%13)*.04
 const base={inicio,suelo:.289,tipo:T,x:A+start*u,z:B+start*v,u:A+fin*u,v:B+fin*v,len:fin-start,f,vel}
 if(pisos){base.pisos=pisos;base.desde=start}
 if(!pareja||base.len<9)return [base]
 // En una pareja ambos caminantes deben caber en toda la longitud del andén.
 const paso=linea>1.35?-.87:.87,dx=-v*paso,dz=u*paso
 for(let t=start;t<=fin+.25;t+=.56)if(pasoOcupado(A+t*u+dx,B+t*v+dz,u,v)||estorbo(A+t*u+dx,B+t*v+dz,.38))return [base]
 base.par=(semilla%21)+1;base.lado=-1
 return [base,{...base,tipo:(T+1+((semilla>>>5)%3))%4,
  x:base.x+dx,z:base.z+dz,u:base.u+dx,v:base.v+dz,lado:1}]
}
function incluir(grupo){
 for(const q of grupo){
  if(min(q.x,q.u)>centroX+margen||max(q.x,q.u)<centroX-margen||
     min(q.z,q.v)>centroZ+margen||max(q.z,q.v)<centroZ-margen){
   if(q.g)retirar(q)
   continue
  }
  // Al reentrar se recupera la fase de marcha que le corresponde.
  if(!q.pasajera&&q.cruce==null&&q.len&&tiempo>(q.inicio??0))q.f=(q.f+(tiempo-(q.inicio??0))*q.vel/q.len)%2
  q.inicio=tiempo
  proximas.push(q)
 }
}
function retirar(q){
 q.mix.stopAllAction();q.mix.uncacheRoot(q.g);scene.remove(q.g)
 const sk=new Set();q.g.traverse(m=>{if(m.skeleton)sk.add(m.skeleton)});for(let s of sk)s.dispose()
 q.material.dispose()
 const huella=q.sombra.geometry
 // Three libera todos los atributos de la geometría al recibir dispose.
 // Desvincular los compartidos para conservarlos en los demás peatones.
 huella.deleteAttribute('normal');huella.deleteAttribute('uv');huella.setIndex(null)
 huella.dispose()
 for(const key of ['g','mix','action','material','detalle','cabeza','cadera','piernas','brazos','sombra','piel'])q[key]=null
 q.reaccion=q.alarma=null;q.resguardo=0;q.salud=100;q.dx=q.dz=0
}

const consultaPeatones={listas:[[]],autos:[],cotas:new Float64Array(0)}
const porDistancia=(a,b)=>a.orden-b.orden
const anteriores=[]
function solapado(q){
 for(let i=0;i<visibles.length;i++){
  const t=visibles[i],x=t.px-q.px,z=t.pz-q.pz
  if(x*x+z*z<.39)return true
 }
 // Aún no se ha elegido a todos. Reservar la posición de quien viene
 // en sentido contrario para que ambos puedan frenar antes de pisarse.
 if(!q.conductor&&q.cruce==null&&!q.pasajera)for(const t of anteriores){
  if(t===q||t.admitido||!t.g?.visible)continue
  const x=t.g.position.x-q.px,z=t.g.position.z-q.pz
  if(x*x+z*z<.39)return true
 }
 return false
}
// Motos y bicicletas, que no están en la lista de los carros.
let ligeros=[]
function tocaLigero(q){
 for(const o of ligeros)if(o.activo&&abs(o.x-q.px)<2&&abs(o.z-q.pz)<2){
  const x=q.px-o.x,z=q.pz-o.z,u=sin(o.a),v=-cos(o.a)
  if(abs(x*u+z*v)<1.2&&abs(x*v-z*u)<.6)return true
 }
 return false
}
function ocupado(q){
 return bloqueo(q.px,q.pz,.275,null,true,q.nivel||0,false,consultaPeatones)||solapado(q)||
  !q.conductor&&q.cruce==null&&!q.pasajera&&!(q.nivel>1)&&(tocaPoste(q.px,q.pz,.16)||tocaLigero(q))
}
// Caminar de verdad por la ciudad: al acabarse el tramo, seguir por el andén que continúa o doblar la esquina. Sólo se
// devuelve quien no encuentra por dónde. El empalme se revisa entero para no bajar a la calzada ni cruzar un poste.
const EMPALME=12
function libreHasta(x,z,X,Z){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
 for(let t=.4;t<L;t+=.45)if(estorbo(x+u*t,z+v*t,.3)||pasoOcupado(x+u*t,z+v*t,u,v)||!fueraCalzada(x+u*t,z+v*t,.12))return false
 return true
}
function tomar(q,x,z,X,Z){
 q.x=x;q.z=z;q.u=X;q.v=Z;q.len=max(.05,hypot(X-x,Z-z));q.f=q.fAnterior=0;q.corrido=true;q.desvio=q.desvioAnterior=0
}
function seguir(q){
 if(!q.tramo)return false
 const t=1-abs(1-q.f),k=q.f<1?1:-1,hx=k*(q.u-q.x)/q.len,hz=k*(q.v-q.z)/q.len,d=q.desvio||0
 const x=q.x+(q.u-q.x)*t-(q.v-q.z)/q.len*d,z=q.z+(q.v-q.z)*t+(q.u-q.x)/q.len*d
 if(q.luego&&k>0){const [X,Z]=q.luego;q.luego=null;tomar(q,x,z,X,Z);return true}
 const opciones=[]
 for(const grupo of caminantes.values())for(const o of grupo){
  if(o===q.tramo||!o.linea||o.x0>x+EMPALME||o.x1<x-EMPALME||o.z0>z+EMPALME||o.z1<z-EMPALME)continue
  for(let i=0;i<2;i++){
   const [X,Z]=o.linea[i],[U,V]=o.linea[1-i],D=hypot(X-x,Z-z),L=hypot(U-X,V-Z)
   if(D>EMPALME||L<5)continue
   const sigue=((U-X)*hx+(V-Z)*hz)/L,hacia=D>1?((X-x)*hx+(Z-z)*hz)/D:1
   if(sigue<-.35||hacia<-.3)continue
   opciones.push([sigue*.6+hacia*.4-D*.05+Math.random()*.7,o,X,Z,U,V,D])
  }
 }
 opciones.sort((a,b)=>b[0]-a[0])
 for(const [,o,X,Z,U,V,D] of opciones.slice(0,3)){
  if(D>.6&&!libreHasta(x,z,X,Z))continue
  q.tramo=o;q.luego=D>.6?[U,V]:null
  tomar(q,x,z,D>.6?X:U,D>.6?Z:V)
  return true
 }
 return false
}
// Avanza d metros. Decide medio metro antes del final para no frenar en cada cuadra.
function andar(q,d){
 const f=q.f+d/q.len,fin=q.f<1?1:2,antes=(q.luego&&fin===1?.08:.55)/q.len
 if(f>=fin-antes&&(q.probo!==fin||f>=fin)){
  q.probo=fin
  if(seguir(q)){q.probo=0;return}
 }
 if(f>=1)q.corrido=false
 if(f>=fin)q.probo=0
 q.f=f%2
}
// Quien viene de frente o va más despacio se esquiva de lado, como en cualquier andén. `desvio` es el corrimiento
// respecto de la línea del tramo; sin nadie cerca, vuelve a ella con el vaivén propio de quien camina.
function esquivar(q,x,z,dt){
 const D=q.desvio||0,s=q.f<1?1:-1,U=(q.u-q.x)/q.len,V=(q.v-q.z)/q.len,hx=s*U,hz=s*V
 let meta=.1*sin(tiempo*.31+q.id%13)
 const px=x-V*D,pz=z+U*D
 let cerca=3.4
 for(const o of anteriores){
  if(o===q||!o.g?.visible)continue
  const dx=o.g.position.x-px,dz=o.g.position.z-pz,f=dx*hx+dz*hz,l=dz*hx-dx*hz
  if(f<.1||f>cerca||abs(l)>.78)continue
  const a=o.g.rotation.y,igual=sin(a)*hx+cos(a)*hz
  if(igual>.6&&o.len&&!o.espera&&o.vel>=q.vel-.04)continue
  cerca=f;meta=s*D-(l>.05?1:-1)*(.82-abs(l))
 }
 meta=max(-.75,min(.75,meta))*s
 const paso=dt*(cerca<3.4?.75:.3),nuevo=D+max(-paso,min(paso,meta-D))
 if(nuevo!==D&&abs(nuevo)>.12&&abs(nuevo)>abs(D)&&(estorbo(x-V*nuevo,z+U*nuevo,.29)||!fueraCalzada(x-V*nuevo,z+U*nuevo,.1)))return
 q.sesgo=dt?max(-.5,min(.5,s*(nuevo-D)/dt/q.vel)):0
 q.desvio=nuevo
}
// Si la propuesta invade un vehículo u otro caminante, esperar en la
// última posición libre. Dar la vuelta si el obstáculo persiste.
function cederPaso(q,dt){
 if(!q.g?.visible||!q.len||q.conductor||q.guion||q.cruce!=null||q.pasajera)return false
 const {x,z}=q.g.position
 q.px=x;q.pz=z
 if(ocupado(q))return false
 q.f=q.fAnterior;q.desvio=q.desvioAnterior||0;q.espera=true;q.ritmo=0
 q.demora=(q.demora||0)+dt
 if(q.demora>(q.tramo&&solapado(q)?1.8:.9)){q.f=(2-q.f)%2;q.corrido=false;q.demora=0}
 return true
}
// Puesto fijo de cada caminante, de 0 a 1: a cada hora salen los primeros (pulsoCiudad.js).
const turnoDe=q=>q.turno??=(Math.imul(Math.round(q.x*31+q.z*57+q.u*83+q.v*19),2654435761)>>>8)%1000/1000
let genteAntes
let reloj=0,vistaX=Infinity,vistaZ=Infinity,vistaU=0,vistaV=0
export function vida(p,dt,now,vecinas,inicial=false){
 if(!iniciado){iniciado=true;reloj=now}
 if(p.movilidad)p.movilidad.peatones=visibles
 coche(p)
 anteriores.length=0
 for(const q of visibles)if(q.g?.visible){q.admitido=false;anteriores.push(q)}
 cerca.length=visibles.length=0
 const rumbo=p.a+(p.aim||0),dx=sin(rumbo),dz=-cos(rumbo)
 let solicitud=null,dist=Infinity
 if(p.movilidad?.susto&&p.movilidad.susto.hasta<=p.movilidad.reloj)p.movilidad.susto=null
 const susto=p.movilidad?.susto
 // Al conducir sólo extender el cono frontal. Mantener los cupos y el
 // modelo lejano. Reducir la distancia gradualmente después de frenar.
 const extra=p.seat?min(mobile?28:46,abs(p.v||0)*1.66):0
 extraVista=max(extra,extraVista-12*dt)
 margen=anticipo+12+extraVista
 ligeros=p.movilidad?.ligeros??[]
 if(cambios.length)rodearPostes(inicial)
 const candidatas=aceras(vecinas,p)
 // Con otra hora la calle se reparte de nuevo, como al llegar a un sitio.
 const otraHora=genteAntes!==undefined&&genteAntes!==p.gente;genteAntes=p.gente
 const nuevaVista=inicial||otraHora||(p.x-vistaX)**2+(p.z-vistaZ)**2>144
 tiempo+=dt
 for(let i=conductores.length-1;i>=0;i--){
  const q=conductores[i]
  if(hypot(q.x-p.x,q.z-p.z)>34||!q.g&&tiempo-q.inicio>12){
   if(q.g)retirar(q)
   conductores.splice(i,1)
  }
 }
 const primeros=guiados.length?conductores.concat(guiados):conductores,numeroConductores=primeros.length
 for(let i=0;i<numeroConductores+candidatas.length;i++){
  const q=i<numeroConductores?primeros[i]:candidatas[i-numeroConductores]
  if(p.gente<1&&i>=numeroConductores&&q.cruce==null&&!q.pasajera&&!q.reaccion&&turnoDe(q)>=p.gente){if(q.g)retirar(q);continue}
  q.fAnterior=q.f;q.desvioAnterior=q.desvio;q.sesgo=0
  if(q.conductor)apartar(q,dt)
  else if(q.guion)q.inicio=tiempo
  else if(q.len){
   if(!q.reaccion){
    if(q.alarma?.corre){q.alerta=0;huir(q,q.alarma,dt)}
    else if(q.pasajera&&p.movilidad){
     if(p.movilidad.pasajero(q,dt)){if(q.g)q.g.visible=false;continue}
    }else if(q.cruce!=null&&p.movilidad)p.movilidad.cruzar(q,dt,p)
    else{
     // Mirar y ceder al coche que se aproxima, incluso en una salida de garaje.
     const t=1-abs(1-q.f),dx=q.x+(q.u-q.x)*t-p.x,dz=q.z+(q.v-q.z)*t-p.z
     const frente=dx*sin(p.a)-dz*cos(p.a)
     q.espera=!!p.seat&&abs(p.nivel||0)<1&&abs(p.v)>.7&&frente*p.v>0&&
      abs(frente)<3.8+abs(p.v)*.82&&abs(dx*cos(p.a)+dz*sin(p.a))<2.2
     if(!q.espera&&pasosTren.length){
      const X=q.x+(q.u-q.x)*t,Z=q.z+(q.v-q.z)*t,s=(q.f<1?.5:-.5)/q.len
      if(entraAlTren(X,Z,X+(q.u-q.x)*s,Z+(q.v-q.z)*s))q.espera=true
     }
     if(susto&&!q.espera){
      const X=susto.x-p.x-dx,Z=susto.z-p.z-dz
      if(X*X+Z*Z<49&&abs(q.nivel||0)<1){
       const a=atan2(X,Z)-(q.g?.rotation.y??0)
       q.alerta=max(-.85,min(.85,atan2(sin(a),cos(a))))*min(1,(susto.hasta-p.movilidad.reloj)*3)
       q.espera=true
      }else q.alerta=0
     }else q.alerta=0
     // De vez en cuando alguien se detiene un momento a mirar.
     if(q.tramo&&q.g){
      q.descanso??=tiempo+12+q.id%47
      if(tiempo>q.descanso+2+q.id%3)q.descanso=tiempo+25+(q.id>>>4)%50
      else if(tiempo>q.descanso&&!q.luego)q.espera=true
     }
     if(!q.espera)andar(q,dt*q.vel)
    }
   }
   q.inicio=tiempo
  }
  if(q.alarma&&(q.alarma.t+=dt)>=q.alarma.fin)q.alarma=null
  // Deceleración al dar media vuelta y zancadas más cortas mientras pivota.
  let t=1-Math.abs(1-q.f)
  q.ritmo=q.guion?q.espera?0:1:q.conductor?min(1,3*t+.38,3*(1-t)+.2):min(1,2*(q.corrido&&q.f<1?q.luego?1:1-t:min(t,1-t))*q.len)
  if(!q.conductor&&!q.guion&&q.len&&q.ritmo<1)t+=(t>.5?-1:1)*.25*(1-q.ritmo)**2/q.len
  let x=q.x+(q.u-q.x)*t,z=q.z+(q.v-q.z)*t
  if(q.tramo&&q.g){
   if(!q.reaccion&&!q.espera&&dt)esquivar(q,x,z,dt)
   const D=q.desvio||0
   x-=(q.v-q.z)/q.len*D;z+=(q.u-q.x)/q.len*D
  }
  if(q.reaccion||q.dx||q.dz){desplazar(q,x,z,dt);x+=q.dx||0;z+=q.dz||0}
  const rx=x-p.x,rz=z-p.z,d2=rx*rx+rz*rz,frente=rx*dx+rz*dz
  // Un cupo separado para los peatones a espalda del jugador evita que
  // desaparezcan del vidrio o desplacen a quienes están delante de él.
  if(q.g&&q.reaccion?.caida&&q.reaccion.t>8&&frente< -15&&d2>625){retirar(q);continue}
  q.reflejo=!p.seat&&frente< -4
  if(q.g)q.g.userData.soloReflejo=false
  const extension=frente>0&&frente*frente>.25*d2?extraVista:0
  const alcance=rad+extension
  const lejos=d2>alcance*alcance
  if(lejos||frente< -15||q.reflejo&&d2>225){
   if(q.g){q.g.visible=false;if(d2>(alcance+15)**2)retirar(q)}
   if(inicial||frente<0||d2>(anticipo+extension)**2)continue
  }
  const d=Math.sqrt(d2)
  if(!plantillas.has(plantillaDe(q))){
   q.tarde=q.guion||q.cruce!=null||q.pasajera
   if(q.modelo===pendiente)continue
   const prioridad=d+(q.reflejo?rad:0)-(q.conductor?rad:0)+(lejos?rad:0)
   if(prioridad<dist){solicitud=plantillaDe(q);dist=prioridad}continue
  }
  if(lejos)continue
  // Una descarga tardía o un cupo recién liberado no justifican colocar
  // a alguien en un andén que el jugador ya estaba viendo de cerca.
  // Usar la vista anterior para permitir los giros rápidos de cámara.
  const sigue=q.g?.visible,especial=q.conductor||q.guion||q.cruce!=null||q.pasajera
  const antes=(x-vistaX)*vistaU+(z-vistaZ)*vistaV
  const umbral=proteger+extension*.73
  if(!sigue&&!especial&&!nuevaVista&&!q.reflejo&&d<umbral&&antes>.28*d-4)continue
  q.alcance=alcance
  q.px=x;q.pz=z;q.d=d;q.orden=d-(sigue?9:0)+(frente<.3*d?12:0)
  if((sigue||especial)&&d<umbral&&frente>.28*d-4)q.orden-=rad
  if(q.guion||q.conductor&&q.edad<3||(q.cruce!=null||q.pasajera)&&!q.espera)q.orden-=12
  if(q.reaccion)q.orden-=6
  if(q.reflejo)q.orden+=rad+12
  cerca.push(q)
 }
 vistaX=p.x;vistaZ=p.z;vistaU=dx;vistaV=dz
 // Las rutas manuales no deben agotar el cupo dejando vacía la acera más próxima.
 cerca.sort(porDistancia)
 // En esta pasada los vehículos ya no se mueven. Reutilizar sus cotas,
 // conservando la comprobación exacta de contacto de cada peatón.
 consultaPeatones.x=Infinity;consultaPeatones.preparada=false
 let cupoFrontal=limite-(p.atienden|0),cupoTrasero=mobile?1:3
 for(let i=0;i<cerca.length;i++){
  const q=cerca[i]
  if(q.reflejo?!cupoTrasero:!cupoFrontal){if(q.g){q.g.visible=false;if(i>=limite*2)retirar(q)}continue}
  if(!q.reaccion&&!q.guion&&ocupado(q)){
   if(!cederPaso(q,dt)){if(q.g)q.g.visible=false;continue}
  }else q.demora=0
  visibles.push(q);q.admitido=true
  const sigue=q.g?.visible
  if(!q.g)crear(q)
  q.g.userData.soloReflejo=q.reflejo
  q.g.visible=!q.reflejo
  if(q.reflejo)cupoTrasero--;else cupoFrontal--
  // Quien cruza o espera el taxi se dibuja aunque lo estén mirando. Si su modelo llegó tarde, asomarlo de a poco.
  q.entrada=nuevaVista||(!sigue&&q.d<proteger&&!q.tarde)?1:min(1,(sigue?q.entrada:0)+dt*(1.65+extraVista*.023))
  q.tarde=false
  // Quien entra a un edificio se desvanece en la puerta.
  if(q.sale)q.entrada=max(0,q.entrada-dt*2.8)
  q.cobertura.value=paso(min(q.entrada,(q.alcance-q.d)/8))
  animar(q,dt,now,q.px,q.pz,q.d)
 }
 // Para entrar bastan los modelos de quienes están cerca, que después ya no podrían aparecer a la vista. Los de más allá llegan
 // jugando, de a uno, y su gente se asoma desde lejos como siempre.
 if(inicial&&dist>proteger)solicitud=null
 if(solicitud!==null&&now>Math.max(inicial||dist<0?reloj:reloj+750,prox)){
  if(pendiente===null)cargar(solicitud)
  else anticiparPersona(solicitud)
 }
 return pendiente===null&&(solicitud===null||now<prox)&&(cars[0].sport||cargaCoche!==Infinity)
}
