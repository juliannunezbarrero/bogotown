// Código de página para laboratorio_luz.mjs: costo aislado del posproceso.
// Dibuja la ciudad una vez en cada película y repite sólo las pasadas de
// pantalla, alternando el camino anterior (V) y el actual (N). Devuelve ms por
// cuadro [mínimo, mediana] a cada tamaño. Uso: una
// variante de --variantes cuyo js sea el texto de este archivo.
return (async()=>{
 const {film}=await import('./film.js'),r=R.renderer,gl=r.getContext(),px=new Uint8Array(4)
 const sol=R.scene.children.find(o=>o.isDirectionalLight)
 // La puerta de programas omite lo que aún no enlaza: aquí todo debe dibujarse.
 const puerta=r.puertaProgramas,estaba=puerta?.activa;if(puerta)puerta.activa=false
 const V=globalThis.__V??=film(r,R.camera,false,sol),N=R.suavizado
 const dibujo=r.render,previa=N.previa,tam=[r.domElement.width,r.domElement.height]
 const fin=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}
 const orden=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length*p)]
 const out={}
 const configs=globalThis.__configs||{todo:{}}
 for(const [w,h] of [[1600,900],[3456,2020]]){
  r.setDrawingBufferSize(w,h,1)
  for(const f of [V,N])for(let i=0;i<3;i++)f(R.scene,R.hour)
  fin()
  N.previa=null
  r.render=function(s,c){if(s!==R.scene)return dibujo.call(r,s,c)}
  const t={V:[]};for(const k in configs)t[k]=[]
  const base={...N.consola.opciones}
  try{
   for(let i=0;i<14;i++)for(const k in t){
    if(k!=='V'){Object.assign(N.consola.opciones,base,configs[k]);configs[k].antes?.()}
    const f=k==='V'?V:N
    f(R.scene,R.hour);fin()
    const a=performance.now()
    for(let j=0;j<6;j++)f(R.scene,R.hour)
    const b=performance.now();fin()
    t[k].push([(performance.now()-a)/6,(b-a)/6])
   }
  }finally{r.render=dibujo;N.previa=previa;Object.assign(N.consola.opciones,base)}
  out[w+'x'+h]=Object.fromEntries(Object.entries(t).map(([k,v])=>[k,[orden(v.map(x=>x[0]),0),orden(v.map(x=>x[0]),.5),orden(v.map(x=>x[1]),.5)].map(x=>+x.toFixed(2))]))
 }
 r.setDrawingBufferSize(tam[0],tam[1],1)
 if(puerta)puerta.activa=estaba
 return out
})()
