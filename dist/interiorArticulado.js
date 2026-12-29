// Interior del articulado. La primera parte es pura (sin THREE): medidas,
// puestos, obstáculos y paso libre. La segunda dibuja con esas mismas medidas.
//
// Coordenadas locales de cada cuerpo, las del grupo de articulado.js: metros,
// x a la derecha, z hacia atrás, y sobre la calzada. Los dos cuerpos comparten
// origen en el centro del fuelle; el trasero gira `giro` alrededor de y.
// Rumbo local `a`: se mira hacia (sin a, -cos a). 0 adelante, π/2 a la derecha.
const {abs,cos,hypot,max,min,round,sin,PI}=Math

// El andén va en +1.258 y la calzada en +.188 sobre el terreno: 1.07 m.
export const PISO_BUS=1.07,TECHO_BUS=3.055,ALTO_ASIENTO=.44
export const carroceriaBus=[
 {inicio:-10.60,fin:-.66,ejes:[-8.31,-2.94],puertas:[-6.69,-4.35,-1.76]},
 {inicio:.66,fin:7.08,ejes:[4.42],puertas:[2.98,5.78]}
]
export const ANCHO_BUS=1.29,PARED_BUS=1.205
const vano=.57,paso=.66,mampara=.58,CABINA=-9.02,FONDO=6.80
// Límites caminables del piso de cada cuerpo y, entre ellos, el fuelle. El
// cambio de cuerpo ocurre en z=0 con pasarCuerpo().
export const cuerposBus=[
 {x0:-1.2,x1:1.2,z0:CABINA+.03,z1:0},
 {x0:-1.2,x1:1.2,z0:0,z1:FONDO}
]
export const fuelleBus={x0:-paso,x1:paso,z0:-.70,z1:.70}

// Tramos de ventana [z0,z1] de un costado. Los usan el casco y el salón para
// que marcos y parales coincidan por ambos lados del vidrio.
export function ventanasBus(cuerpo,lado){
 const {inicio,fin,puertas}=carroceriaBus[cuerpo]
 const ini=inicio+(cuerpo?.014:.55),ult=fin-(cuerpo?.21:.014),tramos=[]
 let desde=ini
 for(const [p,q] of [...(lado<0?puertas.map(z=>[z-vano,z+vano]):[]),[ult,ult]]){
  const l=p-desde
  if(l>.08){
   const n=max(1,round(l/1.27)),vidrios=[]
   for(let i=0;i<n;i++)vidrios.push([desde+i*l/n+.041,desde+(i+1)*l/n-.041])
   tramos.push({desde,hasta:p,vidrios})
  }
  desde=q
 }
 return tramos
}

// Sillas: x,z de la cadera. Rojas, y azules las de atención preferencial.
const DER=[.975,.535],IZQ=[-.975],BANCA=[-.945]
const sillas=[]
function fila(cuerpo,xs,z,a,azul=false){for(const x of xs)sillas.push({cuerpo,x,z,a,azul})}
fila(0,IZQ,-8.72,PI,true);fila(0,DER,-8.72,PI)
fila(0,IZQ,-7.62,0,true);fila(0,DER,-7.62,0,true)
fila(0,BANCA,-5.74,PI/2);fila(0,BANCA,-5.30,PI/2)
fila(0,DER,-5.45,0)
fila(0,BANCA,-3.28,PI/2);fila(0,BANCA,-2.84,PI/2)
fila(0,DER,-3.60,PI);fila(0,DER,-2.50,0)
fila(1,IZQ,1.15,0,true);fila(1,IZQ,1.95,0)
fila(1,DER,1.95,0)
fila(1,BANCA,4.16,PI/2);fila(1,BANCA,4.60,PI/2)
fila(1,DER,3.80,PI);fila(1,DER,4.95,0)
fila(1,DER,6.52,0)
export const sillasBus=sillas

// Barandas verticales: en la punta de cada mampara, en la esquina de las
// sillas dobles y una en medio de cada zona de pie frente a las puertas.
const barandas=[]
for(const [i,{puertas}] of carroceriaBus.entries())for(const z of puertas){
 for(const s of [-1,1])barandas.push({cuerpo:i,x:-.72,z:z+s*mampara,mampara:true})
 barandas.push({cuerpo:i,x:.64,z})
}
for(const [cuerpo,z] of [[0,-7.345],[0,-5.175],[0,-3.875],[0,-2.225],[1,2.225],[1,3.525],[1,5.225]])barandas.push({cuerpo,x:.31,z})
export const barandasBus=barandas

// Personas de pie, de .21 m de radio, junto a una baranda y fuera del paso.
const DE_PIE=[
 [0,.98,-6.97,PI/2],[0,.98,-6.41,PI/2],[0,.37,-7.00,-2.6],[0,.37,-6.38,-.4],
 [0,.98,-4.65,PI/2],[0,.98,-4.07,-PI/2],[0,.37,-4.70,.5],[0,.37,-4.13,-1.9],
 [0,.98,-1.95,-PI/2],[0,.98,-1.42,PI/2],[0,.37,-2.00,2.2],[0,.37,-1.42,0],
 [1,.98,2.70,PI/2],[1,.98,3.26,-1.2],[1,.37,2.66,.3],[1,.37,3.28,-2.4],
 [1,.98,5.44,PI/2],[1,.98,5.90,-PI/2],[1,.37,5.46,-.6],[1,.37,6.04,.2],
 [0,.10,-8.17,PI/2],[0,.10,-5.45,-PI/2],[0,.10,-3.05,-PI/2],[1,.10,4.38,-PI/2],
 [1,.98,1.13,PI/2],[1,.50,1.13,-.3]
]
export const RADIO_PIE=.21
// `y` es siempre la cota de los pies. La cadera sentada va en y+ALTO_ASIENTO.
export const puestosBus=[
 ...sillas.map(({cuerpo,x,z,a})=>({cuerpo,x,y:PISO_BUS,z,a,sentado:true})),
 ...DE_PIE.map(([cuerpo,x,z,a])=>({cuerpo,x,y:PISO_BUS,z,a,sentado:false}))
]

// Puesto del conductor: cadera a plomo con x,z, sobre un cojín a ALTO_SILLON del
// piso. El timón es un aro de radio r y grueso `tubo`, con el centro en x,y,z y
// el plano recostado `cabeceo` hacia el parabrisas. De aquí salen el dibujo de la
// cabina y la pose «conduciendo» de figurasTM.js, así las manos caen en el aro.
export const conductorBus={cuerpo:0,x:-.6,y:PISO_BUS,z:-9.40,a:0,sentado:true},ALTO_SILLON=.53
export const timonBus={x:-.6,y:1.93,z:-9.80,r:.225,tubo:.016,cabeceo:1.05}
export const TABLERO_BUS=-9.98 // cara del mueble que tienen al frente las rodillas

// Cajas {cuerpo,tipo,x0,x1,z0,z1,alto} y círculos {cuerpo,tipo,x,z,r,alto}.
// `alto` se mide desde el piso del bus.
export const huella=({x,z,a})=>{
 const lado=abs(sin(a))>.5,u=lado?.25:.215,v=lado?.215:.25
 return {x0:x-u,x1:x+u,z0:z-v,z1:z+v}
}
const techo=TECHO_BUS-PISO_BUS
export const obstaculosBus=[
 {cuerpo:0,tipo:'cabina',x0:-1.29,x1:1.29,z0:-10.6,z1:CABINA+.03,alto:techo},
 ...sillas.map(s=>({cuerpo:s.cuerpo,tipo:'silla',...huella(s),alto:.95})),
 ...carroceriaBus.flatMap(({puertas},cuerpo)=>puertas.flatMap(z=>[-1,1].map(s=>
  ({cuerpo,tipo:'mampara',x0:-1.2,x1:-.72,z0:z+s*mampara-.014,z1:z+s*mampara+.014,alto:.95})))),
 ...[0,1].flatMap(cuerpo=>[-1,1].map(s=>({cuerpo,tipo:'fuelle',
  x0:s<0?-1.29:paso,x1:s<0?-paso:1.29,z0:cuerpo?-1:-.70,z1:cuerpo?.70:1,alto:techo}))),
 ...barandas.map(({cuerpo,x,z})=>({cuerpo,tipo:'baranda',x,z,r:.019,alto:techo}))
]
const porCuerpo=[0,1].map(i=>obstaculosBus.filter(o=>o.cuerpo===i))

// ¿Cabe un círculo de radio r en el piso de ese cuerpo? Dentro del fuelle se
// acepta hasta .75 m más allá de la articulación, para no cortar el paso
// mientras quien llama cambia de cuerpo.
export function libreBus(cuerpo,x,z,r=.25){
 const c=cuerposBus[cuerpo]
 if(!c||x-r<c.x0||x+r>c.x1)return false
 if(cuerpo?(z<-.75||z+r>c.z1):(z-r<c.z0||z>.75))return false
 for(const o of porCuerpo[cuerpo]){
  if(o.r!==undefined){if(hypot(x-o.x,z-o.z)<r+o.r)return false;continue}
  const dx=x-max(o.x0,min(x,o.x1)),dz=z-max(o.z0,min(z,o.z1))
  if(dx*dx+dz*dz<r*r)return false
 }
 return true
}
// Mismo punto visto desde el otro cuerpo. `giro` es la rotación del trasero.
export function pasarCuerpo(cuerpo,x,z,giro=0){
 const s=sin(cuerpo?giro:-giro),c=cos(giro)
 return {cuerpo:1-cuerpo,x:x*c+z*s,z:z*c-x*s}
}
// Índice en puertasBus del vano que queda frente a z, o -1. Las hojas abiertas
// dejan .97 m libres.
export function vanoBus(cuerpo,z,r=.25){
 const i=carroceriaBus[cuerpo].puertas.findIndex(p=>abs(z-p)+r<=.485)
 return i<0?-1:i+(cuerpo?carroceriaBus[0].puertas.length:0)
}

// ---------------------------------------------------------------- Dibujo
// Un solo atlas y un solo material para toda la flota. Las UV sin región caen
// en el texel blanco de lote(true), que deja ver el color del vértice.
const LADO=1024
const zona=(x,y,w,h)=>[(x+1.5)/LADO,1-(y+h-1.5)/LADO,(x+w-1.5)/LADO,1-(y+1.5)/LADO]
const Z={
 piso:zona(0,0,256,256),techo:zona(256,0,256,128),rejilla:zona(256,128,256,64),luz:zona(256,196,256,32),
 avisos:[zona(512,0,256,96),zona(768,0,256,96),zona(512,96,256,96),zona(768,96,256,96)],
 linea:zona(512,192,512,64),salida:zona(0,260,256,40),recostarse:zona(0,304,512,48),
 pared:zona(0,360,256,128),puerta:zona(768,260,128,256),tablero:zona(256,360,500,150),
 capacidad:zona(0,496,250,64),azul:zona(900,260,120,120),extintor:zona(900,384,120,60)
}
const AMARILLO=0xf0b400,ROJO=0xa91a24,AZUL=0x1d4f9e,CAUCHO=0x1a1d20,MURO=0xc6cac9,MURO_BAJO=0x8f9699,CLARO=0xe2e5e2,ALUMINIO=0x9aa1a4

function atlasSalon(T){
 if(typeof document==='undefined')return null
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=LADO
 const c=lienzo.getContext('2d')
 if(!c.beginPath||!c.arc||!c.fillText)return null
 const rect=(color,...p)=>{c.fillStyle=color;c.fillRect(...p)}
 const texto=(color,font,t,x,y,w)=>{c.fillStyle=color;c.font=font;c.fillText(t,x,y,w)}
 const punto=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
 let s=7331;const azar=()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296
 c.textAlign='center';c.textBaseline='middle'
 rect('#fff',0,0,LADO,LADO)
 // Vinilo gris jaspeado, gastado por el centro.
 rect('#63686b',0,0,256,256)
 for(let i=0;i<5200;i++){
  const t=azar();c.fillStyle=t<.45?'#50565a':t<.8?'#747a7c':t<.95?'#8c9190':'#3b4044'
  c.fillRect(azar()*256,azar()*256,1+azar()*2,1+azar()*2)
 }
 // Paneles del techo, con junta, tornillos y borde en sombra.
 rect('#f3f4f1',256,0,256,128);rect('#c3c7c5',256,0,3,128);rect('#fff',259,0,2,128)
 for(const x of [272,498])for(const y of [10,64,118])punto('#a6abaa',x,y,2.4)
 // Ducto de aire con toberas redondas.
 rect('#d9dcda',256,128,256,64);rect('#b8bdbb',256,128,256,3);rect('#aab0ae',256,188,256,4)
 for(const x of [300,340,428,468]){punto('#8f9695',x,160,15);punto('#2c3133',x,160,12);for(let j=-2;j<3;j++)rect('#8f9695',x-10,159+j*4,20,1.4)}
 // Difusor acanalado de las luces. El material lo vuelve emisivo.
 rect('#fffef6',256,196,256,32);for(let x=256;x<512;x+=8)rect('#ece9da',x,196,2,32);rect('#cfd0c6',256,196,256,2);rect('#cfd0c6',256,226,256,2)
 const aviso=(i,fondo,titulo,bajo,tinta='#fff')=>{
  const x=512+i%2*256,y=(i>>1)*96
  rect('#eceeea',x,y,256,96);rect(fondo,x+5,y+5,246,86)
  texto(tinta,'900 25px Arial',titulo,x+128,y+35,232);texto(tinta,'bold 16px Arial',bajo,x+128,y+66,232)
 }
 aviso(0,'#1d4f9e','CEDE LA SILLA AZUL','Alguien la necesita más')
 aviso(1,'#b3141f','DEJE SALIR','ANTES DE ENTRAR')
 aviso(2,'#f0b400','CUIDA TUS COSAS','Lleva el morral adelante','#1a1d20')
 aviso(3,'#2f7d4a','BOGOTÁ SE MUEVE','Respeta la fila')
 // Esquema de la troncal.
 rect('#f5f6f3',512,192,512,64);rect('#b3141f',532,226,472,7)
 for(let i=0;i<13;i++){punto('#b3141f',540+i*38,229,8);punto('#fff',540+i*38,229,4.6)}
 texto('#1a1d20','bold 15px Arial','PORTAL NORTE',588,208);texto('#1a1d20','bold 15px Arial','PORTAL USME',952,208)
 rect('#1f8a3c',0,260,256,40);texto('#fff','bold 19px Arial','SALIDA DE EMERGENCIA',128,281,240)
 rect('#f0b400',0,304,512,48);texto('#1a1d20','900 25px Arial','NO SE RECUESTE EN LAS PUERTAS',256,329,480)
 // Laminado de los costados, con guardaescobas y remaches.
 rect('#f7f8f6',0,360,256,128);for(let i=0;i<900;i++){c.fillStyle=azar()<.5?'#eceeec':'#fff';c.fillRect(azar()*256,360+azar()*128,3,1)}
 rect('#c9cdcb',0,360,2,128);for(let y=372;y<488;y+=26)punto('#aeb4b2',9,y,2)
 // Puerta de la cabina.
 rect('#aeb4b5',768,260,128,256);rect('#7c8385',772,264,120,248);rect('#a3a9aa',775,267,114,242)
 rect('#eceeea',786,396,92,40);texto('#b3141f','900 13px Arial','SOLO PERSONAL',832,409,86);texto('#b3141f','900 13px Arial','AUTORIZADO',832,425,86)
 rect('#2a2e31',874,446,9,34);punto('#d5d8d6',878,452,4)
 // Instrumentos del conductor.
 rect('#17191c',256,360,500,150)
 for(const [x,r] of [[380,50],[492,50],[300,26],[572,26]]){
  punto('#4b5155',x,430,r);punto('#090b0d',x,430,r-3)
  c.strokeStyle='#e8ebe8';c.lineWidth=2
  for(let i=0;i<9;i++){const a=2.4+i*.55,u=Math.cos(a),v=Math.sin(a);c.beginPath();c.moveTo(x+u*(r-6),430+v*(r-6));c.lineTo(x+u*(r-14),430+v*(r-14));c.stroke()}
  c.strokeStyle='#ff5a2a';c.lineWidth=3;c.beginPath();c.moveTo(x,430);c.lineTo(x-r*.5,430+r*.42);c.stroke()
 }
 for(let i=0;i<10;i++)rect(['#d8322f','#e8b32a','#3fae58','#d7dad8'][i%4],628+i%5*22,398+(i/5|0)*34,14,20)
 rect('#f2f3f0',0,496,250,64);texto('#1a1d20','bold 17px Arial','CAPACIDAD 160 PASAJEROS',125,517,236);texto('#1a1d20','14px Arial','48 sentados · 112 de pie',125,541,236)
 rect('#1d4f9e',900,260,120,120);texto('#fff','bold 82px Arial','♿︎',960,324,104)
 rect('#b3141f',900,384,120,60);texto('#fff','bold 19px Arial','EXTINTOR',960,415,110)
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
 return mapa
}

// La sombra de la ciudad solo se rehace cada 8 m de recorrido, así que un bus
// en marcha no puede usarla por dentro. El sol entra aquí por las ventanas:
// cada punto sigue el rayo hasta su costado y mira si cae en el vidrio.
const solSalon=`
 varying vec3 vSalon;
 uniform mat4 modelViewMatrix;
 float solSalon(vec3 dirVista){
  vec3 d=dirVista*mat3(modelViewMatrix);
  if(d.y<=0.||abs(d.x)<.02)return 0.;
  float t=(sign(d.x)*1.25-vSalon.x)/d.x;
  if(t<0.)return 0.;
  vec3 q=vSalon+d*t;
  float paral=abs(fract(q.z/1.27)-.5);
  return smoothstep(1.68,1.73,q.y)*(1.-smoothstep(2.79,2.84,q.y))*(1.-smoothstep(.45,.475,paral));
 }
`
// Con luces=false sirve al fuelle, cuyas caras frontales son las de adentro.
export function solInterior(T,material,{luces=false}={}){
 const L=T.ShaderChunk.lights_fragment_begin,marca='getDirectionalLightInfo( directionalLight, directLight );'
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vSalon;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSalon=position;')
  s.fragmentShader=solSalon+s.fragmentShader
   .replace('#include <lights_fragment_begin>',L.replace(marca,marca+'\n directLight.color*='+(luces?'':'gl_FrontFacing?0.:')+(luces?'solSalon(directLight.direction);':'1.;')))
   .replace('#include <aomap_fragment>',`#include <aomap_fragment>
    ${luces?'':'if(gl_FrontFacing)'}reflectedLight.indirectDiffuse*=mix(.60,1.08,smoothstep(1.05,2.35,vSalon.y));`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    ${luces?`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.96,1.,1.05)*(.12+.20*smoothstep(2.75,2.98,vSalon.y));
    #ifdef USE_MAP
    if(vMapUv.x>${Z.luz[0].toFixed(5)}&&vMapUv.x<${Z.luz[2].toFixed(5)}&&vMapUv.y>${Z.luz[1].toFixed(5)}&&vMapUv.y<${Z.luz[3].toFixed(5)})totalEmissiveRadiance+=diffuseColor.rgb*.95;
    #endif`:'if(gl_FrontFacing)totalEmissiveRadiance+=diffuseColor.rgb*.20;'}`)
 }
 material.customProgramCacheKey=()=>'salon-bus-'+luces
 return material
}

export function interioresBus(T,lote){
 const material=solInterior(T,new T.MeshLambertMaterial({vertexColors:true,map:atlasSalon(T)}),{luces:true})
 const lat=(l,x,z0,z1,y0,y1,color,s,uv)=>l.cara(s>0?[[x,y0,z1],[x,y0,z0],[x,y1,z0],[x,y1,z1]]:
  [[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],[color],[s,0,0],uv)
 const fte=(l,z,x0,x1,y0,y1,color,s,uv)=>l.cara(s>0?[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]]:
  [[x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z]],[color],[0,0,s],uv)
 const hor=(l,y,x0,x1,z0,z1,color,s,uv)=>l.cara([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[color],[0,s,0],uv)
 // Pared con huecos rectangulares [u0,u1,v0,v1]: columnas entre bordes.
 function conHuecos(u0,u1,v0,v1,huecos,pintar){
  const us=[...new Set([u0,u1,...huecos.flatMap(h=>[h[0],h[1]])])].filter(u=>u>=u0&&u<=u1).sort((a,b)=>a-b)
  for(let i=1;i<us.length;i++){
   const m=(us[i]+us[i-1])/2
   let v=v0
   for(const h of huecos.filter(h=>h[0]<m&&h[1]>m).sort((a,b)=>a[2]-b[2])){if(h[2]>v)pintar(us[i-1],us[i],v,h[2]);v=h[3]}
   if(v<v1)pintar(us[i-1],us[i],v,v1)
  }
 }
 const P=PISO_BUS,cx=PARED_BUS
 const extremo=[[-10.06,-.70],[.70,FONDO+.02]]

 // Sillón del conductor: cojines de canto redondo, como los de suspensión.
 // Cada cojín es una caja llevada a superelipsoide de medidas a × b × c.
 const cojines=new Map()
 function cojin(l,color,x,y,z,a,b,c,rx=0,n=4){
  const k=[a,b,c,n].join()
  if(!cojines.has(k)){
   const g=new T.BoxGeometry(1,1,1,n,n,2),p=g.attributes.position,m=g.attributes.normal,v=new T.Vector3()
   for(let i=0;i<p.count;i++){
    const u=p.getX(i)*2,w=p.getY(i)*2,t=p.getZ(i)*2,r=(u**6+w**6+t**6)**(1/6)||1
    p.setXYZ(i,u/r*a/2,w/r*b/2,t/r*c/2);v.set((u/r)**5/a,(w/r)**5/b,(t/r)**5/c).normalize();m.setXYZ(i,v.x,v.y,v.z)
   }
   cojines.set(k,g)
  }
  l.pieza(cojines.get(k),color,x,y,z,1,1,1,rx)
 }
 function sillon(l,simple=false){
  const {x,z}=conductorBus,y=P+ALTO_SILLON,cuero=0x25282c,vivo=0x343a40
  if(simple){l.caja(cuero,x,y-.055,z-.035,.46,.11,.48,.03);l.caja(cuero,x,y+.30,z+.185,.43,.60,.09,.10);return}
  cojin(l,cuero,x,y-.055,z-.035,.48,.12,.50,.03)
  cojin(l,cuero,x,y+.30,z+.185,.45,.62,.10,.10)
  for(const s of [-1,1]){cojin(l,vivo,x+s*.205,y+.31,z+.150,.055,.46,.10,.10,2);cojin(l,vivo,x+s*.222,y-.02,z-.03,.05,.09,.42,.03,2)}
  l.caja(0x3a3f43,x,P+.22,z,.30,.44,.32);l.caja(0x4a5054,x,P+.03,z,.40,.06,.46)
 }
 const aros=new Map()
 function timon(l,lados,vueltas){
  const {x,y,z,r,tubo,cabeceo:c}=timonBus,k=lados+','+vueltas
  if(!aros.has(k))aros.set(k,new T.TorusGeometry(r,tubo,lados,vueltas))
  l.pieza(aros.get(k),0x15171a,x,y,z,1,1,1,-c)
  // Tres radios hasta el cubo, algo hundido, y la columna.
  const N=[sin(c),cos(c)],U=[cos(c),-sin(c)]
  for(const f of [0,PI,-PI/2]){
   const m=r*.52,u=sin(f)*m
   if(f>=0||lados>4)l.caja(0x1d2023,x+cos(f)*m,y+u*U[0]-.012*N[0],z+u*U[1]-.012*N[1],f===-PI/2?.032:r*.95,f===-PI/2?r*.95:.032,.012,-c)
  }
  if(lados>4)l.pieza(bola,0x1d2023,x,y-.012*N[0],z-.012*N[1],.062,.062,.024,-c)
  l.caja(0x15171a,x,y-.125*N[0],z-.125*N[1],.05,.05,.21,-c)
 }

 // El sol no entra por el techo: normales inclinadas hacia abajo para que la
 // carrocería pueda seguir usando su mismo material por dentro.
 function atenuar(g){
  const n=g.attributes.normal,v=new T.Vector3()
  for(let k=0;k<n.count;k++){
   v.fromBufferAttribute(n,k);v.set(v.x*.62,v.y>0?-.55:-.80,v.z*.62).normalize()
   n.setXYZ(k,v.x,v.y,v.z)
  }
  return g
 }
 // Conductor de lejos o mientras carga el de verdad: mismo puesto, misma pose y
 // colores parecidos a los del uniforme, para que el relevo no se note.
 function silueta(){
  const l=lote(),{x,z}=conductorBus,y=P+ALTO_SILLON,piel=0x9a6848,camisa=0xaebccb,bajo=new T.CylinderGeometry(1,.8,1,5,1,true),bulto=new T.SphereGeometry(1,6,4)
  l.pieza(bulto,camisa,x,y+.30,z+.01,.185,.34,.125);l.pieza(bulto,camisa,x,y+.545,z+.02,.205,.10,.10)
  l.pieza(bulto,piel,x,y+.80,z-.005,.078,.115,.095);l.pieza(bulto,0x1b1412,x,y+.845,z+.018,.083,.088,.095)
  l.pieza(bajo,piel,x,y+.66,z+.01,.05,.12,.05)
  // Miembros de dos tramos entre puntos medidos en la pose.
  const tramo=(color,a,b,r)=>{
   const d=new T.Vector3(...b).sub(new T.Vector3(...a)),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.clone().normalize()))
   l.pieza(bajo,color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,d.length()+r,r,e.x,e.y,e.z)
  }
  for(const s of [-1,1]){
   const codo=[x+s*.27,y+.29,z-.13],mano=[x+s*.215,y+.375,z-.40]
   tramo(camisa,[x+s*.19,y+.55,z+.02],codo,.055);tramo(camisa,codo,mano,.04);l.caja(piel,...mano,.06,.06,.09)
   tramo(0x20263a,[x+s*.09,y+.07,z-.02],[x+s*.12,y-.03,z-.37],.085);tramo(0x20263a,[x+s*.12,y-.03,z-.37],[x+s*.12,P+.08,z-.38],.055)
  }
  bajo.dispose();bulto.dispose()
  return atenuar(l.terminar())
 }

 // Versión mínima: piso, techo, costados por dentro, siluetas de sillas,
 // barandas y puesto del conductor. Va fundida en el casco, sin otra llamada.
 function minimo(i){
  const l=lote(),[z0,z1]=extremo[i],borde=i?.64:-.64
  hor(l,P,-1.285,1.285,i?borde:-10.05,i?z1:borde,0x62686b,1)
  if(!i)hor(l,P,-1.0,1.0,-10.34,-10.05,0x62686b,1)
  hor(l,TECHO_BUS,-1.18,1.18,z0,z1,0xc2c6c3,-1)
  for(const s of [-1,1]){
   hor(l,TECHO_BUS-.012,s*.58-.08,s*.58+.08,i?z0+.2:CABINA+.2,z1-.2,0xffffff,-1)
   lat(l,s*cx,z0,z1,2.84,TECHO_BUS,0xb4b9b7,-s)
   for(const {desde,hasta,vidrios} of ventanasBus(i,s)){
    lat(l,s*cx,desde,hasta,P,1.69,0x9aa09f,-s)
    for(let k=1;k<vidrios.length;k++)lat(l,s*cx,vidrios[k-1][1],vidrios[k][0],1.69,2.84,0x777e80,-s)
   }
   const x=s<0?-.62:.48
   for(const c of [-1,1])lat(l,x+c*.012,i?z0:CABINA+.1,z1,2.885,2.917,AMARILLO,c)
   fte(l,i?z0:z1,s<0?-cx:paso,s<0?-paso:cx,P,TECHO_BUS,0xa7adac,i?1:-1)
  }
  fte(l,i?z0:z1,-paso,paso,2.90,TECHO_BUS,0xa7adac,i?1:-1)
  const giro=(a,u,v)=>[u*cos(a)+v*sin(a),u*sin(a)-v*cos(a)]
  for(const {cuerpo,x,z,a,azul} of sillas){
   if(cuerpo!==i)continue
   const q=(u,v,y)=>{const [dx,dz]=giro(a,u,v);return [x+dx,y,z+dz]}
   const f=(v)=>{const [dx,dz]=giro(a,0,v);return [dx,0,dz]}
   const c=azul?0x2a62b8:0xc41c28,o=azul?0x1b468a:0x8f121c
   l.cara([q(-.205,-.19,P+.44),q(.205,-.19,P+.44),q(.205,.23,P+.44),q(-.205,.23,P+.44)],[c],[0,1,0])
   l.cara([q(-.205,.23,P+.08),q(.205,.23,P+.08),q(.205,.23,P+.44),q(-.205,.23,P+.44)],[0x3a3f43,0x3a3f43,o,o],f(1))
   l.cara([q(-.205,-.19,P+.44),q(.205,-.19,P+.44),q(.19,-.235,P+.94),q(-.19,-.235,P+.94)],[c],f(1))
   l.cara([q(-.205,-.25,P+.10),q(.205,-.25,P+.10),q(.19,-.255,P+.94),q(-.19,-.255,P+.94)],[0x3a3f43,0x3a3f43,o,o],f(-1))
  }
  for(const {cuerpo,x,z,mampara:m} of barandas){
   if(cuerpo!==i)continue
   for(let k=0;k<3;k++){
    const a=k*2*PI/3,b=a+2*PI/3,r=.024
    l.cara([[x+cos(a)*r,P,z+sin(a)*r],[x+cos(b)*r,P,z+sin(b)*r],[x+cos(b)*r,TECHO_BUS,z+sin(b)*r],[x+cos(a)*r,TECHO_BUS,z+sin(a)*r]],[AMARILLO],[cos(a+PI/3),0,sin(a+PI/3)])
   }
   if(m)for(const s of [-1,1])fte(l,z+s*.012,-cx,-.72,P+.1,P+.92,0xaeb4b3,s)
  }
  if(i){
   fte(l,z1,-cx,cx,P,1.90,0x9aa09f,-1);fte(l,z1,-cx,cx,2.90,TECHO_BUS,0xb4b9b7,-1)
   for(const s of [-1,1])fte(l,z1,s<0?-cx:1.0,s<0?-1.0:cx,1.90,2.90,0x777e80,-1)
  }else{
   for(const s of [-1,1])conHuecos(-cx,cx,P,TECHO_BUS,[[-1.12,.22,1.96,2.76],[.42,.92,2.05,2.72]],
    (a,b,c,d)=>fte(l,CABINA+s*.02,a,b,c,d,s>0?0xa7adac:0x4c5256,s))
   l.caja(0x23272b,0,1.42,TABLERO_BUS-.10,2.3,.62,.20);l.caja(0x23272b,0,1.40,TABLERO_BUS-.32,1.9,.56,.30)
   sillon(l,true);timon(l,3,14)
  }
  return atenuar(l.terminar())
 }

 // ---- Interior completo
 const tuboG=new T.CylinderGeometry(1,1,1,8,1,true),bola=new T.SphereGeometry(1,10,7)
 const tubo=(l,color,eje,x,y,z,largo,r=.017)=>l.pieza(tuboG,color,x,y,z,r,largo,r,eje==='z'?PI/2:0,0,eje==='x'?PI/2:0)
 // Concha de plástico: un perfil cerrado barrido a lo ancho, hundido al centro.
 let conchaG
 function concha(){
  if(conchaG)return conchaG
  const perfil=[[.235,.395],[.252,.42],[.22,.447],[.07,.436],[-.08,.428],[-.15,.462],[-.178,.56],[-.212,.76],[-.228,.92],[-.238,.948],[-.25,.92],[-.238,.76],[-.212,.55],[-.17,.415],[-.06,.392],[.10,.394]]
  const us=[-.205,-.165,0,.165,.205],p=[],idx=[],m=perfil.length
  for(const [j,u] of us.entries())for(const [k,[s,y]] of perfil.entries()){
   const dentro=1-(u/.205)**2,lado=abs(u)>.2?.010:0,asiento=k>=2&&k<=4,espalda=k>=5&&k<=8
   p.push(u*(k>=7&&k<=11?.95:1),y-(asiento?.012*dentro:0)-(asiento?0:0)+(asiento?-lado*.5:0),-(s-(espalda?.016*dentro+lado*-.4:0)))
  }
  for(let j=0;j<us.length-1;j++)for(let k=0;k<m;k++){
   const a=j*m+k,b=j*m+(k+1)%m,c=a+m,d=b+m
   idx.push(a,b,c,b,d,c)
  }
  // Tapas del canto, con vértices propios.
  for(const j of [0,us.length-1]){
   const o=p.length/3
   for(let k=0;k<m;k++)p.push(...p.slice(3*(j*m+k),3*(j*m+k)+3))
   const pares=[[0,1,2,15],[15,2,3,14],[14,3,4,13],[13,4,5,12],[12,5,6,12],[12,6,7,11],[11,7,8,10],[10,8,9,9]]
   for(const [a,b,c,d] of pares){
    const t=[[a,b,c],[a,c,d]]
    for(const [x,y,z] of t)if(x!==y&&y!==z&&x!==z)idx.push(...(j?[o+x,o+z,o+y]:[o+x,o+y,o+z]))
   }
  }
  conchaG=new T.BufferGeometry()
  conchaG.setAttribute('position',new T.Float32BufferAttribute(p,3));conchaG.setIndex(idx)
  // Asegurar el sentido hacia afuera antes de suavizar.
  const vol=idx.reduce((s,_,t)=>{
   if(t%3)return s
   const [a,b,c]=[idx[t],idx[t+1],idx[t+2]].map(q=>p.slice(3*q,3*q+3))
   return s+a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
  },0)
  if(vol<0){for(let t=0;t<idx.length;t+=3)[idx[t+1],idx[t+2]]=[idx[t+2],idx[t+1]];conchaG.setIndex(idx)}
  conchaG.computeVertexNormals()
  return conchaG
 }
 function silla(l,{x,z,a,azul}){
  const s=sin(a),c=cos(a),en=(u,v)=>[x+u*c+v*s,z+u*s-v*c]
  l.pieza(concha(),azul?AZUL:ROJO,x,P,z,1,1,1,0,-a,0)
  // Bastidor en voladizo y asa del espaldar.
  const [bx,bz]=en(0,.02),[ax,az]=en(0,-.245)
  l.caja(0x4a5054,bx,P+.365,bz,.34,.05,.30,0,-a,0)
  l.caja(0x4a5054,bx,P+.17,bz,.05,.34,.16,0,-a,0)
  tubo(l,AMARILLO,abs(s)>.5?'z':'x',ax,P+.965,az,.30,.013)
  for(const u of [-.14,.14]){const [px,pz]=en(u,-.243);l.caja(AMARILLO,px,P+.948,pz,.02,.04,.02,0,-a,0)}
 }
 function costado(l,i,s,z0,z1){
  const x=s*cx,tramos=ventanasBus(i,s),vidrios=tramos.flatMap(t=>t.vidrios)
  const huecos=[...vidrios.map(([a,b])=>[a,b,1.69,2.84]),...(s<0?carroceriaBus[i].puertas.map(p=>[p-vano,p+vano,P,2.80]):[])]
  const alma=(a,b,c,d)=>lat(l,x,a,b,c,d,c<1.6?MURO:0x3a4044,-s,c<1.6?Z.pared:undefined)
  conHuecos(z0,z1,P,2.86,huecos,alma)
  for(const {desde,hasta} of tramos){
   const a=max(desde,z0),b=min(hasta,z1)
   if(b<=a)continue
   lat(l,x-s*.006,a,b,P,P+.13,0x54595c,-s)
   lat(l,x-s*.006,a,b,1.635,1.66,ALUMINIO,-s)
  }
  for(const [k,[a,b]] of vidrios.entries()){
   // Reveses del marco, caucho y travesaño de la corrediza.
   const f=s*1.285
   l.cara([[x,1.69,a],[f,1.69,a],[f,2.84,a],[x,2.84,a]],[CAUCHO],[0,0,1]);l.cara([[x,1.69,b],[f,1.69,b],[f,2.84,b],[x,2.84,b]],[CAUCHO],[0,0,-1])
   hor(l,1.69,min(x,f),max(x,f),a,b,0x50575b,1);hor(l,2.84,min(x,f),max(x,f),a,b,CAUCHO,-1)
   if(b-a<.24)continue
   lat(l,s*1.262,a,b,2.523,2.57,0x2b3033,-s);lat(l,s*1.262,(a+b)/2-.016,(a+b)/2+.016,2.57,2.84,0x2b3033,-s)
   if(k%3===1&&a>CABINA){
    lat(l,s*1.258,(a+b)/2-.19,(a+b)/2+.19,2.585,2.645,0xffffff,-s,Z.salida)
    l.caja(0xcf1f22,s*1.19,2.32,b+.041,.035,.15,.045);l.caja(ALUMINIO,s*1.168,2.32,b+.041,.02,.11,.014)
   }
   if(k%2===0&&a>CABINA)lat(l,x-s*.008,a+.12,a+.42,1.47,1.62,0xffffff,-s,i||k>2?Z.capacidad:Z.azul)
  }
 }
 function puerta(l,p,k){
  // Jambas, dintel con su mecanismo, luz de cierre y aviso.
  for(const s of [-1,1]){
   const z=p+s*vano
   l.cara([[-cx,P,z],[-1.29,P,z],[-1.29,2.80,z],[-cx,2.80,z]],[0x4a5054],[0,0,-s])
   lat(l,-cx+.004,z+min(0,s*.045),z+max(0,s*.045),P,2.80,0x3a4044,1)
  }
  hor(l,2.80,-1.29,-cx,p-vano,p+vano,0x3a4044,-1)
  l.caja(CLARO,-1.135,2.885,p,.15,.15,1.24)
  lat(l,-1.057,p-.56,p+.56,2.825,2.94,0xffffff,1,k%2?Z.linea:Z.recostarse)
  for(const s of [-1,1])l.caja(0xe0271f,-1.10,2.80,p+s*.5,.05,.022,.05)
  l.caja(0xb3141f,-.74,P+1.18,p+mampara,.05,.075,.05) // botón de solicitud
  hor(l,P+.004,-1.285,-1.17,p-vano,p+vano,AMARILLO,1);hor(l,P+.005,-1.245,-1.21,p-vano,p+vano,CAUCHO,1)
  hor(l,P+.004,-.80,-.74,p-vano,p+vano,AMARILLO,1)
  lat(l,-1.286,p-vano,p+vano,.91,P,0x4a5054,-1)
  for(const s of [-1,1]){
   const z=p+s*mampara
   l.caja(0xd0d4d2,-.965,P+.50,z,.45,.76,.022)
   l.caja(0xb3141f,-.965,P+.90,z,.45,.045,.024)
   tubo(l,AMARILLO,'x',-.965,P+1.02,z,.49);tubo(l,AMARILLO,'x',-.965,P+.09,z,.49)
  }
 }
 function correas(l,x,z0,z1){
  tubo(l,AMARILLO,'z',x,2.90,(z0+z1)/2,z1-z0)
  for(let z=z0+.16;z<z1;z+=1.5)l.caja(AMARILLO,x,2.978,z,.018,.155,.018)
  for(let z=z0+.42;z<z1-.2;z+=.66){
   l.caja(0x23272b,x,2.835,z,.008,.13,.026)
   for(const s of [-1,1])l.caja(0xeceee8,x,2.742,z+s*.026,.013,.094,.011,-s*.56)
   l.caja(0xeceee8,x,2.702,z,.015,.013,.112)
  }
 }
 function cabina(l){
  const z=CABINA,ojo=[[-1.12,.22,1.96,2.76],[.42,.92,2.05,2.72]]
  for(const s of [-1,1]){
   const c=z+s*.02
   conHuecos(-cx,cx,P,TECHO_BUS,ojo,(a,b,y0,y1)=>fte(l,c,a,b,y0,y1,s>0?0xb9bebd:0x4c5256,s))
  }
  for(const [a,b,c,d] of ojo){
   for(const [x,s] of [[a,1],[b,-1]])lat(l,x,z-.02,z+.02,c,d,CAUCHO,s)
   hor(l,c,a,b,z-.02,z+.02,CAUCHO,1);hor(l,d,a,b,z-.02,z+.02,CAUCHO,-1)
  }
  // Hoja de la puerta: abajo la lámina del atlas, arriba su ventana.
  fte(l,z+.026,.32,1.02,P+.02,2.03,0xffffff,1,Z.puerta)
  for(const x of [.31,1.03])fte(l,z+.028,x-.012,x+.012,P,2.80,CAUCHO,1)
  fte(l,z+.028,.31,1.03,2.79,2.81,CAUCHO,1)
  fte(l,z+.024,-cx,.29,P,P+.13,0x54595c,1)
  fte(l,z+.024,-.66,-.20,P+.44,P+.56,0xffffff,1,Z.capacidad)
  tubo(l,AMARILLO,'x',-.45,1.90,z+.065,1.30,.016)
  // Extintor junto a la puerta.
  l.pieza(tuboG,0xc01a20,.235,P+.36,z+.10,.055,.36,.055);l.pieza(bola,0xc01a20,.235,P+.54,z+.10,.055,.045,.055)
  l.caja(CAUCHO,.235,P+.60,z+.10,.035,.05,.07);fte(l,z+.024,.14,.30,P+.66,P+.74,0xffffff,1,Z.extintor)
  // Consola, instrumentos y timón.
  l.cara([[-cx,1.70,-9.98],[cx,1.70,-9.98],[cx,1.70,-10.10],[.85,1.70,-10.44],[-.85,1.70,-10.44],[-cx,1.70,-10.10]],[0x2a2e32],[0,1,0]);fte(l,TABLERO_BUS,-cx,cx,P,1.70,0x2a2e32,1)
  l.cara([[-1.02,1.70,-9.90],[-.18,1.70,-9.90],[-.18,1.93,-10.05],[-1.02,1.93,-10.05]],[0xffffff],[0,.5,1],Z.tablero)
  fte(l,-10.06,-1.02,-.18,1.70,1.93,0x1d2023,-1);hor(l,1.93,-1.02,-.18,-10.12,-10.05,0x1d2023,1)
  timon(l,7,40)
  for(const s of [-1,1])fte(l,-10.05,s<0?-cx:1.10,s<0?-1.10:cx,1.6,TECHO_BUS,0x23272b,1)
  fte(l,-10.10,-1.10,1.10,2.62,TECHO_BUS,0x23272b,1);l.cara([[-1.10,2.62,-10.10],[1.10,2.62,-10.10],[.85,2.62,-10.27],[-.85,2.62,-10.27]],[0x23272b],[0,-1,0])
  sillon(l)
 }
 function salon(i){
  const l=lote(true),[z0,z1]=extremo[i],desde=i?z0:CABINA+.02,borde=i?.64:-.64
  // Piso en láminas de 1,2 m.
  const a=i?borde:-10.05,b=i?z1:borde,n=round((b-a)/1.2)
  for(let k=0;k<n;k++)for(const s of [0,1])hor(l,P,s?0:-1.205,s?1.205:0,a+(b-a)*k/n,a+(b-a)*(k+1)/n,0xffffff,1,Z.piso)
  // Techo: panel central, luces corridas y ducto inclinado con avisos.
  const m=round((z1-desde)/1.05)
  for(let k=0;k<m;k++){
   const p=desde+(z1-desde)*k/m,q=desde+(z1-desde)*(k+1)/m
   l.cara([[-.48,TECHO_BUS,q],[-.48,TECHO_BUS,p],[.48,TECHO_BUS,p],[.48,TECHO_BUS,q]],[CLARO],[0,-1,0],Z.techo)
   for(const s of [-1,1]){
    const tapa=s<0&&carroceriaBus[i].puertas.some(d=>q>d-.62&&p<d+.62)
    l.cara([[s*.50,3.036,p+.03],[s*.50,3.036,q-.03],[s*.66,3.028,q-.03],[s*.66,3.028,p+.03]],[0xffffff],[0,-1,0],Z.luz)
    l.cara([[s*.88,2.985,p],[s*.88,2.985,q],[s*.70,3.03,q],[s*.70,3.03,p]],[CLARO],[-s*.2,-1,0],Z.rejilla)
    if(!tapa)l.cara(s>0?[[s*1.198,2.868,p+.05],[s*1.198,2.868,q-.05],[s*.886,2.977,q-.05],[s*.886,2.977,p+.05]]:
     [[s*1.198,2.868,q-.05],[s*1.198,2.868,p+.05],[s*.886,2.977,p+.05],[s*.886,2.977,q-.05]],[0xffffff],[-s,-1,0],Z.avisos[(k*(s<0?3:1)+i+(s<0?2:0))%4])
   }
  }
  for(const s of [-1,1]){
   const q=(x,y,X,Y,color)=>l.cara([[s*x,y,desde],[s*x,y,z1],[s*X,Y,z1],[s*X,Y,desde]],[color],[-s*.3,-1,0])
   q(.48,TECHO_BUS,.50,3.034,0xa9aeac);q(.50,3.04,.70,3.032,0xd5d8d5);q(.88,2.985,cx,2.86,0xd9dcd9)
   costado(l,i,s,i?z0:-10.06,z1)
   // Portal del fuelle.
   const fz=i?z0:z1,h=i?1:-1
   fte(l,fz,s<0?-cx:paso,s<0?-paso:cx,P,TECHO_BUS,0xb9bebd,h);fte(l,fz+h*.004,s<0?-cx:paso,s<0?-paso:cx,P,P+.13,0x54595c,h)
   lat(l,s*paso,i?.62:z1,i?z0:-.62,P,2.90,0x5a6063,-s);lat(l,s*(paso+.006),fz+min(0,h*.02),fz+max(0,h*.02),P,2.90,AMARILLO,-s)
   correas(l,s<0?-.62:.48,desde+.1,z1-.1)
  }
  const fz=i?z0:z1,h=i?1:-1
  fte(l,fz,-paso,paso,2.90,TECHO_BUS,0xb9bebd,h);hor(l,2.90,-paso,paso,i?.62:z1,i?z0:-.62,0x5a6063,-1)
  for(const s of sillas)if(s.cuerpo===i)silla(l,s)
  for(const {cuerpo,x,z,mampara:d} of barandas)if(cuerpo===i){
   tubo(l,AMARILLO,'y',x,(P+TECHO_BUS)/2,z,TECHO_BUS-P,.019)
   tubo(l,0x54595c,'y',x,P+.02,z,.04,.034)
   if(!d)l.caja(0xd49c00,x,2.90,z,.05,.05,.05)
  }
  for(const [k,p] of carroceriaBus[i].puertas.entries()){
   puerta(l,p,k)
   // Baranda bajo la ventana de la zona de pie.
   tubo(l,AMARILLO,'z',1.155,P+.98,p,1.05);for(const s of [-1,1])l.caja(AMARILLO,1.18,P+.98,p+s*.46,.05,.022,.022)
  }
  if(i){
   conHuecos(-cx,cx,P,2.90,[[-1,1,1.92,2.86]],(a,b,c,d)=>fte(l,z1,a,b,c,d,c<1.6?MURO:0x3a4044,-1))
   fte(l,z1,-cx,cx,2.86,TECHO_BUS,0xb9bebd,-1);fte(l,z1-.004,-cx,cx,P,P+.13,0x54595c,-1)
   for(const [x,s] of [[-1,1],[1,-1]])lat(l,x,z1,7.09,1.92,2.86,CAUCHO,s)
   hor(l,1.92,-1,1,z1,7.09,0x50575b,1);hor(l,2.86,-1,1,z1,7.09,CAUCHO,-1)
   fte(l,z1-.006,-.36,.36,1.72,1.832,0xffffff,-1,Z.salida)
  }else{
   cabina(l)
   // Plato giratorio del fuelle y sus pasamanos.
   const disco=(r,y,color)=>l.cara(Array.from({length:28},(_,k)=>[r*cos(k*PI/14),y,r*sin(k*PI/14)]),[color],[0,1,0])
   disco(1.0,P+.004,ALUMINIO);disco(.965,P+.007,0x6b7174)
   for(const s of [-1,1]){tubo(l,AMARILLO,'z',s*.70,P+.95,0,.98);for(const z of [-.47,.47])tubo(l,AMARILLO,'y',s*.70,P+.475,z,.95)}
  }
  return l.terminar()
 }
 const hechos=[]
 const completo=i=>hechos[i]??=salon(i)

 // Tablero de diodos: un letrero por texto, compartido entre buses.
 const letras=new Map()
 let placa
 function letrero(texto){
  texto=String(texto||'TransMilenio').toUpperCase()
  let m=letras.get(texto)
  if(!m){
   let map=null
   if(typeof document!=='undefined'){
    const lienzo=document.createElement('canvas');lienzo.width=1024;lienzo.height=112
    const c=lienzo.getContext('2d')
    c.fillStyle='#0c0d0c';c.fillRect(0,0,1024,112)
    c.textAlign='center';c.textBaseline='middle';c.font='bold 70px monospace';c.fillStyle='#ffa51e';c.fillText(texto,512,60,980)
    c.fillStyle='#0c0d0c';for(let x=0;x<1024;x+=6)c.fillRect(x,0,1.6,112);for(let y=0;y<112;y+=6)c.fillRect(0,y,1024,1.6)
    map=new T.CanvasTexture(lienzo);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   }
   m=new T.MeshBasicMaterial({map,toneMapped:false,color:map?0xffffff:0x2a1c08})
   if(letras.size>=24){const [k,viejo]=letras.entries().next().value;letras.delete(k);viejo.map?.dispose();viejo.dispose()}
  }else letras.delete(texto)
  letras.set(texto,m)
  return m
 }
 function geometriaLetrero(){
  if(!placa){
   const l=lote(true)
   fte(l,CABINA+.05,-.72,.72,2.80,2.957,0xffffff,1,[0,0,1,1]);fte(l,-.725,-.55,.55,2.92,3.04,0xffffff,-1,[0,0,1,1])
   placa=l.terminar();placa.deleteAttribute('color')
  }
  return placa
 }
 return {material,minimo,silueta,completo,letrero,geometriaLetrero}
}
