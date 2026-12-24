// Código de página para laboratorio_luz.mjs: estabilidad y nitidez del filtro
// temporal. Mueve la cámara con el mundo quieto y compara cada película con
// una referencia de 48 muestras por píxel de la misma pose. Por configuración:
//  quieta: error medio contra la referencia y parpadeo entre cuadros seguidos
//  estela: error alrededor de una figura que cruza con la cámara quieta
//  anda:   lo mismo a 1,5 m/s y girando 6°/s, y detalle (1 = la referencia)
return (async()=>{
 const {film}=await import('./film.js'),r=R.renderer,gl=r.getContext(),cam=R.camera
 const sol=R.scene.children.find(o=>o.isDirectionalLight),puerta=r.puertaProgramas,estaba=puerta?.activa
 if(puerta)puerta.activa=false
 const V=globalThis.__V??=film(r,cam,false,sol),N=R.suavizado,previa=N.previa;N.previa=null
 const w=r.domElement.width,h=r.domElement.height,n=w*h,buf=new Uint8Array(n*4)
 const pos=cam.position.clone(),giro=cam.quaternion.clone(),padre=cam.parent
 const leer=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,buf);const y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=.3*buf[4*i]+.6*buf[4*i+1]+.1*buf[4*i+2];return y}
 const dir=cam.getWorldDirection(cam.position.clone())
 const poner=t=>{cam.position.copy(pos).addScaledVector(dir,.025*t);cam.quaternion.copy(giro);cam.rotateY(.0017*t);cam.updateMatrixWorld()}
 const halton=(i,b)=>{let f=1,x=0;for(;i;i=Math.floor(i/b)){f/=b;x+=f*(i%b)}return x}
 const dif=(a,b)=>{let s=0;for(let i=0;i<n;i++)s+=Math.abs(a[i]-b[i]);return s/n}
 const cola=(a,b)=>{let s=0;for(let i=0;i<n;i++){const d=Math.abs(a[i]-b[i]);if(d>12)s++}return 1e3*s/n}
 const detalle=a=>{let s=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;s+=Math.abs(4*a[i]-a[i-1]-a[i+1]-a[i-w]-a[i+w])}return s/n}
 // La referencia promedia muestras crudas, sin el filtro de arista que la
 // composición pone cuando no hay historial.
 function referencia(f){
  const M=f.material,o=M.fragmentShader;M.fragmentShader=o.replace('}else m=suave;','}');M.needsUpdate=true
  try{return promediar(f)}finally{M.fragmentShader=o;M.needsUpdate=true}
 }
 function promediar(f){
  const s=new Float32Array(n),m=cam.projectionMatrix,i0=cam.projectionMatrixInverse.clone(),e8=m.elements[8],e9=m.elements[9],K=48
  for(let k=1;k<=K;k++){
   m.elements[8]=e8+2*(halton(k,2)-.5)/w;m.elements[9]=e9+2*(halton(k,3)-.5)/h;cam.projectionMatrixInverse.copy(m).invert()
   f.invalidar();f(R.scene,R.hour);const y=leer();for(let i=0;i<n;i++)s[i]+=y[i]/K
  }
  m.elements[8]=e8;m.elements[9]=e9;cam.projectionMatrixInverse.copy(i0);f.invalidar();return s
 }
 const out={},configs=globalThis.__nitidez||{nuevo:{}}
 const T=36,refs={}
 // Una figura oscura cruza a 2,4 m/s delante de la cámara quieta: lo que quede
 // detrás de ella son estelas. Se mira sólo su franja de la pantalla.
 const TT=await import('./three.module.min.js'),figura=new TT.Group(),lado=dir.clone().cross(cam.up).normalize()
 for(const [y,a] of [[1.1,1.15],[.28,.55]]){const m=new TT.Mesh(new TT.BoxGeometry(.4,a,.3),new TT.MeshPhongMaterial({color:0x101522}));m.position.y=y;figura.add(m)}
 R.scene.add(figura)
 const cruzar=t=>{figura.position.copy(pos).addScaledVector(dir,6).addScaledVector(lado,-.6+.04*t);figura.position.y=pos.y-1.955;figura.updateMatrixWorld(true)}
 const franja=(a,b)=>{let s=0,c=0;for(let y=Math.floor(h*.1);y<h*.6;y++)for(let x=Math.floor(w*.3);x<w*.7;x++){const d=Math.abs(a[y*w+x]-b[y*w+x]);s+=d;c+=d>12}return [s/(n*.2),1e3*c/(n*.2)]}
 try{
  for(const [k,c] of [['V',{V:1}],...Object.entries(configs)]){
   const f=c.V?V:N;c.antes?.()
   const g=c.V?'V':c.ref||'N'
   figura.visible=false
   if(!refs[g]){figura.visible=true;poner(0);cruzar(30);const est=referencia(f);figura.visible=false;poner(0);const q=referencia(f);poner(T);refs[g]=[q,referencia(f),est]}
   poner(0);f.invalidar();for(let i=0;i<40;i++)f(R.scene,R.hour)
   let a=leer(),p=0,co=0,e=0;for(let i=0;i<8;i++){f(R.scene,R.hour);const b=leer();p+=dif(a,b)/8;co+=cola(a,b)/8;e+=dif(b,refs[g][0])/8;a=b}
   for(let i=1;i<=T;i++){poner(i);f(R.scene,R.hour)}
   const b=leer()
   poner(0);figura.visible=true;cruzar(0);f.invalidar();for(let i=0;i<24;i++)f(R.scene,R.hour)
   for(let i=1;i<=30;i++){cruzar(i);f(R.scene,R.hour)}
   const es=franja(leer(),refs[g][2]);figura.visible=false
   out[k]={quieta:[e,p,co].map(x=>+x.toFixed(3)),anda:[dif(b,refs[g][1]),cola(b,refs[g][1]),detalle(b)/detalle(refs[g][1])].map(x=>+x.toFixed(3)),estela:es.map(x=>+x.toFixed(2))}
   if(globalThis.__guardar){const pintar=(k,g)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),im=x.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),j=(h-1-y)*w+x;im.data[i]=im.data[i+1]=im.data[i+2]=g[j];im.data[i+3]=255}x.putImageData(im,0,0);globalThis.__guardar[k]=cv.toDataURL('image/png')};pintar(k,b);pintar('ref'+g,refs[g][1])}//__guardar.ref
  }
 }finally{R.scene.remove(figura);N.previa=previa;cam.position.copy(pos);cam.quaternion.copy(giro);cam.updateMatrixWorld();if(puerta)puerta.activa=estaba}
 return out
})()
