"""Consigue el material crudo del ambiente de la terminal y arma los bancos de dist/calle.
   ELEVENLABS_API_KEY=… python3 source/eldorado/grabar_ambiente.py grabar carpeta_cruda [nombre …]
   python3 source/eldorado/grabar_ambiente.py mezclar carpeta_cruda carpeta_de_avisos_crudos
Lee ambiente.json. Lo que ya está en la carpeta cruda no se vuelve a pagar, y el
gasto acumulado queda en gasto.json con un tope. Requiere numpy, scipy y ffmpeg."""
import json,os,sys,urllib.request,urllib.error
AQUI=os.path.dirname(os.path.abspath(__file__))
def pedir(ruta,cuerpo):
    r=urllib.request.Request('https://api.elevenlabs.io/v1/'+ruta,json.dumps(cuerpo).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r,timeout=120) as q:return q.read(),q.headers.get('character-cost')
    except urllib.error.HTTPError as e:sys.exit(f'{ruta}: {e.code} {e.read()[:300]}')
def grabar(cruda,cuales):
    d=json.load(open(AQUI+'/ambiente.json'));voces=json.load(open(AQUI+'/avisos.json'))['voces']
    libro=cruda+'/gasto.json';gasto=json.load(open(libro)) if os.path.exists(libro) else {}
    # Cada pedido: nombre, costo previsto y cómo hacerlo.
    decir=lambda v,t:lambda:pedir('text-to-speech/'+voces[v]['id']+'?output_format=mp3_44100_128',{'text':t,'model_id':d['voz'],'voice_settings':{'stability':.35,'similarity_boost':.75}})
    tareas=[(f'charla_{v}{i}',len(t),decir(v,t)) for v,l in d['charlas'].items() for i,t in enumerate(l)]+[(n,len(t),decir(v,t)) for n,(v,t) in d['cortas'].items()]
    for n,previsto,hacer in tareas:
        f=f'{cruda}/{n}.mp3'
        if os.path.exists(f) or cuales and n not in cuales:continue
        if sum(gasto.values())+previsto>d['tope']:sys.exit('Tope de créditos')
        datos,costo=hacer();open(f,'wb').write(datos);gasto[n]=gasto.get(n,0)+int(costo or previsto)
        json.dump(gasto,open(libro,'w'),indent=1);print(n,'costo',costo,'previsto',previsto,'acumulado',sum(gasto.values()),flush=True)
if __name__=='__main__':
    if sys.argv[1]=='grabar':grabar(sys.argv[2],sys.argv[3:])
    else:
        from mezclar_ambiente import mezclar
        mezclar(sys.argv[2],sys.argv[3])
