// Obra de los interiores de las casas (casaInterior.js). Sigue el enfoque de la
// Terminal 1 (elDoradoLuz.js): ninguna lámpara es una luz de Three. Cada vértice
// trae la luz de las lámparas (rgb) y la del día que entra por la ventana (a),
// calculadas aquí con sombra de los muebles; el acabado (pintura, ladrillo,
// tablilla, baldosa, tela...) lo dibuja el sombreador en metros.
// Ejes locales: u hacia x, cota y, v hacia z. El grupo no gira.
const {abs,max,min,hypot,sqrt,exp,ceil,cos,sin,PI}=Math
export const ACABADO={pintura:0,madera:1,ladrillo:2,baldosa:3,tela:4,metal:5,laminado:6,luminoso:7,piedra:8,tablilla:9,cuero:10}
const glsl=n=>n.toFixed(3)

// --- Sombreador ---------------------------------------------------------------
const comunes=`
uniform vec4 dia; uniform vec3 colorCielo; uniform vec3 camaraLocal; uniform vec4 ventana; uniform vec2 alturaVentana;
varying vec3 vLocal; varying vec4 vLuz; varying vec3 vNormalLocal;
float azar(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+1.),f.x),f.y);}
// Irradiancia: lámparas (rgb) y cielo por la ventana (a).
vec3 sumarLuz(vec4 e){return e.rgb*dia.y+e.a*colorCielo*dia.x;}
// Reflejo de la ventana: el rayo reflejado llega al plano u=ventana.x.
vec3 reflejoVentana(vec3 p,vec3 r,float rug){
 float s=r.x*ventana.w;if(s<.02)return vec3(0.);
 float t=(ventana.x-p.x)/r.x;if(t<0.)return vec3(0.);
 vec3 h=p+r*t;float b=.03+rug*t;
 float k=smoothstep(ventana.y-b,ventana.y+b,h.z)*(1.-smoothstep(ventana.z-b,ventana.z+b,h.z))*smoothstep(alturaVentana.x-b,alturaVentana.x+b,h.y)*(1.-smoothstep(alturaVentana.y-b,alturaVentana.y+b,h.y));
 return colorCielo*(dia.x*1.15+.04)*k/(1.+t*.25);
}`
const general=`
 vec3 n=normalize(vNormalLocal),alb=diffuseColor.rgb,E=sumarLuz(vLuz);
 int ac=int(vAcabado+.5);
 if(ac==7)outgoingLight=alb*(1.1+.5*dia.y);
 else{
  bool plana=abs(n.y)>.7;
  vec2 tg=plana?vec2(1.,0.):normalize(vec2(-n.z,n.x)+1e-5);
  vec2 q=plana?vLocal.xz:vec2(dot(vLocal.xz,tg),vLocal.y),fw=fwidth(q);
  float w=max(fw.x,fw.y);
  #define ver(x) clamp(1.5-w*2.5/(x),0.,1.)
  #define linea(d,a) (1.-smoothstep(a,a+w+.0005,d))*min(1.,(a)*2./w+.12)
  float F0=.03,rug=.4,brillo=0.;vec3 ojo=normalize(vLocal-camaraLocal),r=reflect(ojo,n);
  if(ac==1){ // madera: veta larga y poro
   float v=ruido(vec2(q.x*1.4,q.y*30.)+1.3*ruido(q*vec2(.8,3.)));
   alb*=.86+.22*v*ver(.03)+.11*(1.-ver(.03))+.08*(ruido(vec2(q.x*9.,q.y*220.))-.5)*ver(.006);
   F0=.04;rug=.2;brillo=.6;
  }else if(ac==2){ // ladrillo tolete de 24,5 × 6,5 con pega de 1 cm, trabado
   vec2 m=vec2(.255,.075),k=q/m;k.x+=.5*mod(floor(k.y),2.);vec2 i=floor(k),d=min(fract(k),1.-fract(k))*m;float e=min(d.x,d.y);
   float t=azar(i+3.);alb*=vec3(.90+.18*t,.88+.16*t,.86+.12*azar(i+9.))*(.92+.10*ruido(q*40.)*ver(.02));
   float pega=1.-smoothstep(.004,.006+w,e);alb=mix(alb,vec3(.50,.46,.40),pega*ver(.012));E*=1.-.18*pega*ver(.012);
   rug=.7;
  }else if(ac==3){ // baldosa de 20 × 20, blanca con junta gris
   vec2 k=q/.2,i=floor(k),d=min(fract(k),1.-fract(k))*.2;float e=min(d.x,d.y);
   alb*=.97+.05*azar(i);alb=mix(alb,vec3(.55,.55,.53),(1.-smoothstep(.002,.003+w,e))*ver(.006));
   F0=.05;rug=.05;brillo=1.;
  }else if(ac==4){ // tela: trama y roce
   vec2 h=q*3.1416/.004;float t=abs(sin(h.x))*abs(sin(h.y+1.57*floor(h.x/3.1416)));
   alb*=.93+.14*(t-.4)*ver(.004)+.10*ruido(q*30.)*ver(.03)+.06*ruido(q*5.);rug=.9;
  }else if(ac==5){ // acero cepillado o aluminio
   float c=ruido(vec2(q.x*3.,q.y*300.))*ver(.004);alb*=.92+.12*c;F0=.45;rug=.2;brillo=1.;
  }else if(ac==6){alb*=1.+.015*(ruido(q*3.)-.5);F0=.05;rug=.08;brillo=1.;} // formica
  else if(ac==8){ // granito del mesón
   float g=azar(floor(q/.004))*ver(.004)+.5*(1.-ver(.004));alb*=.80+.34*g+.10*(ruido(q*9.)-.5);F0=.05;rug=.04;brillo=1.;
  }else if(ac==9){ // tablilla de madera en cuadros de 35 cm, cinco tablas por cuadro
   vec2 c=floor(q/.35),f=fract(q/.35);bool alt=mod(c.x+c.y,2.)>.5;float s=alt?f.x:f.y,l=alt?f.y:f.x,i=floor(s*5.);
   float tabla=azar(c*7.+i);
   float veta=ruido(vec2((alt?q.y:q.x)*2.,(alt?q.x:q.y)*60.+tabla*40.));
   alb*=(.80+.30*tabla)*(.90+.18*veta*ver(.01));
   float junta=min(min(fract(s*5.),1.-fract(s*5.))*.07,min(min(f.x,1.-f.x),min(f.y,1.-f.y))*.35);
   alb*=1.-.45*linea(junta,.0008)*ver(.004);alb*=1.-.08*l*l;
   F0=.04;rug=.10;brillo=1.;
  }else if(ac==10){alb*=.92+.12*ruido(q*60.)*ver(.01);F0=.04;rug=.3;brillo=.6;} // cuero sintético
  else alb*=1.+.025*(ruido(q*5.)-.5)+.03*(ruido(q*90.)-.5)*ver(.011); // pintura a rodillo
  outgoingLight=alb*E;
  if(brillo>0.){
   float f=(F0+(1.-F0)*pow(1.-clamp(-dot(ojo,n),0.,1.),5.)*(1.-rug))*brillo;
   outgoingLight=outgoingLight*(1.-f*.5)+(reflejoVentana(vLocal,r,rug)+E*.25)*f;
  }
 }`
const rotulo=`outgoingLight=diffuseColor.rgb*sumarLuz(vLuz);`
export function materiales(T,mats){
 if(mats.interiorCasa)return mats.interiorCasa
 const u={dia:{value:new T.Vector4(1,1,0,0)},colorCielo:{value:new T.Color(.9,.98,1.08)},camaraLocal:{value:new T.Vector3()},
  ventana:{value:new T.Vector4(0,0,0,1)},alturaVentana:{value:new T.Vector2(.9,2.2)}}
 const hacer=(clave,codigo,props={},acabado=false)=>{
  const m=new T.MeshBasicMaterial({vertexColors:true,...props})
  m.customProgramCacheKey=()=>'interiorCasa-'+clave
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,u)
   s.vertexShader='attribute vec4 luz; varying vec3 vLocal; varying vec4 vLuz; varying vec3 vNormalLocal;'+(acabado?' attribute float acabado; flat varying float vAcabado;':'')+'\n'+
    s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     vLocal=position; vNormalLocal=normal; vLuz=luz; ${acabado?'vAcabado=acabado;':''}`)
   s.fragmentShader=(acabado?'flat varying float vAcabado;\n':'')+comunes+s.fragmentShader.replace('#include <opaque_fragment>',codigo+'\n#include <opaque_fragment>')
  }
  return m
 }
 const lista={
  muro:hacer('muro',general,{},true),
  // Vidrio casi limpio: apenas el cielo reflejado al mirar sesgado.
  vidrio:hacer('vidrio',`
   vec3 oV=normalize(vLocal-camaraLocal);float fV=pow(max(0.,1.-abs(dot(oV,normalize(vNormalLocal)))),3.);
   outgoingLight=mix(vec3(.82,.88,.90)*(.25+.6*dia.x),colorCielo,.4)*(.6+.4*dia.x)+sumarLuz(vLuz)*.15;diffuseColor.a=.05+.40*fV;`,{transparent:true,depthWrite:false,side:T.DoubleSide})
 }
 // Cada interior trae su atlas: el material de láminas se hace aparte.
 lista.rotuloCon=map=>hacer('rotulo',rotulo,{map})
 lista.uniformes=u
 lista.actualizar=(scene,camara,origen)=>{
  const noche=mats.noche?.value??0
  u.dia.value.set(1-.85*noche,1+.25*noche,noche,0)
  const cielo=scene.children?.find(o=>o.isHemisphereLight)
  if(cielo){u.colorCielo.value.copy(cielo.color).multiplyScalar(cielo.intensity*.62);u.colorCielo.value.b*=.95}
  if(camara)u.camaraLocal.value.copy(camara.position).sub(origen)
 }
 return mats.interiorCasa=lista
}

// --- Luz por vértice ------------------------------------------------------------
// plano: {ancho,fondo,alto,ventana:{u,v0,v1,y0,y1}, lamparas:[{p,c,i,abajo?}],
//  ambiente:[r,g,b], oclusores:[[u0,y0,v0,u1,y1,v1],...]}
function corta(o,a,b){ // ¿el tramo a→b atraviesa la caja o?
 let t0=0,t1=1
 for(let k=0;k<3;k++){
  const d=b[k]-a[k],lo=o[k],hi=o[k+3]
  if(abs(d)<1e-9){if(a[k]<=lo||a[k]>=hi)return false;continue}
  let s=(lo-a[k])/d,e=(hi-a[k])/d;if(s>e)[s,e]=[e,s]
  t0=max(t0,s);t1=min(t1,e);if(t0>=t1)return false
 }
 return t0<.985&&t1>.015
}
const libreEntre=(ocl,a,b)=>{for(const o of ocl)if(corta(o,a,b))return false;return true}
export function luzEn(plano,p,n){
 const {lamparas,ambiente,oclusores:ocl,ventana:W}=plano
 // Salir un poco de la superficie para no taparse con la propia pieza.
 const a=[p[0]+n[0]*.02,p[1]+n[1]*.02,p[2]+n[2]*.02]
 let r=ambiente[0],g=ambiente[1],b=ambiente[2],d=0
 for(const L of lamparas){
  const dx=L.p[0]-a[0],dy=L.p[1]-a[1],dz=L.p[2]-a[2],l=hypot(dx,dy,dz)||1
  let c=(n[0]*dx+n[1]*dy+n[2]*dz)/l
  if(c<=0)continue
  // Plafón y apliques: alumbran hacia abajo; una pantalla, a todos lados.
  if(L.abajo)c*=max(0,-dy/l)*.8+.2
  let e=L.i*c/(l*l+.25)
  if(!libreEntre(ocl,a,L.p))e*=.12
  r+=e*L.c[0];g+=e*L.c[1];b+=e*L.c[2]
 }
 // Ventana: área luminosa muestreada en 4 × 3 puntos.
 const ancho=W.v1-W.v0,alto=W.y1-W.y0,A=ancho*alto/12
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const s=[W.u,W.y0+alto*(j+.5)/3,W.v0+ancho*(i+.5)/4],dx=s[0]-a[0],dy=s[1]-a[1],dz=s[2]-a[2],l2=dx*dx+dy*dy+dz*dz,l=sqrt(l2)
  const cv=(n[0]*dx+n[1]*dy+n[2]*dz)/l,cw=dx/l*W.lado
  if(cv<=0||cw<=0)continue
  let e=A*cv*cw/(PI*l2+.4)
  if(!libreEntre(ocl,a,s))e*=.15
  d+=e*2.4
 }
 // Rincones: el encuentro con el piso, el techo y los muros recibe menos.
 const {ancho:X,fondo:Z,alto:Y}=plano,y=p[1]
 let q=1
 if(abs(n[1])<.5)q*=1-.28*exp(-max(0,y)*5)-.18*exp(-max(0,Y-y)*6)
 else{const m=min(p[0],X-p[0],p[2],Z-p[2]);if(m>-.01)q*=1-.25*exp(-max(0,m)*5)}
 // El rebote del día llega a todo el cuarto.
 d+=.035
 return [r*q,g*q,b*q,d*q]
}

// --- Obra ----------------------------------------------------------------------
// Acumula caras por material y por pieza; las piezas (puertas que se abren)
// se entregan como mallas aparte con su bisagra en el origen.
export class Obra{
 constructor(T,plano){this.T=T;this.plano=plano;this.grupos=new Map();this.color=new T.Color();this.acabado=0;this.pieza=null;this.paso=.4}
 grupo(m){
  const k=m+'|'+(this.pieza?.nombre||'')
  let z=this.grupos.get(k)
  if(!z)this.grupos.set(k,z={m,pieza:this.pieza,p:[],n:[],c:[],l:[],a:[],uv:[],i:[],fija:[]})
  return z
 }
 // q: 3 o 4 puntos [u,y,v]; n: normal hacia afuera; ex: {acabado, uv, luz (fija), brillo}
 cara(m,q,n,color,ex={}){
  if(m!=='rotulo'&&q.length===4){
   const l=(a,b)=>hypot(q[a][0]-q[b][0],q[a][1]-q[b][1],q[a][2]-q[b][2]),x=ceil(max(l(0,1),l(2,3))/this.paso-.05),y=ceil(max(l(1,2),l(3,0))/this.paso-.05)
   if(x*y>1){
    const mezcla=(s,t)=>[0,1,2].map(e=>(q[0][e]*(1-s)+q[1][e]*s)*(1-t)+(q[3][e]*(1-s)+q[2][e]*s)*t)
    for(let i=0;i<x;i++)for(let j=0;j<y;j++)this.cuadro(m,[[i/x,j/y],[(i+1)/x,j/y],[(i+1)/x,(j+1)/y],[i/x,(j+1)/y]].map(e=>mezcla(...e)),n,color,ex)
    return
   }
  }
  this.cuadro(m,q,n,color,ex)
 }
 cuadro(m,q,n,color,ex){
  const z=this.grupo(m),b=z.p.length/3,c=this.color.set(color)
  const [A,B,C]=q,ax=B[0]-A[0],ay=B[1]-A[1],az=B[2]-A[2],bx=C[0]-A[0],by=C[1]-A[1],bz=C[2]-A[2]
  const derecho=(ay*bz-az*by)*n[0]+(az*bx-ax*bz)*n[1]+(ax*by-ay*bx)*n[2]>=0,k=ex.brillo??1
  q.forEach((p,i)=>{
   z.p.push(...p);z.n.push(...n);z.c.push(c.r*k,c.g*k,c.b*k);z.a.push(ex.acabado??this.acabado)
   z.fija.push(ex.luz||null)
   if(ex.uv)z.uv.push(ex.uv[i*2],ex.uv[i*2+1])
  })
  for(let j=2;j<q.length;j++)z.i.push(b,b+(derecho?j-1:j),b+(derecho?j:j-1))
 }
 // Rectángulo en un plano de eje: eje 'u','v' o 'y', a la cota c, de (a0,b0) a (a1,b1).
 // Para 'u': a=v, b=y. Para 'v': a=u, b=y. Para 'y': a=u, b=v. s: signo de la normal.
 rect(m,eje,c,a0,b0,a1,b1,s,color,ex){
  const P=eje==='u'?(a,b)=>[c,b,a]:eje==='v'?(a,b)=>[a,b,c]:(a,b)=>[a,c,b]
  const n=eje==='u'?[s,0,0]:eje==='v'?[0,0,s]:[0,s,0]
  this.cara(m,[P(a0,b0),P(a1,b0),P(a1,b1),P(a0,b1)],n,color,ex)
 }
 // Caja de ejes. sin: caras que no se dibujan (a abajo, t techo, n -v, s +v, o -u, e +u).
 caja(u0,y0,v0,u1,y1,v1,color,ex,sin='a'){
  if(!sin.includes('o'))this.rect('muro','u',u0,v0,y0,v1,y1,-1,color,ex)
  if(!sin.includes('e'))this.rect('muro','u',u1,v0,y0,v1,y1,1,color,ex)
  if(!sin.includes('n'))this.rect('muro','v',v0,u0,y0,u1,y1,-1,color,ex)
  if(!sin.includes('s'))this.rect('muro','v',v1,u0,y0,u1,y1,1,color,ex)
  if(!sin.includes('t'))this.rect('muro','y',y1,u0,v0,u1,v1,1,color,ex)
  if(!sin.includes('a'))this.rect('muro','y',y0,u0,v0,u1,v1,-1,color,ex)
 }
 // Cilindro vertical (o cono truncado) con tapa arriba.
 cilindro(u,v,r,y0,y1,color,ex,k=12,r1=r,tapa=true){
  for(let i=0;i<k;i++){
   const a=i/k*2*PI,b=(i+1)/k*2*PI,na=[cos(a),0,sin(a)],nb=[cos(b),0,sin(b)]
   this.cuadro('muro',[[u+r*cos(a),y0,v+r*sin(a)],[u+r*cos(b),y0,v+r*sin(b)],[u+r1*cos(b),y1,v+r1*sin(b)],[u+r1*cos(a),y1,v+r1*sin(a)]],[(na[0]+nb[0])/2,(r-r1)/(y1-y0||1)*.5,(na[2]+nb[2])/2],color,ex||{})
   if(tapa)this.cuadro('muro',[[u,y1,v],[u+r1*cos(b),y1,v+r1*sin(b)],[u+r1*cos(a),y1,v+r1*sin(a)]],[0,1,0],color,ex||{})
  }
 }
 // Barra entre dos puntos.
 barra(A,B,r,color,ex,k=6){
  const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=hypot(...d)||1,t=d.map(e=>e/l),e=abs(t[1])>.9?[1,0,0]:[0,1,0]
  const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  let s=cruz(t,e);const m=hypot(...s);s=s.map(q=>q/m);const w=cruz(t,s)
  const n=a=>s.map((q,i)=>q*cos(a)+w[i]*sin(a)),p=(O,q)=>[O[0]+q[0]*r,O[1]+q[1]*r,O[2]+q[2]*r]
  for(let i=0;i<k;i++){const a=n(i/k*2*PI),b=n((i+1)/k*2*PI),c=n((i+.5)/k*2*PI);this.cuadro('muro',[p(A,a),p(A,b),p(B,b),p(B,a)],c,color,ex||{})}
 }
 // Cuadro del atlas sobre un muro: plano 'u' o 'v' a la cota c, con su recorte [x0,y0,x1,y1] en 0..1.
 lamina(eje,c,a0,b0,a1,b1,s,recorte,ex={}){
  // Visto desde el lado de la normal, a crece hacia la derecha salvo en estos dos casos.
  const [x0,y0,x1,y1]=recorte,inv=eje==='u'?s>0:s<0
  const uv=inv?[x1,y0,x0,y0,x0,y1,x1,y1]:[x0,y0,x1,y0,x1,y1,x0,y1]
  this.rect('rotulo',eje,c,a0,b0,a1,b1,s,0xffffff,{...ex,uv})
 }
 // Malla final: luz por vértice cada pocos cientos de vértices.
 *entregar(grupo,lista){
  const T=this.T
  for(const z of this.grupos.values()){
   const n=z.p.length/3,p=new Float32Array(z.p),N=new Float32Array(z.n),luz=new Float32Array(n*4)
   for(let v=0;v<n;v++){
    const e=z.fija[v]||luzEn(this.plano,[p[v*3],p[v*3+1],p[v*3+2]],[N[v*3],N[v*3+1],N[v*3+2]])
    luz.set(e,v*4)
    if(v%400===399)yield
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(p,3))
   g.setAttribute('normal',new T.BufferAttribute(N,3))
   g.setAttribute('color',new T.BufferAttribute(new Float32Array(z.c),3))
   g.setAttribute('luz',new T.BufferAttribute(luz,4))
   if(z.m==='muro')g.setAttribute('acabado',new T.BufferAttribute(new Float32Array(z.a),1))
   if(z.uv.length)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(z.uv),2))
   g.setIndex(z.i)
   const o=new T.Mesh(g,lista[z.m])
   // Una pieza móvil gira sobre su bisagra: la geometría queda relativa a ella.
   if(z.pieza){const [u,y,v]=z.pieza.eje;g.translate(-u,-y,-v);o.position.set(u,y,v);o.name=z.pieza.nombre}
   g.computeBoundingSphere()
   o.castShadow=z.m!=='vidrio';o.receiveShadow=false
   if(z.m==='vidrio')o.renderOrder=3
   grupo.add(o);yield
  }
  this.grupos.clear()
 }
}

// --- Atlas de láminas -------------------------------------------------------------
// Lienzo de 1024 × 1024 con cuadros, calendario, lomos de libros y notas.
// Cada interior pinta lo suyo con dibujar(g) y pide recortes en píxeles.
export function atlas(T,dibujar){
 const lienzo=document.createElement('canvas');lienzo.width=lienzo.height=1024
 const g=lienzo.getContext('2d')
 g.fillStyle='#808080';g.fillRect(0,0,1024,1024)
 dibujar(g)
 const map=new T.CanvasTexture(lienzo);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const recorte=(x,y,w,h)=>[x/1024,1-(y+h)/1024,(x+w)/1024,1-y/1024]
 return {map,recorte}
}
export {glsl}
