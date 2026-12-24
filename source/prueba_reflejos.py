"""Prueba local de reflejos. python3 source/prueba_reflejos.py dist PUERTO CARPETA_NUEVA

Abrir la URL indicada, sin tocar controles. Incluye la misma cámara, tráfico y
semilla en los dos casos. Solo en esta prueba se congela el resto de los actores.
No usar para tiempos de ruta: incluye copias pequeñas del canvas, y fotos.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import secrets
import sys
from urllib.parse import urlsplit

script=r"""
import {ubicarAuto as benchAuto} from './cars.js'
const pruebaBalcony=(()=>{
 const panel=document.createElement('div')
 panel.style='position:fixed;bottom:15%;left:3%;padding:10px 16px;max-width:92vw;z-index:90;white-space:pre-wrap;font:15px/1.55 monospace;color:#fff;background:#142731f0;border-radius:6px'
 document.body.append(panel)
 panel.textContent='Balcony · Preparando la cuadra…'
 const N=opciones.has('rapido')?50:100, taxi=traffic.find(t=>t.taxi)
 const inicio=performance.now(),X=-5.5,Z=-145.125,A=-Math.PI/2
 const stat={calentar:[],pasos:[],parada:[],taxi:[]}, fotos=[]
 const red=x=>+x.toFixed(3)
 const textura=()=>mats.sonda?.value?.texture??mats.sonda?.value
 const porCubo=new Map()
 let enCamara=-1,n=0,fase='calentar',ultimoMapa,oculta=false,t0=0
 const render=renderer.render
 renderer.render=function(escena,lente){
   const destino=renderer.getRenderTarget()
   if(destino?.isWebGLCubeRenderTarget||destino?.texture?.isCubeTexture){
     const t=destino.texture
     porCubo.set(t,(porCubo.get(t)||0)|(1<<renderer.getActiveCubeFace()))
   }
   if(escena===scene&&lente===camera)enCamara=porCubo.get(textura())||0
   return render.call(renderer,escena,lente)
 }
 // Una única lectura de píxeles al acabar. Un recorte sigue el mismo cristal
 // del primer piso y el otro cubre la fila de ventanas durante el cruce.
 const W=128,H=40,cols=10,rows=Math.ceil((N+1)/cols)
 const banco=document.createElement('canvas')
 banco.width=W*cols;banco.height=H*rows*3
 const b=banco.getContext('2d',{alpha:false})
 const fija=V(-10.8,altura(-9.48,-142.65)+1.58,Z)
 function anotar(tira,i){
  const loc=fija.clone().project(camera)
  const w=view.width,h=view.height
  const lado=tira===2?Math.min(w*.86,h*.98):h*.135
  const alto=tira===2?h*.31:h*.081
  b.drawImage(view,(1+loc.x)*.5*w-lado/2,(1-loc.y)*.5*h-alto/2,lado,alto,
     (i%cols)*W,(tira*rows+Math.floor(i/cols))*H,W,H)
 }
 function foto(nombre){
  if(opciones.has('sinFotos'))return
  const c=document.createElement('canvas')
  c.width=1280;c.height=Math.min(1320,Math.round(1280*view.height/view.width))
  c.getContext('2d').drawImage(view,0,0,c.width,c.height)
  fotos.push([nombre,c])
 }
 function enviar(nombre,c){
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.95)).then(async cuerpo=>{
   const r=await fetch('/frames/'+nombre+'.jpg',{method:'POST',body:cuerpo,headers:{'X-Preview':'TOKEN'}})
   if(!r.ok)throw Error(nombre+' '+r.status)
  })
 }
 function pixeles(tira,k){
  const data=b.getImageData(0,tira*rows*H,banco.width,rows*H).data,pendientes=[],picos=[],amplitud=[]
  const indice=(i,y)=>((Math.floor(i/cols)*H+y)*banco.width+(i%cols)*W)*4
  let max0=0,imax=0,medio=0
  for(let i=1;i<k;i++){
   let delta=0,s=0,extra=0
   for(let y=0;y<H;y++){
    let j=indice(i,y),l=indice(i-1,y),m=indice(0,y)
    for(let x=0;x<W;x++,j+=4,l+=4,m+=4){
     const d=(Math.abs(data[j]-data[l])+Math.abs(data[j+1]-data[l+1])+Math.abs(data[j+2]-data[l+2]))/3
     const dist=(Math.abs(data[j]-data[m])+Math.abs(data[j+1]-data[m+1])+Math.abs(data[j+2]-data[m+2]))/3
     delta+=d
     if(dist>=10)s++
     if(d>=3)extra++
    }
   }
   delta/=W*H
   pendientes.push(red(delta));picos.push(extra);amplitud.push(s)
   if(s>max0){max0=s;imax=i}
   if(i===N/2)medio=s
  }
  const q=[...pendientes].sort((a,b)=>a-b)
  const pct=x=>red(100*x/(W*H))
  const mayor=q.at(-1)||0
  const resumen={pasos:k-1,mediaRGB50:q[Math.floor(q.length/2)]||0,mediaRGBmax:mayor,cuadroMax:pendientes.indexOf(mayor)+1,
   variacion:picos.filter(p=>p>=5).length,distinto10max:pct(max0),distinto10medio:pct(medio),frame10:imax}
  return {resumen,pendientes,picos,amplitud}
 }
 function empieza(nombre,t){
  fase=nombre;t0=t;n=0
  panel.textContent={pasos:'Balcony · Caminando 2 m frente a la entrada',parada:'Balcony · Cámara quieta, sin tráfico',taxi:'Balcony · Cámara quieta, taxi detrás'}[nombre]
 }
 function antesDeCamara(t){
  if(fase==='calentar'&&t-inicio>5100&&fachadas.estadisticas().visibles.some(([id,k])=>id==='balcony93'&&k===2)&&ciudad.listo(250)){
   empieza(opciones.has('taxi')?'taxi':'pasos',t)
  }
  if(document.hidden)oculta=true
  let paso=opciones.has('taxi')||fase==='parada'||fase==='taxi'?1:fase==='calentar'?0:n/N
  // La ruta inversa evita que la escultura roja tape brevemente el paño.
  const sentido=opciones.has('limpio')?-1:1
  Object.assign(p,{x:X,z:Z+sentido*2*(1-paso),a:A,pitch:0,v:0,aim:0,seat:null})
  camera.fov=48;camera.updateProjectionMatrix()
  camera.position.set(X,1.73,p.z);camera.rotation.set(0,-A,0,'YXZ')
 }
 function antesDePintar(t){
  porCubo.clear();enCamara=-1
  const f=fase==='taxi'?n/N:0
  benchAuto(taxi,-.65,Z+7.5-15*f,0)
  taxi.obj.visible=true
 }
 async function fin(){
  paused=true
  const info=(s)=>({cuadros:s.length,completos:s.filter(x=>x.c===63).length,
    parciales:s.filter(x=>x.alguna).length,cambios:s.filter(x=>x.cambio).map(x=>[x.n,x.ms]),sinCamara:s.filter(x=>x.c<0).length})
  const camina=pixeles(0,stat.pasos.length),quieta=pixeles(1,Math.min(N+1,stat.parada.length)),mueve=pixeles(2,stat.taxi.length)
  const pasos=info(stat.pasos),parada=info(stat.parada),auto=info(stat.taxi)
  const informe={pasos,parada,taxi:auto,camina:camina.resumen,quieta:quieta.resumen,mueve:mueve.resumen,oculta}
  console.log('Balcony QA '+JSON.stringify(informe))
  console.log('Balcony series '+JSON.stringify({camina,quieta,mueve,stat}))
  const serie=mueve.resumen
  const texto='Fin Balcony · '+view.width+'×'+view.height+' · oculta='+oculta+
   '\nCubo completo antes de pintar · caminar '+pasos.completos+'/'+pasos.cuadros+' · quieto '+parada.completos+'/'+parada.cuadros+' · taxi '+auto.completos+'/'+auto.cuadros+
   '\nCambios de textura tras detenerse (ms) '+parada.cambios.map(x=>x[1]).join(',')+' · ΔRGB mediana/máx. caminando '+camina.resumen.mediaRGB50+'/'+camina.resumen.mediaRGBmax+
   '\nTaxi · cambios visibles '+serie.variacion+'/'+serie.pasos+' · área ≥10 RGB vs. inicio '+serie.distinto10max+'% máx., '+serie.distinto10medio+'% en centro'
  panel.textContent='Balcony · Guardando…'
  try{await Promise.all(fotos.map(([k,c])=>enviar(k,c)));panel.textContent=texto}
  catch(e){panel.textContent=texto+'\nFalló la captura '+e}
 }
 function despues(t){
  const tex=textura()
  const reg={n,ms:Math.round(t-t0),c:enCamara,alguna:porCubo.size>0,cambio:ultimoMapa!==tex}
  ultimoMapa=tex;stat[fase].push(reg)
  if(fase==='calentar'){
    if(t-inicio>14500){panel.textContent='No cargó Balcony LOD 2';paused=true}
    return
  }
  if(fase==='pasos'){
   anotar(0,n)
   if(n===0)foto('inicio');if(n===N/2)foto('medio');if(n===N)foto('fin')
   if(++n>N)empieza('parada',t)
  }else if(fase==='parada'){
   if(n<=N)anotar(1,n)
   ++n
   if(t-t0>2400||n>N)empieza('taxi',t)
  }else if(fase==='taxi'){
   anotar(2,n)
   if(n===0)foto('taxi0');if(n===N/2)foto('taxi1');if(n===N)foto('taxi2')
   if(++n>N)fin().catch(e=>{console.error(e);panel.textContent='Falló Balcony '+e})
  }
 }
 return {antesDeCamara,antesDePintar,despues}
})()
"""
def adaptar(src,token):
    def rep(a,b):
        nonlocal src
        assert src.count(a)==1, a
        src=src.replace(a,b)
    rep('let then=',script.replace('TOKEN',token)+'\nlet then=')
    rep('  cam(dt)','  pruebaBalcony.antesDeCamara(now)')
    rep('  draw()','  pruebaBalcony.antesDePintar(now);draw();pruebaBalcony.despues(now)')
    rep('vida(p,dt,now,entorno)','vida(p,0,0,entorno)')
    rep('transito(p,dt,','transito(p,0,')
    rep('moveTraffic(dt/it,p,i===it-1)','moveTraffic(0,p,i===it-1)')
    rep('if(++frames>72)','if(false)')
    return src

def main():
    dist=Path(sys.argv[1]).resolve()
    port=int(sys.argv[2])
    out=Path(sys.argv[3]).resolve()
    out.mkdir(parents=True,exist_ok=False)
    host='127.0.0.1:'+str(port)
    token=secrets.token_urlsafe(20)
    adaptar((dist/'juego.js').read_text(),token)
    class Servidor(SimpleHTTPRequestHandler):
        def __init__(self,*a,**kw):super().__init__(*a,directory=str(dist),**kw)
        def end_headers(self):
            self.send_header('Cache-Control','no-store')
            super().end_headers()
        def do_GET(self):
            if self.headers.get('Host')!=host:self.send_error(403);return
            if urlsplit(self.path).path!='/juego.js':return super().do_GET()
            data=adaptar((dist/'juego.js').read_text(),token).encode()
            self.send_response(200);self.send_header('Content-Type','text/javascript');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
        def do_POST(self):
            if self.headers.get('Host')!=host or self.headers.get('Origin')!='http://'+host or self.headers.get('X-Preview')!=token or not re.fullmatch(r'/frames/(inicio|medio|fin|taxi[012])\.jpg',self.path):
                self.send_error(403);return
            size=int(self.headers.get('Content-Length',0))
            if not 0<size<1800000:self.send_error(413);return
            data=self.rfile.read(size)
            if data[:3]!=b'\xff\xd8\xff' or data[-2:]!=b'\xff\xd9':self.send_error(400);return
            path=out/Path(self.path).name
            temp=path.with_suffix('.tmp')
            temp.write_bytes(data);temp.replace(path)
            self.send_response(201);self.end_headers()
        def log_message(self,*args):pass
    print('http://'+host+'/',flush=True)
    ThreadingHTTPServer(('127.0.0.1',port),Servidor).serve_forever()

if __name__=='__main__':
    main()
