"""Arbolado Urbano del Jardín Botánico (CC BY 4.0) en el recuadro de Niza -> source/niza/arboles_jbb.tsv: x, z, altura, especie; de 3 m o más.
Sólo hace falta para volver a bajarlo. Uso: python3 source/niza/censo.py"""
import json,os,subprocess,sys,urllib.parse,datetime
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(A,'..'))
from arbolado import URL,ll,xy
def pedir(**p):
    q=json.dumps({'rings':[[ll(x,z) for x,z in [(-4290,-2870),(-4290,-1415),(-2780,-1415),(-2780,-2870),(-4290,-2870)]]],'spatialReference':{'wkid':4326}},separators=(',',':'))
    d=json.loads(subprocess.check_output(['curl','-sfL','--compressed','--max-time','65',URL,'--data-urlencode','geometry='+q,'-d',urllib.parse.urlencode(dict(geometryType='esriGeometryPolygon',inSR=4326,spatialRel='esriSpatialRelIntersects',f='json',**p))]))
    if 'error' in d:raise SystemExit(d['error'])
    return d
n=pedir(where='Altura_Total>=3',returnCountOnly='true')['count'];d=pedir(where='Altura_Total>=3',returnGeometry='true',outSR=4326,geometryPrecision=7,outFields='Nombre_Esp,Altura_Total')['features']
o=sorted({(*[round(v,1) for v in xy(f['geometry']['x'],f['geometry']['y'])],round(f['attributes']['Altura_Total'],1),(f['attributes']['Nombre_Esp'] or '').strip()) for f in d if f.get('geometry')})
open(A+'/arboles_jbb.tsv','w').write('# Arbolado Urbano, Jardín Botánico de Bogotá (CC BY 4.0), consulta del 24-dic-2026. x, z, altura m, especie. Sólo de 3 m o más.\n'+''.join(f'{x}\t{z}\t{h}\t{e}\n' for x,z,h,e in o))
print(n,'registros',len(d),'recibidos',len(o),'guardados')
