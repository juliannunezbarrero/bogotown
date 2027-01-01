"""Graba «Próxima parada» de las estaciones del Metro sin nombre en TransMilenio.
   ELEVENLABS_API_KEY=… python3 source/metro/grabar_avisos_metro.py carpeta_cruda
Usa la misma voz, modelo, ajustes y tratamiento de parlante que
source/transmilenio/grabar_avisos.py (se importa; ese módulo no hace nada al
importarlo) y comparte su carpeta cruda, así que repetir no gasta créditos.
Escribe dist/calle/metro/m<i>.mp3 (mono, 16 kHz, 24 kbps) y dist/avisosMetro.js
con los índices de estación que tienen archivo. Requiere numpy, scipy y ffmpeg."""
import sys,os,json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'transmilenio'))
import grabar_avisos as tm
RAIZ=tm.RAIZ;SALIDA=RAIZ/'dist/calle/metro'
# Índice de estación → cómo se dice (los números van en letras).
DICHO={0:'Gibraltar',2:'Ciudad Kennedy',3:'Timiza',4:'Hospital de Kennedy',10:'Hospital',12:'Central',13:'Calle cuarenta y cinco',14:'Calle sesenta y tres'}
def hacer(t):
    i,dicho=t;texto=f'Próxima parada: {dicho}.'
    d,c=tm.grabar(texto,tm.CRUDA);f=tm.CRUDA/f'metro{i}.mp3'
    import base64;f.write_bytes(base64.b64decode(d['audio_base64']));x=tm.leer(f)
    v=abs(x)>.012;a=max(0,int(v.argmax())-900);b=len(x)-int(v[::-1].argmax())+1800
    tm.guardar(tm.parlante(x[a:b]),SALIDA/f'm{i}.mp3');return i,c
if __name__=='__main__':
    if len(sys.argv)<2:sys.exit(__doc__)
    tm.CRUDA=Path(sys.argv[1]);tm.CRUDA.mkdir(parents=True,exist_ok=True);SALIDA.mkdir(parents=True,exist_ok=True)
    with ThreadPoolExecutor(4) as p:R=list(p.map(hacer,DICHO.items()))
    print(len(R),'avisos · créditos',sum(r[1] for r in R))
    grabadas=sorted(i for i in range(16) if (SALIDA/f'm{i}.mp3').exists())
    (RAIZ/'dist/avisosMetro.js').write_text('// Generado por source/metro/grabar_avisos_metro.py. No editar a mano.\nexport const grabadasMetro='+json.dumps(grabadas,separators=(',',':'))+'\n')
