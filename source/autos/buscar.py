# Busca mallas descargables en Sketchfab y marca cuáles están en Objaverse 1.0,
# de donde se pueden bajar sin cuenta (ver bajar.py).
# Uso: python3 source/autos/buscar.py "renault sandero" [paginas=4]
# Imprime: en Objaverse (SI/no) | licencia | caras | me gusta | fecha | uid | nombre | miniatura
import gzip,json,os,sys,time,urllib.request,urllib.parse,urllib.error
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
indice=os.path.join(mallas,'objaverse','object-paths.json.gz')
if not os.path.exists(indice):
 os.makedirs(os.path.dirname(indice),exist_ok=True)
 urllib.request.urlretrieve('https://huggingface.co/datasets/allenai/objaverse/resolve/main/object-paths.json.gz',indice)
rutas=json.load(gzip.open(indice))
def leer(url):
 for intento in range(6):
  try:return json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'model-survey/1.0'}),timeout=40))
  except urllib.error.HTTPError as e:
   if e.code!=429:raise
   time.sleep(8*(intento+1))
 raise SystemExit('Sketchfab sigue limitando las consultas; esperar unos minutos')
q=sys.argv[1];paginas=int(sys.argv[2]) if len(sys.argv)>2 else 4
url='https://api.sketchfab.com/v3/search?'+urllib.parse.urlencode({'type':'models','q':q,'downloadable':'true','count':24})
vistos=0
for _ in range(paginas):
 r=leer(url)
 for m in r.get('results',[]):
  vistos+=1;mini=sorted(m['thumbnails']['images'],key=lambda i:abs(i['width']-720))[0]['url']
  print('SI ' if m['uid'] in rutas else 'no ','|',(m.get('license') or {}).get('label','?')[:34],'|',m.get('faceCount'),'|',m.get('likeCount'),'|',(m.get('publishedAt') or '')[:10],'|',m['uid'],'|',m['name'][:60],'|',mini)
 url=r.get('next')
 if not url:break
 time.sleep(.6)
print(vistos,'resultados. Solo los marcados SI se pueden bajar con bajar.py.')
