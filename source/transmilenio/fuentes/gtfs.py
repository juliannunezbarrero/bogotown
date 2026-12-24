"""Resume el GTFS oficial: por estación troncal, rutas y viajes por hora de un día hábil."""
import csv,io,json,zipfile,sys
from collections import defaultdict,Counter
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))))
from inventario import xy
z=zipfile.ZipFile('gtfs/g.zip'); R=lambda n:csv.DictReader(io.TextIOWrapper(z.open(n),'utf-8-sig'))
stops={s['stop_id']:s for s in R('stops.txt')}
rutas={r['route_id']:r for r in R('routes.txt') if r['agency_id'] in('1','6')}
cal=list(R('calendar.txt')); print(cal)
hab={c['service_id'] for c in cal if c['tuesday']=='1'}
viajes={t['trip_id']:t for t in R('trips.txt') if t['route_id'] in rutas}
print(len(rutas),len(viajes),Counter(t['service_id'] for t in viajes.values()))
f=io.TextIOWrapper(z.open('stop_times.txt'),'utf-8-sig'); h=next(f).strip().split(','); it,ist,ia,isq=[h.index(k) for k in('trip_id','stop_id','arrival_time','stop_sequence')]
cu=defaultdict(Counter); hora=defaultdict(Counter); sec={}
for l in f:
    c=l.rstrip('\r\n').split(',')
    t=viajes.get(c[it])
    if t is None: continue
    k=stops[c[ist]]['parent_station'] or c[ist]
    n=rutas[t['route_id']]['route_short_name']
    if t['service_id'] in hab: cu[k][n]+=1; hora[k][int(c[ia].split(':')[0])]+=1
    sec.setdefault((n,t['shape_id']),{}) [int(c[isq])]=c[ist]
out={}
for k in cu:
    s=stops[k]; out[k]=dict(nombre=s['stop_name'],xz=[round(v,2) for v in xy(float(s['stop_lon']),float(s['stop_lat']))],rutas=dict(cu[k]),hora=dict(hora[k]))
json.dump(dict(estaciones=out,secuencias=[[a,b,[v[i] for i in sorted(v)]] for (a,b),v in sec.items()],rutas={r['route_short_name']:[r['route_long_name'],r['route_color'],r['agency_id']] for r in rutas.values()}),open('gtfs/resumen.json','w'),ensure_ascii=False)
print(len(out));
