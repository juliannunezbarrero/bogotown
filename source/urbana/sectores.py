"""Compilar cada manzana con calles OSM y volúmenes abiertos de Catastro."""
from base import *
import pickle,random,multiprocessing as mp
dest=dist/'ciudad'/'urbana'
nuevos=nuevas()
dest.mkdir(exist_ok=True)
pot=urbanas()
ids={k:j for j,k in enumerate(sorted(pot)+sorted(nuevos-pot))}
def datos(dir,k):
    p=cache/dir/(nombre(*k)+'.pkl')
    return pickle.loads(p.read_bytes()) if p.exists() else []
def partes(g,tipo):
    if g.is_empty:return
    if g.geom_type==tipo:yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms:yield from partes(p,tipo)
def compactar_linea(g):
    r=[]
    for x,z in g.coords:
        q=[round(x*10),round(z*10)]
        if not r or q!=r[-1]:r.append(q)
    return r
def poligono(p):
    return compactar_linea(sh.orient_polygons(p).exterior)[:-1]
# La tabla es la misma de completar_zonas.mjs: una etiqueta nueva se decide allí una sola vez.
tabla=json.loads(Path(__file__).with_name('coberturas.json').read_text())
def cumple(t,si):return any(t.get(k) in v for k,v in si.items())
def regla(t):
    r=next((r for r in tabla['reglas'] if cumple(t,r['si'])),None)
    if t.get('@id') in tabla['areas']:
        tipo=tabla['areas'][t['@id']][0]
        return {'tipo':tipo,'arboles':bool(r) and r['tipo']<3 and r.get('arboles',True)} if tipo else None
    return r
def sin_huecos(p):
    """Las zonas no admiten agujeros: partir por el centro del mayor hasta que no quede ninguno."""
    huecos=[h for h in map(sh.Polygon,p.interiors) if h.area>=25]
    if not huecos:
        yield sh.Polygon(p.exterior);return
    c=max(huecos,key=lambda h:h.area).centroid;a,b,d,e=p.bounds
    lados=[sh.box(a,b,c.x,e),sh.box(c.x,b,d,e)] if d-a>e-b else [sh.box(a,b,d,c.y),sh.box(a,c.y,d,e)]
    for lado in lados:
        for q in partes(p.intersection(lado),'Polygon'):yield from sin_huecos(q)
def sector(k):
    i,j=k;lim=caja(i,j);halo=caja(i,j,16)
    vias=[];zonas=[];bordes=[];nodos=[];arboles=[];edificios=[]
    franjas=[];puntos=[];ejes=[];anclas=[]
    rng=random.Random(7142+ids[k]);limite=lim.bounds;aguas=[]
    for t,r,*huecos in datos('red',k):
        h=t.get('highway','');n=t.get('name','')
        if len(r)==1:
            x,z=r[0]
            if h in ('traffic_signals','bus_stop'):nodos.append([1 if h=='traffic_signals' else 2,round(x*10),round(z*10)])
            if t.get('natural')=='tree':puntos.append((x,z))
            if t.get('place') and n:anclas.append([n,round(x),round(z)])
            continue
        if h and t.get('access') not in ('no','private'):
            key=h.removesuffix('_link')
            if key in ('secondary','tertiary','residential','trunk','primary','unclassified','living_street','service','busway','motorway','road'):
                if key=='service' and (t.get('service') in ('driveway','parking_aisle','drive-through') or t.get('access')=='customers'):continue
                if t.get('oneway')=='-1':r=r[::-1]
                g=sh.LineString(r).simplify(.36)
                if key=='service' and not n and g.length<45:continue
                cat={'motorway':3,'trunk':3,'primary':2,'secondary':1,'tertiary':1}.get(key,0)
                carriles=t.get('lanes','')
                lanes=min(6,int(carriles)) if carriles.isdigit() else (1 if 'link' in h else [2,2,3,3][cat])
                cm=220 if key=='service' else min(1060,max(238,lanes*158+44))
                sentido=int(t.get('oneway') in ('yes','true','1','-1') or key=='motorway' or t.get('oneway')!='no' and t.get('junction') in ('roundabout','circular'))
                via=n or ('Conector' if 'link' in h else 'Vía de servicio' if key=='service' else 'Vía local')
                l=g.intersection(halo)
                if not l.is_empty:franjas.append(l.buffer(cm/100,quad_segs=3))
                for seg in partes(g.intersection(lim),'LineString'):
                    p=compactar_linea(seg)
                    if len(p)<2:continue
                    vias.append([cm,cat,via,p,sentido]);ejes.append(seg)
                    for d in np.arange(rng.uniform(7,22),seg.length-3,26 if cat else 38):
                        a=seg.interpolate(d-1);b=seg.interpolate(d+1)
                        off=(cm/100+1.8)/max(.1,a.distance(b))
                        for signo in [-1,1]:
                            if rng.random()<.63:puntos.append(((a.x+b.x)/2+signo*off*(b.y-a.y),(a.y+b.y)/2-signo*off*(b.x-a.x)))
                continue
        tipo=0
        if h in ('footway','steps','path','pedestrian','cycleway','track') and t.get('access')!='private':
            tipo={'cycleway':7,'track':6,'pedestrian':8}.get(h,6)
        # Lo entubado no se ve: dibujado a ras cruzaba las calles por encima.
        if t.get('waterway') in ('stream','river','canal','ditch') and t.get('tunnel') not in ('yes','culvert'):tipo=10 if t['waterway']=='river' else 9
        if tipo:
            for seg in partes(sh.LineString(r).simplify(.48).intersection(lim),'LineString'):
                if seg.length>.55:zonas.append([tipo,compactar_linea(seg)])
        elif r[0]==r[-1] and len(r)>=4 and (decision:=regla(t)):
            tipo=decision['tipo']
            for g in partes(sh.Polygon(r,huecos).buffer(0).intersection(lim),'Polygon'):
                if g.area<14:continue
                for q in sin_huecos(g.simplify(.48)):
                    cont=poligono(q)
                    if len(cont)>2:zonas.append([tipo,cont])
                if tipo==3:aguas.append(g)
                if tipo<3 and decision.get('arboles',True):
                    a,b,c,d=g.bounds
                    for _ in range(min(280,int(g.area/(200 if tipo==1 else 170)))):
                        x=rng.uniform(a,c);z=rng.uniform(b,d)
                        if sh.contains_xy(g,x,z):puntos.append((x,z))
    asfalto=sh.union_all(franjas).simplify(.09) if franjas else sh.Polygon()
    for linea in partes(asfalto.boundary.intersection(lim),'LineString'):
        if linea.length>.26:bordes.append(compactar_linea(linea))
    # El hueco para la vía se recorta antes de registrar tanto malla como colisión.
    raw=datos('predios',k);bloques=[]
    if raw:
        pisos,w=zip(*raw)
        p=sh.from_wkb(w)
        via=asfalto.buffer(.35,quad_segs=2)
        sh.prepare(via)
        cruce=sh.intersects(via,p)
        if cruce.any():p[cruce]=sh.difference(p[cruce],via)
        p,src=sh.get_parts(p,return_index=True)
        valido=(sh.get_type_id(p)==3)&(sh.area(p)>=18)
        p=p[valido];src=src[valido]
        p=sh.orient_polygons(sh.simplify(p,.19))
        bloques=list(p)
        anillos=sh.get_exterior_ring(p)
        coords=sh.get_coordinates(anillos)
        tam=sh.get_num_coordinates(anillos)
        # Escoger la cara próxima a la calle orientada al exterior del predio.
        a,b=coords,np.roll(coords,-1,axis=0)
        v=b-a;l=np.linalg.norm(v,axis=1)
        mid=(a+b)*.5
        if ejes:
            arbol=sh.STRtree(ejes)
            cerca=arbol.nearest(sh.points(mid))
            puntosVia=sh.get_point(sh.shortest_line(sh.points(mid),np.asarray(ejes)[cerca]),1)
            delta=sh.get_coordinates(puntosVia)-mid
            distancias=np.linalg.norm(delta,axis=1)
            frente=(v[:,1]*delta[:,0]-v[:,0]*delta[:,1])>l*distancias*.55
            visible=(distancias<27)&(l>2.8)&frente
        else:visible=np.zeros(len(l),bool)
        entero=np.rint(coords*10).astype(int).tolist()
        areas=sh.area(p)
        fin=0
        for ix,(m,area) in enumerate(zip(tam,areas)):
            inicio=fin;fin+=int(m)
            ring=entero[inicio:fin-1]
            if len(ring)<3:continue
            if any(pt==ring[j-1] for j,pt in enumerate(ring)):
                ring=[pt for j,pt in enumerate(ring) if pt!=ring[j-1]]
                if len(ring)<3:continue
            fr=[z for z,ok in enumerate(visible[inicio:inicio+len(ring)]) if ok]
            h=pisos[src[ix]]
            # Rango de identificadores independiente de los predios ya personalizados.
            assert ix<4096
            seed=2200000000+ids[k]*4096+ix
            uso=6 if area>1450 and h<4 else 2 if h>7 and area>600 else 3 if fr and h<4 and seed%8==0 else 5 if h<=2 else 1 if h>=5 else 0
            edificios.append([seed,h,uso,ring,fr])
    if puntos:
        # El agua se dibuja encima del pasto: tampoco lleva árboles.
        ok=sh.STRtree([asfalto]+bloques+aguas)
        vistos=set()
        for x,z in puntos:
            llave=(int(x/4),int(z/4))
            if celda(x,z)!=k or llave in vistos:continue
            if len(ok.query(sh.Point(x,z),predicate='dwithin',distance=.6)):continue
            vistos.add(llave);arboles.append([round(x*10),round(z*10),rng.randint(5,13),rng.randrange(6)])
    result=[vias,edificios,zonas,arboles,bordes,nodos]
    (dest/(nombre(i,j)+'.bin')).write_bytes(compactar(result))
    return [len(a) for a in result],anclas
if __name__=='__main__':
    total=np.zeros(6,dtype=int);anclas=[]
    with mp.Pool(4) as pool:
        for i,(c,a) in enumerate(pool.imap(sector,sorted(nuevos),chunksize=5)):
            total+=c;anclas.extend(a)
            if i%400==0:print(i,total,flush=True)
    print('Totales',total)
    (cache/'anclas.json').write_text(json.dumps(anclas,ensure_ascii=False))
