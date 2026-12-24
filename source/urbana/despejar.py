"""Validar tras redondear a decímetros, incluyendo vías de celdas vecinas."""
from base import *
dest=dist/'ciudad'/'urbana';sectores=nuevas()
ejes=[];anchos=[]
for k in sorted(sectores|existentes()):
    p=dest if k in sectores else dist/'ciudad'/('norte' if max(map(abs,k))>11 else '')
    for cm,_,_,r,*_ in leer(p/(nombre(*k)+'.bin'))[0]:
        ejes.append(sh.LineString(r));anchos.append(cm/10+3)
tree=sh.STRtree(ejes)
corregidos=descartes=0
for k in sorted(sectores):
    ruta=dest/(nombre(*k)+'.bin')
    d=leer(ruta)
    if not d[1]:continue
    anillos=[sh.Polygon(o[3]) for o in d[1]]
    indices=set(np.flatnonzero(~sh.is_valid(anillos)))
    indices.update(tree.query(anillos,predicate='dwithin',distance=16)[0])
    if not indices:continue
    for i in sorted(indices,reverse=True):
        p=anillos[i].buffer(0)
        candidatos=tree.query(p,predicate='dwithin',distance=115)
        if len(candidatos):
            p=p.difference(sh.union_all([ejes[j].buffer(anchos[j],quad_segs=3) for j in candidatos]))
        p=sh.set_precision(p,1)
        opciones=[]
        for a in sh.get_parts(p):
            if a.area<1800 or a.geom_type!='Polygon':continue
            q=sh.Polygon(a.exterior)
            if q.is_valid and not len(tree.query(q,predicate='dwithin',distance=16)):opciones.append(q)
        if not opciones:
            d[1].pop(i);descartes+=1;continue
        q=sh.orient_polygons(max(opciones,key=lambda a:a.area))
        r=np.rint(sh.get_coordinates(q)[:-1]).astype(int).tolist()
        d[1][i][3]=r
        lados=[sh.LineString([r[j],r[(j+1)%len(r)]]) for j in range(len(r))]
        d[1][i][4]=[j for j,a in enumerate(lados) if a.length>30 and ejes[tree.nearest(a.centroid)].distance(a.centroid)<155]
        corregidos+=1
    ruta.write_bytes(compactar(d))
print('Recortados',corregidos,'descartados',descartes)
