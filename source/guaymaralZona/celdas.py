"""Las ocho celdas que faltaban en medio de Guaymaral: un potrero con su trocha, una finca y el brazo del humedal.
   python3 source/guaymaralZona/celdas.py      idempotente
Trazados: OpenStreetMap (ODbL), vías 1022210923 y 1022210924, quebrada 1499373116 y agua 403312738. Las casas y el patio de la
finca, a ojo sobre la ortoimagen 2025 (CC BY 4.0). Los árboles y los cultivos los pone campo.py. La lista de celdas de
source/urbana/base.py las incluye, para que el generador no las borre."""
import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
# Calco en metros sobre un recorte con esquina en (-6850,-13100).
M=lambda q:[(-6850+u,-13100+v) for u,v in q]
trocha=M([(454.5,57),(459,150),(462,190),(470,250),(490,350),(520,500),(529,569)])
entrada=M([(464,203),(420,214),(345,247),(290,268),(262,276)])
casas=[(1,M(r)) for r in([(239,283),(263,281),(265,303),(241,305)],[(232,308),(268,304),(269,318),(233,322)],[(281,268),(314,262),(316,272),(283,279)],[(323,256),(339,253),(341,265),(325,268)],
 [(405,68),(428,66),(429,84),(406,86)],[(424,152),(441,149),(443,161),(426,164)],[(438,212),(452,209),(456,232),(442,235)],[(464,329),(486,325),(488,337),(466,341)],[(474,404),(499,402),(501,428),(476,430)],[(499,510),(517,507),(519,521),(501,524)],[(524,430),(539,428),(541,452),(526,454)])]
quebrada=M([(1213,30),(1190,70),(1150,112),(1110,120),(1076,118)]),M([(945,235),(960,280),(985,330),(975,400),(945,450),(930,480),(938,520),(925,560)]),M([(752,412),(795,366),(850,335),(910,300),(945,240)])
agua=[(-5855,-12904),(-5834,-12923),(-5818,-12944),(-5790,-12969),(-5776,-12979),(-5775,-12993),(-5779,-13004),(-5794,-13023),(-5808,-13029),(-5826,-13034),(-5843,-13034),(-5888,-13031),(-5856,-13017),(-5824,-13003),(-5821,-12988),(-5826,-12970),(-5835,-12959),(-5848,-12943),(-5854,-12929),(-5861,-12921),(-5880,-12905),(-5895,-12889),(-5903,-12874),(-5887,-12869),(-5871,-12886)]
def mitad(p,a,b,c,cerrado):
    """Recorta contra a·x+b·z+c ≥ 0. Abierto: lista de tramos."""
    f=lambda q:a*q[0]+b*q[1]+c
    if cerrado:
        r=[]
        for k,v in enumerate(p):
            u=p[k-1];h,H=f(u),f(v)
            if (h>=0)!=(H>=0):t=h/(h-H);r.append((u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t))
            if H>=0:r.append(v)
        return r
    r=[];t_=[]
    for k,v in enumerate(p):
        if k:
            u=p[k-1];h,H=f(u),f(v)
            if (h>=0)!=(H>=0):t=h/(h-H);t_.append((u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t))
            if h>=0>H:r.append(t_);t_=[]
        if f(v)>=0:t_.append(v)
    return [q for q in r+[t_] if len(q)>1]
def cortar(p,i,j,cerrado):
    X,Z=i*256-128,j*256-243;q=[p]
    for a,b,c in((1,0,-X),(-1,0,X+256),(0,1,-Z),(0,-1,Z+256)):q=[mitad(s,a,b,c,True) for s in q if len(s)>2] if cerrado else [t for s in q for t in mitad(s,a,b,c,False)]
    return [[[round(x*10),round(z*10)] for x,z in s] for s in q if len(s)>(2 if cerrado else 1)]
for i,j in NUEVAS:
    vias=[[220,0,'Vía de servicio',q,0] for l in(trocha,entrada) for q in cortar(l,i,j,False)]
    ed=[[2999239001+k,n,5,[[round(x*10),round(z*10)] for x,z in r],[]] for k,(n,r) in enumerate(casas) if celda(sum(p[0] for p in r)/4,sum(p[1] for p in r)/4)==(i,j)]
    zonas=[[t,q,'guaymaral'] for t,p in((3,agua),) for q in cortar(p,i,j,True)]+[[9,q,'guaymaral'] for l in quebrada for q in cortar(l,i,j,False)]
    escribir(f'{CIUDAD}urbana/{i}_{j}.bin',[vias,ed,zonas,[],[],[]]);print(f'{i}_{j}',len(vias),'vías',len(ed),'casas',len(zonas),'zonas')
# La trocha termina en la entrada de los viveros, en la celda de al lado.
p=ruta(-25,-48);d=leer(p);fin=[220,0,'Vía de servicio',[[-63210,-125310],[-63130,-125000],[-62815,-124759]],0]
d[0]=[v for v in d[0] if v!=fin and len(v)<6]+[fin];escribir(p,d)
f=RAIZ+'/dist/urbana.js';s=open(f).read()
def incluir(s,nombre):
    def cambiar(m):
        o=json.loads(m.group(1))
        for i,j in NUEVAS:
            r=o.get(str(i),[]);filas=sorted({j}|{a for k in range(0,len(r),2) for a in range(r[k],r[k+1]+1)});n=[]
            for a in filas:
                if n and n[-1]==a-1:n[-1]=a
                else:n+=[a,a]
            o[str(i)]=n
        return 'const '+nombre+'='+json.dumps(dict(sorted(o.items(),key=lambda q:int(q[0]))),separators=(',',':'))
    return re.sub('const '+nombre+r'=(\{.*?\})',cambiar,s,count=1)
open(f,'w').write(incluir(incluir(s,'ciudad'),'rural'))
