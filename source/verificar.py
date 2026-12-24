"""Local-only visual regression preview. Doesn't fetch or store third-party panoramas.
python3 source/verificar.py <new-output-directory> [port]
Open localhost URL in Chrome. The client exports only its own rendered WebGL canvas.
"""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import json,sys,secrets,gzip
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=False)
dist=Path(__file__).resolve().parents[1]/'dist'
port=int(sys.argv[2]) if len(sys.argv)>2 else 8751
host='127.0.0.1:'+str(port)
token=secrets.token_urlsafe(18)
# Coordenadas en planta, rumbo en radianes respecto de la 16. Los giros laterales cubren ambos lados.
poses={
 '01': [5.45,-140.25,-1.45,.13], '01b':[1.41,-122.2,0,.08], '01c':[1.41,-122.2,-2.824,.07],
 '02':[0,0,0,.12], '03':[-63,0,1.18,.08],
 '04':[-89,-156,.505,.05], '04b':[-89,-147,1.65,.10], '04c':[-91,-144.5,.50,.10],
 '05':[-92,-167,.69,.14], '06':[-16.1,-232.3,-1.51,.09],
 '06b':[-16.1,-231.1,-2.61,.12], '07':[51.2,-227.6,-.18,.10],
 '08':[96,-214,-2.28,.10], '08b':[96,-214,1.98,.12],
 '09':[94,-34,.36,.088], '10':[77,0,1.11,.065], '10b':[77,0,-.05,.09],
 '11':[1.21,-78.33,.425,.14], '11c':[1.41,-122.2,2.01,.13], '11d':[1.41,-122.2,.88,.1], '11b':[-.55,-151,1.08,.18],
 '12':[96,-125,.75,.09], '12b':[96,-125,-.27,.11],
 '13':[-1,-187,-.74,.15], '14':[-89,-74,.61,.11], '15':[1.21,-78.33,-1.63,.10],
 '16':[-91,-61,-.53,.13], '17':[40,-227,2.68,.13],
 '18':[-37,-227,.42,.08], '19':[-48,-1,-1.97,.10],
 '20':[42,0,2.46,.1], '21':[.8,-50,-2.79,.14], '22':[-90.6,-54.5,-.57,.1], '22b':[-90.6,-54.5,.50,.1], '22c':[-90.6,-54.5,-1.93,.1]
}
if 'ciudad' in sys.argv:
 lugares=json.loads(gzip.decompress((dist/'ciudad'/'atlas.bin').read_bytes()))[2]
 poses={f'C{i:02d}':l[2:] for i,l in enumerate(lugares)}
 poses['C14']=[120,-138.6,1.58,.1]
 poses['C15']=[-131,-229.2,-1.58,.03]
 poses['C16']=[95,91,.02,.07]
 poses['C17']=[0,-275,-.01,.05]
 poses['C18']=[-1630,-560,.7,.05]
 poses['C19']=[1950,-100,-1.6,-.08]
 poses['C20']=[2760,-1670,-1.6,-.08]
if 'centro' in sys.argv:
 poses.update({'11e':[1.21,-78.33,1.728,.11]})
if 'revision' in sys.argv:
 poses.update({'00a':[393,-139.2,1.572,.065], '00b':[390,-140,1.85,.045], '00c':[390,-140,.84,.025], '11e':[1.21,-78.33,1.728,.11]})
 poses={k:v for k,v in poses.items() if k not in ('02','03','13','14','16','17','18','19','20','21','22','22b','22c')}
if 'muestra' in sys.argv:
 poses={'A':[393,-139.2,1.613,.065],'B':poses['04b'],'C':poses['07'],'D':poses['01'],'E':poses['11'],'F':[1.41,-122.2,.88,.1]}
if 'calibrar' in sys.argv:
 import math
 for k,(lat,lon,h,p,fov) in json.loads(Path(__file__).with_name('camaras.json').read_text()).items():
  if k not in poses and 'nuevas' not in sys.argv:continue
  a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
  poses[k]=[.889*a-.4579*b,-.4579*a-.889*b,math.radians(h)-math.atan2(.4579,.889),math.radians(p),fov]
if 'vertical' in sys.argv:
 poses={k:v[:4]+[-v[4]] for k,v in poses.items() if len(v)==5}
if 'prueba' in sys.argv:
 poses.update({'A1':[1001.41,-999.5,1.49,.10],'A2':[393,-139.2,1.613,.065],'A3':[1317.9,2379.1,1.95,.125],'A4':[94.9,432.1,1.56,.08],'A5':[-112,289,1.236,.38],'A6':[-272,-552,.302,.55],'A7':[922,-2462,.961,.56],'A8':[1133,1129,2.065,.56],'A9':[2760,-1670,-1.6,-.08],'B1':[1051.82,-986.42,1.465,.13],'B2':[420,-1000,1.57,.113],'B3':[-1350,-1030,1.57,.1],'B4':[1760,210,-1.75,-.12]})
 if 'solo' in sys.argv:poses={k:v for k,v in poses.items() if k[0] in 'AB'}
if 'entrega' in sys.argv:
 poses={k:v for k,v in poses.items() if k in ['00a','00b','00c','01','06b','08','08b','10b','11','11e','12','12b','A1','A3','A5','A7','A9','B1','B2','B4']}
 poses['00d']=[1582,2400.7,1.765,.10]
 poses['00e']=[420,-989,1.57,.094]
 poses['00f']=[1001.41,-999.5,1.49,.10]
 poses['00g']=[1759,211.1,-1.75,-.12]
 poses['00h']=[94.9,432.1,1.56,.08]
 poses['00i']=[-112,289,1.236,.38]
if 'cerros' in sys.argv:
 poses={'A':[1001.41,-999.5,1.49,.1],'B':[1759,211.1,-1.75,-.12],'C':[420,-989,1.57,.094],'D':[2760,-1670,-1.6,-.08],'E':[393,-139.2,1.613,.065],'F':[922,-2462,.961,.56],'G':[1582,2400.7,1.765,.10],'H':[-112,289,1.236,.38],'I':[-1350,-1030,1.57,.1]}
if 'estandar' in sys.argv:
 poses={k:v[:4] for k,v in poses.items()}
for arg in sys.argv[3:]:
 if arg.startswith('vistas='):poses={k:v for k,v in poses.items() if k in arg[7:].split(',')}
# The preview's camera sweep is not compiled into the regular deployment.
script="""
const banco=Object.entries(POSES).sort((a,b)=>a[0].localeCompare(b[0])),panel=document.createElement('div')
panel.style='position:fixed;left:14px;top:14px;background:#142822;color:white;padding:12px 16px;border-radius:12px;z-index:42'
document.body.append(panel)
let marca=0,nv=0,idx=0,salvando=false
function preparar(now){
 const [clave,[x,z,a,pitch,fov]]=banco[idx]
 if(salvando)return
 if(!marca){marca=now;nv=0;panel.textContent='Comparación '+clave+' · '+(idx+1)+' de '+banco.length}
 Object.assign(p,{x,z,a,pitch,v:0,aim:0,seat:null})
 camera.fov=fov<0?-fov:fov?360/Math.PI*Math.atan(Math.tan(fov*Math.PI/360)/camera.aspect):71
 camera.updateProjectionMatrix()
 camera.position.set(x,2.65,z);camera.rotation.set(pitch,-a,0,'YXZ')
}
function capturar(now){
 if(salvando||++nv<5||now-marca<1950||(!ciudad.listo(340)&&now-marca<6500))return
 const [clave]=banco[idx]
 if(idx===0&&now-marca<5200&&!fachadas.estadisticas().visibles.some(v=>v[1]===2))return
 salvando=true
 const c=document.createElement('canvas')
 c.width=1232;c.height=Math.round(c.width*view.height/view.width)
 c.getContext('2d').drawImage(view,0,0,c.width,c.height)
 c.toBlob(async foto=>{
  try{
   const r=await fetch('/frames/'+clave+'.jpg',{method:'POST',body:foto,headers:{'X-Preview':'TOKEN'}})
   if(!r.ok)throw Error(r.status)
   if(++idx===banco.length){panel.textContent='Recorrido completo · '+idx+' vistas';paused=true;return}
   marca=0;salvando=false
  }catch(e){panel.textContent='No se pudo crear la captura '+clave+' · '+e}
 },'image/jpeg',.91)
}
""".replace('POSES',json.dumps(poses)).replace('TOKEN',token)
if 'entrega' in sys.argv:
 script=script.replace('camera.position.set(x,2.65,z);camera.rotation.set(pitch,-a', 'camera.position.set(x,calleCercana(x,z)[0]<0?1.83:1.955,z);camera.rotation.set(pitch+.55*Math.atan(pendiente(x,z,a,6)),-a')
if 'luz' in sys.argv:
 script=script.replace('++nv<5||now-marca<1950','++nv<13||now-marca<3850||mats.sonda.value===mats.env&&now-marca<9500')
if 'tarde' in sys.argv:
 script="import {lighting as luzPrueba} from './render.js'\nluzPrueba(true)\n"+script
class Servidor(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(dist),**kw)
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def do_GET(self):
  if self.headers.get('Host')!=host:self.send_error(403);return
  if self.path!='/juego.js':return super().do_GET()
  s=(dist/'juego.js').read_text().replace('let then=',script+'\nlet then=').replace('  cam(dt)','  preparar(now)').replace('  draw()','  draw();capturar(now)')
  data=s.encode()
  self.send_response(200);self.send_header('Content-Type','text/javascript');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
 def do_POST(self):
  if self.headers.get('Origin')!='http://'+host or self.headers.get('X-Preview')!=token or self.path not in ['/frames/'+k+'.jpg' for k in poses]:
   self.send_error(403);return
  size=int(self.headers.get('Content-Length',0))
  if not 0<size<1500000:self.send_error(413);return
  data=self.rfile.read(size)
  if data[:3]!=b'\xff\xd8\xff' or data[-2:]!=b'\xff\xd9':self.send_error(400);return
  path=out/Path(self.path).name
  temp=path.with_suffix('.tmp')
  temp.write_bytes(data);temp.replace(path)
  self.send_response(201);self.end_headers()
print('http://'+host+'/',flush=True)
ThreadingHTTPServer(('127.0.0.1',port),Servidor).serve_forever()
