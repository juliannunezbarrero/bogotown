// La Mariposa vista de lejos: una maqueta de una sola malla con el macromural de los cerros de Usaquén.
// Sube del suelo justo donde las casas lejanas se hunden (mismos alcance y franja que en lejania.js), así
// nunca se ven las dos. Los datos salen de source/lejania/mariposa.mjs.
import {bloques,paleta} from './mariposaDatos.js'
import {sombraNubesGLSL,uniformesNubes} from './nubes.js'
import {aireSimpleGLSL,luzAire} from './atmosfera.js'
import {sombraCerrosGLSL,uniformsCerros} from './sombraCerros.js'
export function mariposaLejana(T,altura,{alcance,franja}){
 const pos=[],nor=[],tono=[],pie=[],indice=[],colores=paleta.map(c=>new T.Color(c)),caja=new T.Box3(),v=new T.Vector3()
 const cara=(p,n,c,base,x,z)=>{const k=pos.length/3;for(const e of p){pos.push(...e);nor.push(...n);tono.push(...c);pie.push(base,x,z);caja.expandByPoint(v.set(...e))}indice.push(k,k+1,k+2,k,k+2,k+3)}
 for(const [x,z,h,l,k] of bloques){
  // El cerro cae hacia el occidente: el bloque nace en su esquina más baja y el techo se mide en el centro.
  const g=l/2,suelo=altura(x,z),A=Math.min(suelo,altura(x-g,z-g),altura(x-g,z+g),altura(x+g,z-g),altura(x+g,z+g))-1,B=suelo+h,c=colores[k],m=[c.r,c.g,c.b],t=m.map(q=>q*.86)
  const a=x-g,e=x+g,i=z-g,f=z+g
  cara([[a,A,i],[a,A,f],[a,B,f],[a,B,i]],[-1,0,0],m,A,x,z)
  cara([[e,A,f],[e,A,i],[e,B,i],[e,B,f]],[1,0,0],m,A,x,z)
  cara([[a,A,f],[e,A,f],[e,B,f],[a,B,f]],[0,0,1],m,A,x,z)
  cara([[e,A,i],[a,A,i],[a,B,i],[e,B,i]],[0,0,-1],m,A,x,z)
  cara([[a,B,f],[e,B,f],[e,B,i],[a,B,i]],[0,1,0],t,A,x,z)
 }
 const g=new T.BufferGeometry(),f=(nombre,a)=>g.setAttribute(nombre,new T.Float32BufferAttribute(a,3))
 f('position',pos);f('normal',nor);f('tono',tono);f('pie',pie);g.setIndex(indice);g.boundingBox=caja;g.boundingSphere=caja.getBoundingSphere(new T.Sphere())
 const material=new T.ShaderMaterial({uniforms:{...uniformesNubes,...uniformsCerros,...luzAire,alcance,franja},
  vertexShader:sombraNubesGLSL+sombraCerrosGLSL+`attribute vec3 tono,pie;
   uniform vec3 solAire,cieloAire,rumboSol;uniform float alcance,franja;
   varying vec3 colorV;varying float distancia;
   void main(){
    distancia=length(pie.yz-cameraPosition.xz);
    float sube=smoothstep(alcance-franja,alcance-10.,distancia);
    if(sube<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 p=vec3(position.x,mix(pie.x,position.y,sube),position.z);
    float sol=max(dot(normal,rumboSol),0.);
    if(sol>0.)sol*=pasoSolar(p)*solCerros(p);
    // La cara que mira a la ciudad queda en sombra por la mañana: algo de luz de rebote conserva el dibujo.
    vec3 luz=(solAire*sol+cieloAire*(normal.y>.5?1.:.82)+solAire*.07*(1.-sol))*.3183;
    colorV=tono*luz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:aireSimpleGLSL+`varying vec3 colorV;varying float distancia;
   void main(){
    // El mural se pintó para verse desde lejos: con menos aire de por medio conserva sus colores.
    float lejos=smoothstep(1300.,4200.,distancia);vec3 c=max(vec3(0.),mix(vec3(dot(colorV,vec3(.2126,.7152,.0722))),colorV,1.+.45*lejos))*(1.-.38*lejos);
    gl_FragColor=vec4(aireSimple(c,distancia*mix(1.,.62,smoothstep(900.,2600.,distancia))),1.);
   }`})
 const malla=new T.Mesh(g,material);malla.name='La Mariposa de lejos';malla.renderOrder=8
 return malla
}
