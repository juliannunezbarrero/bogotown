"""Cruces a nivel: unen cada boca a ras con el andén a través de carriles y calzadas."""
import json
from math import atan2,cos,dist,floor,sin
from shapely.geometry import LineString,Point
from entorno_accesos import CIUDAD,binario
def pasos_dibujados(cajas):
    """Cebras que ciudad.js ya pinta: [x,z] del centro sobre cada calzada."""
    celdas={(i,j) for a,b,c,d in cajas for i in range(floor((a+128)/256),floor((c+128)/256)+1) for j in range(floor((b+243)/256),floor((d+243)/256)+1)}; r=[]
    for i,j in celdas:
        for d in ('','norte/','urbana/'):
            p=CIUDAD/f'{d}{i}_{j}.bin'
            if p.exists():
                f=json.loads(binario(p))
                if len(f)>7: r+=[(q[0]/10,q[1]/10,q[2]/1000,q[3]/100) for q in f[7]]
    return r
def generar(M,fichas,vias,cajas):
    osm=[LineString([p[1:] for p in v[2]]) for v in vias if v[1].get('footway')=='crossing' and len(v[2])>1]
    pintados=pasos_dibujados(cajas); filas=[]; aviso=[]
    def marcha(c,u,tope=52):
        """Avanza desde c hasta un andén: 7 m sin calzada después de haber cruzado alguna."""
        s=0; cruzo=False; libre=None
        while s<tope+7:
            p=(c[0]+u[0]*s,c[1]+u[1]*s)
            if M.cubierta(p) and s>1: return None
            if M.calzada(p,0)<.1: cruzo=True; libre=None
            elif libre is None: libre=s
            elif cruzo and s-libre>=7: return libre+.9 if libre<tope else None
            s+=.5
        return None
    def fila(id_,a,b,w):
        l=dist(a,b)
        if l<1.2: return
        # Dos bocas vecinas comparten la misma cebra.
        if any(c[6]==id_ and (dist(a,c[:2])<6 and dist(b,c[2:4])<6 or dist(b,c[:2])<6 and dist(a,c[2:4])<6) for c in filas): return
        u=((b[0]-a[0])/l,(b[1]-a[1])/l); tr=[]; ini=None; n=int(l/.25)
        for i in range(n+2):
            s=min(l,i*.25); p=(a[0]+u[0]*s,a[1]+u[1]*s)
            sobre=i<=n and M.calzada(p,0)<-.12 and not M.cubierta(p) and not any(dist(p,q[:2])<q[3]+.3 and abs(-(p[0]-q[0])*sin(q[2])+(p[1]-q[1])*cos(q[2]))<q[3] and abs(cos(q[2])*u[0]+sin(q[2])*u[1])<.6 for q in pintados)
            if sobre and ini is None: ini=s
            if not sobre and ini is not None:
                if s-ini>.8: tr+=[round(ini,2),round(s,2)]
                ini=None
        filas.append([*(round(v,2) for v in(*a,*b)),w,tr,id_])
    for f in fichas:
        if f['estado']!=0: continue
        E=[q for q in f['entradas'] if not q[4]]; hechas=set()
        for i,q in enumerate(E):
            o=(sin(q[2]),-cos(q[2])); P=(q[0]+o[0]*.6,q[1]+o[1]*.6); w=round(max(3,min(4.6,q[3])),1)
            # Plataformas enfrentadas de una misma estación.
            for j,r in enumerate(E):
                v=(sin(r[2]),-cos(r[2])); Q=(r[0]+v[0]*.6,r[1]+v[1]*.6); d=dist(P,Q)
                if j<=i or d>34 or o[0]*v[0]+o[1]*v[1]>-.7 or ((Q[0]-P[0])*o[0]+(Q[1]-P[1])*o[1])/d<.8: continue
                if any(M.cubierta((P[0]+(Q[0]-P[0])*k/12,P[1]+(Q[1]-P[1])*k/12)) for k in range(1,12)): continue
                fila(f['id'],P,Q,w); hechas|={i,j}
            c=sorted((l.distance(Point(P)),k) for k,l in enumerate(osm) if l.distance(Point(P))<16)
            hecho=False
            for d,k in c:
                l=osm[k]; s=l.project(Point(P)); C=l.interpolate(s); C=(C.x,C.y); a,b=l.interpolate(max(0,s-2)),l.interpolate(min(l.length,s+2)); m=dist((a.x,a.y),(b.x,b.y))
                # El paso no puede quedar detrás de la boca ni al otro lado de una pieza.
                if m<.5 or (C[0]-P[0])*o[0]+(C[1]-P[1])*o[1]<-1 or M.cubierta(C): continue
                u=((b.x-a.x)/m,(b.y-a.y)/m)
                if abs(o[0]*u[0]+o[1]*u[1])>.75: C=P
                lados=[(marcha(C,(u[0]*g,u[1]*g)),g) for g in(1,-1)]
                if all(t is None for t,_ in lados): continue
                if dist(P,C)>1.2: fila(f['id'],P,C,w)
                for t,g in lados:
                    if t: fila(f['id'],C,(C[0]+u[0]*g*t,C[1]+u[1]*g*t),w)
                hecho=True; break
            if hecho: continue
            op=[]
            for g in(1,-1):
                for C in ((P[0]+o[0]*1.6,P[1]+o[1]*1.6),):
                    u=(cos(q[2])*g,sin(q[2])*g); t=marcha(C,u)
                    if t: op.append((t+1.6,C,u,t))
            # Una boca de punta mira al separador: por ahí no se llega al andén.
            e=f['ancla'][2]; t=marcha(P,o) if abs(o[0]*sin(e)-o[1]*cos(e))<.6 else None
            if t: op.append((t,P,o,t))
            if not op:
                if i not in hechas and not libre_directo(M,P,o): aviso.append((f['id'],f['nombre'],q[:2]))
                continue
            _,C,u,t=min(op,key=lambda r:r[0]);
            if C!=P: fila(f['id'],P,C,w)
            fila(f['id'],C,(C[0]+u[0]*t,C[1]+u[1]*t),w)
    return filas,aviso
def libre_directo(M,P,o):
    """La boca ya da a un andén o plaza: nada que cruzar en 12 m."""
    return all(M.calzada((P[0]+o[0]*s,P[1]+o[1]*s),0)>.1 for s in range(0,12))
