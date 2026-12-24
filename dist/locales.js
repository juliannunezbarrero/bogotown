import {T,mats,addMat} from './render.js'
import {tiendas,frente} from './tiendas.js'
import {cafes} from './cafes.js'

export function locales(b,d,nivel,diferir=false){
 const pasos=armarLocales(b,d,nivel)
 if(diferir)return pasos
 for(const _ of pasos){}
}
// Una sola lámina por ciudad. Si dos sectores la piden a la vez pueden
// avanzar el mismo trabajo. Al cancelar un sector el otro puede terminarlo.
let pintando
function* armarLocales(b,d,nivel){
 if(nivel<2)return
 const datos=(d[6]||[]).filter(([x,z,,,tipo,txt])=>{
   // Las vitrinas completas de la 82 y la T llevan sus propios rótulos.
   if(x===218.9&&z===1101.2||x===307.9&&z===1141||x===410&&z===1046.7||x===384.2&&z===1041.9)return false
   // La misma entrada aparece con un segundo nombre en la esquina de Tango.
   // El emblema y la recepción del W están en la fachada de Teleport.
   // La fachada del AC ya incorpora el zócalo. Evitar el toldo del
   // rooftop sobre la puerta y un segundo escaparate debajo del rótulo.
   if(x===356.8&&z===830&&txt==='Astoria Rooftop'||x===371.8&&z===830.7&&txt==='Brot 85')return false
   if(x===966.1&&z===-2444.4&&txt==='Hotel W')return false
   if(x===73.9&&z===348.5&&txt==='Tan Go')return false
   if(x===153.4&&z===-154.1&&txt==='Coral Calle 93')return false // El Corral tiene su propio frente en el núcleo.
   if(x> -59&&x< -36&&Math.abs(z-281)<1&&['Residence Inn Bogota','Café Quindío Torre 90'].includes(txt))return false
   return !(x>=425&&x<551&&z>=976&&z<=1113&&x*.1+z<1150)
 })
 if(!datos.length)return
 if(!mats.escaparates){
  pintando??=interiores()
  while(pintando){
   if(pintando.next().done){pintando=null;break}
   yield
  }
 }

 // Los rótulos propios de cadenas comparten un atlas efímero por sector.
 // Cada celda conserva sus materiales hasta que ciudad.js la descarga.
 const w=320,h=56,filas=Math.ceil(datos.length/3)
 let ocupadas=0,g
 // El inventario también incluye los negocios sin rótulo. Reservar una
 // fila al primer dibujo y ampliar solo cuando se agote la capacidad.
 function lienzo(columnas,alto){
  const c=document.createElement('canvas')
  c.width=w*columnas;c.height=h*alto
  const otro=c.getContext('2d',{willReadFrequently:true})
  if(g)otro.drawImage(g.canvas,0,0)
  g=otro
 }
 for(const [x,z,a,l,t,txt,subtipo=t] of datos){
  // Una vitrina singular puede incluir centenares de caras y dibujo en
  // el atlas. Mantener privado el lienzo hasta completar todos los locales.
  yield
  const nombre=txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
  const j=ocupadas%3,r=Math.floor(ocupadas/3)
  let usada=false
  const local={T,mats,b,x,z,a,l,t,txt,nombre,subtipo,w,h,j,r,filas,get g(){
   if(!usada){
    if(!g)lienzo(Math.min(3,datos.length),1)
    else if(r*h>=g.canvas.height)lienzo(3,Math.min(filas,2*r))
    usada=true;ocupadas++
   }
   return g
  }}
  if(tiendas(local,escaparate)||cafes(local))continue
  independiente(local,subtipo)
 }
 if(!g)return
 const columnas=Math.min(3,ocupadas),alto=Math.ceil(ocupadas/3)
 if(g.canvas.width!==columnas*w||g.canvas.height!==alto*h)lienzo(columnas,alto)
 // Las UV se calcularon respecto al máximo del sector. Se reescala desde
 // arriba a la izquierda una sola vez, para el mapa de color y el emisivo.
 const tex=new T.CanvasTexture(g.canvas)
 tex.repeat.set(3/columnas,filas/alto);tex.offset.y=1-filas/alto
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const m=mats.rotulos=new T.MeshPhongMaterial({map:tex,emissiveMap:tex,emissive:0x414342,specular:0x0a0a0a})
 b.g.userData.rotulos=m
}

// Un solo atlas para todo el mapa, creado al acercarse al primer comercio.
// Los índices vienen de las etiquetas de OSM, ver source/comercio.py.
// Cada fila define carpintería, revestimiento del dintel y acento.
const estilos=[
 [0x35383b,0x8e8a81,0xd9d4c9], // comercio sin categoría específica
 [0x462f28,0x724532,0xe2c397], // restaurante
 [0x587578,0xe3e7e4,0x148979], // farmacia
 [0x304354,0x50697d,0xc9d7de], // banco
 [0x41474b,0x6c7479,0xd19c44], // automotor
 [0x262629,0xc8b9a7,0xb29b79], // moda
 [0x473f36,0x846046,0xe6dabd], // hogar
 [0x64422c,0xd1af78,0x87552e], // panadería
 [0x414f44,0xc8cbbd,0x55775b], // víveres
 [0x282a29,0xa09b8d,0xe3cfab], // belleza
 [0x35404b,0x596473,0xd1a349], // ferretería
 [0x534235,0x885c40,0xccaa77], // libros y papelería
 [0x2c3037,0x424953,0xa9b04e], // ciclismo
 [0x443c32,0x49463d,0xb7a070], // hotel
 [0x394651,0x455564,0xb7d4de], // electrónica
 [0x596772,0xc2d6dd,0x4d8395], // lavandería
 [0x343e38,0x3a5045,0xdeb57e], // café
 [0x302e26,0x583a2b,0xb49059], // bar
 [0x493c32,0x954333,0xe9bf7a], // servicio rápido
 [0x403633,0x6b4341,0xcdab73]  // licores
]

function* interiores(){
 const atlas=document.createElement('canvas')
 atlas.width=5*224;atlas.height=4*160
 // Es un dibujo estático que WebGL leerá una vez. Evitar que el lienzo
 // compita en la cola de la GPU con el renderizado de la calle.
 const g=atlas.getContext('2d',{willReadFrequently:true})
 const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const oval=(c,x,y,w,h)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
 const trazo=(c,x,y,X,Y,r=2)=>{g.beginPath();g.strokeStyle=c;g.lineWidth=r;g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 const oscuro='#252727',luz='#ffebba',bronce='#bb8d5c',gris='#909794'
 const maceta=(x,y,k)=>{
  oval('#100c0450',x,y,9*k,1.97*k)
  rect('#b88455',x-6*k,y-13*k,12*k,13*k)
  for(let j=-2;j<=2;j++){
   const X=x+7*k*j,Y=y-k*(39-5*Math.abs(j))
   trazo('#394c38',x,y-13*k,X,Y,k)
   oval(j%2?'#596841':'#465933',X,Y,k*4.2,k*7.5)
  }
  rect('#e1b689',x-7*k,y-14*k,14*k,3*k)
 }
 for(let k=0;k<20;k++){
  g.save();g.translate(k%5*224,(3-Math.floor(k/5))*160)
  g.beginPath();g.rect(0,0,224,160);g.clip()
  const calido=[1,6,7,11,13,16,17,18,19].includes(k)
  const pared=g.createLinearGradient(0,19,0,145)
  pared.addColorStop(0,calido?'#70533b':'#606267');pared.addColorStop(.47,calido?'#b78c61':'#aeaeab');pared.addColorStop(1,'#393734')
  rect(pared,0,0,224,160)
  rect(oscuro,0,0,224,19);rect('#5e5a53',0,133,224,27)
  for(let x=0;x<=224;x+=28)trazo('#474340',x,133,1.48*x-54,160,1)
  for(let x=30;x<220;x+=56){
   if(calido){
    rect(oscuro,x,0,1,34);oval(oscuro,x,33,9,6);oval(luz,x,36,7,2)
   }else rect('#fffbe8',x-13,15,26,3)
  }
  if([2,7,8,10,11,17,19].includes(k)){
   // Entrepaños y productos a distintas alturas, sin inventar marcas.
   const tonos=k===2?['#e4eff3','#7fb9ba','#bcdbdd','#588a92']:k===7?['#daa05f','#af673b','#e6bb71','#ac8255']:
     ['#b88157','#81514a','#566c6d','#d7c69b','#6f7748','#b6ada3']
   rect(oscuro,12,42,200,89)
   for(let y=61;y<137;y+=22){
    for(let x=15;x<208;x+=k===7?15:7){
     const c=tonos[(x*17+y*13+Math.floor(x*y*.13))%tonos.length]
     const h=8+(x*y)%9
     if(k===7){oval(c,x+4,y-5,7,4);trazo('#f0c37f',x+3,y-7,x+1,y-4,1.3)}
     else if(k===17||k===19){rect('#566041',x,y-13,5,13);rect(c,x,y-10,5,6);rect('#657459',x+1,y-18,2,6)}
     else{
      rect(c,x,y-h,5.8,h)
      if(k===2||k===8)rect(k===2?'#29595b':'#efcf87',x+.4,y-h*.48,4.9,1.74)
      if(k===11||k===10)rect('#d6c59a',x+1,y-4,3.9,1.06)
     }
    }
    rect(k===2?'#c4d1d4':bronce,12,y,200,2)
   }
   if([7,8,17].includes(k)){rect('#584639',50,107,119,30);rect(bronce,47,103,125,4)}
  }else if(k===4||k===15){
   for(let x=30;x<220;x+=41){
    rect(k===15?'#c4cbd0':'#343c40',x-19,64,38,66)
    for(let y=k===15?92:78;y<135;y+=34){
     oval(oscuro,x,y,16,16);oval(gris,x,y,10,10);oval('#39474d',x,y,k===4?5:8,k===4?5:8)
    }
    rect(luz,x-13,66,6,3)
   }
  }else if(k===5){
   rect(oscuro,13,55,198,3)
   for(let x=22;x<212;x+=24){
    const c=['#4a5058','#cab599','#eee5d2','#7b4938','#495c52'][x%5]
    trazo(oscuro,x,55,x,63);rect(c,x-9,64,18,45+x%9)
    trazo(c,x-8,68,x-13,84,6);trazo(c,x+8,68,x+13,84,6);trazo('#0003',x,66,x,109,2)
   }
  }else if(k===1||k===16||k===6||k===13||k===18){
   // La carpintería de fondo, los apliques y el mobiliario se dibujan
   // una sola vez. Los huecos de las puertas no necesitan otra textura.
   if(k===13){
    for(let x=0;x<224;x+=6)rect('#38281e70',x,20,3,114)
    rect('#79644e',32,97,160,39);rect('#dac4a1',31,92,162,6)
    for(let x of [77,149]){
     rect('#2c2d2d',x-11,77,22,15);rect('#50575a',x-9,79,18,9)
     rect('#6b5b46',x-27,105,53,21)
    }
    maceta(20,133,1.14);maceta(205,132,1.24)
   }else if(k===18){
    rect('#492e21',0,45,224,41)
    for(let x=8;x<220;x+=42){
     rect('#222625',x,48,39,32)
     for(let j=0;j<4;j++){
      rect(j===0?luz:'#cab199',x+4,52+6*j,16+(j*19+x)%9,2)
      rect('#bb5f38',x+30,52+6*j,6,2)
     }
    }
    rect('#84442c',0,99,224,37);rect('#c4ad89',0,95,224,5)
    for(let x of [39,167]){rect('#2b2d31',x-13,83,26,12);rect('#829193',x-11,85,22,6)}
    for(let x=0;x<224;x+=12)rect('#4b3025',x,102,2,34)
   }else{
    for(let y=29;y<94;y+=7)for(let x=(y%2)*-16;x<224;x+=32)rect('#64362129',x,y,30,6)
    for(const x of [41,113,185]){
     if(k===16&&x===113){
      for(let y=49;y<87;y+=13){
       rect('#5c412f',x-32,y,64,3)
       for(let j=0;j<7;j++)rect(j%2?luz:'#9c673e',x-29+j*9,y-8,5,8)
      }
     }else{
      const h=x===113?36:29
      rect('#51392a55',x-19,48,43,h+3)
      rect(oscuro,x-21,45,42,h);rect('#e3ccaa',x-19,47,38,h-4)
      if(x===41){
       oval('#c38458',x-4,56,8,8)
       trazo('#775436',x-16,67,x-2,60,4);trazo('#775436',x-2,60,x+16,65,4)
      }else if(x===185){
       rect('#a99467',x-17,49,34,12)
       oval('#905641',x+9,61,6,6);rect('#6a7770',x-17,64,34,6)
      }else{
       oval('#784f37',x,61,10,11);rect('#496159',x-15,65,30,7)
      }
     }
     const tapiz=k===16?'#496054':k===6?'#8d7664':'#6b4133'
     rect(tapiz,x-33,94,66,38);rect('#34281f',x-32,125,64,8)
     rect(k===6?'#c3a283':'#986a47',x-32,111,64,10)
     if(k===6){
      rect('#d9bf98',x-27,97,15,15);rect('#ad6046',x+13,95,14,17)
     }else{
      for(let i=-2;i<=2;i++)rect('#20181475',x+i*12,96,1.1,14)
      rect(oscuro,x-2,106,4,30);rect('#432f24',x-24,104,48,5)
      rect(bronce,x-24,102,48,3);oval('#403129',x,135,10,2)
      oval('#d4c9ae',x+11,102,6,1.4)
      rect('#ece2c9',x+9,96,5,5);rect('#885436',x+9,96,5,1.3)
      maceta(x-9,102,.292)
     }
    }
    maceta(11,136,.789);maceta(213,136,.921)
   }
  }else if(k===12){
   for(let x of [39,112,185]){
    for(let y of [68,117]){
     for(let s of [-19,19]){oval(oscuro,x+s,y,16,16);oval('#858583',x+s,y,13,13)}
     trazo(bronce,x-19,y,x+12,y-21);trazo(bronce,x+12,y-21,x+19,y)
     trazo(oscuro,x-8,y-23,x,y);trazo(oscuro,x-19,y,x,y);trazo(oscuro,x,y,x+12,y-21)
    }
   }
  }else if(k===3){
   // Cajas, divisiones esmeriladas y sillas de espera.
   for(let x of [34,112,190]){
    rect('#515861',x-27,43,54,9);rect('#bec6bc',x-24,46,24,2)
    rect('#b7b8ad',x-33,96,66,36);rect('#625241',x-35,91,70,6)
    rect('#45494b',x+6,77,21,14);rect('#798489',x+8,79,17,8)
    rect('#ccd0ca',x-33,58,4,37)
    rect('#b9c8cf5c',x-30,60,58,33)
   }
   for(let x of [33,64,155,186]){
    rect('#56595a',x-2,126,4,11);rect('#37414a',x-14,109,28,17);rect('#5a666d',x-13,124,26,5)
   }
  }else{
   for(const x of [41,112,183]){
    if(k===9){
     rect('#473a32',x-23,39,46,69);rect('#a4a29b',x-21,41,42,65)
     for(let j=0;j<5;j++)oval(luz,x-19,47+j*13,1.6,2.1)
     rect('#645344',x-24,93,48,5);rect(oscuro,x-15,99,30,21)
     rect('#473835',x-17,116,34,7);rect('#484848',x-3,120,6,14)
     oval(oscuro,x,134,11,2)
    }else if(k===14){
     rect(oscuro,x-26,47,52,29);rect('#5c7b92',x-24,49,48,25)
     oval('#a4bcbf',x+9,57,5,5)
     trazo('#314458',x-23,71,x+3,59,5);trazo('#314458',x+3,59,x+22,70,5)
     rect('#887d67',x-33,100,66,36);rect('#d6ccc0',x-33,95,66,5)
     for(let j=-2;j<=2;j++){
      rect('#2e3134',x+11*j-4,81,8,14)
      rect(j%2?'#84b5cd':'#cc9975',x+11*j-3,82,6,10)
     }
    }else{
     for(let y=72;y<112;y+=19){
      rect('#494342',x-31,y,62,3)
      for(let j=-3;j<=3;j++){
       const H=8+((x+j+y)%8)
       rect(['#968b76','#526d73','#c5b39c','#8d735f'][(x+3*j+y)%4],x+8*j-3,y-H,6,H)
      }
     }
     rect('#564c43',x-33,116,66,18);rect('#d6ccc0',x-33,112,66,4)
     if(x!==112)maceta(x-19,113,.601)
    }
   }
  }
  const sombra=g.createLinearGradient(0,0,224,0)
  for(let v of [0,.18,.82,1])sombra.addColorStop(v,v===0||v===1?'#0b1014bb':'#18191911')
  rect(sombra,0,0,224,160)
  g.restore()
  if(k%2===1)yield
 }
 const map=new T.CanvasTexture(atlas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const cristal=addMat('escaparates',null,{map,specular:0x1a1d20,shininess:64},`
 float anguloLocal=1.-frontalTienda;
 vec3 reflejoLocal=reflejarCalle(vW,frenteTienda,reflect(dirTienda,frenteTienda));
 float vidrioLocal=.228+.618*anguloLocal*anguloLocal;
 vec3 interiorLocal=diffuseColor.rgb*mix(vec3(.43,.42,.405),vec3(.76,.62,.45),timeOfDay);
 outgoingLight=mix(interiorLocal,min(reflejoLocal,vec3(1.2))*vec3(.72,.88,.99),vidrioLocal)+outgoingLight*.094;
 `,{entornoLocal:mats.sonda})
 // El fondo queda detrás de la perfilería. Se reutiliza la lectura de la
 // textura base para que el paralaje no añada muestras por píxel.
 const integrar=cristal.onBeforeCompile
 cristal.onBeforeCompile=s=>{
  integrar(s)
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 dirTienda=normalize(vW-cameraPosition);
   vec3 frenteTienda=inverseTransformDirection(normalize(vNormal),viewMatrix);
   float frontalTienda=clamp(dot(-dirTienda,frenteTienda),0.,1.);
   vec2 despl=vec2(dot(dirTienda.xz,vec2(frenteTienda.z,-frenteTienda.x)),dirTienda.y);
   vec2 baseTienda=floor(vMapUv*vec2(5.,4.))*vec2(.2,.25);
   vec2 uvTienda=vMapUv+despl*vec2(.015,.019)/max(.66,frontalTienda);
   uvTienda=clamp(uvTienda,baseTienda+vec2(.004,.006),baseTienda+vec2(.196,.244));
   diffuseColor*=texture2D(map,uvTienda);`)
 }
}

// Las hojas de la puerta y las ventanas se recortan de la misma escena.
// La proporción de la vitrina varía por predio y se conserva al recargarlo.
function escaparate(local,k,lamina){
 const W=local.l-.072,j=k%5,r=Math.floor(k/5)*.25
 const clave=Math.abs(Math.round(local.x*291+local.z*173))
 const centro=.5+(clave%5-2)*.014,escala=.854-((clave>>3)%4)*.031
 const U=t=>(j+centro-escala*t/W)/5,V=y=>r+.022+.094*(y-.33)
 const tono=[0xefe8d8,0xe2e9e7,0xf8f2e4,0xf7f6f3][clave%4]
 const colores=[tono,0xc1bbb1,0xc1bbb1,tono]
 const acceso=[0xbdb7ad,0x8c8884,0x8c8884,0xbdb7ad]
 return (a,e,y,h,d,puerta=false)=>{
  if(e-a<.103)return
  const l=U(a),u=U(e),v=V(y),t=V(h)
  lamina((a+e)/2,(y+h)/2,d,e-a,h-y,puerta?acceso:colores,'escaparates',[l,v,l,t,u,t,u,v])
 }
}

const toldos=[
 [0x392f28,0x82412f,0xd8b998],[0x25352e,0x475c47,0xe1cc9f],
 [0x47342d,0x62282d,0xc9a875],[0x302d2a,0x3a3b3b,0xd5b887]
]
// Los parales comparten el plano de fondo del vano. Se conservan los
// cantos visibles y se omiten las tapas enterradas en el dintel y la losa.
function independiente(local,tipo=local.t){
 const {b,p,lamina,pieza,caja,piso}=frente(local)
 const k=estilos[tipo]?tipo:0,W=local.l-.075,R=W/2
 const industrial=k===4||k===10,comida=k===1||k===7||k===16||k===17||k===18
 const estilo=Math.abs(Math.round(local.x*137+local.z*247))%8
 const [marco,piedra,acento]=comida&&estilo>3?toldos[estilo-4]:estilos[k]
 const vano=Math.min(W*.43,k===3||k===13?1.76:1.11)
 const centro=k===3||k===13||comida&&W>4.1
 const lado=(k===5||k===6||k===7||k===15||estilo===4||estilo===7)?1:-1
 const puerta=centro?0:lado*(R-.145-vano/2)
 const hueco=puerta-vano/2,fin=puerta+vano/2
 const franja=k===1||k===7||k===17?.69:k===6||k===5?.43:.51
 const cristal=escaparate(local,k,lamina)
 lamina(0,1.389,.228,W,2.268,marco)
 pieza(0,2.796,.536,W,.593,.569,piedra,2)
 pieza(0,3.092,.583,W+.03,.063,.613,marco,3)
 for(const s of [R-.058,-R+.058])pieza(s,1.376,.442,.116,2.266,.459,marco)
 lamina(0,2.547,.543,W,.037,acento)
 // Los laterales de la perfilería son visibles al pasar por la cuadra.
 function vidrio(inicio,final){
  if(final-inicio<.12)return
  const s=(inicio+final)/2,w=final-inicio
  cristal(inicio,final,franja,2.5,.359)
  pieza(s,(franja+.241)/2,.394,w,franja-.241,.418,marco)
  pieza(s,franja+.012,.448,w,.043,.121,acento,1)
  const n=Math.ceil(w/(industrial?2.15:1.52))
  for(let j=1;j<n;j++)pieza(inicio+j*w/n,(franja+2.5)/2,.414,.046,2.5-franja,.069,marco)
  if(k===3||k===2||k===9)lamina(s,1.292,.379,w,.172,acento)
  if(k===8||k===2||k===11)for(const y of [.94,1.54,2.14])lamina(s,y,.379,w,.026,piedra)
  if(industrial)for(let r=0;r<5;r++)lamina(s,2.07+.089*r,.398,w,.062,piedra)
  if(k===16||k===1||k===17){
   pieza(s,franja-.017,.593,w,.087,.307,piedra,3)
   for(let j=0;j<n;j++){
    const x=inicio+(j+.5)*w/n,h=2.121+.052*Math.sin(j*11+estilo)
    lamina(x,(h+2.5)*.5,.371,.012,2.5-h,marco)
    lamina(x,h,.374,.206,.083,acento)
    lamina(x,h-.034,.378,.18,.019,0xffe3b1,'warm')
   }
  }
 }
 vidrio(-R+.113,hueco);vidrio(fin,R-.113)
 cristal(hueco,fin,.359,2.502,.271,true)
 for(const s of [hueco,fin])pieza(s,1.419,.444,.066,2.177,.216,marco)
 pieza(puerta,.309,.593,vano+.094,.129,.612,0x96938b,1)
 piso(puerta,.377,.422,vano-.113,.216,0x514b41)
 pieza(puerta,2.217,.311,vano,.061,.052,marco,2)
 if(vano>1.25)pieza(puerta,1.275,.313,.047,1.851,.049,marco)
 for(const s of vano>1.25?[puerta-.095,puerta+.095]:[puerta-lado*(vano/2-.157)]){
  caja(s,1.324,.36,.037,.609,.041,0xc0c2bc,'steel')
  for(const y of [1.049,1.599])pieza(s,y,.345,.066,.045,.081,marco)
 }
 if(comida){
  // Las dos caras de la lona se ven bajo ángulos distintos. El canto
  // sombreado y los pliegues quedan por encima de la altura peatonal.
  const punta=.968+.049*(estilo%3)
  const lona=[p(-R,2.398,punta),p(-R,2.839,.537),p(R,2.839,.537),p(R,2.398,punta)]
  b.face('solid',lona,piedra)
  b.face('solid',lona.reverse(),[piedra,marco,marco,piedra])
  for(const s of [-R,R]){
   const costado=[p(s,2.398,.522),p(s,2.838,.522),p(s,2.398,punta)]
   b.face('solid',s>0?costado.reverse():costado,piedra)
  }
  pieza(0,2.348,punta+.012,W,.117,.029,piedra,2)
  lamina(0,2.306,punta+.021,W,.017,acento)
  if(k===7||k===16||estilo===2){
   const n=Math.max(1,Math.round(W/.372))
   for(let j=0;j<n;j++){
    const s=(j+.5)*W/n-R,w=estilo===2?.121:.048
    b.face('solid',[p(s,2.403,punta+.005),p(s,2.844,.542),p(s+w,2.844,.542),p(s+w,2.403,punta+.005)],acento)
   }
  }
 }else if(k===2){
  lamina(0,2.811,.547,.108,.363,acento);lamina(0,2.811,.552,.364,.108,acento)
 }else if(k===13||k===3||k===6){
  const a=Math.min(W,vano+.77),x=Math.max(-R+a*.5,Math.min(R-a*.5,puerta))
  pieza(x,2.534,1.076,a,.133,.673,marco,3)
  lamina(x,2.566,1.086,a,.031,acento)
 }else if(k===4||k===10||k===14){
  for(let y=2.621;y<3.04;y+=.076)lamina(0,y,.547,W,.018,marco)
 }else if(k===5||k===9||k===11||k===19){
  const n=Math.floor((W-.165)/.156)
  for(let j=0;j<n;j++)lamina((j-(n-1)*.5)*.156,2.816,.55,.038,.47,marco)
 }else{
  const n=Math.ceil(W/1.538)
  for(let j=0;j<n;j++){
   const x=(j+.5)*W/n-R
   if(j>0)lamina(x-.5*W/n,2.818,.548,.019,.463,marco)
   lamina(x,2.478,.421,.276,.019,0xffdfba,'warm')
  }
 }
}
