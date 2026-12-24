"""Saca de OSM y del relieve 2025 los pasos a desnivel que marcó el auditor, para motor.mjs.

  uv run -q --with osmium,numpy,scipy,pillow python -I source/cruces/ciudad_datos.py <bogota.osm.pbf> <carpeta de baldosas 2025> [eje ...]

Lee datos/ciudad_cruces.json: por eje vial, sus cruces con las vías de OSM que pasan por encima (`sobre`) y los retoques.
Escribe datos/ciudad.json (tableros con su eje, pies de rampa, vano y ancho) y datos/franja_ciudad.json (relieve). Se le pasan siempre todos
los ejes ya hechos: la franja es una sola, para que el relleno de un cruce no lo tape la orilla del vecino.
El pie de cada rampa sale del relieve: IDECA quita los puentes pero deja los terraplenes, así que la calzada se levanta
del suelo vecino justo donde empieza la rampa. Donde no hay terraplén se calcula con la pendiente.
Vías © colaboradores de OpenStreetMap (ODbL). Relieve: MDT 2025 de IDECA (CC BY 4.0)."""
import json,math,pickle,sys
from collections import defaultdict
from pathlib import Path
import numpy as np
from PIL import Image
AQUI=Path(__file__).resolve().parent;DATOS=AQUI/'datos'
PBF,BALDOSAS=Path(sys.argv[1]).expanduser(),Path(sys.argv[2]).expanduser()
CONF=json.loads((DATOS/'ciudad_cruces.json').read_text());EJES=sys.argv[3:] or [e for e in CONF if not e.startswith('_')]
VEH=set('motorway trunk primary secondary tertiary residential unclassified living_street busway service'.split())
ALTO,PEND,ALCANCE=5.7,.075,300

# ---------------------------------------------------------------- red de OSM
def red():
    c=PBF.with_suffix('.red.pkl') if PBF.suffix!='.pkl' else PBF
    if c.exists():return pickle.loads(c.read_bytes())
    import osmium
    R={}
    def xy(lon,lat):
        a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
        return round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)
    class H(osmium.SimpleHandler):
        def way(self,w):
            t=dict(w.tags)
            if not(t.get('highway') or t.get('railway') or t.get('waterway')):return
            q=[(n.ref,xy(n.lon,n.lat)) for n in w.nodes if n.location.valid()]
            if len(q)>1:R[w.id]=(t,[a for a,_ in q],[b for _,b in q])
    H().apply_file(str(PBF),locations=True,idx='flex_mem');c.write_bytes(pickle.dumps(R));return R
R=red()
def clase(t):
    h=t.get('highway') or ''
    if h=='construction' or t.get('area')=='yes':return None
    h=h.removesuffix('_link');return h if h in VEH else None
esbus=lambda t:'ransmilenio' in t.get('name','').lower() or t.get('highway')=='busway' or t.get('access')=='no' and bool(t.get('bus') or t.get('psv'))
espuente=lambda t:t.get('bridge','no')!='no'
NODO=defaultdict(list)
for i,(t,n,p) in R.items():
    if clase(t):
        for k,q in enumerate(n):NODO[q].append((i,k))
REJA=defaultdict(set)
for i,(t,n,p) in R.items():
    if clase(t):
        for a,b in zip(p,p[1:]):
            m=max(1,math.ceil(math.dist(a,b)/40))
            for k in range(m+1):REJA[int((a[0]+(b[0]-a[0])*k/m)//50),int((a[1]+(b[1]-a[1])*k/m)//50)].add(i)
def vecinas(x,z,r=1):return {i for a in range(-r,r+1) for b in range(-r,r+1) for i in REJA.get((int(x//50)+a,int(z//50)+b),())}

# ---------------------------------------------------------------- relieve 2025
D2=.889**2+.4579**2;S=.000018;TEJA={}
def ll(x,z):return -74.0526848+(.889*x-.4579*z)/(110954*D2),4.6771797+(-.4579*x-.889*z)/(110585*D2)
def mdt(x,z):
    u,v=math.floor(x/768),math.floor((z+115)/768)
    if (u,v) not in TEJA:
        TEJA[u,v]=None
        for f in(BALDOSAS/f'{u}_{v}_m80.tif',BALDOSAS/f'{u}_{v}_u.tif',BALDOSAS/f'{u}_{v}.tif'):
            if f.exists():
                X,Z=np.meshgrid(np.array([-40,96*4+39])*2+u*768,np.array([-40,96*4+39])*2+v*768-115);lo,la=ll(X,Z)
                TEJA[u,v]=(np.array(Image.open(f))[::-1],lo.min()-4*S,la.min()-4*S);break
    if TEJA[u,v] is None:return math.nan
    a,l0,b0=TEJA[u,v];lo,la=ll(x,z);c,r=(lo-l0)/S-.5,(la-b0)/S-.5;i,j=int(c),int(r);q=a[j:j+2,i:i+2];f,g=c-i,r-j
    if q.shape!=(2,2) or (q<2300).any():return math.nan
    return float((q[0,0]*(1-f)+q[0,1]*f)*(1-g)+(q[1,0]*(1-f)+q[1,1]*f)*g)-2550

# ---------------------------------------------------------------- hebras: cada calzada elevada, de punta a punta
def giro(a,b,c):return abs((math.atan2(c[1]-b[1],c[0]-b[0])-math.atan2(b[1]-a[1],b[0]-a[0])+math.pi)%(2*math.pi)-math.pi)
def hebras(sobre,estructura=espuente):
    """Une las vías-puente que siguen derecho. Suma las contiguas aunque el auditor no las marcara."""
    B=set(sobre);cola=list(B)
    while cola:
        t,n,_=R[cola.pop()]
        for q in(n[0],n[-1]):
            for j,_k in NODO[q]:
                if j not in B and clase(R[j][0]) and estructura(R[j][0]) and esbus(R[j][0])==esbus(t):B.add(j);cola.append(j)
    opciones=[]
    for i in B:
        for j in B:
            if i==j or R[i][1][-1]!=R[j][1][0]:continue
            g=giro(R[i][2][-2],R[i][2][-1],R[j][2][1])
            if g<.6:opciones.append((g+(.3 if R[i][0].get('name')!=R[j][0].get('name') else 0)-.02*int(R[j][0].get('lanes') or 1),i,j))
    sig,ant={},{}
    for _,i,j in sorted(opciones):
        if i not in sig and j not in ant:sig[i]=j;ant[j]=i
    r=[]
    for i in sorted(B):
        if i in ant:continue
        c=[i]
        while c[-1] in sig and sig[c[-1]] not in c:c.append(sig[c[-1]])
        r.append(c)
    # Un anillo no tiene punta: se corta en cualquier parte.
    vistas={i for c in r for i in c}
    for i in sorted(B):
        if i in vistas:continue
        c=[i]
        while sig.get(c[-1]) not in(None,i):c.append(sig[c[-1]])
        vistas|=set(c);r.append(c)
    return seguidos(r) if estructura is espuente else r
def seguidos(r,tope=150):
    """Dos puentes de la misma calzada a menos de 150 m van en un solo tablero: entre ellos no alcanza a bajar."""
    cabeza={c[0]:c for c in r}
    for c in list(r):
        if c not in r:continue
        while True:
            i=c[-1];medio=[];L=0
            while L<tope:
                l=[(giro(R[i][2][-2],R[i][2][-1],R[j][2][1])+(0 if R[j][0].get('name')==R[i][0].get('name') else .2),j) for j,k in NODO[R[i][1][-1]] if k==0 and j not in c and j not in medio and clase(R[j][0]) and esbus(R[j][0])==esbus(R[i][0])]
                if not l or min(l)[0]>.7:i=None;break
                i=min(l)[1]
                if i in cabeza:break
                if espuente(R[i][0]):i=None;break
                medio.append(i);L+=medir(R[i][2])[-1]
            else:i=None
            if i is None or not medio or cabeza[i] is c or cabeza[i] not in r:break
            otro=cabeza[i];r.remove(otro);c+=medio+otro
    return r
def sigue(i,atras,largo=ALCANCE):
    t,n,p=R[i];nodo=n[0] if atras else n[-1];a,b=(p[1],p[0]) if atras else (p[-2],p[-1]);r=[];L=0;vis={i};act=t
    while L<largo:
        m=None
        for j,k in NODO[nodo]:
            if j in vis:continue
            t2,n2,p2=R[j]
            for s in(1,-1):
                if t2.get('oneway')=='yes' and (s==1)==atras or not 0<=k+s<len(p2):continue
                g=giro(a,b,p2[k+s])
                if g>.9:continue
                w=g+(0 if t2.get('name')==act.get('name') else .2)+(.6 if esbus(t2)!=esbus(act) else 0)
                if m is None or w<m[0]:m=(w,j,k,s)
        if not m:break
        _,j,k,s=m;vis.add(j);act,n2,p2=R[j]
        while 0<=k+s<len(p2) and L<largo:k+=s;a,b=b,p2[k];L+=math.dist(a,b);r.append(b);nodo=n2[k]
    return r
def medir(e):
    s=[0.]
    for a,b in zip(e,e[1:]):s.append(s[-1]+math.dist(a,b))
    return s
class Eje:
    def __init__(o,p):
        o.p=[q for k,q in enumerate(p) if not k or q!=p[k-1]];o.s=medir(o.p);o.L=o.s[-1]
    def en(o,d,lado=0):
        k=1
        while k<len(o.p)-1 and o.s[k]<d:k+=1
        (x,z),(X,Z)=o.p[k-1],o.p[k];l=o.s[k]-o.s[k-1];u,v=(X-x)/l,(Z-z)/l;d-=o.s[k-1];return x+u*d-v*lado,z+v*d+u*lado
    def rumbo(o,d):
        a,b=o.en(max(0,d-1)),o.en(min(o.L,d+1));l=math.dist(a,b) or 1;return (b[0]-a[0])/l,(b[1]-a[1])/l
    def cerca(o,x,z):
        m=(1e9,0)
        for k in range(1,len(o.p)):
            (a,b),(c,d)=o.p[k-1],o.p[k];u,v=c-a,d-b;l2=u*u+v*v or 1e-9;t=max(0,min(1,((x-a)*u+(z-b)*v)/l2));q=math.hypot(x-a-u*t,z-b-v*t)
            if q<m[0]:m=(q,o.s[k-1]+t*(o.s[k]-o.s[k-1]))
        return m
def carriles(t):
    n=t.get('lanes','');return max(1,min(5,int(n))) if n.isdigit() else 1 if '_link' in t.get('highway','') or esbus(t) else 2
semi=lambda n,bus:(1.95 if n<2 else 3.6) if bus else {1:2.4,2:3.7,3:5.,4:6.4,5:7.9}[n]
def terraplen(e,desde,signo,ancho,dentro=48):
    """Metros del eje donde la rampa se despega del suelo y donde el terraplén es más alto, andando hacia afuera."""
    tope=0 if signo<0 else e.L;n=int(abs(tope-desde)//4);alt=[]
    for k in range(-8,n+1):
        d=desde+signo*4*k
        if not 0<=d<=e.L:alt.append(math.nan);continue
        l=[mdt(*e.en(d,q*c)) for q in(-1,1) for c in(ancho+7,ancho+12,ancho+18,ancho+25)];l=sorted(v for v in l if v==v)
        alt.append(mdt(*e.en(d))-(l[len(l)//3] if l else math.nan))
    h=np.nan_to_num(np.array(alt),nan=0.);h=np.convolve(np.pad(h,1,'edge'),[.25,.5,.25],'valid')
    m=int(np.argmax(h[:28]))
    if h[m]<1:return None
    k=m
    while k<len(h)-3 and not(h[k]<.3 and h[k+1]<.4 and h[k+2]<.45):k+=1
    pie,alto=desde+signo*4*(k-8),desde+signo*4*(m-8)
    # En ladera la calzada ya viene a la altura del estribo: no hay rampa que quitar y el tablero nace ahí mismo.
    if abs(pie-desde)>170 or mdt(*e.en(alto))-mdt(*e.en(max(0,min(e.L,pie))))<.2*h[m]:
        # El estribo es donde el suelo se cae de golpe hacia el puente.
        caida=max(((mdt(*e.en(d))-mdt(*e.en(d-signo*14)),d) for q in range(-int(max(0,min(72,dentro))//4),12) if 20<(d:=desde+signo*4*q)<e.L-20),default=(0,0))
        p=caida[1] if caida[0]>1.8 else alto
        return desde+signo*max(signo*(p-desde),-max(0,dentro)),None,round(float(h[m]),1)
    return pie,alto,round(float(h[m]),1)
def entronques(e,a,b,propias,una):
    """Calles a ras que se unen al eje entre a y b: [metro, vía, posición del nodo, 'nace'|'muere'|'cruza']."""
    r=[];S=dict(zip(((round(x,2),round(z,2)) for x,z in e.p),e.s))
    for q in {n for d in np.arange(a,b,20) for i in vecinas(*e.en(d)) for n in R[i][1] if len(NODO[n])>1}:
        j,k=NODO[q][0];d=S.get(R[j][2][k])
        if d is None or not a<d<b:continue
        l=[(j,k) for j,k in NODO[q] if j not in propias and not espuente(R[j][0]) and not esbus(R[j][0]) and not en_eje(e,j,k)]
        for j,k in l:
            n=len(R[j][1]);una=R[j][0].get('oneway')=='yes'
            r.append((d,j,k,'cruza' if 0<k<n-1 or len(l)>1 or not una else 'nace' if k==0 else 'muere'))
    return sorted(r)
def en_eje(e,j,k):
    """La vía sigue por el propio eje: su punto vecino también está en él."""
    p=R[j][2];return any(0<=k+s<len(p) and e.cerca(*p[k+s])[0]<.3 for s in(1,-1))

def cruzan(e,a,b,propias,capa=1):
    suyos={(round(x,1),round(z,1)):d for (x,z),d in zip(e.p,e.s)}
    """Vías que cruzan bajo el eje entre a y b: [metro, id]."""
    r={};d=a
    while d<=b:
        x,z=e.en(d);u,v=e.rumbo(d)
        for i in vecinas(x,z):
            t,n,p=R[i]
            if i in propias or any(abs(suyos.get((round(x,1),round(z,1)),1e9)-d)<30 for x,z in(p[0],p[-1])) or espuente(t) and int(t.get('layer') or 1)>=capa or t.get('tunnel','no')!='no':continue
            for (c,f),(g,h) in zip(p,p[1:]):
                w,y=g-c,h-f;l=math.hypot(w,y) or 1
                if abs(u*w+v*y)/l>.94:continue
                k=((x-c)*w+(z-f)*y)/(l*l)
                if 0<=k<=1 and abs((x-c)*y-(z-f)*w)/l<1.1:r.setdefault(i,d)
        d+=2
    return sorted((d,i) for i,d in r.items())

def vecino(e,d,ancho):
    l=sorted(v for q in(-1,1) for c in(ancho+7,ancho+12,ancho+18,ancho+25) if (v:=mdt(*e.en(d,q*c)))==v)
    return l
def zanja(e,v0,v1,ancho):
    """Bocas de un deprimido: hacia afuera del túnel, donde el piso deja de subir."""
    r=[];fondo=min((mdt(*e.en(d)) for d in np.arange(v0,v1+1,6)),default=0)
    for borde,sg in((v0,-1),(v1,1)):
        d=borde;plano=0
        while 16<d<e.L-16 and abs(d-borde)<250:
            y=mdt(*e.en(d));plano=plano+1 if y-fondo>1.8 and mdt(*e.en(d+sg*16))-y<.2 else 0
            if plano>1:d-=sg*4;break
            d+=sg*4
        r.append(max(0,min(e.L,d)))
    return r
def calle_en(x,z,medio=30):
    """La calle que pasa por el punto, 30 m a cada lado: se rellena desde sus costados (una zanja de obra, un caño)."""
    i=min((i for i in vecinas(x,z) if not espuente(R[i][0])),key=lambda i:Eje(R[i][2]).cerca(x,z)[0]);e=Eje(sigue(i,True,60)[::-1]+R[i][2]+sigue(i,False,60));d=e.cerca(x,z)[1]
    return [round(semi(carriles(R[i][0]),False)+4,1),[[round(v,1) for v in e.en(max(0,min(e.L,d+k)))] for k in range(-medio,medio+1,10)]]
def puentes_agua(ejes,hechas):
    """Calles de la franja que cruzan un río o un canal: con el suelo real caerían al cauce. Losa de orilla a orilla."""
    linea=[p for e in ejes for p in e];alcance=CONF.get('_orilla',330);r=[];vistas=set(CONF.get('_sin_losa',{}).get('vias',[]))
    for x,z,i,j,cat in json.loads((AQUI.parent/'datos/cruces_osm.json').read_text())['cruces']:
        if cat!='agua' or i in vistas or i in hechas or i not in R or not clase(R[i][0]) or not any(abs(a-x)<alcance and abs(b-z)<alcance and math.dist((a,b),(x,z))<alcance for a,b in linea):continue
        A=sigue(i,True,90)[::-1];e=Eje(A+R[i][2]+sigue(i,False,90));t=e.cerca(x,z)[1];orillas=[]
        for sg in(-1,1):
            l=[(mdt(*e.en(t+sg*k))-.035*k,t+sg*k) for k in range(4,46,2) if 1<t+sg*k<e.L-1]
            orillas.append(max(l)[1] if l and max(l)[0]==max(l)[0] else None)
        if None in orillas:continue
        # El agua del juego mide unos 20 m de lado a lado: con sus dos taludes, el cauce pide 46 m (ciudad_relieve.py), y 8 m más por lado para que la
        # curva del talud quede bajo la losa: si queda bajo el asfalto, el terreno asoma.
        w=R[j][2] if j in R else [(x,z),(x+1,z)];q=min(range(1,len(w)),key=lambda k:Eje(w[k-1:k+1]).cerca(x,z)[0]);u,v=e.rumbo(t);f,g=w[q][0]-w[q-1][0],w[q][1]-w[q-1][1];cruza=max(.55,abs(u*g-v*f)/(math.hypot(f,g) or 1))
        a,b=max(2,min(orillas[0],t-31/cruza)),min(e.L-2,max(orillas[1],t+31/cruza));y=[mdt(*e.en(a+(b-a)*k/8)) for k in range(9)]
        vistas.add(i);tg=R[i][0];n=carriles(tg);r.append(((y[0]+y[8])/2-min(y),x,z,j,dict(id=i,cruce=R.get(j,({},))[0].get('name') or 'Agua',nombre=tg.get('name') or 'Conector',carriles=n,semi=semi(n,esbus(tg)),losa=True,**({'bus':True} if esbus(tg) else {}),pie=[round(a-2,1),round(b+2,1)],eje=[[round(u,2),round(v,2)] for u,v in e.p])))
    # Si una calzada lleva losa, las que cruzan la misma agua al lado también: el cauce se abre para todas.
    hondas=[q for q in r if q[0]>=.5]
    return [q[4] for q in r if any(q[3]==p[3] and math.dist(q[1:3],p[1:3])<110 for p in hondas)]
APIE=('cycleway','footway','path','pedestrian')
def sigue_senda(i,atras,largo=60):
    """Como `sigue`, por ciclorrutas y senderos: el que sale más derecho; si no hay, se prolonga recto."""
    t,n,p=R[i];nodo=n[0] if atras else n[-1];a,b=(p[1],p[0]) if atras else (p[-2],p[-1]);r=[];L=0;vis={i}
    while L<largo:
        m=min(((giro(a,b,R[j][2][k+s]),j,k,s) for j,k in SENDAS.get(nodo,()) if j not in vis for s in(1,-1) if 0<=k+s<len(R[j][2])),default=None)
        if not m or m[0]>.7:break
        _,j,k,s=m;vis.add(j);_,n2,p2=R[j]
        while 0<=k+s<len(p2) and L<largo:k+=s;a,b=b,p2[k];L+=math.dist(a,b);r.append(b);nodo=n2[k]
    if L<largo:l=math.dist(a,b) or 1;r.append((b[0]+(b[0]-a[0])/l*(largo-L+1),b[1]+(b[1]-a[1])/l*(largo-L+1)))
    return r
SENDAS=defaultdict(list)
for i,(t,n,p) in R.items():
    if t.get('highway') in APIE:
        for k,q in enumerate(n):SENDAS[q].append((i,k))
def sendas_agua(losas):
    """Ciclorrutas y andenes que OSM marca puente junto a una losa sobre agua: paso propio a nivel, de orilla a orilla."""
    r=[]
    for i,(t,n,p) in R.items():
        h=t.get('highway')
        if h not in APIE or not espuente(t):continue
        c=p[len(p)//2] if len(p)>2 else((p[0][0]+p[-1][0])/2,(p[0][1]+p[-1][1])/2);o=min(losas,key=lambda o:Eje([tuple(q) for q in o['eje']]).cerca(*c)[0],default=None)
        if not o:continue
        k=Eje([tuple(q) for q in o['eje']]);d,v=k.cerca(*c)
        if d>60 or not o['pie'][0]-10<v<o['pie'][1]+10:continue
        A=sigue_senda(i,True)[::-1];e=Eje(A+p+sigue_senda(i,False));q=[e.cerca(*k.en(v))[1] for v in o['pie']];m=e.cerca(*c)[1];L=max(34,(o['pie'][1]-o['pie'][0])/2)
        # Hasta donde sigue derecho y por fuera de la calzada: en las puntas suele doblar para cruzar por la cebra.
        def hasta(sg):
            u0,v0=e.rumbo(m);w=1.5 if h=='cycleway' else 1.2;b=m
            for t2 in range(1,int(L)+1):
                d2=m+sg*t2
                if not 1<d2<e.L-1:break
                u,v2=e.rumbo(d2)
                if u*u0+v2*v0<.8 or any(Eje([tuple(q) for q in z['eje']]).cerca(*e.en(d2))[0]<z['semi']+.3 for z in losas if z['cruce']==o['cruce'] and math.dist(z['eje'][len(z['eje'])//2],c)<140):break
                b=d2
            return b
        p0,p1=hasta(-1),hasta(1)
        if p1-p0<4:p0,p1=max(2,m-L),min(e.L-2,m+L) # va pegada a la calzada desde el arranque: se deja como viene
        elif p1-p0<2*L-3: # dobla: se prolonga derecho hasta la orilla
            Q=[e.en(p0+(p1-p0)*z/8) for z in range(9)];n0,n1=Q[0],Q[-1];l=math.dist(n0,n1);u,v2=(n1[0]-n0[0])/l,(n1[1]-n0[1])/l
            x0,x1=max(0,L-(m-p0)),max(0,L-(p1-m));Q=[(n0[0]-u*(x0+3),n0[1]-v2*(x0+3))]+Q+[(n1[0]+u*(x1+3),n1[1]+v2*(x1+3))];e=Eje(Q);p0,p1=2.5,e.L-2.5
        r.append(dict(id=i,cruce=o['cruce'],nombre='Ciclorruta' if h=='cycleway' else 'Andén',carriles=1,semi=1.5 if h=='cycleway' else 1.2,losa=True,senda=True,pie=[round(p0,1),round(p1,1)],eje=[[round(x,2),round(z,2)] for x,z in e.p]))
    return r
GRUPO={'boyaca':'Avenida Boyacá','cali':'Avenida Ciudad de Cali','c80':'Calle 80','c13':'Calle 13','autosur':'Autopista Sur','autonorte':'Autopista Norte','septima':'Séptima y cerros','resto':'Desniveles','salidas':'Salidas'}

def nombre(c):
    t=max((R[i] for i in c),key=lambda v:(bool(v[0].get('name')),math.dist(v[2][0],v[2][-1])))[0]
    return t.get('name') or 'Conector'
def cruce(q):
    """Tableros de un cruce. Los de TransMilenio los hace estructuras.py, salvo que el retoque diga `bus`."""
    ret=q.get('retoques',{});fuera=set(q.get('sin',[]))
    H=[c for c in ([[i] for i in q['sobre'] if i in R and i not in fuera] if q.get('separa') else hebras([i for i in q['sobre'] if i in R and i not in fuera])) if not fuera&set(c) and (not esbus(R[c[0]][0]) or q.get('bus'))]
    sal=[]
    for c in H:
        cab=c[0];t=R[cab][0];m=dict(ret.get(str(cab),{}))
        pts=[R[c[0]][2][0]]
        for i in c:pts+=R[i][2][1:]
        dueno={n:o[0] for o in H if o is not c for i in o for n in R[i][1]}
        nace,muere=dueno.get(R[c[0]][1][0]),dueno.get(R[c[-1]][1][-1])
        anillo=R[c[0]][1][0]==R[c[-1]][1][-1]
        if anillo:nace=muere=None
        A=[] if nace or anillo else sigue(c[0],True)[::-1];B=[] if muere or anillo else sigue(c[-1],False);e=Eje(A+pts+B)
        v0=medir(A+pts[:1])[-1];v1=v0+medir(pts)[-1];bus=esbus(t);nc=m.pop('carriles',max(carriles(R[i][0]) for i in c));w=m.pop('semi',semi(nc,bus))
        X=[(d,i) for d,i in cruzan(e,v0,v1,set(c),int(t.get('layer') or 1)) if not(nace and d-v0<14 or muere and v1-d<14)]
        cr=[d for d,_ in X];pies=[];terra=[];nota=[];ramales=[];estribo=[]
        for libre,borde,sg in((not nace,v0,-1),(not muere,v1,1)):
            if not libre or anillo:pies.append(None);continue
            prim=(min(cr) if sg<0 else max(cr)) if cr else (v0+v1)/2;f=terraplen(e,borde,sg,w,abs(prim-borde)-9);p=prim+sg*(ALTO/PEND+16)
            if f and f[1] is None:p=f[0]+sg*18;estribo.append(len(pies));nota.append(f'estribo en ladera, {f[2]} m')
            elif f:
                p,alto,h=f;g=ALTO/max(1,abs(p-prim)-12);nota.append(f'terraplén {h} m, {100*g:.0f} %')
                terra.append(sorted([p-3 if sg<0 else p+3,alto-sg*14]))
                if g>.10:p=prim+sg*(ALTO/.095+12);nota.append(f'corrido a {p:.0f}')
            else:nota.append('calculado');terra.append(sorted([p,p-sg*45]))
            if sg*(p-borde)>240:nota.append('LEJOS')
            # Un conector que entra a media rampa: si la pendiente lo permite, el pie se corre hasta él; si no, sube con ella.
            if not(f and f[1] is None):
                dentro=[(d,j,k,t2) for d,j,k,t2 in entronques(e,min(p,prim),max(p,prim),set(c),1) if abs(d-p)>6]
                cabe=[d for d,*_ in dentro if ALTO/max(1,abs(d-prim)-12)<=.08 and abs(d-p)<50]
                if cabe:p=min(cabe,key=lambda d:abs(d-prim));nota.append(f'pie en el entronque {p:.0f}')
                for d,j,k,t2 in dentro:
                    if abs(d-prim)>=abs(p-prim)-6:continue
                    h=ALTO*max(0,min(1,abs(d-p)/max(1,abs(prim-p)-8)))
                    if t2=='cruza':nota.append(f"A NIVEL en {d:.0f} ({','.join(str(round(v)) for v in e.en(d))}) con {R[j][0].get('name') or R[j][0]['highway']}, h {h:.1f}")
                    elif h>.3:ramales.append((d,j,t2,h))
            pies.append(max(1,min(e.L-1,p)))
        if 'pie' in m:pies=[b if a is None else a for a,b in zip(m.pop('pie'),pies)]
        # Un puente corto sobre un canal no es de esta obra: el agua va aparte.
        if not X and not nace and not muere and not anillo and not q.get('rio'):print(f"  {cab} {nombre(c)}: no cruza ninguna calle, se deja");continue
        sal.append(dict(id=cab,cruce=q['cruce'],nombre=nombre(c),carriles=nc,semi=w,**({'bus':True} if bus else {}),**({'capa':int(t['layer'])} if int(t.get('layer') or 1)>1 else {}),**({'anillo':True} if anillo else {}),**({'estribo':m.pop('estribo',estribo)} if estribo or 'estribo' in m else {}),**({'reemplaza':True} if q.get('reemplaza') else {}),**({'cauce':True} if q.get('rio') else {}),vano=m.pop('vano',[v0,v1]),pie=pies,cruces=cr,**({'nace':nace} if nace else {}),**({'muere':muere} if muere else {}),**m,terraplen=terra,_e=e,_x=X,_n=nota))
        for d,j,t2,h in ramales if not q.get('sin_ramales') else ():
            t3,_,p3=R[j];B=sigue(j,t2=='muere',160);pts=B[::-1]+p3 if t2=='muere' else p3+B;e3=Eje(pts);w3=semi(carriles(t3),False)
            # Metros en que las dos losas se pisan, y de ahí la bajada.
            o=0
            while o<90 and e.cerca(*e3.en(o if t2=='nace' else e3.L-o))[0]<w+w3*.55:o+=2
            q3=min(e3.L-1,o+h/.07+14);sal.append(dict(id=j,cruce=q['cruce'],nombre=nombre([j]),carriles=carriles(t3),semi=w3,vano=[0,e3.L],
                pie=[None,q3] if t2=='nace' else [e3.L-q3,None],cruces=[],ramal=True,**{t2:cab},**ret.get(str(j),{}),terraplen=[[0,q3-10] if t2=='nace' else [e3.L-q3+10,e3.L]],_e=e3,_x=[],_n=[f'ramal, entra a {h:.1f} m']))
    return sal

if __name__=='__main__':
    f=DATOS/'ciudad.json';nuevos=[];hondos=[];plat=[];sintm=[];salidas=[]
    franjas={'ciudad':([],[]),'ciudad_ideca':([],[]),'ciudad_rio':([],[])}
    for eje in EJES:
        ejes,alisar=franjas['ciudad']
        alisar+=CONF.get('_alisar',{}).get(eje,[])+[calle_en(*p) for p in CONF.get('_rellenar',{}).get(eje,[])]
        tramo=lambda e,a,b:[[round(v,1) for v in e.en(a+(b-a)*k/max(1,math.ceil((b-a)/12)))] for k in range(max(1,math.ceil((b-a)/12))+1)]
        for q in CONF[eje]:
            if q.get('omitir'):continue
            # Donde el juego ya tenía páginas de IDECA el relieve no se toca, salvo que el cruce lo pida.
            if q.get('franja'):franjas['ciudad_rio' if q.get('rio') else 'ciudad'][0].extend(q['franja'])
            ejes,alisar=franjas['ciudad_rio' if q.get('rio') else 'ciudad_ideca' if q.get('sobre_ideca') else 'ciudad']
            plat+=q.get('plataformas',[]);salidas+=q.get('salidas_elevadas',[]);sintm+=q.get('sin_tm',[])
            print(f"\n== {eje} · {q['cruce']} ({q['x']},{q['z']})")
            for t in cruce(q):
                e,X,n=t.pop('_e'),t.pop('_x'),t.pop('_n');a,b=[v if v is not None else w for v,w in zip(t['pie'],(0,e.L))]
                print(f"  {t['id']} {t['nombre'][:26]} {t['carriles']}c vano {t['vano'][0]:.0f}-{t['vano'][1]:.0f} pie {[p and round(p) for p in t['pie']]} | {'; '.join(n)} | cruza",' '.join(f"{d:.0f}:{(R[i][0].get('name') or R[i][0]['highway'])[:14]}{'*' if esbus(R[i][0]) else ''}" for d,i in X))
                ejes.append(tramo(e,max(0,a-30),min(e.L,b+30)));alisar+=[[round(t['semi']+6,1),tramo(e,max(0,p),min(e.L,r))] for p,r in t['terraplen'] if r>p]
                if q.get('solo_relieve'):continue
                r=lambda l:[None if v is None else round(v,1) for v in l]
                nuevos.append({'eje_vial':eje,'grupo':f"{GRUPO[eje]} · {q['cruce']}",'auto':True,**t,'vano':r(t['vano']),'pie':r(t['pie']),'cruces':r(t['cruces']),'terraplen':[r(v) for v in t['terraplen']],'eje':[[round(x,2),round(z,2)] for x,z in e.p]})
            # La zanja de un deprimido se tapa en el relieve: el juego abre la suya, con muros.
            fuera=set(q.get('sin',[]));H=[c for c in hebras([i for i in q.get('hundidas') or q['bajo'] if i in R and i not in fuera],(lambda t:False) if q.get('hundidas') else lambda t:t.get('tunnel','no')!='no') if not fuera&set(c)]
            dueno={n:c[0] for c in H for i in c for n in R[i][1]}
            for c in H:
                pts=[R[c[0]][2][0]]
                for i in c:pts+=R[i][2][1:]
                otros={n:o[0] for o in H if o is not c for i in o for n in R[i][1]}
                nace,muere=otros.get(R[c[0]][1][0]),otros.get(R[c[-1]][1][-1])
                anillo=R[c[0]][1][0]==R[c[-1]][1][-1]
                if anillo:nace=muere=None
                A=[] if nace or anillo else sigue(c[0],True)[::-1];e=Eje(A+pts+([] if muere or anillo else sigue(c[-1],False)));v0=medir(A+pts[:1])[-1];v1=v0+medir(pts)[-1];t=R[c[0]][0];bus=esbus(t);nc=max(carriles(R[i][0]) for i in c);w=semi(nc,bus)
                a,b=(0,e.L) if anillo else zanja(e,v0,v1,w);m=dict(q.get('retoques',{}).get(str(c[0]),{}));pie=m.pop('pie',[None,None]);a,b=[y if x is None else x for x,y in zip(pie,(a,b))]
                ejes.append(tramo(e,max(0,a-20),min(e.L,b+20)));alisar.append([w+5,tramo(e,0 if nace else a,e.L if muere else b)])
                print(f"  túnel {c} {nombre(c)} {nc}c zanja {a:.0f}-{b:.0f} (techado {v0:.0f}-{v1:.0f})",'nace' if nace else '','muere' if muere else '','fondo',' '.join(f"{mdt(*e.en(d)):.1f}" for d in np.arange(a,b,14)))
                hondos.append({'eje_vial':eje,'grupo':f"{GRUPO[eje]} · {q['cruce']}",'auto':True,'id':c[0],'cruce':q['cruce'],'nombre':nombre(c),'carriles':nc,'semi':w,**({'bus':True} if bus else {}),'vano':[round(v0,1),round(v1,1)],**({'anillo':True} if anillo else {}),'pie':[None if nace or anillo else round(max(2,a),1),None if muere or anillo else round(min(e.L-2,b),1)],**({'nace':nace} if nace else {}),**({'muere':muere} if muere else {}),**m,'eje':[[round(x,2),round(z,2)] for x,z in e.p]})
    ejes,alisar=franjas['ciudad']
    for t in puentes_agua(ejes,{i for t in nuevos for i in [t['id']]}):
        # Un cauce pegado al pie de una rampa: la rampa nace en la otra orilla y pasa sobre el agua.
        w=Eje([tuple(p) for p in t['eje']]);junta=False
        for s in nuevos:
            if not s.get('auto') or bool(s.get('bus'))!=bool(t.get('bus')):continue
            o=Eje([tuple(p) for p in s['eje']]);q=[o.cerca(*w.en(d)) for d in t['pie']]
            if min(d for d,_ in q)>2.5:continue
            m,n=sorted(v for _,v in q);a,b=[f if v is None else v for v,f in zip(s['pie'],(0,o.L))]
            if n-m<8 or m>b+35 or n<a-35:continue
            if s['pie'][0] is not None and m<a:s['pie'][0]=round(max(1,m-4),1);junta=True
            elif s['pie'][1] is not None and n>b:s['pie'][1]=round(min(o.L-1,n+4),1);junta=True
            elif a<=m and n<=b:junta=True
        if junta:print('agua bajo la rampa',t['id']);continue
        t.update(CONF.get('_losas',{}).get(str(t['id']),{}));print('agua',t['cruce'],t['nombre'],t['id'],t['pie']);nuevos.append({'eje_vial':'agua','grupo':'Puentes sobre agua · '+t['cruce'],**t})
    for t in sendas_agua([t for t in nuevos if t.get('losa')]):print('senda',t['cruce'],t['nombre'],t['id'],t['pie']);nuevos.append({'eje_vial':'agua','grupo':'Puentes sobre agua · '+t['cruce'],**t})
    # Un puente largo sobre el río no es una losa: va de estribo a estribo, y su ciclorruta con él.
    for t in sendas_agua([t for t in nuevos if t.get('cauce')]):
        c=next(o for o in nuevos if o.get('cauce') and o['cruce']==t['cruce']);t.pop('losa');print('senda',t['cruce'],t['nombre'],t['id'],t['pie']);nuevos.append({'eje_vial':c['eje_vial'],'grupo':c['grupo'],**t,'auto':True,'cauce':True,'claro':True,'vano':[round(t['pie'][0]+18,1),round(t['pie'][1]-18,1)],'cruces':[],'terraplen':[]})
    for n,(ejes,alisar) in franjas.items():
        if ejes:(DATOS/f'franja_{n}.json').write_text(json.dumps({'puro':CONF.get('_puro',90) if n=='ciudad' else 45,'orilla':CONF.get('_orilla',330) if n=='ciudad' else 110,**({} if n=='ciudad' else {'sobreIdeca':True}),'ejes':ejes,'alisar':alisar},separators=(',',':')))
    f.write_text('{"prefijo":"","titulo":"Pasos a desnivel de la ciudad, por eje (punto 44). Lo escribe source/cruces/motor.mjs ciudad","tableros":[\n'+',\n'.join(json.dumps(t,ensure_ascii=False,separators=(',',':')) for t in nuevos)+'\n],"pasos":[\n'+',\n'.join(json.dumps(t,ensure_ascii=False,separators=(',',':')) for t in hondos)+'\n],"plataformas":'+json.dumps(plat)+',"sin_tm":'+json.dumps(sintm)+',"salidas_elevadas":'+json.dumps(salidas)+'}\n')
    print(len(nuevos),'tableros,',len(hondos),'deprimidos')
