"""Ejes de la obra de Puente Aranda y línea de 57,5 kV de la franja del Ferrocarril del Sur, y lotes de carga del occidente, desde OpenStreetMap (ODbL).
  uv run -q --with osmium python -I source/calle13/osm.py <bogota.osm.pbf>"""
import json,sys
from pathlib import Path
import osmium
ANILLO=(1586509590,1586509591,1586509592,1586509594,1586509595,1586509593)
PUENTES={'sur':1292190894,'norte':1292190897}
RAMPAS=(1292190901,1292190902,1292190903,1292190904,1292190905,1292190908)
CERCO=1322586764;LINEAS=(1459561662,1291859889,1430043744,1291859892)
# Lotes de carga y qué parte de sus filas lleva remolques.
PATIOS={1021163356:0.4,1527352614:0.35,69338991:0.5,235323955:0.5,217698687:0.4,362859021:0.5,363464869:0.3,237382456:0.4,675715688:0.45,900833532:0.45,221640094:0.45,900833534:0.5,532087162:0.55,900833536:0.55,900833537:0.55}
quiero={*PATIOS,*ANILLO,*PUENTES.values(),*RAMPAS,CERCO,*LINEAS};V={};N={};P={}
def xy(lon,lat):
    a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
    return [round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)]
CERCAS=[]
class H(osmium.SimpleHandler):
    def node(self,n):
        if 'power' in n.tags:P[n.id]=n.tags['power']
    def way(self,w):
        if w.tags.get('barrier') in('wall','fence','yes'):
            try:CERCAS.append([w.tags['barrier'],[xy(n.lon,n.lat) for n in w.nodes]])
            except osmium.InvalidLocationError:pass
        if w.id in quiero:V[w.id]=[xy(n.lon,n.lat) for n in w.nodes];N[w.id]=[n.ref for n in w.nodes]
H().apply_file(sys.argv[1],locations=True)
assert quiero==V.keys(),quiero-V.keys()
r={'_':'© colaboradores de OpenStreetMap, ODbL. En metros del juego.','puentes':{k:V[i] for k,i in PUENTES.items()},
   'anillo':[p for i in ANILLO for p in V[i][:-1]],'rampas':{str(i):V[i] for i in RAMPAS},'cerco':V[CERCO],
   # Hasta donde la franja deja la Transversal 53: de ahí la línea se va a otro barrio.
   'lineas':[[[*q,P.get(n,'pole')] for q,n in zip(V[i],N[i]) if -3560<q[0]<-1160 and q[1]<9950] for i in LINEAS],
   'patios':{str(i):[f,V[i]] for i,f in PATIOS.items()}}
# Tapias y cercas mapeadas junto a los patios: con algún punto a menos de 15 m de su lindero.
def junto(p):
    for _,q in r['patios'].values():
        for (a,b),(c,e) in zip(q,q[1:]):
            u,v=c-a,e-b;t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v or 1)))
            if (p[0]-a-t*u)**2+(p[1]-b-t*v)**2<225:return True
    return False
r['cercas']=[c for c in CERCAS if -12900<c[1][0][0]<-4300 and 3700<c[1][0][1]<7700 and any(map(junto,c[1]))]
(Path(__file__).parent/'osm.json').write_text(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n');print(len(r['anillo']),'puntos de glorieta;',len(r['cercas']),'cercas junto a los patios')
