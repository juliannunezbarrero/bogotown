"""Carpintería de las casas antiguas: inglesas de Teusaquillo, modernas de La Soledad, republicanas de
Las Cruces y comercio de Chapinero. Dibujo propio; los avisos son genéricos."""
import math
from PIL import Image,ImageDraw,ImageFilter
def piezas(l):
    R=l.R;t=l.tono;vid=l.vidrio;mar=l.marco;bar=l.barras
    BL=(228,226,216,255);CREMA=(214,204,182,255);NOG=(92,58,38,255);CAO=(124,64,42,255);NE=(34,36,38,255);GR=(118,124,126,255);PI=(198,188,166,255)
    CB=(222,220,212);CR=(206,190,158);CO=(150,128,98)
    def pol(q,p,c):q.d.polygon([(x*q.k,y*q.k) for x,y in p],fill=c)
    def tablas(q,x,y,w,h,c,n=5):
        for i in range(n):
            q.r(x+w*i/n,y,w/n+.004,h,t(c,R.uniform(.88,1.1)));q.r(x+w*i/n,y,.009,h,t(c,.5))
        for _ in range(int(w*h*10)):
            a=x+R.random()*w;b=y+R.random()*h*.8;q.l([(a,b),(a+R.uniform(-.006,.006),b+R.uniform(.08,.2)*min(1,h))],t(c,R.uniform(.72,.9)),.006)
    def tablero(q,x,y,w,h,c):# tablero hundido: luz arriba a la izquierda
        q.r(x,y,w,h,t(c,.62));q.r(x+.016,y+.02,w-.03,h-.034,t(c,1.02));q.r(x+.045,y+.05,w-.09,h-.1,t(c,.84));q.r(x+.055,y+.062,w-.11,h-.122,t(c,.96))
    def reticula(q,x,y,w,h,c,a=.24,b=.27,g=.022):
        n=max(1,round(w/a));m=max(1,round(h/b))
        for i in range(1,n):q.r(x+w*i/n-g/2,y,g,h,c)
        for j in range(1,m):q.r(x,y+h*j/m-g/2,w,g,c)
    def inglesa(hojas,c,cort,marca=None):# ventana de vidrio pequeño, marco grueso
        def f(q):
            vid(q,0,0,q.w,q.h,cort,.25);b=q.w/hojas
            for i in range(hojas):
                x=i*b;reticula(q,x+.05,.06,b-.1,q.h-.12,c);mar(q,x+.012,.02,b-.024,q.h-.04,c,.05);q.r(x-.012,0,.024,q.h,t(c,.6))
            mar(q,0,0,q.w,q.h,t(c,.92),.055);q.r(0,0,q.w,.02,t(c,.45))
        return f
    def arcoIngles(piedra,c,vidriada):# portal de medio punto: dovelas de piedra y puerta de tabla
        def f(q):
            X=q.w/2;ro=q.w/2;ri=ro-.24;Y=ro
            q.d.pieslice([0,0,q.w*q.k,q.w*q.k],180,360,fill=piedra);q.r(0,Y,q.w,q.h-Y,piedra)
            for i in range(12):
                a=math.pi*i/11;q.l([(X+ri*math.cos(a),Y-ri*math.sin(a)),(X+ro*math.cos(a),Y-ro*math.sin(a))],t(piedra,.6),.014)
            y=Y
            while y<q.h:q.r(0,y,q.w,.014,t(piedra,.62));y+=.29
            k=q.k;m=Image.new('L',q.i.size,0);d=ImageDraw.Draw(m);d.pieslice([(X-ri)*k,(Y-ri)*k,(X+ri)*k,(Y+ri)*k],180,360,fill=255);d.rectangle([(X-ri)*k,Y*k,(X+ri)*k,q.h*k],fill=255)
            p=Image.new('RGBA',q.i.size,(0,0,0,0));s=l.Lienzo(p,k,q.w,q.h);tablas(s,X-ri,0,2*ri,q.h,c,7)
            s.r(X-ri,q.h-.3,2*ri,.3,t(c,.8))
            for yy in(Y+.08,q.h-.62):s.r(X-ri,yy,ri*1.5,.045,NE)
            if vidriada:
                vid(s,X-.26,Y-.12,.52,.62,CR);reticula(s,X-.26,Y-.12,.52,.62,NE,.17,.2,.016);mar(s,X-.26,Y-.12,.52,.62,t(c,.6),.03)
            s.r(X+ri-.16,q.h*.6,.05,.16,(176,150,86,255));s.o(X,Y,ri,ri,t(c,.4),.05,180,360);s.r(X-ri,Y,.03,q.h,t(c,.4));s.r(X-ri,q.h-.05,2*ri,.05,t(c,.35))
            q.i.paste(p,(0,0),m)
        return f
    def entramado(tri):# maderos claros: el ladrillo se ve por entre ellos
        c=(206,198,180,255);g=.17
        def f(q):
            def palo(x,y,X,Y,w=g):q.l([(x+.02,y+.025),(X+.02,Y+.025)],(52,38,32,150),w);q.l([(x,y),(X,Y)],c,w)
            W,H=q.w,q.h
            if tri:
                n=max(3,round(W/.75))
                for i in range(1,n):
                    x=W*i/n;y=H*abs(x-W/2)/(W/2);palo(x,y+.05,x,H)
                palo(W*.25,H*.56,W*.75,H*.56)
                for s in(-1,1):palo(W/2+s*W*.12,H*.56,W/2+s*W*.27,H)
                palo(0,H-.08,W,H-.08,.2);palo(.05,H-.05,W/2,.1,.24);palo(W-.05,H-.05,W/2,.1,.24)
                m=Image.new('L',q.i.size,0);ImageDraw.Draw(m).polygon([(0,H*q.k),(W*q.k/2,0),(W*q.k,H*q.k)],fill=255);v=Image.new('RGBA',q.i.size,(0,0,0,0));q.i.paste(v,(0,0),m.point(lambda a:255-a))
            else:
                for x in(.09,W*.17,W*.83,W-.09):palo(x,0,x,H)
                palo(0,.09,W,.09,.18);palo(0,H-.09,W,H-.09,.18);palo(0,H*.76,W*.17,H*.76,.12);palo(W*.83,H*.76,W,H*.76,.12)
                palo(.09,H*.7,W*.17,.12,.12);palo(W-.09,H*.7,W*.83,.12,.12)
        return f
    def garajeMadera(q):
        n=4;m=4
        q.r(0,0,q.w,q.h,t(CAO,.8))
        for i in range(n):
            for j in range(m):tablero(q,.05+i*(q.w-.1)/n,.05+j*(q.h-.1)/m,(q.w-.1)/n-.02,(q.h-.1)/m-.02,CAO)
        q.r(q.w/2-.01,0,.02,q.h,t(CAO,.35));mar(q,0,0,q.w,q.h,t(CAO,.7),.05)
    def rejaBaja(alta):
        def f(q):
            c=(30,32,34,255) if not alta else (86,90,92,255);n=round(q.w/.125)
            for i in range(n):
                x=q.w*(i+.5)/n;q.r(x-.011,.05,.022,q.h-.05,c)
                pol(q,[(x-.026,.1),(x,0),(x+.026,.1)],c)
            for y in(.16,q.h*.55,q.h-.09) if alta else(.16,q.h-.09):q.r(0,y,q.w,.035,c)
            for x in(0,q.w-.05):q.r(x,.04,.05,q.h,c)
            if alta:
                for i in range(round(q.w/.5)):q.o((i+.5)*q.w/round(q.w/.5),q.h*.34,.1,.14,c,.018)
        return f
    def moderna(vanos,c,baja=.0):# aluminio delgado, vanos anchos
        def f(q):
            vid(q,0,0,q.w,q.h,CB if len(vanos)%2 else CR,.4);x=0;s=sum(vanos)
            for p in vanos:q.r(max(0,x-.018),0,.036,q.h,c);x+=q.w*p/s
            if baja:q.r(0,q.h*(1-baja)-.018,q.w,.036,c)
            mar(q,0,0,q.w,q.h,c,.04);q.r(0,0,q.w,.02,(26,26,26,255))
        return f
    def puertaModerna(q):
        vid(q,0,0,q.w,q.h,CR);q.r(.42,0,q.w-.42,q.h,t(CAO,.9));tablas(q,.46,.04,q.w-.5,q.h-.04,CAO,6);q.r(.4,0,.05,q.h,NE)
        for y in(.55,1.1,1.65):q.r(0,y,.42,.03,NE)
        q.r(.56,.95,.035,.5,(190,186,176,255));mar(q,0,0,q.w,q.h,NE,.04)
    def persiana(q):# portón de tubos negros con claraboya
        q.r(0,0,q.w,q.h,(44,46,48,255));n=22
        for j in range(n):q.r(0,.42+(q.h-.46)*j/n,q.w,.058,t((70,72,74,255),R.uniform(.92,1.06)))
        for i in range(4):vid(q,.06+i*(q.w-.06)/4,.07,(q.w-.06)/4-.06,.28,None)
        q.r(q.w/2-.012,0,.024,q.h,(20,20,20,255));mar(q,0,0,q.w,q.h,(38,40,42,255),.05)
    def calado(q):# bloques calados blancos
        q.r(0,0,q.w,q.h,(196,192,180,255));n=round(q.w/.3);m=round(q.h/.3)
        for i in range(n):
            for j in range(m):
                x=(i+.5)*q.w/n;y=(j+.5)*q.h/m;q.d.ellipse([(x-.115)*q.k,(y-.115)*q.k,(x+.115)*q.k,(y+.115)*q.k],fill=(44,42,40,255));q.r(x-.13,y-.014,.26,.028,(206,202,190,255));q.r(x-.014,y-.13,.028,.26,(206,202,190,255))
    def dosHojas(c,vidriada):# puerta republicana: montante con reja y dos hojas de tableros, gastada abajo
        def f(q):
            q.r(0,0,q.w,q.h,t(c,.55));vid(q,.07,.07,q.w-.14,.42,None);bar(q,.07,.07,q.w-.14,.42,t(c,.8),.12,.016);b=(q.w-.12)/2
            for i in(0,1):
                x=.06+i*b;q.r(x,.54,b-.01,q.h-.54,t(c,.96))
                if vidriada:vid(q,x+.09,.64,b-.18,.72,CO);bar(q,x+.09,.64,b-.18,.72,t(c,.5),.1,.014)
                else:tablero(q,x+.07,.64,b-.15,.72,c)
                tablero(q,x+.07,1.46,b-.15,.32,c);tablero(q,x+.07,1.87,b-.15,q.h-1.98,c)
            q.r(q.w/2-.025,.54,.05,q.h,t(c,.8));q.r(q.w/2-.03,.54,.008,q.h,t(c,.35));q.o(q.w/2+.1,1.42,.04,.04,(170,150,96,255),.016)
            for _ in range(46):
                x=R.uniform(.06,q.w-.08);y=q.h-abs(R.gauss(0,.34));q.r(x,y,R.uniform(.01,.05),R.uniform(.02,.09),R.choice([(140,116,88,255),(112,92,72,255),t(c,.7)]))
            q.r(0,q.h-.05,q.w,.05,(70,60,52,255))
        return f
    def alta(c,rejac,saliente):# ventana vertical con postigos de madera y reja
        def f(q):
            q.r(0,0,q.w,q.h,t(c,.6));b=(q.w-.1)/2
            for i in(0,1):
                x=.05+i*b
                vid(q,x+.03,.07,b-.06,q.h*.62,CR);q.r(x+.02,.07+q.h*.3,b-.04,.03,c);tablero(q,x+.02,q.h*.7,b-.04,q.h*.26,c)
            q.r(q.w/2-.022,.05,.044,q.h-.1,c);mar(q,0,0,q.w,q.h,c,.055)
            n=round(q.w/.12)
            for i in range(n):x=.03+(q.w-.06)*(i+.5)/n;q.l([(x+.012,0),(x+.012,q.h)],(16,16,16,255),.02);q.l([(x,0),(x,q.h)],rejac,.02)
            for y in(.12,q.h*.5,q.h-.12):q.r(0,y,q.w,.028,rejac)
            if saliente:
                for i in range(3):q.o(q.w*(i+.5)/3,q.h*.3,.1,.15,rejac,.018);q.o(q.w*(i+.5)/3,q.h*.72,.1,.15,rejac,.018)
        return f
    def portalon(q):# zaguán de tienda: madera pintada, abierta a media penumbra
        c=(58,96,84,255);q.r(0,0,q.w,q.h,(24,20,18,255))
        for j in range(3):
            q.r(.5,.95+j*.42,q.w-1.,.03,(120,92,62,255));x=.54
            while x<q.w-.62:w=R.uniform(.06,.13);h=R.uniform(.12,.26);q.r(x,.95+j*.42-h,w,h,t(R.choice([(196,70,50),(222,186,90),(74,120,84),(210,204,186)]),.6));x+=w+.02
        for x in(0,q.w-.5):
            q.r(x,.4,.5,q.h-.4,c)
            for y,h in((.5,.8),(1.38,.4),(1.86,q.h-1.96)):tablero(q,x+.06,y,.38,h,c)
        q.r(0,0,q.w,.42,t(c,.8));vid(q,.08,.07,q.w-.16,.28,None);bar(q,.08,.07,q.w-.16,.28,c,.14,.018)
    def local(claro):# vitrina de restaurante o café: fondo cálido, mesas y luz
        def f(q):
            n=30
            for j in range(n):q.r(0,q.h*j/n,q.w,q.h/n+.01,t((74,54,38) if claro else (40,38,40),1.25-.7*j/n))
            for i in range(4):
                x=(i+.5)*q.w/4;q.l([(x,0),(x,.5)],(20,20,20,255),.01);q.d.ellipse([(x-.09)*q.k,.46*q.k,(x+.09)*q.k,.6*q.k],fill=(250,214,140,255))
            for i in range(5):
                x=.2+i*(q.w-.4)/5;q.r(x,q.h-.82,.34,.04,(150,106,70,255));q.r(x+.15,q.h-.8,.03,.5,(36,30,28,255));q.r(x-.06,q.h-.98,.05,.68,(70,48,36,255))
            q.r(q.w*.62,.7,q.w*.3,.62,(28,30,30,255))
            for j in range(4):q.r(q.w*.65,.79+j*.13,R.uniform(.3,.6),.03,(196,196,184,255))
            m=Image.new('L',q.i.size,0);d=ImageDraw.Draw(m)
            for a,g in((.12,.2),(.56,.12)):d.polygon([(q.w*a*q.k,0),(q.w*(a+g)*q.k,0),(q.w*(a+g-.2)*q.k,q.h*q.k),(q.w*(a-.2)*q.k,q.h*q.k)],fill=52)
            q.i.paste(Image.new('RGBA',q.i.size,(196,212,226,255)),(0,0),m.filter(ImageFilter.GaussianBlur(3)))
            c=NE if claro else (150,152,150,255)
            for x in(0,q.w*.33,q.w*.66,q.w-.05):q.r(x,0,.05,q.h,c)
            q.r(0,.42,q.w,.04,c);q.r(0,q.h-.32,q.w,.32,t(c,.8));mar(q,0,0,q.w,q.h,c,.06)
        return f
    def portal(q):# entrada de edificio: hierro y vidrio, número y citófono
        vid(q,0,0,q.w,q.h,(120,106,86));c=(46,42,40,255);q.r(0,.5,q.w,.05,c);reticula(q,.38,.55,q.w-.76,q.h-.55,c,.2,.42,.02)
        for x in(0,.36,q.w-.41,q.w-.05):q.r(x,0,.05,q.h,c)
        for i in range(4):q.o(.38+(q.w-.76)*(i+.5)/4,1.2,.08,.2,(150,126,72,255),.014)
        q.r(q.w-.62,1.05,.03,.5,(196,168,96,255));q.r(.09,1.0,.17,.3,(150,152,150,255));mar(q,0,0,q.w,q.h,c,.05)
    def bloqueVidrio(q):
        q.r(0,0,q.w,q.h,(150,156,152,255));n=round(q.w/.2);m=round(q.h/.2)
        for i in range(n):
            for j in range(m):x=i*q.w/n;y=j*q.h/m;v=R.uniform(.75,1.1);q.r(x+.012,y+.012,q.w/n-.024,q.h/m-.024,t((116,142,142),v));q.r(x+.04,y+.03,q.w/n-.1,.04,t((184,206,204),v))
    def cinta(c):# tramo de ventana corrida con ventilas abajo
        def f(q):
            vid(q,0,0,q.w,q.h,CB,.45);n=round(q.w/.8)
            for i in range(n+1):q.r(q.w*i/n-.02,0,.04,q.h,c)
            q.r(0,q.h*.7,q.w,.036,c);q.r(0,0,q.w,.05,c);q.r(0,q.h-.05,q.w,.05,t(c,.8));q.r(0,0,q.w,.014,(24,24,24,255))
        return f
    A=l.aviso;AL=(196,198,196,255)
    return [
     ('ban_pi0',1.7,2.6,arcoIngles((190,178,154,255),NOG,1)),('ban_pi1',1.5,2.5,arcoIngles((126,70,54,255),(52,74,62,255),0)),
     ('an_vi0',1.45,1.4,inglesa(2,BL,CB)),('an_vi1',2.3,1.4,inglesa(3,BL,CR)),('an_vi2',1.0,1.4,inglesa(1,(96,62,42,255),CR)),('an_vb',1.9,1.4,inglesa(3,BL,CB)),
     ('ban_ent0',4.0,2.4,entramado(1)),('ban_ent1',4.0,2.5,entramado(0)),('an_gi0',2.6,2.2,garajeMadera),('ban_re0',2.5,.85,rejaBaja(0)),('ban_re1',2.5,1.9,rejaBaja(1)),
     ('an_vs0',3.5,1.45,moderna((1,1.5,1.5,1),AL,.24)),('an_vs1',2.1,1.45,moderna((1,1.4,1),(58,58,58,255))),('an_ps0',1.4,2.3,puertaModerna),('an_gs0',2.7,2.2,persiana),('an_cl0',1.2,2.4,calado),
     ('an_pr0',1.3,2.5,dosHojas((60,94,80,255),0)),('an_pr1',1.3,2.5,dosHojas((112,72,48,255),0)),('an_pr2',1.3,2.5,dosHojas((86,112,132,255),1)),('an_vr0',1.05,1.75,alta((110,72,50,255),(34,34,34,255),0)),('an_vr1',1.05,1.75,alta((206,200,182,255),(60,62,60,255),1)),('an_za',2.3,2.5,portalon),
     ('an_lc0',2.9,2.35,local(1)),('an_lc1',2.9,2.35,local(0)),('an_pe0',1.5,2.4,portal),('an_vc0',3.2,1.5,cinta((96,98,98,255))),('an_bv',1.0,1.9,bloqueVidrio),
     ('an_a0',2.8,.62,A('RESTAURANTE EL FOGÓN','DESAYUNOS · ALMUERZOS EJECUTIVOS',(120,30,28,255),(250,226,160,255),'Georgia Bold.ttf')),('an_a1',2.8,.62,A('FOTOCOPIAS','IMPRESIONES · ANILLADOS · PLANOS',(236,234,226,255),(24,70,140,255))),
     ('an_a2',2.8,.62,A('COMPRAVENTA','ORO · ELECTRODOMÉSTICOS',(238,196,44,255),(24,24,24,255))),('an_a3',2.8,.62,A('LIBROS USADOS','COMPRA · VENTA · CAMBIO',(56,74,58,255),(232,220,190,255),'Georgia Bold.ttf')),
     ('an_a4',2.8,.62,A('REPUESTOS','FRENOS · SUSPENSIÓN · ELÉCTRICOS',(24,52,120,255),(250,214,40,255))),('an_a5',2.8,.62,A('LATONERÍA Y PINTURA','AL HORNO · TODAS LAS MARCAS',(198,40,34,255),(250,250,246,255))),
     ('an_a6',2.8,.62,A('ALINEACIÓN','BALANCEO · LLANTAS · LUJOS',(26,28,30,255),(240,120,40,255))),('an_a7',2.8,.62,A('CAFÉ DEL PARQUE','ONCES · POSTRES',(66,46,36,255),(236,214,176,255),'Georgia Bold Italic.ttf'))]
# Aparte de la lámina: `uv run -q --with shapely,pillow python source/casas/familias/antiguas_piezas.py` le agrega a
# cada ficha de source/casas/datos un sexto número, los decímetros entre su frente principal y el bordillo.
# Con celdas al final mide sólo ésas.
# casasAntiguas.js lo usa para no plantar rejas ni volados sobre la calzada; sin él, no dibuja antejardín.
if __name__=='__main__':
    import json,os,sys
    from shapely.geometry import LineString,Point
    from shapely.strtree import STRtree
    raiz=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..');mem={};sys.path.insert(0,raiz+'/source/casas')
    from celdas import abrir
    def leer(i,j):
        if (i,j) not in mem:
            mem[i,j]=(abrir(f'{i}_{j}') or [[],[]])[:2]
        return mem[i,j]
    n=0;C=sys.argv[1:] or [c for l in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/antiguas_celdas.json')).values() for c in l]
    for c in C:
        i,j=map(int,c.rsplit('_',1));V=[(v[0]/100,LineString([(x/10,y/10) for x,y in v[3]])) for a in(-1,0,1) for b in(-1,0,1) for v in leer(i+a,j+b)[0] if len(v[3])>1]
        T=STRtree([l for _,l in V]);f=f'{raiz}/source/casas/datos/{c}.json';d=json.load(open(f))
        for p in leer(i,j)[1]:
            k=d.get(str(p[0]));r=[(x/10,y/10) for x,y in p[3]]
            if not k or not p[4]:continue
            a,b=max(((r[e],r[(e+1)%len(r)]) for e in p[4]),key=lambda q:math.dist(*q));m=9.9
            for t in(.05,.35,.65,.95):
                q=Point(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);m=min([m]+[V[e][1].distance(q)-V[e][0] for e in T.query(q.buffer(20))])
            k[5:]=[max(0,round(m*10))];n+=1
        json.dump(d,open(f,'w'),separators=(',',':'))
    print(len(C),'celdas',n,'frentes medidos')
