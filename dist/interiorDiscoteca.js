// Interior de las discotecas (discotecas.js): un salón de 13 × 17 m que cada una viste con su color, su piso y su tarima.
// Ejes locales en metros, como en interiorNiza.js: u hacia el oriente, v hacia el sur, y desde el piso.
// Planta: tarima del DJ al norte, pista en el centro, barra al oriente, salas de sofá al occidente y la puerta al sur.
// Lo fijo lo levanta casaObra.js con la luz ya calculada; lo que se mueve (baldosas, cañones de luz, bola de espejos,
// ecualizador y gente) va en espectaculo(). Nada parpadea: los cambios son fundidos y no pasan de dos por segundo.
import {ACABADO as A} from './casaObra.js'
const {PI,sin,cos,abs,min,max,floor,hypot,sqrt,exp}=Math
const ANCHO=13,FONDO=17,ALTO=4.6
export const PISTA={u0:2.7,v0:3.3,u1:9.9,v1:10.5,n:9}
const negro=0x131217,cuero=0x3a1420

// luces: los colores de la noche. led: piso de baldosas encendidas; si no, tablilla.
const ESTILOS={
 neblina:{nombre:'Neblina',genero:'electronica',lema:'ELECTRÓNICA HASTA QUE AMANEZCA',luces:['#8a2be2','#16d3ff','#ff2fa8'],muro:0x2a2833,acabado:A.pintura,led:true,sofa:0x2a1c52,
  gente:['mujer07','hombre20','mujer14','hombre05','mujer05','hombre07']},
 ladrillo:{nombre:'Clave y Ladrillo',genero:'salsa',lema:'SALSA BRAVA · PISTA DE MADERA',luces:['#ff8a1f','#ff3b2f','#ffd15c'],muro:0xa4573a,acabado:A.ladrillo,led:false,sofa:0x6a1f1a,
  gente:['mujer04','hombre12','mujer68','hombre03','mujer11','hombre17']},
 paramo:{nombre:'Perreo Páramo',genero:'regueton',lema:'FRÍO AFUERA · PERREO ADENTRO',luces:['#2dff7a','#ffe12f','#ff3fd0'],muro:0x232b2a,acabado:A.pintura,led:true,sofa:0x12382a,
  gente:['mujer11','hombre04','mujer08','hombre17','mujer09','hombre20']}
}
const rgb=c=>{const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255].map(v=>(v/255)**2.2)}
// Quién está y dónde: [u, v, rumbo, papel]. Los primeros diez caben en un celular.
const LUGARES=[
 [6.5,1,0,'dj'],[12,9,-PI/2,'barra'],
 [4.2,5.1,.7],[5.5,5.6,-.9],[8.3,4.9,-.4],[8.9,6.5,-1.6],[3.6,8.1,1.5],[4.9,8.9,2.6],[7.8,9.3,3.5],[9.1,8.5,-2.1],
 [6.9,4.5,.2],[3.3,6.3,1.2],[6.1,9.7,3.1],[2,13.1,1.9],[3.1,13.7,-1.2],[10,11.9,1.2]
]

export function discoteca(id,sitio){
 const E=ESTILOS[id],[a,b,c]=E.luces.map(rgb)
 return {
  id,estilo:E,nombre:E.nombre,piso:'Pista',ancho:ANCHO,fondo:FONDO,alto:ALTO,sitio,
  ventana:{u:0,v0:0,v1:0,y0:0,y1:0,lado:0},hojas:[],
  lamparas:[
   {p:[2.2,4.2,4.5],c:a,i:5,abajo:true},{p:[10.4,4.2,4.5],c:b,i:5,abajo:true},{p:[6.5,4.2,9.8],c:c,i:4.4,abajo:true},
   {p:[2.2,4.2,12.5],c:b,i:3.6,abajo:true},{p:[6.5,3.6,1.6],c:c,i:3.4},{p:[12.3,2.6,9],c:[1,.68,.38],i:3.2},
   {p:[6.5,3.9,15],c:[1,.62,.4],i:2.6,abajo:true},{p:[6.3,.35,6.9],c:E.led?a:[.3,.2,.1],i:E.led?1.5:.6},{p:[.4,1.9,8.2],c:a,i:1.3}
  ],
  ambiente:[.05+.03*a[0],.045+.03*a[1],.06+.03*a[2]],
  oclusores:[[3.6,0,0,9.4,1.05,2],[10.7,.05,6,11.4,1.1,12]],
  // Lo que no se atraviesa. La gente se suma al llegar (espectaculo).
  solidos:[[3.6,0,9.4,2.05,2.4],[1,0,2.9,1.5,2.4],[10.1,0,12,1.5,2.4],[10.65,6,11.45,12,1.12],[11.4,5.9,13,6.1,ALTO],[11.4,11.9,13,12.1,ALTO],[12.55,6,13,12,2.6],
   [0,4.6,.95,11.4,1],[1.35,5.7,2.05,6.4,.5],[1.35,8.1,2.05,8.8,.5],[1.35,10.2,2.05,10.9,.5],[2.3,13.1,2.8,13.6,1.12],[9.2,13.5,9.7,14,1.12]],
  entrada:{u:6.5,v:15.3,a:0},
  usos:[
   {id:'puerta',u:6.5,v:16.1,r:1.25,etiqueta:'Salir de la discoteca'},
   {id:'dj',u:6.5,v:2.75,r:.95,etiqueta:'Pedirle otra al DJ'},
   ...[6.9,8.3,9.7,11.1].map(v=>({id:'bar',u:10.25,v,r:.95,etiqueta:'Pedir en la barra'})),
   {id:'pista',u:6.3,v:6.9,r:3.3,etiqueta:'Bailar'}
  ],
  dibujar:g=>dibujar(g,E),construir:(o,R)=>construir(o,R,E)
 }
}

// --- Láminas: el nombre en neón, tres carteles y la carta de la barra ------------------
export function neon(g,texto,x,y,ancho,alto,color){
 g.save();g.textAlign='center';g.textBaseline='middle'
 let n=alto;do g.font=`italic 700 ${n}px Georgia, serif`;while(g.measureText(texto).width>ancho&&(n-=4)>10)
 g.shadowColor=color;g.fillStyle=color;g.shadowBlur=n*.5;g.fillText(texto,x,y);g.shadowBlur=n*.22;g.fillText(texto,x,y)
 g.shadowBlur=n*.06;g.fillStyle='#fff6ee';g.globalAlpha=.86;g.fillText(texto,x,y);g.restore()
}
function dibujar(g,E){
 const [a,b,c]=E.luces
 g.fillStyle='#08070b';g.fillRect(0,0,1024,1024)
 neon(g,E.nombre,512,128,930,170,a)
 g.fillStyle=c;g.fillRect(150,226,724,6)
 ;[['HOY',E.genero==='salsa'?'SALSA\nBRAVA':E.genero==='regueton'?'PERREO\nPARAMUNO':'NIEBLA\nY BAJOS',a,b],['JUEVES','NOCHE\nDE CASA',b,c],['ENTRADA','LIBRE\nSÓLO +18',c,a]].forEach(([t,s,f,h],i)=>{
  const x=i*256,q=g.createLinearGradient(x,300,x+256,680);q.addColorStop(0,f);q.addColorStop(1,'#120d1a');g.fillStyle=q;g.fillRect(x+8,308,240,364)
  g.strokeStyle=h;g.lineWidth=7;for(let k=0;k<5;k++){g.beginPath();g.arc(x+128,590,24+k*26,PI,2*PI);g.stroke()}
  g.textAlign='center';g.fillStyle='#fff';g.font='700 30px Arial';g.fillText(t,x+128,356);g.font='900 44px Arial';s.split('\n').forEach((l,k)=>g.fillText(l,x+128,416+k*48,224))
 })
 g.fillStyle='#14121a';g.fillRect(776,308,240,364);g.fillStyle='#f4ead6';g.textAlign='left';g.font='700 28px Georgia';g.fillText('LA BARRA',806,356)
 g.font='20px Georgia';['Agua','Limonada de coco','Empanadas','Ronda de la casa'].forEach((t,i)=>g.fillText(t,806,410+i*46))
}

// --- Obra fija -------------------------------------------------------------------------
function* construir(o,R,E){
 o.paso=.62
 const X=ANCHO,Z=FONDO,Y=ALTO,P=PISTA,c=(...a)=>o.caja(...a),r=(...a)=>o.rect(...a)
 const muro={acabado:E.acabado},mate={acabado:A.pintura},madera={acabado:A.madera},metal={acabado:A.metal},piel={acabado:A.cuero},liso={acabado:A.laminado},luz={acabado:A.luminoso}
 const [n0,n1,n2]=E.luces.map(h=>parseInt(h.slice(1),16))
 // Piso alrededor de la pista, y la pista
 const piso={acabado:A.piedra},gris=0x3b3a42
 r('muro','y',0,0,0,X,P.v0,1,gris,piso);r('muro','y',0,0,P.v1,X,Z,1,gris,piso);r('muro','y',0,0,P.v0,P.u0,P.v1,1,gris,piso);r('muro','y',0,P.u1,P.v0,X,P.v1,1,gris,piso)
 r('muro','y',0,P.u0,P.v0,P.u1,P.v1,1,E.led?0x0b0b10:0xa8703d,E.led?liso:{acabado:A.tablilla});yield
 r('muro','y',Y,0,0,X,Z,-1,negro,mate);yield
 r('muro','u',0,0,0,Z,Y,1,E.muro,muro);yield
 r('muro','u',X,0,0,Z,Y,-1,E.muro,muro);yield
 r('muro','v',0,0,0,X,Y,1,E.muro,muro);r('muro','v',Z,0,0,X,Y,-1,E.muro,muro);yield
 // Borde de la pista y tubos de neón en los muros y el cielo raso
 for(const [u0,v0,u1,v1] of [[P.u0-.06,P.v0-.06,P.u1+.06,P.v0],[P.u0-.06,P.v1,P.u1+.06,P.v1+.06],[P.u0-.06,P.v0,P.u0,P.v1],[P.u1,P.v0,P.u1+.06,P.v1]])c(u0,0,v0,u1,.03,v1,n1,luz)
 c(.01,3.3,1,.05,3.35,Z-1,n0,luz,'');c(X-.05,3.3,12.4,X-.01,3.35,Z-1,n2,luz,'');c(.01,1.35,4.6,.05,1.39,11.4,n2,luz,'')
 for(const v of [3.4,7,10.6])c(1.4,Y-.3,v-.06,X-1.4,Y-.18,v+.06,0x202024,metal,'');for(const u of [1.4,X-1.4])c(u-.06,Y-.3,3.3,u+.06,Y-.18,10.7,0x202024,metal,'');yield
 // Tarima del DJ, mesa con frente de neón, platos y mezclador; parlantes a los lados
 c(3.6,0,0,9.4,.45,2.05,0x1a191f,madera);c(3.6,.38,2.05,9.4,.43,2.08,n0,luz,'')
 c(5.3,.45,1.35,7.7,1.42,1.95,0x17161c,liso);for(let i=0;i<4;i++)c(5.45+i*.55,.62,1.95,5.9+i*.55,1.25,1.97,[n0,n1,n2,n1][i],luz,'')
 for(const u of [5.75,7.25]){o.cilindro(u,1.62,.19,1.42,1.46,0x2a2a2e,metal,16);o.cilindro(u,1.62,.05,1.46,1.47,n1,luz,8)}c(6.25,1.42,1.45,6.75,1.48,1.85,0x26262b,liso);yield
 for(const u of [1.95,11.05])for(let i=0;i<2;i++){const y=i*1.18;c(u-.9,y+.02,.15,u+.9,y+1.16,1.4,0x101014,mate);for(const d of [-.42,.42]){const k=18;for(let j=0;j<k;j++){const s=j/k*2*PI,e=(j+1)/k*2*PI;o.cuadro('muro',[[u+d,y+.58,1.41],[u+d+.36*cos(s),y+.58+.36*sin(s),1.45],[u+d+.36*cos(e),y+.58+.36*sin(e),1.45]],[0,0,1],0x35353c,piel)}}}yield
 // Nombre en neón detrás del DJ y carteles
 o.lamina('v',.03,3.3,2.55,9.7,4.15,1,R.recorte(0,0,1024,256),{luz:[1.5,1.5,1.5,0]})
 for(const [i,v] of [[0,12.1],[1,13.9],[2,15.5]])o.lamina('u',.03,v,1.4,v+1.15,3.1,1,R.recorte(i*256+8,308,240,364),{luz:[.55,.55,.55,0]})
 // Barra: mesón, frente, repisas con botellas y la carta
 c(10.7,0,6.1,11.3,1.04,11.9,E.led?0x1d1b25:0x5b3620,madera);c(10.62,1.04,6.1,11.42,1.1,11.9,0x25222a,piso);c(10.66,.1,6.3,10.69,.15,11.7,n1,luz,'')
 c(11.4,0,5.95,X,Y,6.08,0x1b1920,mate);c(11.4,0,11.92,X,Y,12.05,0x1b1920,mate);yield
 for(const y of [1.25,1.7,2.15]){c(12.6,y,6.3,X,y+.04,11.7,0x3a2a1e,madera,'');c(12.97,y+.05,6.3,12.99,y+.4,11.7,0xffb76a,luz,'')
  for(let i=0;i<20;i++){const v=6.45+i*.265,h=.2+.1*((i*7+y*10)%3)/2;o.cilindro(12.78,v,.045,y+.04,y+.04+h,[0x2f7a4a,0xd9c9a0,0x8a3b1c,0x3b6fa0,0xb9b9c4][(i*3+(y*4|0))%5],liso,6);o.cilindro(12.78,v,.018,y+.04+h,y+.12+h,0x222222,liso,5,.018,false)}yield}
 o.lamina('u',X-.03,7.8,2.55,9,4.1,-1,R.recorte(776,308,240,364),{luz:[.8,.72,.6,0]})
 for(const v of [6.7,7.7,8.9,10.1,11.3]){o.cilindro(10.35,v,.17,.72,.8,E.sofa,piel,12);o.barra([10.35,.02,v],[10.35,.72,v],.03,0x8d8f96,metal);o.cilindro(10.35,v,.18,0,.02,0x55565c,metal,12)}yield
 // Sofá corrido, mesas bajas y dos mesas altas
 c(0,.05,4.6,.92,.45,11.4,E.sofa,piel);c(0,.45,4.6,.26,1,11.4,E.sofa,piel);for(let i=1;i<6;i++)c(.26,.45,4.6+i*1.13-.01,.92,.455,4.6+i*1.13+.01,0x0b0b0e,piel,'')
 for(const v of [6.05,8.45,10.55]){o.cilindro(1.7,v,.33,.42,.46,0x26232c,liso,16);o.barra([1.7,0,v],[1.7,.42,v],.04,0x8d8f96,metal);for(let i=0;i<3;i++)o.cilindro(1.6+.1*i,v-.12+.11*i,.035,.46,.6,[0xf5d08a,0xbfe9ff,0xffb3c8][i],liso,8,.045)}yield
 for(const [u,v] of [[2.55,13.35],[9.45,13.75]]){o.cilindro(u,v,.34,1.06,1.1,0x26232c,liso,18);o.barra([u,0,v],[u,1.06,v],.04,0x8d8f96,metal);o.cilindro(u,v,.24,0,.03,0x55565c,metal,14);o.cilindro(u+.1,v,.035,1.1,1.24,0xf5d08a,liso,8,.045)}
 // Salida: hoja doble, marco y el aviso verde
 c(5.6,0,Z-.05,7.4,2.3,Z,0x2b1a22,piel);c(6.49,.05,Z-.07,6.51,2.28,Z-.05,0x0b0b0e,metal,'');for(const u of [6.3,6.66])c(u,1,Z-.12,u+.04,1.5,Z-.08,0xc9a85a,metal,'')
 c(5.5,0,Z-.08,5.6,2.4,Z,n0,luz);c(7.4,0,Z-.08,7.5,2.4,Z,n0,luz);c(5.5,2.3,Z-.08,7.5,2.4,Z,n0,luz);c(6.1,2.55,Z-.06,6.9,2.75,Z-.02,0x27c46b,luz,'')
}

// --- Lo que se mueve ---------------------------------------------------------------------
// personas: {modeloPersona, reposo}, de modelosPersonas.js y personajes.js.
// Devuelve {actualizar(dt,pulso,tinte), animar(segundos), cuantos}. pulso: negras del tema que suena.
export async function espectaculo({T,g,plano,personas:{modeloPersona,reposo},movil=false,calma=false}){
 const E=plano.estilo,P=PISTA,colores=E.luces.map(rgb),X=ANCHO,Z=FONDO,Y=ALTO
 const m4=new T.Matrix4(),cuat=new T.Quaternion(),pos=new T.Vector3(),uno=new T.Vector3(1,1,1),giro=new T.Euler(),tono=new T.Color()
 const llano=new T.MeshBasicMaterial({fog:false}),haz=new T.MeshBasicMaterial({fog:false,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const lote=(geo,mat,n)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;for(let i=0;i<n;i++){m.setMatrixAt(i,m4.identity());m.setColorAt(i,tono.setRGB(0,0,0))}g.add(m);return m}
 // Baldosas encendidas: el dibujo cambia con cada negra y se funde con el anterior.
 const n=P.n,baldosas=E.led?lote(new T.PlaneGeometry(1,1),llano,n*n):null,lado=(P.u1-P.u0)/n,meta=new Float32Array(n*n*3)
 if(baldosas){giro.set(-PI/2,0,0);cuat.setFromEuler(giro);for(let i=0;i<n*n;i++)baldosas.setMatrixAt(i,m4.compose(pos.set(P.u0+(i%n+.5)*lado,.012,P.v0+(floor(i/n)+.5)*lado),cuat,uno.set(lado-.05,lado-.05,1)));uno.set(1,1,1)}
 function dibujo(k){
  const modo=(k>>3)%4,d=n>>1
  for(let i=0;i<n*n;i++){
   const x=i%n,y=floor(i/n),anillo=max(abs(x-d),abs(y-d)),j=modo===0?x+y+k:modo===1?anillo-k+800:modo===2?((x>>1)+(y>>1))*2+k:x*(k&1?1:2)+y+k,q=colores[(j%3+3)%3],f=j%2?.1:.62
   for(let e=0;e<3;e++)meta[i*3+e]=q[e]*f
  }
 }
 // Ecualizador a los lados del nombre
 const barras=lote(new T.BoxGeometry(.2,1,.05).translate(0,.5,0),llano,16),alturas=new Float32Array(16)
 // Cañones de luz: conos que se apagan hacia la punta
 const cono=new T.ConeGeometry(.62,4.3,18,1,true).translate(0,-2.15,0),cv=cono.attributes.position,cc=new Float32Array(cv.count*3)
 for(let i=0;i<cv.count;i++)cc.fill(cv.getY(i)>-1?.2:.012,i*3,i*3+3)
 cono.setAttribute('color',new T.BufferAttribute(cc,3))
 const canones=lote(cono,haz,6)
 // Bola de espejos y sus puntos sobre muros, piso y techo
 const bola=new T.Mesh(new T.IcosahedronGeometry(.34,3),new T.MeshBasicMaterial({vertexColors:true,fog:false})),bn=bola.geometry.attributes.position.count,bc=new Float32Array(bn*3)
 for(let i=0;i<bn;i+=3)bc.fill([.05,.16,.4,.9,.1,.25][(i/3*7)%6],i*3,i*3+9)
 bola.geometry.setAttribute('color',new T.BufferAttribute(bc,3));bola.position.set(6.3,3.75,6.9);g.add(bola)
 const N=movil?48:96,geoP=new T.CircleGeometry(1,8);geoP.setAttribute('color',new T.BufferAttribute(new Float32Array(geoP.attributes.position.count*3).fill(.3),3))
 const puntos=lote(geoP,haz,N),rumbos=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N;return [i*2.39996,y*.9,sqrt(1-y*y*.81)]})
 for(let i=0;i<N;i++){const q=colores[i%3];puntos.setColorAt(i,tono.setRGB(.5+.5*q[0],.5+.5*q[1],.5+.5*q[2]))}
 // --- Gente: adultos, las mismas personas de la calle -----------------------------------
 const lugares=LUGARES.slice(0,movil?10:LUGARES.length),quienes=E.gente.slice(0,movil?3:6),figuras=[],telas=new Map(),esfera=new T.Sphere(new T.Vector3(0,.9,0),1.4)
 const modelos=(await Promise.all([...quienes,'oficina05'].map(q=>modeloPersona(q).catch(e=>(console.warn('Discoteca: sin '+q,e),null)))))
 const baila=modelos.slice(0,-1).filter(Boolean),atiende=modelos.at(-1)??baila[0]
 if(baila.length)lugares.forEach(([u,v,a,papel],i)=>{
  const modelo=papel==='barra'?atiende:baila[i%baila.length],r=(s=>()=>(s=s*16807%2147483647)/2147483647)(977*(i+1)+13)
  const raiz=new T.Group(),c=modelo.clone(modelo.scene);r();c.scale.setScalar(.96+.07*r())
  c.traverse(o=>{if(!o.isMesh)return;o.castShadow=false;if(o.isSkinnedMesh)o.boundingSphere=esfera;let t=telas.get(o.material);if(!t){telas.set(o.material,t=o.material.clone());if(t.map&&t.emissive){t.emissiveMap=t.map;t.emissive.setRGB(...colores[telas.size%3].map(q=>.45+.55*q));t.emissiveIntensity=0}}o.material=t})
  const y=papel==='dj'?.45:0;raiz.position.set(u,y,v);raiz.rotation.y=a;raiz.add(c);g.add(raiz)
  const mix=new T.AnimationMixer(c),idle=modelo.animations.find(q=>q.name==='Idle');if(idle){const q=mix.clipAction(idle).play();q.time=r()*idle.duration}
  const f={raiz,u,v,a,papel,vida:reposo(T,raiz,c,mix,r),brazos:brazosDe(T,c),paso:papel?papel==='dj'?3:4:E.genero==='salsa'?2:i%3===0?1:0,fase:r()*.12,brio:.75+.5*r(),meneo:{x:0,y:0,ry:0}}
  raiz.userData.baile=papel==='barra'?null:f.meneo;figuras.push(f)
  if(!papel)plano.solidos.push([u-.16,v-.16,u+.16,v+.16,1.8])
 })
 let golpe=-1,t=0,euforia=0
 return {
  cuantos:figuras.length,
  // La pista celebra durante unos segundos: brazos arriba y más brío.
  animar(s){euforia=s},
  actualizar(dt,pulso,tinte=1){
   t+=dt;euforia=max(0,euforia-dt);const lento=calma?.35:1,k=floor(calma?pulso/4:pulso),f=pulso-floor(pulso),suave=1-exp(-dt*(calma?2:9))
   if(k!==golpe){golpe=k;dibujo(k)}
   // De noche la ropa se queda sin la luz del día: las lámparas del salón la bañan con el color de la casa.
   for(const q of telas.values())if(q.emissiveMap)q.emissiveIntensity=max(0,tinte-.55)*.3
   if(baldosas){const q=baldosas.instanceColor.array;for(let i=0;i<q.length;i++)q[i]+=(meta[i]-q[i])*suave;baldosas.instanceColor.needsUpdate=true}
   for(let i=0;i<16;i++){
    const h=.25+1.2*abs(sin(pulso*1.57*(1+i%3)+i*1.9))*(1-.45*f);alturas[i]+=(h-alturas[i])*suave
    const u=i<8?.95+i*.29:10+(i-8)*.29;barras.setMatrixAt(i,m4.compose(pos.set(u,2.6,.06),cuat.identity(),uno.set(1,alturas[i],1)));const q=colores[i%3];barras.setColorAt(i,tono.setRGB(q[0]*.8,q[1]*.8,q[2]*.8))
   }
   uno.set(1,1,1);barras.instanceMatrix.needsUpdate=barras.instanceColor.needsUpdate=true
   for(let i=0;i<6;i++){
    const s=i%2?1:-1,w=t*.55*lento;giro.set(.55*sin(w+i*1.1),0,s*(.25+.4*sin(w*.8+i)));cuat.setFromEuler(giro)
    canones.setMatrixAt(i,m4.compose(pos.set(s<0?2.9:9.7,Y-.3,3.4+3.6*(i>>1)),cuat,uno))
    const h=t*.25*lento+i,j=floor(h)%3,x=h%1,p=colores[j],q=colores[(j+1)%3],z=x*x*(3-2*x);canones.setColorAt(i,tono.setRGB(p[0]+(q[0]-p[0])*z,p[1]+(q[1]-p[1])*z,p[2]+(q[2]-p[2])*z))
   }
   canones.instanceMatrix.needsUpdate=canones.instanceColor.needsUpdate=true
   const w=t*.22*lento;bola.rotation.y=w
   const q=puntos.instanceMatrix.array,B=bola.position
   for(let i=0;i<N;i++){
    // Del centro de la bola a la primera cara del salón que encuentra.
    const [o,dy,h]=rumbos[i],dx=h*cos(o+w),dz=h*sin(o+w),lu=(dx>0?X-B.x:-B.x)/(dx||1e-6),lv=(dz>0?Z-B.z:-B.z)/(dz||1e-6),ly=(dy>0?Y-B.y:-B.y)/(dy||1e-6),l=min(lu,lv,ly),s=.022+.011*l,e=i*16
    const nu=l===lu,nv=!nu&&l===lv
    q[e]=nu?0:s;q[e+1]=0;q[e+2]=nu?s:0;q[e+4]=0;q[e+5]=nu||nv?s:0;q[e+6]=nu||nv?0:s
    q[e+8]=nu?-dx:0;q[e+9]=nu||nv?0:-dy;q[e+10]=nv?-dz:0
    q[e+12]=B.x+dx*(l-.03);q[e+13]=B.y+dy*(l-.03);q[e+14]=B.z+dz*(l-.03);q[e+3]=q[e+7]=q[e+11]=0;q[e+15]=1
   }
   puntos.instanceMatrix.needsUpdate=true
   for(const m of telas.values()){const h=t*.3*lento,j=floor(h)%3,x=h%1,p=colores[j],s=colores[(j+1)%3];m.color.setRGB(tinte*(.45+.55*(p[0]+(s[0]-p[0])*x)),tinte*(.45+.55*(p[1]+(s[1]-p[1])*x)),tinte*(.45+.55*(p[2]+(s[2]-p[2])*x)))}
   for(const z of figuras){
    const b=pulso*(E.genero==='salsa'?.5:1)+z.fase,brio=z.brio*(euforia?1.35:1)
    if(z.papel!=='barra'){menear(z.meneo,b,brio);z.raiz.rotation.y=z.a+(z.papel?0:.35*sin(b*PI/8+z.fase*40))}
    z.vida(min(dt,.1),t,null,null)
    if(z.paso!==4)mover(z.brazos,euforia&&!z.papel?1:z.paso,b,brio)
   }
  }
 }
}

// --- Baile: lo comparten la gente y el jugador ----------------------------------------------
// Cadera: de lado a lado cada dos pulsos, baja en cada uno. Mismo formato que malabares.js.
export function menear(o,b,brio=1){o.x=.07*sin(b*PI)*brio;o.y=(.035+.03*cos(b*2*PI))*brio;o.ry=.22*sin(b*PI+.5)*brio;return o}
export function brazosDe(T,c){
 return ['L','R'].map((s,i)=>{const k=i?-1:1;return {k,h:c.getObjectByName('UpperArm_'+s),c:c.getObjectByName('LowerArm_'+s),eje:new T.Vector3(cos(.68),k*sin(.68),0)}}).filter(q=>q.h&&q.c)
}
// 0: codos doblados al compás. 1: brazos arriba. 2: salsa, antebrazos alternados. 3: manos en los platos.
export function mover(brazos,paso,b,brio=1){
 for(const {k,h,c,eje} of brazos){
  const s=sin(b*PI+(k>0?0:PI)),d=cos(b*2*PI)
  if(paso===1){h.rotation.set(-2.45+.16*d*brio,0,k*(-.42+.12*s),'XZY');c.quaternion.setFromAxisAngle(eje,-(.55+.25*d*brio))}
  else if(paso===2){h.rotation.set(-.35+.34*s*brio,0,k*-.5,'XZY');c.quaternion.setFromAxisAngle(eje,-(1.45+.25*s))}
  else if(paso===3){h.rotation.set(-.72+.07*s,0,k*-.55,'XZY');c.quaternion.setFromAxisAngle(eje,-(.8+.12*d))}
  else{h.rotation.set(-.42+.2*s*brio,0,k*(-.46+.05*d),'XZY');c.quaternion.setFromAxisAngle(eje,-(1.55+.22*d*brio))}
 }
}
