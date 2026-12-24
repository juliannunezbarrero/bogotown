"""Lo común de los guiones de la Cali: el eje en metros desde Suba y las celdas del juego."""
import gzip,json,math,os
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
E=json.load(open(os.path.join(A,'eje.json')))
def punto(s,o):
    i=max(0,min(len(E)-2,int(s//20)));t=s/20-i;a,b=E[i],E[i+1]
    # La normal se mezcla con la del vértice vecino para que las franjas no se crucen en las curvas.
    def nor(k):
        p,q=E[max(0,k-1)],E[min(len(E)-1,k+1)];m=math.dist(p,q);return (q[1]-p[1])/m,-(q[0]-p[0])/m
    n,m=nor(i),nor(i+1);t2=max(0,min(1,t));N=(n[0]+(m[0]-n[0])*t2,n[1]+(m[1]-n[1])*t2)
    return a[0]+(b[0]-a[0])*t+N[0]*o,a[1]+(b[1]-a[1])*t+N[1]*o
CEL={}
def lee(k):
    if k not in CEL:
        f=next((p for p in (os.path.join(RAIZ,'ciudad',c,k+'.bin') for c in ('urbana','','norte')) if os.path.exists(p)),None);CEL[k]=json.loads(gzip.open(f).read()) if f else None
    return CEL[k]
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
m=lambda r:[(x/10,z/10) for x,z in r]
