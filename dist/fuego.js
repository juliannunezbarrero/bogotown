// Fuego del malabarista: las llamas de las antorchas y la bocanada, en una sola llamada de dibujo. Cada chispa nace con su
// sitio y su velocidad y la GPU la mueve sola: por cuadro sólo se escriben las que nacen.
export function fuego(T,scene,movil){
 const N=movil?110:200,sitio=new Float32Array(N*4).fill(-1e3),rumbo=new Float32Array(N*4),clase=new Float32Array(N*3)
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1),partes=[[sitio,4],[rumbo,4],[clase,3]].map(([a,n])=>new T.InstancedBufferAttribute(a,n).setUsage(T.DynamicDrawUsage))
 g.setIndex(q.index);g.setAttribute('position',q.attributes.position)
 g.setAttribute('sitio',partes[0]);g.setAttribute('rumbo',partes[1]);g.setAttribute('clase',partes[2]);g.instanceCount=N
 const u={ahora:{value:0}}
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec4 sitio,rumbo;attribute vec3 clase;uniform float ahora;varying vec2 p;varying vec3 q;
   void main(){
    float s=ahora-sitio.w,a=s/rumbo.w;p=position.xy*2.;q=vec3(clase.x,a,clase.z);
    if(a<0.||a>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
    // clase.x: 0 antorcha, 1 bocanada, 2 humo.
    float freno=clase.x<.5?6.:2.4;
    vec3 k=sitio.xyz+rumbo.xyz*(1.-exp(-freno*s))/freno;k.y+=(clase.x<.5?.75:clase.x<1.5?.5:.7)*s;
    float lado=clase.y*(clase.x<.5?1.-.6*a:clase.x<1.5?.3+1.5*sqrt(a):.5+1.6*a);
    float w=clase.z*6.28+s*(clase.z-.5)*3.,c=cos(w),n=sin(w);
    vec4 v=viewMatrix*vec4(k,1.);v.xy+=clase.x<.5?position.xy*lado*vec2(.8,1.35):mat2(c,n,-n,c)*position.xy*lado;
    gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`varying vec2 p;varying vec3 q;
   float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.55);}
   float ruido(vec2 v){vec2 i=floor(v),f=fract(v);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
   void main(){
    float a=q.y,d=length(p);vec2 s=p*1.9+q.z*37.;
    float n=ruido(s+vec2(0.,-a*2.2))*.65+ruido(s*2.7)*.35,forma=smoothstep(1.,.2,d+(n-.5)*.95);
    if(q.x>1.5){float f=forma*smoothstep(0.,.25,a)*(1.-a)*.28;gl_FragColor=vec4(vec3(.05,.047,.045)*f,f);return;}
    float calor=clamp(forma*(1.3-a*1.2)*(.6+n),0.,1.);
    vec3 c=mix(vec3(.4,.04,.006),vec3(2.7,.66,.06),smoothstep(.06,.42,calor));
    c=mix(c,vec3(5.2,3.3,1.2),smoothstep(.5,.98,calor));
    float f=forma*(1.-smoothstep(.55,1.,a));gl_FragColor=vec4(c*f,f*.5);
   }`})
 const malla=new T.Mesh(g,m);malla.name='Fuego';malla.frustumCulled=false;malla.renderOrder=30;malla.visible=false;scene.add(malla)
 let i=0,cero=null,hasta=-1,azar=7
 const r=()=>(azar=azar*16807%2147483647)/2147483647
 return {
  malla,r,
  nacer(tipo,x,y,z,vx,vy,vz,vida,lado){
   sitio.set([x,y,z,u.ahora.value],i*4);rumbo.set([vx,vy,vz,vida],i*4);clase.set([tipo,lado,r()],i*3)
   i=(i+1)%N;hasta=Math.max(hasta,u.ahora.value+vida);for(const p of partes)p.needsUpdate=true
  },
  // t en segundos. La cuenta parte de cero para no perder decimales en la GPU.
  avanzar(t){u.ahora.value=t-(cero??=t);malla.visible=u.ahora.value<hasta},
  apagar(){hasta=-1;malla.visible=false}
 }
}
