"""Graba los avisos de la terminal y les da sonido de parlante en un hall.
   ELEVENLABS_API_KEY=… python3 source/eldorado/grabar_avisos.py carpeta_cruda [n …]
Lee avisos.json y escribe dist/calle/aviso01.mp3… Reutiliza lo ya grabado en la
carpeta cruda, así que cambiar el efecto no gasta créditos. Requiere numpy, scipy y ffmpeg."""
# Parlante de techo en un hall grande: banda angosta, compresión suave y cola de 2 s.
import numpy as np,subprocess,json,os,sys,urllib.request
from scipy.signal import butter,sosfilt,fftconvolve
F=44100
def leer(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(F),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def ir(seg=2.1,semilla=5):
    r=np.random.default_rng(semilla);n=int(seg*F);t=np.arange(n)/F
    cola=r.standard_normal(n)*np.exp(-t*6.9/seg*1.05)*np.clip(t/.03,0,1);cola=sosfilt(butter(2,[220,3300],'band',fs=F,output='sos'),cola)
    h=cola/np.sqrt((cola**2).sum())
    for ms,g in((19,.42),(37,.34),(61,.28),(88,.2),(123,.15)):h[int(ms*F/1000)]+=g*.5
    return h
# 'cabina' es la voz grabada de la terminal; 'mostrador', el agente de la aerolínea
# con la boca pegada al micrófono: banda más angosta, más saturado y menos eco.
def efecto(x,tipo='cabina'):
    bajo,alto,fuerza,mojado=(330,4300,1.9,.42) if tipo=='cabina' else (460,3500,3.1,.33)
    v=np.abs(x)>.012;i=np.argmax(v);j=len(x)-np.argmax(v[::-1]);x=x[max(0,i-900):j+2600]
    x=sosfilt(butter(3,[bajo,alto],'band',fs=F,output='sos'),x);x+=.35*sosfilt(butter(2,[1400,3000],'band',fs=F,output='sos'),x)
    x/=np.abs(x).max();x=np.tanh(fuerza*x)/np.tanh(fuerza)
    w=fftconvolve(x,ir());y=np.concatenate([x,np.zeros(len(w)-len(x))])*.8+w*mojado*.55
    y*=10**(-19/20)/np.sqrt((y[:len(x)]**2).mean());y=np.tanh(y*1.05)*.95
    f=int(.25*F);y[-f:]*=np.linspace(1,0,f);return y
def timbre():
    y=np.zeros(int(2.3*F))
    for i,f in enumerate((783.99,659.25,523.25)):
        t=np.arange(int(1.5*F))/F;s=(np.sin(6.2832*f*t)+.2*np.sin(6.2832*2*f*t))*np.exp(-t*3.2)*np.clip(t/.012,0,1);a=int(i*.42*F);n=min(len(s),len(y)-a);y[a:a+n]+=s[:n]*.2
    return fftconvolve(y,ir())*.12+np.concatenate([y,np.zeros(int(2.1*F)-1)])
# MP3 mono a 16 kHz y 24 kbps: el parlante no pasa de 4,3 kHz, no hay más que guardar.
def guardar(y,f):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(F),'-ac','1','-i','-','-ar','16000','-c:a','libmp3lame','-b:a','24k','-compression_level','0','-map_metadata','-1',f],input=y.astype(np.float32).tobytes(),check=True)

AQUI=os.path.dirname(os.path.abspath(__file__));SALIDA=os.path.join(AQUI,'../../dist/calle')
def grabar(d,voz,texto,f):
    agente=voz['micrófono']!='cabina'
    if os.path.exists(f):return 0
    r=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+voz['id']+'?output_format=mp3_44100_128',json.dumps({'text':texto,'model_id':d['modelo'],'voice_settings':{'stability':.5 if agente else .62,'similarity_boost':.8,'style':0,'speed':1.0 if agente else .94}}).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    with urllib.request.urlopen(r,timeout=90) as q:b=q.read();c=int(q.headers.get('character-cost') or len(texto))
    open(f,'wb').write(b);return c
if __name__=='__main__':
    d=json.load(open(AQUI+'/avisos.json'));cruda=sys.argv[1];os.makedirs(cruda,exist_ok=True);cual=[int(n) for n in sys.argv[2:]];gasto=0
    for i,a in enumerate(d['avisos'],1):
        if cual and i not in cual:continue
        voz=d['voces'][a['voz']];textos=a['textos'];y=[timbre()[:int(1.75*F)]];cola=timbre()[int(1.75*F):]
        for k,t in enumerate(textos):
            f=f"{cruda}/{i:02d}_{k}_{a['voz']}.mp3";gasto+=grabar(d,voz,t,f);v=efecto(leer(f),voz['micrófono'])
            # La cola del eco de una frase queda debajo de la siguiente.
            n=max(len(v),len(cola));z=np.zeros(n);z[:len(v)]+=v;z[:len(cola)]+=cola
            corte=max(1,len(v)-int((1.35 if k<len(textos)-1 else 0)*F));y.append(z[:corte] if k<len(textos)-1 else z);cola=z[corte:] if k<len(textos)-1 else np.zeros(1)
        y=np.concatenate(y);guardar(y,f'{SALIDA}/aviso{i:02d}.mp3');print(i,a['voz'],'%.1f s'%(len(y)/F))
    print('créditos',gasto)
