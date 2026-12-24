"""Ajustes de planta para que el puente peatonal llegue a la boca de la estación.

La planta oficial dibuja como un solo cuerpo la rampa que baja del puente y el
acceso. Aquí se separan: la rampa pasa a accesosTM.js y la estación conserva un
módulo de torniquetes corto, con la boca hacia el puente.
 quitar  [x,z]: pieza que en la realidad es rampa, escalera o vestíbulo elevado.
 modulo  largo del acceso que queda en cada punta de vagón que tocaba lo quitado.
 partir  [x,z,rumbo,largo,ancho]: tramo del acceso que se vuelve rampa al aire libre.
 agregar [tipo,x,z,rumbo,largo,ancho]; recortar [x,z,rumbo,largo,ancho]; tipo [x,z,tipo].
 pasos   [x,z]: borde donde llega el puente. nivel [x,z]: boca a ras, aunque pase un puente cerca.
"""
from math import atan2,cos,sin,dist
from shapely.geometry import Polygon,Point
BOCAS={
 2101:dict(quitar=[(-2991.1,-7146)],modulo=8),
 # El tramo norte sigue siendo pasillo cubierto a nivel; la rampa ocupa el resto.
 2102:dict(partir=[(-2808,-6579,-.3177,78,14)]),
 2103:dict(quitar=[(-2584,-5880)],modulo=8),
 2105:dict(quitar=[(-2307,-5018)],modulo=8),
 2303:dict(agregar=[('Conexa',-445.69,817.35,-.338,3.4,2.9)],tipo=[(-437.9,842.5,'Conexion'),(-431.5,857,'Conexion')],pasos=[(-445.0,818.9)]),
 2304:dict(recortar=[(-278.8,1331.2,2.854,14,12)]),
 3004:dict(pasos=['boca']),
 3005:dict(quitar=[(-4369,-3155)],nivel=['todas']),
 5005:dict(pasos=['boca']),
 5100:dict(quitar=[(-6838,9233)],agregar=[('Conexa',-6853.6,9238.6,1.17,5,5),('Conexa',-6824.3,9226.9,1.17,5,5)],pasos=[(-6880.5,9196.3),(-6851.3,9237.6),(-6826.6,9227.9)],nivel=[(-6801.7,9263.49)]),
 6000:dict(nivel=[(-7132.41,2986.64)]),
 6103:dict(tipo=[(-3001,5357,'Conexa')]),
 # El acceso y el corredor solo se tocan en una esquina: rellano entre los dos.
 7006:dict(agregar=[('Conexion',-3272.97,12091.5,1.077,3.86,3.86)],pasos=[(-3273.4,12086.3)],nivel=[(-3210.18,12127.67)]),
 7101:dict(quitar=[(-1099,780),(-1095.5,775),(-1090.5,770),(-1070,748),(-1093,750.5),(-1086,737.5)],recortar=[(-1093.9,746.5,.512,20,5)],agregar=[('Conexa',-1098.9,755.2,.512,4,3.2)],modulo=8),
 7102:dict(quitar=[(-1456,1539),(-1454,1549),(-1455,1559.6)],modulo=8),
 7103:dict(quitar=[(-1643,2365.6),(-1642.5,2359),(-1643,2351),(-1569.5,2001.5),(-1569,2010),(-1569.5,2018)],modulo=8),
 8001:dict(nivel=['todas']),
 10005:dict(nivel=['todas']),
}
# Bocas de la Calle 26 que daban al carril: el puente llega por la punta del separador.
PASOS={6002:(-5609.8,3852.8),6102:(-3457,5098.8),6103:(-2998.5,5358.7),6104:(-2545.3,5626),6108:(-197.7,6400.1)}
def rect(x,z,a,l,w):
    c,s=cos(a),sin(a); return Polygon([(x+u*c-v*s,z+u*s+v*c) for u,v in[(-w/2,-l/2),(w/2,-l/2),(w/2,l/2),(-w/2,l/2)]])
def aplicar(final,f):
    """Devuelve las piezas ajustadas y anota f['pasos'] y f['nivel'] para ensamblar()."""
    B=BOCAS.get(f['id'],{}); p=PASOS.get(f['id'])
    f['pasos']=list(B.get('pasos',[]))+([p] if p else []); f['nivel']=B.get('nivel',[])
    fuera=[]
    for q in B.get('quitar',[]):
        k=min(range(len(final)),key=lambda k:final[k][1].distance(Point(q))+(final[k][0] in('Vagon','Plataforma'))*9)
        if final[k][1].distance(Point(q))>1.5: print('bocas: no está la pieza',f['id'],q); continue
        fuera.append(final.pop(k)[1])
    for x,z,t in B.get('tipo',[]):
        for p in final:
            if p[1].distance(Point(x,z))<.1: p[0]=t
    for r in B.get('recortar',[]):
        r=rect(*r); nuevo=[]
        for t,g in final:
            if t not in('Vagon','Plataforma','Transicion','Conexa') and g.intersects(r):
                g=g.difference(r)
                if g.geom_type!='Polygon': g=max(g.geoms,key=lambda q:q.area)
            if g.area>2: nuevo.append([t,g])
        final=nuevo
    for r in B.get('partir',[]):
        r=rect(*r); nuevo=[]
        for t,g in final:
            if t in('Conexa','Conexion') and g.intersects(r):
                nuevo+=[[t,q] for q in getattr(g.difference(r),'geoms',[g.difference(r)]) if q.area>2 and not q.buffer(-.8).is_empty]
            else: nuevo.append([t,g])
        final=nuevo
    for t,*r in B.get('agregar',[]): final.append([t,rect(*r)])
    L=B.get('modulo')
    if L:
        for t,g in list(final):
            if t not in('Vagon','Transicion'): continue
            c=list(g.minimum_rotated_rectangle.exterior.coords)[:4]
            if dist(c[0],c[1])<dist(c[1],c[2]): c=c[1:]+c[:1]
            # c0-c1 y c2-c3 son los largos: las puntas son c1-c2 y c3-c0.
            for a,b,o in((c[1],c[2],c[0]),(c[3],c[0],c[2])):
                m=((a[0]+b[0])/2,(a[1]+b[1])/2); l=dist(a,o); u=((a[0]-o[0])/l,(a[1]-o[1])/l)
                q=Point(m[0]+u[0]*.7,m[1]+u[1]*.7)
                if not any(h.distance(q)<.5 for h in fuera) or any(h.contains(Point(m[0]+u[0]*1.2,m[1]+u[1]*1.2)) for _,h in final): continue
                w=min(4.6,dist(a,b)); r=rect(m[0]+u[0]*(L/2+.03),m[1]+u[1]*(L/2+.03),atan2(u[0],-u[1]),L,w)
                for _,h in final:
                    if h.intersects(r): r=r.difference(h.buffer(.02))
                if r.geom_type=='Polygon' and r.area>L*w*.6: final.append(['Conexa',r]); f['pasos'].append((m[0]+u[0]*L,m[1]+u[1]*L))
                else: print('bocas: módulo sin sitio',f['id'],m)
    return final
