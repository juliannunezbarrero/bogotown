// Lo que la gente de El Dorado lleva en la mano o a la espalda: maletas de cuatro
// tipos, morrales, carteles con nombre, tabletas, celulares, café, flores y globos.
// Cada clase es una sola malla instanciada con la misma luz que las personas.
const {PI,sin,cos,abs,max,min,hypot,sqrt}=Math
// Maletas. alto y fondo del cuerpo, r de la rueda, giran: cuatro ruedas, se empuja
// de pie; si no, se jala inclinada. base: altura de la manija recogida.
export const MALETAS=[
 {nombre:'cabina rígida',ancho:.36,alto:.49,fondo:.21,r:.032,giran:false,rigida:true},
 {nombre:'mediana',ancho:.43,alto:.60,fondo:.26,r:.026,giran:true,rigida:true},
 {nombre:'grande',ancho:.48,alto:.69,fondo:.29,r:.026,giran:true,rigida:true},
 {nombre:'cabina de tela',ancho:.35,alto:.50,fondo:.20,r:.036,giran:false,rigida:false}
]
for(const q of MALETAS){q.piso=q.r*2-.004;q.base=q.piso+q.alto+.022}
export const TONOS=[0x23262d,0x7d1f2b,0x23466e,0x4a4d52,0x6b5b45,0x1d5a51,0xa4a8ab,0x553a6b,0xc2703a,0x2f3b2c,0xb9a98a,0x16181b]
const NADA=[0,0,0,0],TINE=[0,0,0,1],goma=0x17181a,cromo=0xa9afb3,negro=0x202226
// Acumulador de vértices. parte: [clase, a, b, tiñe]; clase 1 gira con la rueda
// (eje en y=a, z=b), 2 sube con la manija (fracción a), 3 es pantalla que emite y
// 4 es la hoja del cartel.
function taller(T){
 const p=[],n=[],c=[],e=[],i=[],K=new T.Color(),uvs=[]
 const vertice=(x,y,z,a,b,d,parte)=>{p.push(x,y,z);n.push(a,b,d);c.push(K.r,K.g,K.b);e.push(...parte);return p.length/3-1}
 const api={
  // Caja de cantos redondos. surcos: nervaduras verticales en el frente y atrás.
  caja(w,h,d,r,x,y,z,color,parte=NADA,{surcos=0,pasos=2}={}){
   K.set(color);const H=[w/2,h/2,d/2],R=min(r,...H.map(q=>q*.98))
   const linea=(m,extra)=>{const l=[];if(!pasos)return [-m,m];for(let j=0;j<=pasos;j++)l.push(-m+R*(1-cos(j/pasos*PI/2)));if(extra)for(let j=1;j<surcos*2;j++)l.push(-m+R+(2*m-2*R)*j/(surcos*2));for(let j=pasos;j>=0;j--)l.push(m-R*(1-cos(j/pasos*PI/2)));return l}
   for(let eje=0;eje<3;eje++)for(const s of [-1,1]){
    const a=(eje+1)%3,b=(eje+2)%3,frente=surcos&&eje===2,A=linea(H[a],frente),B=linea(H[b]),base=p.length/3
    for(let u=0;u<A.length;u++)for(let v=0;v<B.length;v++){
     const q=[0,0,0];q[eje]=s*H[eje];q[a]=A[u];q[b]=B[v]
     if(!pasos){vertice(x+q[0],y+q[1],z+q[2],eje===0?s:0,eje===1?s:0,eje===2?s:0,parte);continue}
     const f=q.map((t,j)=>max(-H[j]+R,min(H[j]-R,t))),g=q.map((t,j)=>t-f[j]),l=hypot(...g)||1,m=g.map(t=>t/l),o=f.map((t,j)=>t+m[j]*R)
     // Hundir una de cada dos columnas y ladear su normal dibuja la nervadura.
     if(frente&&u>pasos&&u<A.length-1-pasos){const hondo=(u-pasos)%2;if(hondo&&abs(o[1])<H[1]-R*.6)o[2]-=s*.007;m[0]=0}
     vertice(x+o[0],y+o[1],z+o[2],...m,parte)
    }
    for(let u=0;u<A.length-1;u++)for(let v=0;v<B.length-1;v++){const k=base+u*B.length+v,t=[k,k+B.length,k+B.length+1,k+1];s>0?i.push(t[0],t[1],t[2],t[0],t[2],t[3]):i.push(t[0],t[2],t[1],t[0],t[3],t[2])}
   }
   return api
  },
  // Cilindro o cono entre dos puntos; cada extremo puede ser de otra parte.
  tubo(A,B,r,color,k=8,r1=r,parte=NADA,tapas=true,parteB=parte){
   K.set(color);const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=hypot(...d)||1,t=d.map(q=>q/l),q=abs(t[1])>.9?[1,0,0]:[0,1,0]
   const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
   let s=cr(t,q);const m=hypot(...s);s=s.map(e=>e/m);const w=cr(t,s),base=p.length/3
   const aro=a=>s.map((e,h)=>e*cos(a)+w[h]*sin(a))
   for(let j=0;j<=k;j++){const u=aro(j/k*2*PI);vertice(A[0]+u[0]*r,A[1]+u[1]*r,A[2]+u[2]*r,...u,parte);vertice(B[0]+u[0]*r1,B[1]+u[1]*r1,B[2]+u[2]*r1,...u,parteB)}
   for(let j=0;j<k;j++){const b=base+j*2;i.push(b,b+2,b+1,b+1,b+2,b+3)}
   if(tapas)for(const [O,R,g,P] of [[A,r,-1,parte],[B,r1,1,parteB]]){
    if(R<.002)continue
    const N=t.map(e=>e*g),o=vertice(...O,...N,P)
    for(let j=0;j<=k;j++){const u=aro(j/k*2*PI);vertice(O[0]+u[0]*R,O[1]+u[1]*R,O[2]+u[2]*R,...N,P)}
    for(let j=0;j<k;j++)g>0?i.push(o,o+1+j,o+2+j):i.push(o,o+2+j,o+1+j)
   }
   return api
  },
  esfera(x,y,z,r,color,k=8,h=6,alarga=1){
   K.set(color);const base=p.length/3
   for(let j=0;j<=h;j++)for(let q=0;q<=k;q++){const a=j/h*PI,b=q/k*2*PI,m=[sin(a)*cos(b),cos(a),sin(a)*sin(b)];vertice(x+m[0]*r,y+m[1]*r*alarga,z+m[2]*r,...m,NADA)}
   for(let j=0;j<h;j++)for(let q=0;q<k;q++){const o=base+j*(k+1)+q;i.push(o,o+1,o+k+1,o+1,o+k+2,o+k+1)}
   return api
  },
  cara(q,m,color,uv,parte=NADA){K.set(color);const b=p.length/3;for(const [x,y,z] of q)vertice(x,y,z,...m,parte);i.push(b,b+1,b+2,b,b+2,b+3);if(uv)uvs.push([b,uv]);return api},
  hacer(){
   const g=new T.BufferGeometry(),t=new Float32Array(p.length/3*2)
   for(const [b,q] of uvs)t.set(q,b*2)
   for(const [k,a,w] of [['position',p,3],['normal',n,3],['color',c,3],['parte',e,4]])g.setAttribute(k,new T.Float32BufferAttribute(a,w))
   g.setAttribute('uv',new T.BufferAttribute(t,2));g.setIndex(i);return g
  }
 }
 return api
}
// Origen en el piso, bajo el plano de la manija; el cuerpo queda hacia -Z.
function maleta(T,q){
 const o=taller(T),{ancho:w,alto:h,fondo:d,r,piso,rigida}=q,cy=piso+h/2,cz=-.014-d/2,techo=piso+h,uno={pasos:0}
 const frente=rigida?cz-d/2:-.014-d*.74
 if(rigida){
  o.caja(w,h,d,.05,0,cy,cz,0xffffff,TINE,{surcos:w>.4?6:5})
  o.caja(w+.004,h+.004,.016,.05,0,cy,cz,0x2a2c2f,NADA,{pasos:1})     // cremallera
 }else{
  o.caja(w,h,d*.74,.035,0,cy,-.014-d*.37,0xffffff,TINE)
  o.caja(w*.88,h*.60,d*.30,.03,0,piso+h*.36,-.014-d*.86,0xdadada,TINE,{pasos:1});o.caja(w*.80,h*.22,d*.22,.025,0,piso+h*.82,-.014-d*.80,0xdadada,TINE,{pasos:1})
  o.caja(w+.004,h+.004,.012,.035,0,cy,-.014-d*.60,0x1c1d1f,NADA,{pasos:1})
  o.caja(w*.66,.008,.006,.003,0,piso+h*.58,-.014-d*1.012,0x8d9296,NADA,uno)
 }
 // Manijas de carga arriba y al costado.
 o.caja(.15,.018,.03,.008,0,techo+.022,cz,negro,NADA,uno);for(const s of [-1,1])o.caja(.022,.024,.032,.006,s*.07,techo+.010,cz,negro,NADA,uno)
 o.caja(.018,.14,.028,.008,w/2+.014,cy,cz,negro,NADA,uno)
 // Candado y etiqueta de la aerolínea colgando de la manija.
 o.caja(.04,.05,.012,.004,w/2-.05,cy+h*.22,frente-.002,0x8f9599,NADA,uno)
 o.caja(.045,.10,.003,.001,.062,techo-.045,frente-.008,0xf2f0e8,NADA,uno);o.caja(.046,.026,.004,.001,.062,techo-.022,frente-.0085,0xc8202f,NADA,uno)
 // Manija telescópica: dos tubos de dos tramos y barra con agarre.
 for(const s of [-1,1]){
  o.tubo([s*.066,techo-.10,-.005],[s*.066,techo+.008,-.005],.0095,0x5d6266,6,.0095,NADA,true,[2,.5,0,0])
  o.tubo([s*.066,techo-.10,-.005],[s*.066,techo+.022,-.005],.0068,cromo,6,.0068,NADA,true,[2,1,0,0])
  o.caja(.026,.02,.024,.005,s*.066,techo+.004,-.006,negro,NADA,uno)
 }
 o.caja(.158,.026,.024,.010,0,techo+.022,0,0x1a1b1d,[2,1,0,0],{pasos:1});o.caja(.022,.007,.012,.003,0,techo+.036,0,0x6b7074,[2,1,0,0],uno)
 // Ruedas: llanta de goma y centro gris para que el giro se note.
 const rueda=(x,z)=>{const m=[1,r,z,0];o.tubo([x-.011,r,z],[x+.011,r,z],r,goma,10,r,m);for(const s of [-1,1])o.tubo([x+s*.0105,r,z],[x+s*.0128,r,z],r*.62,0x8b9094,5,r*.5,m)}
 if(q.giran)for(const x of [-1,1])for(const z of [-.045,-.014-d+.03]){for(const s of [-1,1])rueda(x*(w/2-.045)+s*.014,z);o.caja(.05,.022,.05,.008,x*(w/2-.045),r*2+.002,z,negro,NADA,uno)}
 else for(const x of [-1,1]){rueda(x*(w/2-.035),-.03);o.caja(.05,.06,.055,.012,x*(w/2-.035),piso+.012,-.045,negro,NADA,uno);o.caja(.035,piso,.022,.006,x*(w/2-.05),piso/2+.001,-d+.01,negro,NADA,uno)}
 return o.hacer()
}
// Maleta de lejos: mide 1 en cada eje y se estira al tamaño de cada una.
const lejana=T=>taller(T).caja(1,1,1,.08,0,.5,-.5,0xffffff,TINE,{pasos:1}).hacer()
const morral=T=>{
 // Origen en la espalda, a la altura del pecho; -Z hacia afuera.
 const o=taller(T),uno={pasos:0}
 o.caja(.29,.42,.15,.06,0,-.02,-.085,0xffffff,TINE);o.caja(.23,.20,.07,.03,0,-.11,-.172,0xd8d8d8,TINE,{pasos:1});o.caja(.20,.09,.05,.02,0,.08,-.165,0xd8d8d8,TINE,{pasos:1})
 o.caja(.294,.008,.16,.004,0,.09,-.09,0x1b1c1e,NADA,uno);o.caja(.21,.006,.006,.002,0,-.03,-.208,0x9aa0a4,NADA,uno)
 for(const s of [-1,1])o.tubo([s*.03,.19,-.06],[s*.03,.225,-.06],.007,negro,5);o.tubo([-.034,.225,-.06],[.034,.225,-.06],.008,negro,5)
 return o.hacer()
}
const correas=T=>{
 // Una vuelta por hombro. z va de 0 en la espalda a 1 en el pecho; y=0 es el hombro.
 const o=taller(T),l=[[.075,-.06,-.02],[.082,.030,.14],[.088,.060,.45],[.092,.030,.82],[.097,-.07,1.02],[.112,-.20,1.04],[.150,-.31,.60],[.140,-.34,0]]
 for(const s of [-1,1])for(let j=1;j<l.length;j++){
  const [a,b]=[l[j-1],l[j]],w=.022,n=j<4?[0,1,j<2?-.6:j>2?.6:0]:j<6?[0,.1,1]:[s,-.3,0]
  const q=[[s*a[0]-w,a[1],a[2]],[s*a[0]+w,a[1],a[2]],[s*b[0]+w,b[1],b[2]],[s*b[0]-w,b[1],b[2]]];o.cara(q,n,0x2b2d31);o.cara([...q].reverse(),n,0x2b2d31)
 }
 return o.hacer()
}
const celular=T=>{const o=taller(T);o.caja(.074,.150,.009,.008,0,.022,0,0x15171a,NADA,{pasos:1});o.cara([[-.033,-.048,.0052],[.033,-.048,.0052],[.033,.092,.0052],[-.033,.092,.0052]],[0,0,1],0xa9c9ee,null,[3,0,0,0]);return o.hacer()}
const cafe=T=>{const o=taller(T);o.tubo([0,-.055,0],[0,.050,0],.028,0xf0ece2,12,.038);o.tubo([0,-.028,0],[0,.026,0],.0325,0x6b4a30,12,.0372,NADA,false);o.tubo([0,.050,0],[0,.062,0],.041,0x24201d,12,.036);return o.hacer()}
const flores=T=>{
 const o=taller(T);o.tubo([0,-.13,0],[0,.13,0],.018,0xe9dcc0,9,.095,NADA,false);o.tubo([0,.13,0],[0,-.13,0],.092,0xd9c7a2,9,.016,NADA,false);o.tubo([0,-.17,0],[0,-.10,0],.014,0x3c6b35,6)
 const c=[0xd8283c,0xf2c230,0xf4f0ea,0xe0609a,0xd8283c,0xf08a2c]
 for(let j=0;j<13;j++){const a=j*2.4,r=.024*sqrt(j);o.esfera(cos(a)*r,.150+.028*(1-j/13)+.008*sin(j*5),sin(a)*r,.026,c[j%6],6,4,.8)}
 for(let j=0;j<7;j++){const a=j*.9;o.tubo([cos(a)*.05,.11,sin(a)*.05],[cos(a)*.115,.185,sin(a)*.115],.012,0x3f7a3a,4,.002)}
 return o.hacer()
}
const globos=T=>{
 const o=taller(T)
 for(const [x,y,z,c] of [[-.17,1.02,.05,0xd8283c],[.16,1.08,-.06,0xf2c230],[.01,1.32,.10,0x2a62c0],[-.02,.92,-.17,0xf4f0ea]]){o.esfera(x,y,z,.145,c,14,10,1.16);o.tubo([x,y-.172,z],[x,y-.160,z],.012,c,6,.004);o.tubo([0,-.05,0],[x,y-.17,z],.0018,0xf0f0f0,3,.0018,NADA,false)}
 return o.hacer()
}
// Cartel: cartón con la hoja al frente. Las uv se corren por instancia.
const cartel=T=>{const w=.235,h=.155;return taller(T).caja(w*2+.004,h*2+.004,.007,.002,0,0,-.005,0xc9b48c,NADA,{pasos:1}).cara([[-w,-h,0],[w,-h,0],[w,h,0],[-w,h,0]],[0,0,1],0xffffff,[0,0,1,0,1,1,0,1],[4,0,0,0]).hacer()}

// --- Letras de los carteles -----------------------------------------------------
export const CARTELES=['Familia Rojas','Mr. Smith','Hotel Tequendama','Bienvenida Abuela','Sra. Gómez','Dr. Müller','Hotel Dann Carlton','Welcome Laura','Congreso Andino','Mrs. Johnson','Tour Zipaquirá','Ing. Peña','Sofi y Andrés','GHL Hoteles','Te extrañamos Papá','Mr. Tanaka']
export const TABLETAS=['A. Restrepo','Traslado Usaquén','Tripulación','K. Andersen']
const COLS=4,FIL=5
function letras(T){
 const c=typeof document==='undefined'?null:document.createElement('canvas');if(c){c.width=1024;c.height=860}
 const g=c?.getContext?.('2d');if(!g?.fillText)return null
 const w=256,h=172,todos=[...CARTELES,...TABLETAS]
 todos.forEach((t,i)=>{
  const tab=i>=CARTELES.length,hotel=!tab&&/Hotel|GHL|Congreso|Tour/.test(t);g.save();g.beginPath();g.rect(i%COLS*w,Math.floor(i/COLS)*h,w,h);g.clip();g.translate(i%COLS*w,Math.floor(i/COLS)*h)
  g.fillStyle=tab?'#15181c':['#fbfaf5','#fffef9','#f6f1e2','#fdf6d8'][i%4];g.fillRect(0,0,w,h)
  if(tab){g.fillStyle='#f4f6f8';g.fillRect(14,12,w-28,h-24);g.fillStyle='#1c4f9c';g.fillRect(14,12,w-28,34);g.fillStyle='#fff';g.font='bold 20px Arial';g.fillText('RECOGIDA · PICK UP',24,36)}
  if(hotel){g.fillStyle=['#7b1f24','#174a6b','#2b5b3c'][i%3];g.fillRect(0,0,w,30);g.fillRect(0,h-14,w,14)}
  g.fillStyle=tab?'#15181c':hotel?'#22262b':['#1a1c20','#1b3f8c','#a01c2a'][i%3];g.textAlign='center';g.textBaseline='middle'
  const corte=t.lastIndexOf(' '),partes=t.length>11&&corte>0?[t.slice(0,corte),t.slice(corte+1)]:[t]
  partes.forEach((p,j)=>{
   g.font=hotel?'bold 44px Georgia':tab?'bold 40px Arial':'bold 50px "Marker Felt","Comic Sans MS",cursive';const k=min(1,(w-34)/g.measureText(p).width)
   g.save();g.translate(w/2,(tab?102:h/2+5)+(j-(partes.length-1)/2)*(tab?44:52));if(!hotel&&!tab)g.rotate((i%5-2)*.02);g.scale(k,1);g.fillText(p,0,0);g.restore()
  })
  if(/Bienv|Welcome|Papá|Sofi/.test(t)){g.fillStyle='#d8283c';g.font='30px Arial';g.fillText('♥',24,h-20);g.fillText('♥',w-24,22)}
  g.restore()
 })
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function materialUtileria(T,uniformes,mapa=null){
 const m=new T.MeshBasicMaterial({vertexColors:true,map:mapa})
 m.customProgramCacheKey=()=>'utileriaDorado'+(mapa?'·mapa':'')
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{diaNoche:uniformes.diaNoche,colorCielo:uniformes.colorCielo})
  const pasan='varying vec4 vLuzP; varying vec3 vNP; varying vec3 vOjo; varying float vEmite;\n'
  // ajuste: giro de la rueda, metros de manija y celda del cartel.
  s.vertexShader='attribute vec4 parte; attribute vec4 luzP; attribute vec3 tinte; attribute vec3 ajuste;\n'+pasan+s.vertexShader
   .replace('#include <uv_vertex>',mapa?`#include <uv_vertex>
 vMapUv=parte.x>3.5?vec2((uv.x+mod(ajuste.z,${COLS}.))/${COLS}.,1.-(floor(ajuste.z/${COLS}.)+1.-uv.y)/${FIL}.):vec2(-1.);`:'#include <uv_vertex>')
   .replace('#include <color_vertex>','#include <color_vertex>\n vColor.rgb*=mix(vec3(1.),tinte,parte.w);')
   .replace('#include <begin_vertex>',`vec3 transformed=position,nU=normal; vEmite=parte.x>2.5&&parte.x<3.5?1.:0.;
 if(parte.x>.5&&parte.x<1.5){float a=ajuste.x,c=cos(a),s=sin(a);vec2 d=position.yz-parte.yz;transformed.yz=parte.yz+vec2(d.x*c-d.y*s,d.x*s+d.y*c);nU.yz=vec2(normal.y*c-normal.z*s,normal.y*s+normal.z*c);}
 if(parte.x>1.5&&parte.x<2.5)transformed.y+=ajuste.y*parte.y;
 vNP=normalize(mat3(instanceMatrix)*nU); vLuzP=luzP;`)
   .replace('#include <project_vertex>','#include <project_vertex>\n vOjo=normalize((inverse(viewMatrix*modelMatrix)*vec4(0.,0.,0.,1.)).xyz-(instanceMatrix*vec4(transformed,1.)).xyz);')
  s.fragmentShader='uniform vec4 diaNoche; uniform vec3 colorCielo;\n'+pasan+s.fragmentShader
   .replace('#include <map_fragment>',mapa?'if(vMapUv.x>=0.)diffuseColor*=texture2D(map,vMapUv);':'')
   .replace('#include <opaque_fragment>',`vec3 nP=normalize(vNP);float arriba=.5+.5*nP.y,lado=.72+.28*max(nP.x*step(vLuzP.a,2.)+nP.z*.4,-.6);
 vec3 ambiente=vLuzP.rgb*diaNoche.y+vLuzP.a*colorCielo*diaNoche.x;
 outgoingLight=diffuseColor.rgb*(vLuzP.rgb*diaNoche.y*(.62+.62*arriba)+vLuzP.a*colorCielo*diaNoche.x*lado*(.8+.3*arriba))*1.12;
 // Brillo suave del plástico en el canto y del cielo raso en las caras de arriba.
 float canto=pow(1.-max(0.,dot(nP,normalize(vOjo))),4.);outgoingLight+=ambiente*(.16*canto+.05*pow(max(0.,reflect(-normalize(vOjo),nP).y),6.));
 if(vEmite>.5)outgoingLight=diffuseColor.rgb*1.15;
 #include <opaque_fragment>`)
 }
 return m
}
// Un cajón por clase. En cada cuadro: vaciar(), poner(...) por pieza y listo().
export function utileria(T,grupo,uniformes,movil){
 const comun=materialUtileria(T,uniformes),k=movil?.5:1,cajones={}
 const cajon=(nombre,geo,n,mat=comun)=>{
  n=max(4,Math.floor(n*k));const o=new T.InstancedMesh(geo,mat,n);o.name='El Dorado interior · '+nombre;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.count=0;o.visible=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const atr=(clave,w)=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*w),w);a.setUsage(T.DynamicDrawUsage);geo.setAttribute(clave,a);return a}
  const L=atr('luzP',4),C=atr('tinte',3),A=atr('ajuste',3),K=new T.Color();grupo.add(o)
  cajones[nombre]={o,caras:geo.index.count/3,poner(m,l,color=0xffffff,giro=0,manija=0,celda=0){
   const i=o.count;if(i>=n)return
   o.count++;o.setMatrixAt(i,m);L.setXYZW(i,l[0],l[1],l[2],l[3]);K.set(color);C.setXYZ(i,K.r,K.g,K.b);A.setXYZ(i,giro,manija,celda)
  },listo(){o.visible=o.count>0;if(o.count)o.instanceMatrix.needsUpdate=L.needsUpdate=C.needsUpdate=A.needsUpdate=true}}
 }
 MALETAS.forEach((q,i)=>cajon('maleta '+i,maleta(T,q),90));cajon('maleta lejana',lejana(T),260)
 cajon('morral',morral(T),70);cajon('correas',correas(T),70);cajon('celular',celular(T),90);cajon('cafe',cafe(T),40);cajon('flores',flores(T),14);cajon('globos',globos(T),8)
 const mapa=letras(T);cajon('cartel',cartel(T),44,mapa?materialUtileria(T,uniformes,mapa):comun)
 return {cajones,vaciar(){for(const c of Object.values(cajones))c.o.count=0},listo(){for(const c of Object.values(cajones))c.listo()}}
}
