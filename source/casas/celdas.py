import json,glob,os,gzip
_d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','dist','ciudad')
def abrir(c):
    """Celda del mapa, en cualquiera de sus tres carpetas; None si no existe."""
    for k in('urbana','','norte'):
        f=os.path.join(_d,k,c+'.bin')
        if os.path.exists(f):return json.loads(gzip.decompress(open(f,'rb').read()))
def celdas():
    """receta -> celdas: celdas.json más lo que declare cada familia en familias/<nombre>_celdas.json."""
    a=os.path.dirname(os.path.abspath(__file__));o=json.load(open(a+'/celdas.json'));v={c for l in o.values() for c in l}
    for f in sorted(glob.glob(a+'/familias/*_celdas.json')):
        for k,l in json.load(open(f)).items():
            assert not v&set(l),('Celdas en dos recetas',f,sorted(v&set(l))[:5]);v|=set(l);o.setdefault(k,[]).extend(l)
    return o
