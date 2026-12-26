# Compila los edificios modelados desde fotos (un módulo .js y una ficha .json por predio) a un archivo por
# sector: dist/edificios/<celda>.bin (JSON con gzip) y <celda>.webp (logos y letreros).
# Después, ejecutar node source/versionar_celdas.mjs y python3 source/versionar_modulos.py.
# Uso: python3 source/edificios_foto/compilar.py [carpeta]      (necesita pillow, node y Google Chrome)
# Con una carpeta sólo recompila los sectores que toca, y deja los demás como están.
# Caras: las rectangulares van como [n,mat,color,a0,a1,b0,b1,p] y las demás con sus doce coordenadas, en
# centímetros y de mayor a menor. `cortes` dice cuántas se dibujan de lejos (nivel 0) y a media distancia (1).
import sys,os,json,glob,re,html,shutil,subprocess,tempfile,gzip,math,collections
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__));R=A+'/../..';NODE=os.environ.get('NODE','node')
FIN=R+'/dist/edificios';SAL=tempfile.mkdtemp()  # se publica sólo si todo compiló
MAT=['concreto','ladrillo','liso','vidrio','metal'];AN=2048
EJE={'frente':(2,-1),'fondo':(2,1),'izq':(0,-1),'der':(0,1)}
# Celda y rótulos genéricos de cada predio.
celda={};avisos={}
for f in glob.glob(R+'/dist/ciudad/*.bin')+glob.glob(R+'/dist/ciudad/norte/*.bin')+glob.glob(R+'/dist/ciudad/urbana/*.bin'):  # si se repiten, manda la urbana, como en el juego
    try:d=json.loads(gzip.decompress(open(f,'rb').read()))
    except Exception:continue
    k=os.path.basename(f)[:-4]
    if not re.fullmatch(r'-?\d+_-?\d+',k):continue
    for e in d[1]:celda[str(e[0])]=(k,[(x/10,z/10) for x,z in e[3]])
    avisos[k]=[(q[0]/10,q[1]/10) for q in (d[6] if len(d)>6 else [])]
def cerca(p,r,m):
    dentro=False
    for (ax,az),(bx,bz) in zip(r,r[1:]+r[:1]):
        dx,dz=bx-ax,bz-az;l=dx*dx+dz*dz or 1;t=max(0,min(1,((p[0]-ax)*dx+(p[1]-az)*dz)/l))
        if math.hypot(p[0]-ax-t*dx,p[1]-az-t*dz)<m:return True
        if (az>p[1])!=(bz>p[1]) and p[0]<(bx-ax)*(p[1]-az)/(bz-az)+ax:dentro=not dentro
    return dentro
def resolver(f):
    c=json.load(open(f));s=tempfile.mktemp('.json')
    subprocess.run([NODE,A+'/revisar.mjs',f[:-5]+'.js',s,str(c['ancho']),str(c['fondo']),str(c['pisos'])],capture_output=True)
    r=json.load(open(s));os.remove(s)
    assert r['ok'],(f,r['fallos'])
    return os.path.basename(f)[:-5],c,r
def apoyo(r,g):  # plano sobre el que descansa el letrero: la cara más salida y ancha que tapa su centro
    e,s=EJE[g['cara']];o=0 if e==2 else 2;m=None;an=(g['a1']-g['a0'])*(g['y1']-g['y0'])
    for fx in(.2,.5,.8):
        a=g['a0']+(g['a1']-g['a0'])*fx;y=(g['y0']+g['y1'])/2
        for q in r['caras']:
            if not q['n'] or q['n'][e]!=s:continue
            U=[v[o] for v in q['p']];Y=[v[1] for v in q['p']];p=q['p'][0][e]
            if min(U)<=a<=max(U) and min(Y)<=y<=max(Y) and abs(p-g['p'])<=1.5 and (max(U)-min(U))*(max(Y)-min(Y))>=.8*an and (m is None or p*s>m*s):m=p
    return m
def rotulo_perfil(g,r):
    # Perfil en planta, de izquierda a derecha visto desde la calle. Un solo
    # dibujo en el atlas aunque el soporte recorra varias caras de una cornisa.
    perfil=g['perfil'];tramos=[]
    y=(g['y0']+g['y1'])*.5
    for (x,z),(x1,z1) in zip(perfil,perfil[1:]):
        largo=math.hypot(x1-x,z1-z)
        if largo<.03:raise ValueError(f'Tramo de rótulo degenerado en {(x,z)}')
        u,v=(x1-x)/largo,(z1-z)/largo
        # Intersectar la malla con una horizontal a media altura del rótulo.
        apoyado=False
        for q in r['caras']:
            pts=q['p'];corte=[]
            for a,b in zip(pts,pts[1:]+pts[:1]):
                if (a[1]>y)==(b[1]>y):continue
                f=(y-a[1])/(b[1]-a[1])
                px=a[0]+f*(b[0]-a[0])-x;pz=a[2]+f*(b[2]-a[2])-z
                corte.append((px*u+pz*v,px*v-pz*u))
            if len(corte)!=2:continue
            (a,h),(b,k)=sorted(corte)
            if a<=largo*.5<=b and b-a>.001 and abs(h+(k-h)*(largo*.5-a)/(b-a))<.10:
                apoyado=True;break
        if not apoyado:raise ValueError(f'Rótulo sin fachada en {(x,z,x1,z1,y)}')
        tramos.append((x,z,u,v,largo))
    if not tramos:raise ValueError('Perfil vacío')
    ancho=sum(t[4] for t in tramos)
    # Las uniones comparten vértices incluso en los paneles curvos.
    puntos=[]
    for i,(x,z) in enumerate(perfil):
        u,v=tramos[max(0,i-1)][2:4];w,k=tramos[min(i,len(tramos)-1)][2:4]
        n=math.hypot(v+k,u+w)
        puntos.append((x+.025*(v+k)/n,z-.025*(u+w)/n))

    def detalle(q):
        if any(y<g['y0']-.08 or y>g['y1']+.08 for x,y,z in q['p']):return False
        for px,_,pz in q['p']:
            for x,z,u,v,largo in tramos:
                dx,dz=px-x,pz-z
                if -.08<=dx*u+dz*v<=largo+.08 and .003<dx*v-dz*u<.30:break
            else:return False
        return True
    r['caras']=[q for q in r['caras'] if not detalle(q)]
    return dict(g=g,ancho=ancho,puntos=puntos)

def letreros(c,r):
    P=[];quita=set();manuales=[]
    for g in c['logos']:
        if 'perfil' not in g:continue
        g['logo']=True
        manuales.append(rotulo_perfil(g,r))
        quita.update(g.get('reemplaza',[]))
    for g in c['logos']:
        if 'perfil' in g:continue
        g['a0'],g['a1']=sorted((g['a0'],g['a1']));g['y0'],g['y1']=sorted((g['y0'],g['y1']));g['logo']=True
        if g['a1']-g['a0']<.15 or g['y1']-g['y0']<.1:continue
        reemplaza=g.get('reemplaza') or []
        g['soporte']=apoyo(r,g)
        if g['soporte'] is None and len(reemplaza)==1:
            k=reemplaza[0]
            if isinstance(k,int) and 0<=k<len(r['avisos']):
                a=r['avisos'][k]
                if a['lado']==g['cara']:
                    candidato={**g,**{v:a[v] for v in ('a0','a1','y0','y1','p')}}
                    candidato['soporte']=apoyo(r,candidato)
                    if candidato['soporte'] is not None:g=candidato
        if g['soporte'] is None:continue
        # Sólo retirar el aviso original cuando tiene un reemplazo sobre la fachada.
        quita.update(k for k in reemplaza if isinstance(k,int))
        P.append(g)
    pisa=lambda a,g:a['cara']==g['cara'] and abs(a['p']-g['p'])<1.2 and min(a['a1'],g['a1'])-max(a['a0'],g['a0'])>.3*(a['a1']-a['a0']) and min(a['y1'],g['y1'])-max(a['y0'],g['y0'])>.3*(a['y1']-a['y0'])
    T=[]
    for k,a in enumerate(r['avisos']):
        g=dict(a,cara=a['lado'],logo=False)
        if k in quita or any(pisa(g,h) for h in P) or not a['texto'].strip() or a['a1']-a['a0']<.3 or a['y1']-a['y0']<.12:continue
        W,H=(a['a1']-a['a0'])*100,(a['y1']-a['y0'])*100;z=min(H*.72,W*.92/max(1,len(a['texto']))/.6)
        g['svg']=f'<svg viewBox="0 0 {W:.0f} {H:.0f}"><rect width="100%" height="100%" fill="#{a["fondo"]:06x}"/><text x="{W/2:.1f}" y="{H/2+z*.35:.1f}" font-family="Arial" font-weight="700" font-size="{z:.1f}" text-anchor="middle" fill="#{a["tinta"]:06x}">{html.escape(a["texto"])}</text></svg>';T.append(g)
    S=[]
    for g in P+T:
        m=g['soporte'] if g['logo'] else apoyo(r,g)
        if m is None:continue
        e,s=EJE[g['cara']];o=0 if e==2 else 2
        # El dibujo reemplaza las piezas sueltas con que el modelo había armado el mismo logo.
        def sobra(q):
            U=[v[o] for v in q['p']];Y=[v[1] for v in q['p']];Z=[(v[e]-m)*s for v in q['p']]
            return g['logo'] and min(U)>=g['a0']-.12 and max(U)<=g['a1']+.12 and min(Y)>=g['y0']-.12 and max(Y)<=g['y1']+.12 and min(Z)>.004 and max(Z)<.6
        fuera=[q for q in r['caras'] if sobra(q)]
        if fuera:
            r['caras']=[q for q in r['caras'] if not sobra(q)]
        S.append(dict(g=g,p=m+s*.035))
    return S+manuales
def empacar(S,ppm,alto):
    x=y=al=0
    for t in S:
        w=t['ancho'] if 'puntos' in t else t['g']['a1']-t['g']['a0'];h=t['g']['y1']-t['g']['y0'];k=min(ppm*(1 if t['g']['logo'] else .7),700/w,400/h);t['w'],t['h']=max(8,round(w*k)),max(6,round(h*k))
    for t in sorted(S,key=lambda t:-t['h']):
        if x+t['w']+8>AN:x=0;y+=al+8;al=0
        t['x'],t['y']=x+4,y+4;x+=t['w']+8;al=max(al,t['h'])
    return y+al+8<=alto
def atlas(k,S):
    ppm=110;alto=1024
    if not empacar(S,ppm,alto):
        alto=2048
        while not empacar(S,ppm,alto):ppm*=.94
    # Recortar sólo el margen transparente, conservando los píxeles de cada letrero.
    ancho=min(AN,16*((max(t['x']+t['w'] for t in S)+23)//16))
    alto=min(alto,16*((max(t['y']+t['h'] for t in S)+23)//16))
    H=['<!doctype html><meta charset=utf8><style>body{margin:0;background:transparent}svg{position:absolute;overflow:hidden}</style>']
    for t in S:
        vb=re.search(r'viewBox\s*=\s*["\']([^"\']+)',t['g']['svg']);vb=vb.group(1) if vb else '0 0 100 100'
        H.append(re.sub(r'<svg\b[^>]*>',f'<svg viewBox="{vb}" preserveAspectRatio="none" style="left:{t["x"]}px;top:{t["y"]}px" width="{t["w"]}" height="{t["h"]}">',t['g']['svg'],count=1))
    d=tempfile.mkdtemp();open(d+'/a.html','w').write('\n'.join(H))
    subprocess.run([NODE,A+'/captura_atlas.mjs',d+'/a.html',d+'/a.png',str(ancho),str(alto)],check=True)
    Image.open(d+'/a.png').convert('RGBA').save(f'{SAL}/{k}.webp',quality=82,method=6);return ancho,alto
cm=lambda v:round(v*100)
def cara(q):
    p=q['p'];n=q['n'];m=MAT.index(q['m']) if q['m'] in MAT else 2
    U=[p[1][i]-p[0][i] for i in range(3)];V=[p[2][i]-p[1][i] for i in range(3)];x=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]];ar=math.hypot(*x)
    if n and sorted(map(abs,n))==[0,0,1]:
        e=[abs(v) for v in n].index(1);o=[i for i in range(3) if i!=e];a=sorted({cm(v[o[0]]) for v in p});b=sorted({cm(v[o[1]]) for v in p})
        if len(a)==2 and len(b)==2 and len({cm(v[e]) for v in p})==1:return ar,[e*2+(n[e]>0),m,q['c'],*a,*b,cm(p[0][e])]
    return ar,[6 if not n else 7,m,q['c'],*[cm(v) for w in p for v in w]]+([round(v,2) for v in n] if n else [])
J=sorted(glob.glob(A+'/*/*.json'));de=lambda f:celda[os.path.basename(f)[:-5]][0];TODAS=sorted({de(f) for f in J})
if len(sys.argv)>1:
    tocadas={de(f) for f in J if os.path.basename(os.path.dirname(f))==sys.argv[1]};assert tocadas,'carpeta vacía'
    J=[f for f in J if de(f) in tocadas]
with ThreadPoolExecutor(8) as ex:T=list(ex.map(resolver,J))
C=collections.defaultdict(list)
for i,c,r in T:C[celda[i][0]].append((i,c,r))
tot=collections.Counter()
# Por columnas y no por filas: el mismo contenido pesa un tercio menos en gzip y se lee sin crear una lista por cara.
def columnas(caras):
    C=[[] for _ in range(18)]
    for q in caras:
        for j,v in enumerate(q):C[j].append(v)
    return C
for k,L in sorted(C.items()):
    S=[];ed={}
    for i,c,r in L:
        s=letreros(c,r);[t.update(id=i) for t in s];S+=s
        F=sorted((x for x in map(cara,r['caras']) if x[0]>1e-4),key=lambda x:-x[0]);n0=sum(a>=1.6 for a,_ in F);n1=sum(a>=.2 for a,_ in F);m=c['marco']
        ed[i]=dict(o=m['origen'],d=m['derecha'],f=m['fondo'],cortes=[n0,n1],columnas=columnas([q for _,q in F]),logos=[]);tot['n0']+=n0*2;tot['n1']+=n1*2;tot['n2']+=len(F)*2
    ancho,alto=atlas(k,S) if S else (0,0)
    for t in S:
        g=t['g'];u=[t['x']/ancho,(t['x']+t['w'])/ancho];v=[1-(t['y']+t['h'])/alto,1-t['y']/alto]
        if 'puntos' in t:
            puntos=t['puntos'];largos=[math.dist(a,b) for a,b in zip(puntos,puntos[1:])]
            total=sum(largos);inicio=0
            for a,b,largo in zip(puntos,puntos[1:],largos):
                fin=inicio+largo
                uv=[u[0]+(u[1]-u[0])*w/total for w in (inicio,fin)]
                ed[t['id']]['logos'].append([8,*map(cm,a),*map(cm,b),cm(g['y0']),cm(g['y1']),*[round(w,5) for w in uv+v]])
                inicio=fin
            continue
        e,s=EJE[g['cara']]
        if g['cara'] in('fondo','izq'):u.reverse()
        ed[t['id']]['logos'].append([e*2+(s>0),cm(g['a0']),cm(g['a1']),cm(g['y0']),cm(g['y1']),round(t['p']*100,1),*[round(w,5) for w in u+v]])
    quitar=[p for p in avisos[k] if any(cerca(p,celda[i][1],2.2) for i,_,_ in L)]
    open(f'{SAL}/{k}.bin','wb').write(gzip.compress(json.dumps(dict(edificios=ed,avisos=quitar,atlas=bool(S)),separators=(',',':')).encode(),9,mtime=0));tot['letreros']+=len(S);tot['quitados']+=len(quitar)
# Comparar los datos, no el encabezado gzip. Una lámina puede cambiar
# de dibujo sin que cambien las coordenadas de sus letreros.
os.makedirs(FIN,exist_ok=True)
def contenido(f):
    with open(f,'rb') as archivo:
        datos=archivo.read()
    return gzip.decompress(datos) if f.endswith('.bin') else datos
for k in C:
    for ext in ('.bin','.webp'):
        nuevo,anterior=f'{SAL}/{k}{ext}',f'{FIN}/{k}{ext}'
        if os.path.isfile(nuevo) and (not os.path.isfile(anterior) or contenido(nuevo)!=contenido(anterior)):
            shutil.copyfile(nuevo,anterior)
for ext in ('.bin','.webp'):
    for f in glob.glob(FIN+'/*'+ext):
        k=os.path.basename(f)[:-len(ext)]
        if k not in TODAS or k in C and not os.path.isfile(os.path.join(SAL,os.path.basename(f))):
            os.remove(f)
shutil.rmtree(SAL)
SAL=FIN
js='export const celdasFoto=new Set('+json.dumps(' '.join(TODAS))+".split(' '))"
p=R+'/dist/edificiosFoto.js'
if os.path.exists(p):s=open(p).read();open(p,'w').write(re.sub(r'export const celdasFoto=.*',lambda _:js,s))
print(len(T),'edificios',{k:len(v) for k,v in C.items()});print(dict(tot));print(js)
print('bin',sum(os.path.getsize(f) for f in glob.glob(SAL+'/*.bin'))//1000,'kB; webp',sum(os.path.getsize(f) for f in glob.glob(SAL+'/*.webp'))//1000,'kB')
