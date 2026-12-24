// Las torres de 100 m o más se ven desde toda la ciudad. Una sola malla con la planta
// y el escalonado de cada una; el edificio de cerca la releva cuando se carga.
import {torres,inexistentes} from './torresAltasDatos.js'
import {santuarios} from './santuariosLejanos.js'
import {sombraNubesGLSL,uniformesNubes} from './nubes.js'
import {aireSimpleGLSL,luzAire} from './atmosfera.js'
import {sombraCerrosGLSL,uniformsCerros} from './sombraCerros.js'
// Predios sin caja en las siluetas: ya tienen modelo aquí, o no existen.
export const relevados=new Set([...torres.map(t=>t[0]).filter(Boolean),...inexistentes])

// noche: uniforme de 0 a 1 con el que se prenden los reflectores de los santuarios.
export function torresLejanas(T,altura,aspecto,noche={value:0}){
 const pos=[],nor=[],tono=[],dato=[],centro=[],indice=[],color=new T.Color(),techo=new T.Color()
 const activas=new Float32Array(torres.length+santuarios.length).fill(1),registro=new Map()
 for(const [n,[id,perfil,pisos,x,z,rasgo,tinte,niveles]] of torres.entries()){
  const a=aspecto(id,perfil,pisos),suelo=altura(x,z)
  if(tinte===null)color.copy(a.color);else color.setHex(tinte)
  techo.setHex(a.azotea)
  // Las dos torres de Bacatá comparten predio y relevo con el modelo cercano.
  if(id&&!registro.has(id))registro.set(id,n)
  // Sólo las torres sin predio dependen del radio. Para las demás,
  // esperar a que la ciudad confirme el relevo, incluso a menos de 310 m.
  if(!id)activas[n]=2
  const control=id?registro.get(id):n
  const cara=(p,q,c,r)=>{
   const k=pos.length/3,u=[1,2].map(i=>p[i].map((v,j)=>v-p[0][j]))
   const N=[u[0][1]*u[1][2]-u[0][2]*u[1][1],u[0][2]*u[1][0]-u[0][0]*u[1][2],u[0][0]*u[1][1]-u[0][1]*u[1][0]],l=Math.hypot(...N)
   p.forEach((v,i)=>{pos.push(...v);nor.push(...N.map(w=>w/l));tono.push(c.r,c.g,c.b);dato.push(q[i][0],q[i][1],r,control);centro.push(x,z)})
   for(let i=1;i<p.length-1;i++)indice.push(k,k+i,k+i+1)
  }
  const prisma=(r,abajo,arriba,rasgo)=>{
   // El contorno queda antihorario visto desde arriba.
   let s=0;for(let i=0;i<r.length;i++){const [a,b]=r[i],[c,d]=r[(i+1)%r.length];s+=a*d-b*c}
   if(s>0)r=r.toReversed()
   const A=suelo+abajo,B=suelo+arriba
   for(let i=0;i<r.length;i++){
    const [a,b]=r[i],[c,d]=r[(i+1)%r.length],l=Math.hypot(c-a,d-b)/2
    cara([[x+a,A,z+b],[x+c,A,z+d],[x+c,B,z+d],[x+a,B,z+b]],[[-l,arriba-abajo],[l,arriba-abajo],[l,0],[-l,0]],color,rasgo)
   }
   cara(r.map(([a,b])=>[x+a,B,z+b]),r.map(()=>[0,0]),techo,-1)
  }
  niveles.forEach(([y,p],i)=>{
   const r=[];for(let k=0;k<p.length;k+=2)r.push([p[k],p[k+1]])
   prisma(r,i<niveles.length-1?niveles[i+1][0]:-6,y,rasgo)
   // Remate de máquinas donde la medición no trajo uno.
   if(niveles.length===1){const m=[0,1].map(j=>r.reduce((s,q)=>s+q[j],0)/r.length);prisma(r.map(q=>q.map((v,j)=>m[j]+(v-m[j])*.45)),y,y+4,-1)}
  })
 }
 // Los santuarios de los cerros traen su propia forma y van en la misma malla: ni otro programa ni otra llamada.
 for(const [n,s] of santuarios.entries()){
  const control=torres.length+n
  registro.set(s.id,control)
  s.dibujar((p,c,N,bano)=>{
   const k=pos.length/3
   color.set(c)
   p.forEach((v,i)=>{pos.push(...v);nor.push(...N);tono.push(color.r,color.g,color.b);dato.push(bano[i],s.y,3+(s.realce??1),control);centro.push(s.x,s.z)})
   for(let i=1;i<p.length-1;i++)indice.push(k,k+i,k+i+1)
  },altura)
 }
 const g=new T.BufferGeometry(),f=(nombre,a,n)=>g.setAttribute(nombre,new T.Float32BufferAttribute(a,n))
 f('position',pos,3);f('normal',nor,3);f('tono',tono,3);f('dato',dato,4);f('centro',centro,2);g.setIndex(indice)
 const material=new T.ShaderMaterial({uniforms:{...uniformesNubes,...uniformsCerros,...luzAire,noche,activas:{value:activas}},
  vertexShader:sombraNubesGLSL+sombraCerrosGLSL+`attribute vec3 tono;attribute vec4 dato;attribute vec2 centro;
   uniform vec3 solAire,cieloAire,rumboSol;
   uniform float activas[${torres.length+santuarios.length}];
   varying vec3 tonoV,luzV;varying vec3 datoV;varying float distancia;
   void main(){
    distancia=length(centro-cameraPosition.xz);
    float estado=activas[int(dato.w+.5)];
    if(estado<.5||(estado>1.5&&distancia<310.)){gl_Position=vec4(2.,2.,2.,1.);return;}
    // Un santuario mide 60 m: a 7 km serían cuatro píxeles. Crece desde su base con la distancia, de modo que
    // de 5 km en adelante se vea casi del mismo tamaño; de cerca, donde lo releva el modelo, va a su medida.
    vec3 punto=position;
    float crece=min(6.2,1.+.0004*max(0.,distancia-800.)),sale=smoothstep(700.,1700.,distancia);
    // Una estatua sola crece un poco más: dato.z trae 3 más su realce.
    if(dato.z>4.01)crece*=1.+(dato.z-4.)*smoothstep(1450.,2900.,distancia);
    if(dato.z>3.5&&dato.x<-1.5){
     // El monte de atrás: una loma arbolada siempre al otro lado del templo, para que el blanco se recorte contra verde y
     // no contra una nube. Se alza lo que haga falta para asomar por encima visto desde abajo. Hacia acá de 1.700 m se
     // hunde, mientras salen los árboles sembrados, que son los del modelo de cerca.
     vec2 v=normalize(centro-cameraPosition.xz);
     float s=position.x-centro.x,atras=45.*crece;
     punto=vec3(centro.x-v.y*s*crece+v.x*atras,dato.y+(position.y-dato.y-60.*(1.-sale))*crece+max(0.,dato.y-cameraPosition.y)*atras/distancia,centro.y+v.x*s*crece+v.y*atras);
    }else if(dato.z>3.5&&dato.x<-1.1)punto.y-=60.*sale;
    else if(dato.z>3.5)punto=mix(vec3(centro.x,dato.y,centro.y),position,crece);
    float sol=max(dot(normal,rumboSol),0.);
    if(sol>0.)sol*=pasoSolar(position)*solCerros(position);
    luzV=(solAire*sol+cieloAire*(normal.y>.5?1.:.68))*.3183;
    tonoV=tono;datoV=dato.xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(punto,1.);
   }`,
  fragmentShader:aireSimpleGLSL+`uniform float noche;varying vec3 tonoV,luzV;varying vec3 datoV;varying float distancia;
   // Franja que se vuelve su promedio cuando ya no cabe en un píxel.
   float franja(float v,float lleno){
    float w=fwidth(v);
    return mix(1.-smoothstep(lleno*.5-w,lleno*.5+w,abs(fract(v)-.5)),lleno,smoothstep(.35,.9,w));
   }
   void main(){
    vec3 c=tonoV*.34;
    float r=datoV.z,u=datoV.x,bajo=datoV.y;
    // Santuario: su color entero, y de noche el baño de los reflectores.
    // Un baño negativo es monte: de lejos se oscurece para que el blanco se recorte contra él.
    if(r>3.5)c=mix(tonoV,min(tonoV,vec3(.017,.031,.012)),u<0.?smoothstep(600.,1700.,distancia):0.)*(luzV+noche*max(u,0.)*vec3(.24,.205,.15)*(1.+2.*smoothstep(700.,4000.,distancia)));
    else if(r>-.5){
     float piso=franja(bajo/3.5,.62),modulo=franja(u/3.2+.5,.66);
     vec3 vidrio=vec3(.025)*luzV+cieloAire*.055;
     if(r<.5)c=mix(c*luzV,vidrio,piso*modulo*.8);
     else if(r<1.5)c=mix(c*luzV,vidrio,piso*.62);
     // Colpatria: nervios claros de arriba abajo y corona encendida.
     else if(r<2.5){c=mix(vidrio*.7,vec3(.40,.385,.35)*luzV,franja(u/3.1,.34));if(bajo<7.)c=vec3(.62,.61,.58)*luzV;}
     // Atrio: vidrio claro con el arriostre rojo.
     else{
      c=mix(c*luzV,vidrio*1.25,.55);
      float z=abs(fract(bajo/66.)-.5)*2.,d=abs(abs(u)/19.-z)*19.,w=max(fwidth(u),fwidth(bajo));
      c=mix(c,vec3(.27,.05,.03)*luzV,(1.-smoothstep(.9,.9+w,d))*min(1.,1.8/max(w,.01)));
     }
    }else c*=luzV;
    // De muy lejos quedan de dos píxeles de ancho y del mismo azul del cerro. El sol
    // en la fachada es lo que las separa: se refuerza a partir de 5 km.
    if(r>3.5){
     // Al santuario se le quita parte de la bruma: el blanco se separa del cerro y la teja del cielo.
     gl_FragColor=vec4(aireSimple(c,distancia*(u<0.?.25:.35)),1.);return;
    }
    c=mix(c,(c+vec3(.10)*luzV)*2.3,smoothstep(5000.,10500.,distancia));
    gl_FragColor=vec4(aireSimple(c,distancia),1.);
   }`})
 const malla=new T.Mesh(g,material)
 malla.name='Torres en el horizonte';malla.renderOrder=8;malla.frustumCulled=false
 return {malla,registro,activa:{array:activas,needsUpdate:false}}
}
