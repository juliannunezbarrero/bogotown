"""Bosque, setos, muros y patios. Lo corre datos.py con sus variables."""
T={};Fa={};S={};W={};B={};Pi={};X_={}
MIO=Polygon(LINDERO);solidos=unary_union([q[0] for o in OBRAS for q in o['V']]);casas=unary_union([solidos]+ajenos)
# Árboles del mapa que quedaban dentro de un volumen, de la portería o de un patio.
patios=unary_union([rotate(Polygon([(x-w/2,z-f/2),(x+w/2,z-f/2),(x+w/2,z+f/2),(x-w/2,z+f/2)]),math.degrees(g),origin=(x,z)) for _,_,x,z,g,w,f in PATIOS])
libre=prep(unary_union([solidos.buffer(3.2),patios.buffer(.5),Polygon(PORTERIA).buffer(1.2)]));viejos=[]
for c,d in D.items():
    for a in d[3]:
        x,z=a[0]/10,a[1]/10
        if libre.contains(Point(x,z)):X_.setdefault(c,[]).append([x,z])
        else:viejos.append((x,z))
# Bosque: el mapa trae menos de la mitad de las copas que muestra la aérea al oriente de las casas.
aire=prep(unary_union([casas.buffer(4.5),calzada.buffer(3.4),patios.buffer(3),Polygon(PORTERIA).buffer(3)]+[Polygon(q) for q in CLAROS]));puestos=[]
for c,meta in BOSQUE.items():
    i,j=map(int,c.split('_'));tipos=[a for a in D[c][3] if len(a)>2 and a[2]>7];n=t=0;hay=len(D[c][3])-len(X_.get(c,[]))
    while n<min(meta,250-hay) and t<14000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z)
        if not MIO.contains(p) or aire.contains(p) or any(abs(x-a)<5 and abs(z-b)<5 and math.dist((x,z),(a,b))<4.4 for a,b in viejos+puestos):continue
        a=tipos[int(azar(t,9)*len(tipos))];puestos.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),R(a[2]*(.85+.3*azar(t,11))),a[3]]+([a[4]] if len(a)>4 and a[4] is not None else []))
    print(c,'árboles nuevos',n,'de',hay,'que había')
tabu=prep(unary_union([casas.buffer(.5),calzada.buffer(2.95)]))
def partido(l,paso=9):
    g=LineString(l);n=max(1,round(g.length/paso));return [(g.interpolate(k/n,normalized=True).coords[0],g.interpolate((k+1)/n,normalized=True).coords[0]) for k in range(n)]
for l,w,h in SETOS:
    for a,b in partido(l):
        if tabu.intersects(LineString([a,b]).buffer(w/2)):print('seto fuera',a);continue
        S.setdefault(celda((a[0]+b[0])/2,(a[1]+b[1])/2),[]).append([R(v) for v in (*a,*b,w,h)])
for x,z,X,Z,h in MUROS:
    if tabu.intersects(LineString([(x,z),(X,Z)]).buffer(.17)):print('muro fuera',x,z);continue
    W.setdefault(celda((x+X)/2,(z+Z)/2),[]).append([x,z,X,Z,h])
for q in PATIOS:Pi.setdefault(celda(q[2],q[3]),[]).append(q)
