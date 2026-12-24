"""Paso de la aérea enderezada (metros a lo largo del eje desde x -2900, y a un lado, sur positivo) a metros del juego."""
import gzip,json,math,os,re
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
E=json.loads(re.search(r'export const eje=(\[\[.*?\]\])',open(os.path.join(RAIZ,'autopistaSurDatos.js')).read())[1])
E=[p for p in E if -9100<=p[0]<=-2900];L=[0]
for a,b in zip(E,E[1:]):L.append(L[-1]+math.dist(a,b))
def en(s):
    s=max(0,min(L[-1],s));i=max(k for k in range(len(L)-1) if L[k]<=s);t=(s-L[i])/(L[i+1]-L[i]);return [E[i][0]+(E[i+1][0]-E[i][0])*t,E[i][1]+(E[i+1][1]-E[i][1])*t]
def juego(s,d):
    # d positivo hacia el sur.
    x,z=en(s);a,b=en(s-40),en(s+40);u,v=b[0]-a[0],b[1]-a[1];l=math.hypot(u,v);return x+v/l*d,z-u/l*d
def pasarelas():
    """Tableros y rampas de autopistaSurPasarelas.js: [ancho, [[x, z, fracción de altura]]]."""
    f=open(os.path.join(RAIZ,'autopistaSurPasarelas.js')).read();return [(q[1],q[2]) for p in json.loads(re.search(r'pasarelasAutopista=(\[.*?\n\])',f,re.S)[1]) for q in p[3]]
