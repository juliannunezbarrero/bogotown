"""Graba los avisos a bordo de TransMilenio con sonido de parlante de bus.
   ELEVENLABS_API_KEY=… python3 source/transmilenio/grabar_avisos.py carpeta_cruda [--prueba]
Lee estaciones y rutas de dist/recorridosTM.js. Escribe dist/calle/tm/*.mp3 y
dist/avisosTM.js con el segundo donde empieza cada nombre: el mismo nombre sirve
para «Próxima parada» y «Siguiente parada». Reutiliza lo ya grabado en la
carpeta cruda. Requiere node, numpy, scipy y ffmpeg."""
import numpy as np,subprocess,json,os,sys,re,base64,shutil,urllib.request,hashlib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from scipy.signal import butter,sosfilt,fftconvolve
F=44100;RAIZ=Path(__file__).resolve().parents[2];SALIDA=RAIZ/'dist/calle/tm'
VOZ=dict(nombre='Dipemo',id='j7XQZUnVCfhpa94EsaJS',modelo='eleven_v4')
# Cómo se lee lo que en el tablero va abreviado. Los números van en letras.
DICHO={2001:'Calle ciento ochenta y siete',2102:'Calle ciento sesenta y uno',2104:'Calle ciento cuarenta y seis',2105:'Calle ciento cuarenta y dos',2202:'Calle ciento veintisiete',2205:'Calle ciento seis',2300:'Calle cien',2303:'Calle ochenta y cinco',9122:'Calle setenta y dos',9119:'Calle cincuenta y siete',9118:'Calle cincuenta y tres',9116:'Avenida treinta y nueve',9114:'Calle veintiséis',9113:'Calle veintidós',9100:'Calle cuarenta sur',5005:'Transversal ochenta y seis',5102:'Avenida Américas',12001:'Carrera cuarenta y tres',12002:'Cé dé ese, Carrera treinta y dos',12004:'San Façón, Carrera veintidós',14003:'Avenida Jiménez',3011:'Suba, Calle cien',3009:'Avenida Suba',3003:'Veintiún Ángeles',3002:'Suba, Transversal noventa y uno',7002:'Centro Comercial Paseo Villa del Río',7007:'Calle treinta y ocho A sur',7008:'NQS, Calle treinta sur',7009:'Sena',7109:'CAD',7108:'Avenida El Dorado',7106:'El Campín',7105:'Tigo',7104:'Siete de Agosto',7102:'NQS, Calle setenta y cinco',4002:'Carrera noventa',4003:'Avenida Cali',4104:'Avenida sesenta y ocho',4105:'Carrera cincuenta y tres',4106:'Carrera cuarenta y siete',4000:'Portal Ochenta',10000:'Portal Veinte de Julio',10002:'Avenida Primero de Mayo',10010:'San Bernardo',6111:'Universidades, City U',6104:'Gobernación',6103:'CAN',6100:'Avenida Rojas',6002:'Normandía',6000:'Portal El Dorado',11009:'Avenida Esperanza',11007:'Calle trece',11006:'Colegio Nicolás Esguerra',3010:'Puente Largo',10001:'Country Sur',14001:'Estación de la Sabana'}
# Otra toma para lo que salió poco claro.
SEMILLA={'Próxima parada: Suba.':11}
UNI='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
DEC={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'}
def numero(n):return UNI[n] if n<30 else DEC[n//10]+(' y '+UNI[n%10] if n%10 else '')
def ruta(r):
    m=re.match(r'([A-Z]?)(\d+)$',r);return (m[1]+', ' if m[1] else '')+numero(int(m[2]))
GENERALES=['Por favor, permita la salida de los pasajeros antes de ingresar.','Ceda las sillas azules a las personas mayores, mujeres embarazadas, personas con niños en brazos y personas con discapacidad.','Por su seguridad, sujétese de las barras durante todo el recorrido.','Por favor, no obstruya el cierre de las puertas.','Por favor, cuide sus objetos personales.','Última parada. Por favor, descienda del vehículo. Gracias por viajar en TransMilenio.']
def leer(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar',str(F),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def parlante(x):
    """Parlante pequeño de techo dentro de un salón metálico y angosto."""
    x=sosfilt(butter(3,[380,4800],'band',fs=F,output='sos'),x);x/=np.abs(x).max();x=np.tanh(2.2*x)/np.tanh(2.2)
    r=np.random.default_rng(3);n=int(.32*F);t=np.arange(n)/F;h=r.standard_normal(n)*np.exp(-t*24)
    h=sosfilt(butter(2,[300,4000],'band',fs=F,output='sos'),h);h/=np.sqrt((h**2).sum())
    w=fftconvolve(x,h);y=np.concatenate([x,np.zeros(len(w)-len(x))])*.85+w*.2
    v=y[np.abs(y)>.02];return np.clip(y*10**(-17/20)/np.sqrt((v**2).mean()),-.97,.97)
def guardar(y,f):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(F),'-ac','1','-i','-','-ar','16000','-b:a','24k','-map_metadata','-1',str(f)],input=y.astype(np.float32).tobytes(),check=True)
def grabar(texto,cruda):
    f=cruda/(hashlib.sha1((VOZ['id']+texto+str(SEMILLA.get(texto,''))).encode()).hexdigest()[:12]+'.json')
    if f.exists():return json.loads(f.read_text()),0
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOZ['id']}/with-timestamps?output_format=mp3_44100_128",json.dumps({'text':texto,'model_id':VOZ['modelo'],'voice_settings':{'stability':.7,'similarity_boost':.8,'style':0,'speed':.95},**({'seed':SEMILLA[texto]} if texto in SEMILLA else {})}).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    for intento in range(4):
        try:
            with urllib.request.urlopen(r,timeout=90) as q:d=json.load(q);c=int(q.headers.get('character-cost') or len(texto))
            break
        except Exception as e:
            if intento==3 or getattr(e,'code',0) in(400,401,402,403):raise RuntimeError(f'{e} {e.read()[:200] if hasattr(e,"read") else ""}')
            __import__('time').sleep(3*(intento+1))
    d['texto']=texto;f.write_text(json.dumps(d));return d,c
def hacer(t):
    nombre,texto,marca=t
    d,c=grabar(texto,CRUDA);f=CRUDA/(nombre+'.mp3');f.write_bytes(base64.b64decode(d['audio_base64']));x=leer(f)
    v=np.abs(x)>.012;i=max(0,np.argmax(v)-900);j=len(x)-np.argmax(v[::-1])+1800;corte=None
    if marca:
        # El corte va en lo más callado de la pausa que sigue a los dos puntos.
        a=d['alignment'];k=texto.index(marca);t0=a['character_start_times_seconds'][k]
        lo,hi=int(max(0,t0-.34)*F),int((t0+.03)*F);w=int(.02*F);e=np.convolve(x**2,np.ones(w)/w,'same')[lo:hi];corte=(lo+int(np.argmin(e))-i)/F
    y=parlante(x[i:j])
    if nombre=='siguiente':n=int(corte*F);y=y[:n];y[-900:]*=np.linspace(1,0,900)
    guardar(y,SALIDA/(nombre+'.mp3'));return nombre,corte,len(y)/F,c
if __name__=='__main__':
    CRUDA=Path(sys.argv[1]);CRUDA.mkdir(parents=True,exist_ok=True);SALIDA.mkdir(parents=True,exist_ok=True)
    js="import {recorridosTM as R} from './dist/recorridosTM.js';const n={};for(const r of R)for(const p of r.paradas)n[p.id]=p.nombre;console.log(JSON.stringify({n,r:R.map(r=>[r.ruta,r.destino])}))"
    D=json.loads(subprocess.run([os.environ.get('NODE') or shutil.which('node'),'--input-type=module','-e',js],cwd=RAIZ,capture_output=True,check=True,text=True).stdout)
    T=[]
    for i,n in D['n'].items():
        s=DICHO.get(int(i),n)
        if re.search(r'\d',s):sys.exit(f'Falta decir en letras: {i} {n}')
        T.append((f'e{i}',f'Próxima parada: {s}.',s))
    clave=lambda r,d:re.sub(r'[^a-z0-9]+','-',(r+'-'+d).lower().translate(str.maketrans('áéíóúñ','aeioun'))).strip('-')
    destino={'C.C. Santafé - Terreros':'Terreros','Universidades CityU':'Universidades','Portal 80':'Portal Ochenta','Portal 20 de Julio':'Portal Veinte de Julio','Portal Eldorado':'Portal El Dorado','Calle 72':'Calle setenta y dos','Col. Nicolás Esguerra':'Colegio Nicolás Esguerra','Terminal':'la Terminal'}
    for r,d in D['r']:
        T.append(('r-'+clave(r,d),f'Ruta {ruta(r)}. Con destino a {destino.get(d,d)}.',None))
    T.append(('siguiente','Siguiente parada: Calle cien.','Calle cien'))
    T+=[(f'g{i}',s,None) for i,s in enumerate(GENERALES)]
    T=list(dict((t[0],t) for t in T).values())
    if '--prueba' in sys.argv:T=[t for t in T if t[0] in('siguiente','e9110','e12002','e7105','g1') or t[0].startswith('r-c17')]
    print(len(T),'avisos,',sum(len(t[1]) for t in T),'caracteres')
    with ThreadPoolExecutor(4) as p:R=list(p.map(hacer,T))
    print('créditos',sum(r[3] for r in R),'· segundos',round(sum(r[2] for r in R)),'· KB',sum(f.stat().st_size for f in SALIDA.glob('*.mp3'))//1024)
    for r in R[:8]:print(r)
    if '--prueba' not in sys.argv:
        cortes={int(r[0][1:]):round(r[1],2) for r in R if r[0][0]=='e'}
        (RAIZ/'dist/avisosTM.js').write_text('// Generado por source/transmilenio/grabar_avisos.py. No editar a mano.\n// Segundo donde empieza el nombre dentro de calle/tm/e<id>.mp3.\nexport const cortesTM='+json.dumps(cortes,separators=(',',':')).replace('"','')+f'\nexport const GENERALES={len(GENERALES)-1}\n'+"export const claveRuta=(ruta,destino)=>`r-${(ruta+'-'+destino).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`\n")
