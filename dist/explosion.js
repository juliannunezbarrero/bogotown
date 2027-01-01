// Explosión del avión: humo, bola de fuego y restos en una sola llamada de dibujo. Todo sale del tiempo en
// el sombreador, sin trabajo por cuadro. Se dibuja vacía un momento al cargar para que el programa esté listo.
import {canal} from './volumen.js'
const HUMO=46,FUEGO=54,RESTOS=70,DURA=7
export function explosion(T,scene){
 const n=HUMO+FUEGO+RESTOS,rumbo=new Float32Array(n*3),azar=new Float32Array(n*4),r=Math.random
 for(let i=0;i<n;i++){
  const tipo=i<HUMO?0:i<HUMO+FUEGO?1:2,a=r()*2*Math.PI,y=tipo===2?r()*1.5-.35:r()*1.7-.7,c=Math.sqrt(Math.max(0,1-Math.min(1,y*y)))
  rumbo.set([Math.cos(a)*c,y,Math.sin(a)*c],i*3);azar.set([tipo,r(),r(),r()],i*4)
 }
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1)
 g.setIndex(q.index);g.setAttribute('position',q.attributes.position)
 g.setAttribute('rumbo',new T.InstancedBufferAttribute(rumbo,3));g.setAttribute('azar',new T.InstancedBufferAttribute(azar,4));g.instanceCount=n
 const u={t:{value:-1},centro:{value:new T.Vector3()},rebote:{value:new T.Vector3()}}
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec3 rumbo;attribute vec4 azar;uniform float t;uniform vec3 centro,rebote;
   varying vec2 p;varying vec4 q;
   void main(){
    float tipo=azar.x,demora=tipo<.5?.10+azar.y*.9:tipo<1.5?azar.y*azar.y*.38:0.;
    float vida=tipo<.5?3.2+azar.z*3.:tipo<1.5?.75+azar.z*.8:1.4+azar.z*1.6,s=t-demora,a=s/vida;
    p=position.xy*2.;q=vec4(tipo,a,azar.yw);
    if(a<0.||a>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 k=centro;float lado;
    if(tipo<.5){k+=(rumbo*vec3(1.,.6,1.)*9.+rebote*5.)*(1.-exp(-2.2*s))+vec3(1.1,2.6+2.*azar.w,.4)*s;lado=5.+15.*sqrt(a)*(.6+.6*azar.w);}
    else if(tipo<1.5){k+=(rumbo*(5.+7.*azar.w)+rebote*4.)*(1.-exp(-4.5*s))+vec3(0.,3.2,0.)*s;lado=(4.+10.*azar.z)*(.35+.65*smoothstep(0.,.35,a))*(1.-.35*a);}
    else{k+=(rumbo*(13.+22.*azar.w)+rebote*13.)*(1.-exp(-.7*s))/.7-vec3(0.,4.9*s*s,0.);lado=.18+.8*azar.z*azar.z*azar.z;}
    float w=azar.y*6.28+(tipo>1.5?s*(6.+9.*azar.w):s*.35),c=cos(w),n=sin(w);
    vec2 e=mat2(c,n,-n,c)*position.xy*lado;
    if(tipo>1.5)e.y*=.2+.5*azar.y;
    vec4 v=viewMatrix*vec4(k,1.);v.xy+=e;gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`varying vec2 p;varying vec4 q;
   float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.55);}
   float ruido(vec2 v){vec2 i=floor(v),f=fract(v);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
   void main(){
    float a=q.y;
    if(q.x>1.5){
     // Restos: lámina blanca o roja, algunos encendidos.
     vec3 c=q.z<.3?vec3(.34,.03,.03):q.z<.65?vec3(.42):vec3(.05);
     if(q.w>.75)c+=vec3(2.4,.7,.09)*(1.-a);
     float f=1.-smoothstep(.8,1.,a);gl_FragColor=vec4(c*f,f);return;
    }
    float d=length(p);vec2 s=p*2.1+q.zw*37.;
    float n=ruido(s+vec2(0.,-a*1.6))*.6+ruido(s*2.3)*.27+ruido(s*5.1)*.13;
    float forma=smoothstep(1.,.25,d+(n-.5)*1.15);
    if(q.x<.5){
     float f=forma*smoothstep(0.,.12,a)*(1.-smoothstep(.35,1.,a))*.62;
     vec3 c=mix(vec3(.018,.016,.015),vec3(.15,.145,.14),n*.7+.3*a)*(1.+.35*p.y);
     c+=vec3(1.1,.30,.05)*smoothstep(.22,0.,a)*n;
     gl_FragColor=vec4(c*f,f);
    }else{
     float calor=clamp(forma*(1.25-a*1.25)*(.55+n),0.,1.);
     vec3 c=mix(vec3(.35,.035,.006),vec3(2.6,.62,.06),smoothstep(.08,.45,calor));
     c=mix(c,vec3(5.5,3.6,1.5),smoothstep(.45,.95,calor));
     float f=forma*(1.-smoothstep(.55,1.,a));
     gl_FragColor=vec4(c*f,f*.55);
    }
   }`})
 const malla=new T.Mesh(g,m);malla.name='Explosión';malla.frustumCulled=false;malla.renderOrder=30;scene.add(malla)
 let vacia=2
 return {
  // `freno`: hacia dónde rebota lo que chocó, de largo 1 como mucho.
  estallar(x,y,z,freno=[0,0,0]){u.centro.value.set(x,y,z);u.rebote.value.set(...freno);u.t.value=0;malla.visible=true},
  apagar(){u.t.value=-1;malla.visible=false},
  actualizar(dt){
   if(u.t.value<0){if(vacia>0&&(vacia-=dt)<=0)malla.visible=false;return}
   if((u.t.value+=dt)>DURA)this.apagar()
  },
  sonar(ac){
   if(!ac)return
   const t=ac.currentTime,n=Math.floor(ac.sampleRate*2.6),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0)
   for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*5)
   const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain(),o=ac.createOscillator(),w=ac.createGain()
   s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(90,t+1.6)
   v.gain.setValueAtTime(.55,t);v.gain.exponentialRampToValueAtTime(.001,t+2.5)
   o.frequency.setValueAtTime(82,t);o.frequency.exponentialRampToValueAtTime(28,t+.7);w.gain.setValueAtTime(.6,t);w.gain.exponentialRampToValueAtTime(.001,t+.9)
   s.connect(f).connect(v).connect(canal(ac,'efectos'));o.connect(w).connect(canal(ac,'efectos'));s.start(t);o.start(t);o.stop(t+1)
   s.onended=()=>{v.disconnect();w.disconnect()}
  }
 }
}
