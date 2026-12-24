"""Ejes, cotas absolutas y suelo de la Calle 26, de la Carrera 3 a la 30.

  uv run -q --with numpy,scipy,shapely python source/cruces/26_datos.py <carpeta con osm.json y mdt25.npy>

Sólo se corre si cambian los ejes. Lee OSM (© colaboradores de OpenStreetMap, ODbL) y el MDT 2025 de IDECA
(CC BY 4.0) a un metro, y escribe source/cruces/datos/26.json (lo usa 26.mjs) y suelo_26.json.gz (26_relieve.mjs).
Las cotas son metros sobre 2550. El MDT ya trae el piso real de la zanja: de ahí sale la rasante de cada calzada,
y bajo cada puente se une de lado a lado. El suelo se entrega sin zanja ni terraplén: la obra va aparte."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
E=Path(sys.argv[1]);SAL=Path(__file__).resolve().parent/'datos'
V={v[0]:v for v in json.loads((E/'osm.json').read_text())['vias']}
M=np.load(E/'mdt25.npy').astype('f8')-2550;X0,Z0=-700,6000
def mdt(x,z,A=M):
    x,z=min(max(x-X0,0),A.shape[1]-2),min(max(z-Z0,0),A.shape[0]-2);i,j=int(x),int(z);a,b=x-i,z-j
    return float((A[j,i]*(1-a)+A[j,i+1]*a)*(1-b)+(A[j+1,i]*(1-a)+A[j+1,i+1]*a)*b)
def cadena(ids):
    r=[]
    for i in ids:
        p=V[i][2] if isinstance(i,int) else i
        if r:
            if math.dist(r[-1],p[0])>.15:raise SystemExit(f'no empalma {i} {r[-1]} {p[0]}')
            p=p[1:]
        r+=[tuple(q) for q in p]
    return r
def muestrear(p,paso=2.5):
    r=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,math.ceil(math.dist(a,b)/paso));r+=[(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(1,n+1)]
    return r
def largos(p):
    s=[0.]
    for a,b in zip(p,p[1:]):s.append(s[-1]+math.dist(a,b))
    return np.array(s)
def normal(p,k):
    a,b=p[max(0,k-1)],p[min(len(p)-1,k+1)];l=math.dist(a,b) or 1
    return -(b[1]-a[1])/l,(b[0]-a[0])/l
def correr(p,d,ini=1,fin=1,transicion=30):
    """Desplaza un eje de costado sin mover los extremos marcados."""
    q=muestrear(p,5);s=largos(q);r=[]
    for k,(x,z) in enumerate(q):
        t=1
        if ini:t=min(t,s[k]/transicion)
        if fin:t=min(t,(s[-1]-s[k])/transicion)
        t=max(0,t);t=t*t*(3-2*t);u,v=normal(q,k);r.append((x+u*d*t,z+v*d*t))
    return r
def recortar(p,a,b):
    """Tramo entre los puntos más cercanos a `a` y `b` (metros del juego)."""
    from shapely.ops import substring
    l=LineString(p);return list(substring(l,l.project(Point(a)),l.project(Point(b))).coords)
suave=lambda y,s,sig:np.array([(w:=np.exp(-(s-q)**2/(2*sig*sig)))@y/w.sum() for q in s])


# ------------------------------------------------ cubiertas: lo que pasa por encima
POL={k:Polygon(v) for k,v in {
 'plaza':[(9,6485),(101,6531),(101,6545),(125,6555),(165,6573),(146,6607),(84,6592),(84,6577.5),(50,6576.5),(-12,6524)],
 'caracas':[(1120,7030),(1166,7050),(1166,7140),(1120,7125)],
 'retorno':[(1255,7166),(1275,7178),(1292,7189),(1315,7203),(1309,7215),(1285,7203.5),(1262,7192.5)],
 'cra13':[(1384,7195),(1411,7235),(1426,7300),(1396,7300),(1388,7240)],
 'cra10':[(1503,7255),(1540,7262),(1528,7345),(1490,7345)],
 'cra7':[(1622,7325.5),(1694,7346),(1694,7335),(1793,7362),(1788,7405),(1700,7390),(1700,7376),(1690,7375),(1632,7357)],
 'cra3a':[(2087,7380),(2200,7380),(2200,7437),(2087,7437)],
 'cra3b':[(2087,7474),(2220,7474),(2220,7544),(2087,7544)],
 'este':[(2200,7501),(2235,7527),(2235,7547),(2200,7520)],
 'museo':[(1430,6669),(1475,6669),(1560,7092.5),(1480,7092.5)],
 'cra3':[(2207,7555),(2222,7555),(2226,7590),(2211,7590)],
}.items()}
# ------------------------------------------------ calzadas hundidas
# La calzada sur de la 26 va hasta 8 m al sur del eje de OSM entre la Caracas y la 13 (foto aérea de 2025).
EJE_SUR=[(1223.5,7149.3),(1250,7166),(1270.7,7179.5),(1290,7192),(1309,7203.5),(1330,7217.5),(1353,7232.5),(1376,7247.5),(1395,7261),(1412.7,7270.8)]
NORTE=[88876524,231047520,1189852489,532780095,1164685943,89578940,910133016,1511147889,1538434737,231047111,1538434738]
SUR=[827170811,1538434741,231047094,1538434734,EJE_SUR,1029110185,532780102,88876529,1067962780,889995787,1013893182]
SUR_OSM=[827170811,1538434741,231047094,1538434734,1279636329,231048650,231047113,1029110185,532780102,88876529,1067962780,889995787,1013893182]
# nombre, eje, eje original (vías del juego que reemplaza), semiancho, carriles, bus, tipo de vía, cubiertas y
# cotas a mano [x, distancia o punto; cota]: donde el MDT no ve el piso (bajo un puente) o el eje roza el muro.
# Con `rango`, sólo cuenta lo hundido entre esos dos puntos; con `tapa`, el suelo sólo se rellena entre esos dos.
def r(nombre,eje,semi,carriles,bus,cub,manual=(),osm=None,tipo=2,porx=True,rango=None,tapa=None):
    return dict(rango=rango,tapa=tapa or rango,nombre=nombre,eje=eje,osm=osm or eje,semi=semi,carriles=carriles,bus=bus,cub=cub,manual=manual,tipo=tipo,porx=porx)
RUTAS=[
 r('26 norte, plaza',cadena([143793214,321399282,1195021949,231044793]),5.2,3,0,['plaza'],[(168,15.6),(150,15.4),(6,15.6),(-3,15.8)],rango=((300,6652),(-90,6439))),
 r('26 sur, plaza',cadena([1067962786,908397307,532774629,532774630]),5.2,3,0,['plaza'],[(-10,16.0),(0,15.8),(140,15.3),(153,15.4)],rango=((-90,6473),(300,6674))),
 r('TM norte, plaza',recortar(cadena([532780096,321399769,1510576147]),(300,6655),(-100,6440)),1.95,1,1,['plaza'],[(163,15.5),(150,15.4),(5,15.7),(-4,15.9)]),
 r('TM sur, plaza',recortar(cadena([1510576145,143792767,143792769]),(-100,6458),(300,6668)),1.95,1,1,['plaza'],[(-9,15.9),(0,15.8),(145,15.3),(158,15.5)]),
 r('25 al oriente',cadena([364267465,364267467]),3.3,2,0,['plaza'],[(66,14.7),(80,14.6),(98,14.9),(120,15.25)],tipo=3),
 r('25 al occidente',cadena([364267468,364267469]),3.3,2,0,['plaza'],[(0,15.4),(25,15.0),(36,15.0),(46,15.4),(62,16.7),(77,18.2),(92,19.4),(106,20.0)],tipo=3,porx=False),
 r('34 a la 26',cadena([1529766951,1591130264,364267463]),2.4,1,0,['plaza'],[(105,14.7),(96,14.9),(86.5,15.3)]),
 r('26 norte',cadena(NORTE),3.8,2,0,['caracas','cra13','cra10','cra7'],
   [(1795,54.4),(1788,54.0),(1629,42.7),(1623,42.4),(1535,40.9),(1495,40.1),(1428,38.0),(1388,37.7),(1372,38.1),(1356,39.1),(1340,40.1),(1324,41.0)],rango=((1866,7390),(994.3,7004.5))),
 r('26 sur',cadena(SUR),3.8,2,0,['caracas','cra13','cra10','cra7'],
   [(1257,40.6),(1290,41.15),(1320,41.1),(1384,38.0),(1395,37.8),(1428,38.4),(1488,40.2),(1532,41.0),(1620,42.4),(1633,42.8),(1786,53.2),(1796,54.0)],osm=cadena(SUR_OSM),rango=((960,7012),(1869,7408.5))),
 r('TM norte',recortar(cadena([509345551,231047524,1511147888,1551145994,1550699762,1538434736,1538434739,532780096]),(1885,7395.5),(990,7010)),1.95,1,1,['caracas','cra13','cra10','cra7'],[(1795,54.5),(1786,53.9),(1628,42.7),(1621,42.4),(1428,38.2),(1383,37.7),(1340,36.0),(1300,35.4),(1250,35.2)],rango=((1880,7396),(990,7010))),
 r('TM sur',recortar(cadena([1511147895,1538434740,1538434735,1550951725,509342122,1550958672,532780098,509345546,231048651]),(990,7020),(1885,7401.5)),1.95,1,1,['caracas','cra13','cra10','cra7'],[(1383,37.7),(1428,38.3),(1621,42.4),(1628,42.7),(1784,53.3),(1794,54.1)],rango=((990,7020),(1880,7401))),
 r('retorno, entrada',cadena([1550699763,231048292]),1.95,1,1,['retorno'],[(0,35.1),(45,34.8)],porx=False,rango=((1265.9,7163.3),(1252,7230.5)),tapa=((1265.9,7163.3),(1280,7206))),
 r('retorno, salida',cadena([509342126,509342120,1550958671,509342121]),1.95,1,1,['retorno'],[((1225,7250),34.6),((1293,7252),34.7),((1292.5,7219),34.8),((1286,7184),35.3)],porx=False,rango=((1225,7250),(1274.5,7157.2)),tapa=((1289,7264),(1274.5,7157.2))),
 r('retorno, vuelta',cadena([1550958670]),1.95,1,1,[],[(0,34.7),(48,34.6)],porx=False,tapa=((1293,7252.5),(1292.5,7252))),
 r('retorno, al oriente',cadena([653764189]),1.95,1,1,['retorno'],[(0,34.8),(40,35.5)],porx=False),
 r('retorno, cruce',cadena([509342123,1450783051]),1.95,1,1,['retorno'],[(11,35.4),(38,34.9)],porx=False),
 r('26 norte, segundo carril',cadena([509345547]),2.8,2,0,[],[],porx=False,rango=((1888,7393),(1842.2,7387.5))),
 r('Parque de la Independencia a la 26',cadena([31097145]),2.3,1,0,[],[],porx=False,rango=((1868,7380.5),(1842.2,7387.5))),
 r('26 sur, carril central',cadena([857647110]),2.4,1,0,[],[],porx=False,rango=((1824.6,7401.9),(1875,7405.5))),
 r('15 a la 26',cadena([1279636328]),2.3,1,0,[],[],porx=False,rango=((1071.2,7046.4),(1054.5,7021)),tapa=((1071.2,7046.4),(1060,7034))),
 r('26 sur, lateral',cadena([1225101988,1225101990]),2.8,2,0,[],[(1223.5,37.9),(1234,39.1),(1245,40.0),(1262,40.7),(1305,41.2)],rango=((1223.5,7149.3),(1247,7166))),
 r('26 a la 10',cadena([24367704]),2.6,1,0,['cra13'],[(0,38.0),(12,38.2)],porx=False),
 r('10 a la 26',cadena([532780111]),2.6,1,0,['cra13'],[(0,46.1),(15,45.9),(25,45.0),(42,43.2),(62,40.9),(74,39.7),(88,38.8),(104,38.0),(140,37.8)],porx=False),
 r('7 a la 26',cadena([88903184,1164685944]),2.6,1,0,['cra10'],[(1550,42.0),(1541,41.3),(1523,40.8),(1500,40.2),(1473,39.7)]),
 r('oreja de la 10',cadena([24367711]),2.6,1,0,[],[]),
 r('26 a la 7',cadena([231048665]),2.6,1,0,['cra10'],[(1495,40.4),(1533,41.0),(1551,41.6),(1562,42.4),(1583,44.4),(1602,46.7),(1615,48.2),(1624,48.8),(1642,49.1)]),
 r('26 norte a la 7',cadena([524156935,348453318]),2.4,1,0,['cra7'],[(0,49.05),(20,48.0),(33,47.2),(43,46.8),(54,47.2),(64,47.9),(74,48.4)],porx=False),
 r('7 a la 26 sur',cadena([404953469,524156938]),2.4,1,0,['cra7'],[(20,48.9),(30,48.2),(40,47.8),(50,47.9),(80,49.8)],porx=False),
 r('TM norte, Carrera 3',recortar(cadena([1102260896,231049114,509345551]),(2232.0,7682),(2035,7404)),1.95,1,1,['cra3a','cra3b'],[(42,70.1),(102,69.2),(154,68.2),(229,71.2),(235,71.5),(270,72.0),(327,70.6)],porx=False,tapa=((2226.6,7640),(2035,7404))),
 r('TM sur, Carrera 3',recortar(cadena([231048651,509345552,404646506]),(2035,7409.5),(2225,7672)),1.95,1,1,['cra3a','cra3b'],[(52,70.6),(110,72.0),(142,71.4),(150,71.1),(220,68.2)],porx=False,tapa=((2035,7409.5),(2221.2,7641.5))),
 # Troncal de la 10 y la Séptima: baja al sur de la 28 y sale al norte de la 31. En la estación, la cota que ya tenían sus cruces.
 r('TM al sur, Museo Nacional',cadena([252232868,1427222190,1427222191,1427222192,508879573]),1.95,1,1,['museo'],[((1453,6671),40.4),((1457,6690),40.1),((1478.8,6831.7),40.0),((1491.8,6877.2),39.95),((1524.5,7075),40.5),((1525.5,7100),40.7)],porx=False,rango=((1427,6540),(1519.5,7236))),
 r('TM al norte, Museo Nacional',cadena([294376932,1422394609,1422394608,1422394610,294376927]),1.95,1,1,['museo'],[((1530,7100),40.45),((1530.5,7080),40.3),((1505.2,6870.9),39.95),((1501.1,6844.6),40.0),((1462,6690),40.2),((1455,6664),40.9),((1450,6640),42.3),((1445.5,6621.6),43.6)],porx=False,rango=((1524,7228),(1431,6550))),
 r('Carrera 3 bajo la 1 Este',cadena([24456468,24456467]),3.6,2,0,['este'],[],porx=False,rango=((2213.6,7561.4),(2180,7451)),tapa=((2215.5,7535),(2217,7512))),
 r('Carrera 3 bajo la 1 Este, al oriente',cadena([857647111]),3.3,2,0,['este'],[],porx=False,rango=((2218.8,7514.9),(2213,7450)),tapa=((2218.8,7514.9),(2219,7512))),
 r('Carrera 3, conectante',cadena([24456471]),3.4,2,0,['cra3'],[],porx=False,rango=((2174,7530),(2285,7650)),tapa=((2200,7555),(2235,7587))),
]
# ------------------------------------------------ calzadas elevadas
# grupo, nombre, eje, corrimiento a la derecha de la marcha, semiancho, carriles, bus, cotas a mano y por qué dato van (0, x; 1, z; 2, metros recorridos).
# Las rampas son las del MDT (los terraplenes están medidos); el lomo libra 4,5 m sobre la calle de abajo.
NQS=[(6205,13.05),(6217,13.3),(6230,13.9),(6247,14.85),(6267,16.3),(6287,17.75),(6307,19.05),(6325,20.15),(6345,20.85),(6365,21.15),(6385,21.15),(6400,20.9),(6416,20.3),(6426,19.7),(6436,19.0),(6446,18.35),(6456,17.75),(6466,17.25),(6476,16.85),(6488,16.55),(6500,16.4),(6540,16.2)]
C25N=[(-484,18.7),(-478,19.25),(-465,20.05),(-445,21.0),(-425,21.85),(-405,22.6),(-385,23.2),(-365,23.55),(-345,23.7),(-320,23.65),(-300,23.45),(-287,23.05),(-267,22.15),(-247,21.15),(-227,20.35),(-207,19.7),(-190,19.3),(-165,19.1),(-128,19.1)]
C25S=[(-481,18.8)]+C25N[1:]
CRA5=[(7318,77.1),(7329,76.3),(7339,75.7),(7350,75.1),(7359,74.2),(7369,73.2),(7378,72.2),(7388,71.1),(7398,69.9),(7408,68.7),(7418,67.5),(7428,66.5),(7438,65.8),(7448,65.2),(7458,64.7),(7468,63.8),(7480,62.9),(7490,62.2),(7506,61.7)]
RAMPA5=[(0,77.9),(10,77.4),(20,76.7),(30,76.1),(40,75.6),(50,75.2),(60,74.6),(70,73.6),(80,72.8),(93,72.3),(110,72.0),(140,72.0),(165,72.2),(190,72.6),(212,72.95)]
TABLEROS=[
 ('Avenida Carrera 30','Calle 26, calzada al sur',cadena([24157165,1008972712,1008972713,1154793488]),1.4,6.3,4,0,NQS,1),
 ('Avenida Carrera 30','Calle 26, calzada al sur, salida',cadena([814671764]),0,6.3,4,0,NQS,1),
 ('Avenida Carrera 30','Calle 26, ramal al sur',cadena([908389539]),0,3.3,2,0,NQS,1),
 ('Avenida Carrera 30','Calle 26, calzada al norte',cadena([344882128,814671763,24157162]),1.0,5.7,4,0,NQS,1),
 ('Avenida Carrera 30','TransMilenio sobre la 26, al sur',cadena([143793311]),0,1.95,1,1,NQS,1),
 ('Avenida Carrera 30','TransMilenio sobre la 26, al norte',cadena([143793354]),0,1.95,1,1,NQS,1),
 ('Avenida Carrera 30','Avenida Calle 25 al occidente',recortar(cadena([1169148261,1054886469]),(-128,6637.1),(-484.2,6736)),0,3.9,2,0,C25N,0),
 ('Avenida Carrera 30','Avenida Calle 25 al oriente',cadena([24157154,1123352471]),0,3.9,2,0,C25S,0),
 ('Avenida Carrera 5','Carrera 5 sobre la 26',cadena([857676235,175957678,1016402139]),0,5.4,2,0,CRA5,1),
 ('Avenida Carrera 5','Rampa a la 26',cadena([88901387,175957675]),0,3.7,2,0,RAMPA5,2),
]
# ------------------------------------------------ suelo: lo que se aplana y las cotas de cada losa
TERRAPLENES=[[(-287,6222),(-240,6222),(-240,6322),(-289,6322)],[(-296,6376),(-246,6376),(-250,6440),(-262,6490),(-314,6490),(-306,6440)],
 [(-267,6655),(-186,6640),(-186,6670),(-262,6694)]]
OREJA=cadena([24157166])
def dentro(k):return POL[k]
LOSAS=[('caracas',lambda x,z:38.7+(z-7060)*.5/65),('cra13',lambda x,z:43.85),('cra10',lambda x,z:46.4+(z-7270)*.6/70)]
FRANJA7=LineString([(1630,7300),(1646,7372)]).buffer(8.5,cap_style='flat')

# Calles a ras junto a las obras: el suelo se asienta a su cota hasta unos metros más allá (semiancho, margen), para que
# ni el suavizado las monte en la ladera ni el relleno de la zanja vecina las levante.
ASIENTO=[(recortar(cadena([509345547]),(2109,7403.7),(1880,7392)),3.6,4.5),(recortar(cadena([88876524]),(2060,7401),(1868,7391)),3.6,4.5),(recortar(cadena([89578940]),(1352,7197.5),(1316,7172)),3,.5),(cadena([1014077990]),3.2,.5),(recortar(cadena([24456467]),(2213,7497),(2150,7419)),3.4,4.5),
 (recortar(cadena([857647111]),(2218,7497),(2200,7430)),3.3,3),(recortar(cadena([24456471]),(2139.3,7473.8),(2194,7550)),3.4,2),(recortar(cadena([24456471]),(2246,7595),(2282,7655)),3.4,3),
 (cadena([1164685946]),3.4,1.5),(recortar(cadena([375276756]),(2163.2,7551.5),(2218,7650)),3.4,1),(recortar(cadena([137335186]),(2144.5,7429.5),(2197,7512)),3.6,1.5),
 (recortar(cadena([509342126]),(1225,7250),(1276,7270)),2,2.5),(recortar(cadena([231048292]),(1279,7209),(1249,7231)),2,2.5),
 (cadena([24367695]),3.4,4.5),(cadena([88876538]),2.8,1),(recortar(cadena([31097145]),(1899,7343),(1866,7381)),2.4,3.5),(cadena([1012575506]),3.3,1),(cadena([88861463,175956260]),3.6,1.5),
 (recortar(cadena([857647110]),(1870,7405.2),(2111,7420.6)),2,2),(cadena([624477609,1012575511]),3.3,1)]
# Y las que van por el lomo de una ladera, que el suavizado hundía.
LOMOS=[(cadena([35508339]),3.4),(cadena([249087989]),3.4),(recortar(cadena([88876538]),(1303,7218),(1290,7305)),6),(recortar(cadena([1083001220,1013893181,857676235]),(1915.1,7298.7),(1919.5,7374)),5.4),(recortar(cadena([88901387]),(1918,7311),(1936,7378)),3.7),
 (recortar(cadena([1054886469,1169148260]),(-464,6730.5),(-560,6757.8)),3.9),(recortar(cadena([648041801,24157154]),(-548,6770),(-462,6739.6)),3.9)]
def perfil(q):
    p=muestrear(q['eje']);s=largos(p);n=len(p)
    y=np.array([np.median([mdt(x+u*d,z+v*d) for d in(-1.5,0,1.5)]) for k,(x,z) in enumerate(p) for u,v in[normal(p,k)]])
    cub=np.array([next((c for c in q['cub'] if POL[c].covers(Point(*a))),'') for a in p])
    duda=nd.binary_dilation(cub!='',iterations=3) if (cub!='').any() else np.zeros(n,bool)
    if q['manual']:
        m=[(min(range(n),key=lambda k:math.dist(p[k],a) if isinstance(a,tuple) else abs((p[k][0] if q['porx'] else s[k])-a)),c) for a,c in q['manual']]
        m.sort()
        for k,c in m:y[k]=c;duda[k]=False
        # Entre dos cotas a mano manda la recta.
        for (a,_),(b,_) in zip(m,m[1:]):duda[a+1:b]=True
    ok=~duda;y=np.interp(s,s[ok],y[ok]);y=suave(y,s,5)
    return p,s,y,cub

if __name__=='__main__':
    for q in RUTAS:q['p'],q['s'],q['y'],q['c']=perfil(q)
    # suelo cada 2 m
    P=2;S=M[:M.shape[0]//P*P,:M.shape[1]//P*P].reshape(M.shape[0]//P,P,M.shape[1]//P,P).mean((1,3))
    import shapely
    gx,gz=np.meshgrid(X0+P*(np.arange(S.shape[1])+.5)-.5,Z0+P*(np.arange(S.shape[0])+.5)-.5)
    pinta=lambda g:shapely.contains_xy(g,gx.ravel(),gz.ravel()).reshape(gx.shape)
    def suelo(hondas):
        """Membrana apoyada en lo que queda fuera de las obras."""
        T=S.copy()
        for e,w in LOMOS:
            p=muestrear(e,2);y=suave(np.array([mdt(*a) for a in p]),largos(p),6)
            for (x,z),v in zip(p,y):d=np.hypot(gx-x,gz-z)<w+4;T[d]=np.clip(T[d],v-.4,v+.4)
        calle=np.zeros(T.shape,bool)
        ejes_=[(w,margen,p,suave(np.array([mdt(*a) for a in p]),largos(p),6)) for e,w,margen in ASIENTO for p in[muestrear(e,2)]]
        for w,margen,p,y in ejes_:
            for (x,z),v in zip(p,y):d=np.hypot(gx-x,gz-z)<w+margen;T[d]=np.minimum(T[d],v+.3)
        for w,margen,p,y in ejes_:
            for (x,z),v in zip(p,y):d=np.hypot(gx-x,gz-z)<w;T[d]=v;calle|=d
        m=pinta(unary_union([LineString(a).buffer(w+6) for a,w in hondas if len(a)>1]+[Polygon(t) for t in TERRAPLENES]+[LineString(OREJA).buffer(9),POL['retorno'].buffer(3)]))
        # Lo que ya es plaza, parque o puente macizo en el MDT se conserva.
        m&=~pinta(unary_union([POL['plaza'].buffer(-3),Polygon([(1652,7333),(1793,7362),(1788,7405),(1652,7360)]).buffer(-1),POL['cra3a'].buffer(-1),POL['museo'].buffer(-3),POL['este'].buffer(-1),Polygon([(2207,7562),(2222,7562),(2222,7583),(2211,7583)])]))
        m&=~calle;fijo=np.zeros(m.shape,bool)
        for k,f in LOSAS:
            d=m&pinta(POL[k]);T[d]=f(gx[d],gz[d]) if k!='cra13' else 43.85;fijo|=d
        d=m&pinta(FRANJA7);T[d]=48.9+(gz[d]-7305)*.6/60;fijo|=d
        libre=m&~fijo;ix=-np.ones(m.shape,int);ix[libre]=np.arange(libre.sum())
        from scipy.sparse import coo_matrix
        from scipy.sparse.linalg import spsolve
        j,i=np.nonzero(libre);n=len(j);I,J,W=[],[],[];b=np.zeros(n)
        for dj,di in((1,0),(-1,0),(0,1),(0,-1)):
            a=np.clip(j+dj,0,m.shape[0]-1),np.clip(i+di,0,m.shape[1]-1);k=ix[a];d=k>=0
            I.append(np.nonzero(d)[0]);J.append(k[d]);W.append(-np.ones(d.sum()));b[~d]+=T[a][~d]
        A=coo_matrix((np.concatenate(W+[4*np.ones(n)]),(np.concatenate(I+[np.arange(n)]),np.concatenate(J+[np.arange(n)]))),shape=(n,n)).tocsc()
        T[libre]=spsolve(A,b);return T,m
    def cota(T,x,z):return mdt((x-X0+.5)/P-.5+X0,(z-Z0+.5)/P-.5+Z0,T)
    T,_=suelo([(recortar(q['p'],*q['tapa']) if q['tapa'] else q['p'],q['semi']) for q in RUTAS])
    # Sólo cuentan los tramos que de verdad van hundidos.
    def tramos(q,T,tope,cual='rango'):
        f=np.array([(T(*a) if callable(T) else cota(T,*a))-y for a,y in zip(q['p'],q['y'])])
        if q[cual]:
            l=LineString(q['p']);a,b=(l.project(Point(v)) for v in q[cual]);f=np.where((q['s']<a)|(q['s']>b),-1,f)
        h=nd.binary_closing(np.pad(f>tope,20),iterations=8)[20:-20]|(q['c']!='');l,n=nd.label(h)
        return [(np.nonzero(l==k)[0][0],np.nonzero(l==k)[0][-1]) for k in range(1,n+1)],f
    T,masc=suelo([(q['p'][a:b+1],q['semi']) for q in RUTAS for a,b in tramos(q,T,.35,'tapa')[0] if b-a>3])
    # Bajo cada losa quedan 4,9 m libres.
    for q in RUTAS:
        for k in np.nonzero(q['c']!='')[0]:
            x,z=q['p'][k];d=np.hypot(gx-x,gz-z)<q['semi']+(7 if q['c'][k]=='retorno' else 3);T[d]=np.maximum(T[d],q['y'][k]+(4.9 if q['c'][k][:4]=='cra3' else 5.35))
    # Taludes del foso del retorno: quiebre más suave, para que el piso de concreto no asome en dientes entre el pasto.
    ablanda=nd.gaussian_filter(T,4);peso=nd.gaussian_filter(((gx>1166)&(gx<1288)&(((gz>7257)&(gz<7296))|((gz>7188)&(gz<7214)&(gx<1258)))).astype(float),2.5)
    T=T+(ablanda-T)*peso
    # ---------------------------------------- suelo, una muestra cada 8 m
    F=lambda A,s=2.1:nd.gaussian_filter(A,s)
    ALISADO=unary_union([LineString(e).buffer(w+30) for w,e in json.loads((SAL/'franja_26.json').read_text())['alisar']])
    g0,g1=F(S),F(T);foso=F(T,2.1);filas=[]
    # El retorno de TransMilenio es un foso de 40 m: el spline del juego lo dejaba 1,5 m menos hondo. Se le entrega
    # a ese pedazo la muestra que, ya suavizada, da la cota medida.
    ax=np.arange(math.ceil((X0+20)/8),math.floor((X0+M.shape[1]-20)/8));az=np.arange(math.ceil((Z0+20+115)/8),math.floor((Z0+M.shape[0]-20+115)/8))
    meta=np.array([[cota(g1,x*8,z*8-115) for x in ax] for z in az]);G=meta.copy()
    X,Z=np.meshgrid(ax*8,az*8-115);R=(X>1096)&(X<1304)&(Z>7196)&(Z<7276)&((X<1216)|(Z>7224));meta[R]=np.array([[cota(foso,x*8,z*8-115) for x in ax] for z in az])[R]
    for _ in range(1):
        P_=np.pad(G,1,mode='edge');K=(P_[:,:-2]+4*P_[:,1:-1]+P_[:,2:])/6;K=(K[:-2]+4*K[1:-1]+K[2:])/6;G[R]+=(meta-K)[R]
    for z in range(math.ceil((Z0+20+115)/8),math.floor((Z0+M.shape[0]-20+115)/8)):
        act=None
        for x in range(math.ceil((X0+20)/8),math.floor((X0+M.shape[1]-20)/8)):
            a,b=cota(g0,x*8,z*8-115),G[z-az[0],x-ax[0]]
            # También lo que franja_26.json alisa: relieve_ideca.mjs deja ahí otra cota.
            if abs(a-b)<.04 and not ALISADO.covers(Point(x*8,z*8-115)):act=None;continue
            if act is None:act=[z,x,[]];filas.append(act)
            act[2].append(round(b*40))
    (SAL/'suelo_26.json.gz').write_bytes(gzip.compress(json.dumps(filas,separators=(',',':')).encode(),9,mtime=0))
    print('muestras de suelo',sum(len(f[2]) for f in filas))
    # El suelo tal como lo interpola el juego (spline cúbico sobre las muestras).
    def juego(x,z):return float(nd.map_coordinates(G,[[(z+115)/8-az[0]],[x/8-ax[0]]],order=3,prefilter=False,mode='nearest')[0])
    for q in RUTAS:
        t,f=tramos(q,juego,.05);q['tramos']=[(max(0,a-3),min(len(f)-1,b+3)) for a,b in t if f[a:b+1].max()>.4];q['f']=f
        g=np.abs(np.diff(q['y'])/np.maximum(np.diff(q['s']),.1))
        if '--perfiles' in sys.argv:print(' '.join(f"{a:.0f}/{x:.0f}:{y:.1f}{'c' if c else ''}" for a,(x,z),y,c in list(zip(q['s'],q['p'],q['y'],q['c']))[::3]))
        print(q['nombre'],'en',np.round(q['p'][int(g.argmax())]),[(round(q['p'][a][0]),round(q['p'][b][0])) for a,b in q['tramos']],'hondo máx %.1f'%f.max(),'pend máx %.1f%%'%(100*g.max()),'libre en cubierta %.1f'%(f[q['c']!=''].min() if (q['c']!='').any() else 0))
    # ---------------------------------------- piezas: una sola cubierta por pieza y ancho por estación
    EJES=[]
    for i,q in enumerate(RUTAS):
        for a,b in q['tramos']:EJES.append((i,LineString(q['p'][a:b+1]),a,b))
    def cruza(j,pt):
        """Distancia al eje j, su lado y su cota en el punto más cercano; None si queda fuera de sus tramos."""
        mejor=None
        for k,l,a,b in EJES:
            if k!=j:continue
            d=l.distance(pt)
            if mejor is None or d<mejor[0]:
                s=l.project(pt)
                if 0<s<l.length or d<.2:
                    c=l.interpolate(s);mejor=(d,c.x,c.y,float(np.interp(RUTAS[j]['s'][a]+s,RUTAS[j]['s'],RUTAS[j]['y'])),float(np.interp(RUTAS[j]['s'][a]+s,RUTAS[j]['s'],RUTAS[j]['w'])))
        return mejor
    for q in RUTAS:q['w']=np.full(len(q['p']),q['semi'])
    # La calzada mixta cede ante el carril de TransMilenio y ante otra que baja a su lado; donde se juntan, se abren.
    for i,q in enumerate(RUTAS):
        if q['bus']:continue
        w=np.full(len(q['p']),9.)
        amplio=5.2 if q['nombre'] in('26 norte','26 sur') else q['semi']
        for k,pt in enumerate(q['p']):
            w[k]=amplio if q['p'][k][0]<1235 else q['semi']
            for j,o in enumerate(RUTAS):
                if j==i:continue
                c=cruza(j,Point(*pt))
                if c and c[0]>3.4 and c[0]<w[k]+o['semi']+.3 and abs(c[3]-q['y'][k])<4.5:
                    u,v=normal(q['p'],k)
                    if abs((c[1]-pt[0])*u+(c[2]-pt[1])*v)>.8*c[0]:w[k]=min(w[k],max(2.3,c[0]-min(o['semi'],3.)-.3))
        q['w']=np.round(nd.uniform_filter1d(nd.minimum_filter1d(w,11),9),2)
    piezas=[];seps=[]
    for i,q in enumerate(RUTAS):
        for a,b in q['tramos']:
            l,n=nd.label(q['c'][a:b+1]!='');g=[(a+np.nonzero(l==k)[0][0],a+np.nonzero(l==k)[0][-1]) for k in range(1,n+1)]
            cortes=[a]+[int((u[1]+v[0])//2) for u,v in zip(g,g[1:])]+[b]
            for m,n in zip(cortes,cortes[1:]):
                cu=[t for t in range(m,n+1) if q['c'][t]!='']
                piezas.append(dict(ruta=i,nombre=q['nombre'],ancho=float(q['semi']),carriles=q['carriles'],bus=q['bus'],
                    entrada=int(cu[0]-m) if len(cu)>1 else 0,salida=int(cu[-1]-m) if len(cu)>1 else 0,de=m,a=n))
    for P_ in piezas:
        q=RUTAS[P_['ruta']];P_['eje']=[]
        for k in range(P_['de'],P_['a']+1):
            x,z=q['p'][k];u,v=normal(q['p'],k);lados=0
            for bit,sg in((1,-1),(2,1)):
                w=q['w'][k];pt=(x+sg*u*(w+.45),z+sg*v*(w+.45));mejor=None
                for j,o in enumerate(RUTAS):
                    if j==P_['ruta']:continue
                    c=cruza(j,Point(*pt))
                    if not c or c[4]<.1:continue
                    g=c[0]-c[4]
                    if g+.45<.14 and abs(c[3]-q['y'][k])<2.5:lados|=bit
                    # Vecino de costado a menos de 7 m: separador entre los dos.
                    t=(c[1]-x)*u*sg+(c[2]-z)*v*sg
                    if g<9.5 and t>.85*math.dist((x,z),(c[1],c[2])) and (mejor is None or g<mejor[0]):mejor=(g,j,c)
                if mejor and not lados&bit:
                    g,j,c=mejor;n=g+.45-.02;med=w+.01+n/2
                    # Que no quede otra calzada en medio.
                    if n>.05 and cota(T,x+sg*u*med,z+sg*v*med)-min(q['y'][k],c[3])>.12:
                        lados|=bit
                        if not any({t[0],t[1]}=={P_['ruta'],j} and t[0]!=P_['ruta'] and math.dist(t[5:7],(x+sg*u*med,z+sg*v*med))<2.6 for t in seps):
                            seps.append((P_['ruta'],j,k,sg,P_['de'],round(x+sg*u*med,2),round(z+sg*v*med,2),round(q['y'][k],2),round(c[3],2),round(n/2,2),1 if q['c'][k]!='' else 0))
            P_['eje'].append([round(x,2),round(z,2),round(float(q['y'][k]),2),lados,float(q['w'][k])])
    grupos=[];ultimo={}
    for r_ in seps:
        i=(r_[0],r_[1],r_[3]);g=ultimo.get(i)
        if g and r_[2]-g['k'] in(0,1):
            if r_[2]!=g['k']:g['eje'].append(list(r_[5:]));g['k']=r_[2]
        else:g=ultimo[i]=dict(k=r_[2],eje=[list(r_[5:])]);grupos.append(g)
    grupos=[g['eje'] for g in grupos if len(g['eje'])>1]
    # Lo que quede abierto entre las calzadas de una misma zanja, para revisarlo.
    from shapely import make_valid
    huella=[]
    for P_ in piezas:
        e=P_['eje']
        for a,b in zip(e,e[1:]):huella.append(LineString([a[:2],b[:2]]).buffer(max(a[4],b[4])+.12,cap_style='flat'))
        huella+=[Point(a[:2]).buffer(a[4]+.05) for a in e[1:-1]]
    for e in grupos:
        for a,b in zip(e,e[1:]):huella.append(LineString([a[:2],b[:2]]).buffer(max(a[4],b[4])+.02,cap_style='flat'))
        huella+=[Point(a[:2]).buffer(a[4]) for a in e[1:-1]]
    U=make_valid(unary_union(huella))
    # Un costado sin muro tiene que dar a otra calzada o a un separador; si no, se le devuelve el muro.
    from shapely.prepared import prep
    V_=prep(U.buffer(.05));vueltos=0
    for P_ in piezas:
        q=RUTAS[P_['ruta']]
        for n,e in enumerate(P_['eje']):
            u,v=normal(q['p'],P_['de']+n)
            for bit,sg in((1,-1),(2,1)):
                if e[3]&bit and not V_.contains(Point(e[0]+sg*u*(e[4]+.32),e[1]+sg*v*(e[4]+.32))):e[3]-=bit;vueltos+=1
    print('costados con muro devuelto',vueltos)
    # Las islas donde se juntan los carriles del retorno: piso liso, como la zona neutra pintada que hay allá.
    # Cada una se corta en tajadas a lo largo de su lado mayor.
    from shapely.affinity import rotate
    isla=Polygon([(1250,7150),(1345,7185),(1345,7222),(1285,7222),(1250,7180)])
    hueco=U.buffer(5,join_style='mitre').buffer(-5.05,join_style='mitre').intersection(isla).difference(U.buffer(.02))
    # Y las cuñas de menos de 2,6 m donde se abre o se junta una calzada: por el costado sin muro se veía el fondo.
    bocas=[]
    for P_ in piezas:
        q=RUTAS[P_['ruta']];e=P_['eje']
        for n in range(1,len(e)):
            a,b=e[n-1],e[n]
            for bit,sg in((1,-1),(2,1)):
                if not (a[3]|b[3])&bit:continue
                for t in np.arange(.1,1,.2):
                    u,v=normal(q['p'],P_['de']+n);w=a[4]+(b[4]-a[4])*t+.45;bocas.append(Point(a[0]+(b[0]-a[0])*t+sg*u*w,a[1]+(b[1]-a[1])*t+sg*v*w))
    from shapely import STRtree
    arbol=STRtree(bocas)
    # Donde el vecino es un separador alto (dos calzadas a distinta cota) va muro, no piso.
    altos=unary_union([LineString([a[:2],b[:2]]).buffer(max(a[4],b[4])+.3) for e in grupos for a,b in zip(e,e[1:]) if abs(a[2]-a[3])>1 or abs(b[2]-b[3])>1])
    cunas=[h for h in getattr(U.buffer(1.3,join_style='mitre').buffer(-1.32,join_style='mitre').difference(U.buffer(.02)),'geoms',[]) if h.geom_type=='Polygon' and h.area>.12 and not isla.covers(h.representative_point()) and not altos.intersects(h) and len(arbol.query(h.buffer(.2),predicate='intersects'))]
    print('cuñas con piso',len(cunas),'%.0f m2'%sum(h.area for h in cunas))
    nuevos=[]
    for h in [h for h in getattr(hueco,'geoms',[hueco]) if h.geom_type=='Polygon' and h.area>=.8]+cunas:
        q=list(h.minimum_rotated_rectangle.exterior.coords);a,b=max(zip(q,q[1:]),key=lambda e:math.dist(*e));ang=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))
        c=h.centroid;H=rotate(h,-ang,origin=c);x0,_,x1,_=H.bounds;n=max(2,math.ceil((x1-x0)/1.5));e=[]
        for k in range(n+1):
            x=min(x1-.05,max(x0+.05,x0+(x1-x0)*k/n));g=H.intersection(LineString([(x,-1e4),(x,1e4)]))
            g=[p_ for p_ in getattr(g,'geoms',[g]) if p_.geom_type=='LineString']
            if not g:continue
            p_=max(g,key=lambda l:l.length);z=p_.interpolate(.5,normalized=True);w=max(.12,p_.length/2+.12);r0=rotate(Point(x,z.y),ang,origin=c)
            y=min((math.dist(e_[:2],(r0.x,r0.y)),e_[2]) for P_ in piezas for e_ in P_['eje'] if cota(T,*e_[:2])-e_[2]>1)[1]
            e.append([round(r0.x,2),round(r0.y,2),round(y,2),round(y,2),round(w,2),1 if any(POL[c_].covers(r0) for c_ in POL) else 0,1])
        if len(e)>1:nuevos.append(e)
    grupos+=nuevos
    libre=[h for h in getattr(U.buffer(1.5,join_style='mitre').buffer(-1.6,join_style='mitre').difference(U),'geoms',[])]
    for h in libre:
        c=h.representative_point()
        if h.area>4 and not isla.covers(c):print('  abierto %.0f m2 en (%.0f,%.0f), suelo a %.1f'%(h.area,c.x,c.y,cota(T,c.x,c.y)))
    chain=[dict(nombre=q['nombre'],bus=q['bus'],tipo=q['tipo'],osm=[[round(x,1),round(z,1)] for x,z in q['osm']],eje=[[round(x,2),round(z,2)] for x,z in q['p']],cub=[1 if c else 0 for c in q['c']],w=[float(v) for v in q['w']],tramos=[[int(a),int(b)] for a,b in q['tramos']]) for q in RUTAS]
    tabs=[]
    for g,n,e,corre,w,carr,bus,cotas,dato in TABLEROS:
        p=muestrear(correr(e,corre) if corre else e,3.6);d=np.array([a[dato] for a in p] if dato<2 else largos(p));cotas=sorted(cotas)
        # Promedio de 14 m sobre la curva de cotas, no sobre las estaciones: dos tableros seguidos empalman.
        y=np.mean([np.interp(d+k,[a for a,_ in cotas],[b for _,b in cotas]) for k in np.linspace(-7,7,15)],0)
        tabs.append(dict(grupo=g,nombre=n,carriles=carr,semi=w,bus=bus,osm=[[round(x,1),round(z,1)] for x,z in e],eje=[[round(x,2),round(z,2),round(float(v),2)] for (x,z),v in zip(p,y)]))
    json.dump(dict(oreja=[[round(x,2),round(z,2)] for x,z in muestrear(OREJA,3.6)],tableros=tabs,fuente='OSM (ODbL) y MDT 2025 de IDECA (CC BY 4.0). Lo escribe source/cruces/26_datos.py',
        piezas=[{k:v for k,v in p_.items() if k not in('de','a')} for p_ in piezas],separadores=grupos,rutas=chain),open(SAL/'26.json','w'),separators=(',',':'),ensure_ascii=False,default=float)
    print(len(piezas),'piezas',len(grupos),'separadores',(SAL/'26.json').stat().st_size)
