"""Dibuja por código las 16 pieles de muro y techo de las casas populares: color y relieve.
Escribe dist/casas/pieles.webp (una capa de 512 px por fila; a la izquierda el color, a la derecha el relieve)
y dist/casasPieles.js con el lado en metros de cada una. Todas se repiten sin costura. Ninguna foto entra aquí."""
import os,numpy as np
from PIL import Image
N=512;raiz=os.path.join(os.path.dirname(__file__),'..','..','dist');R=np.random.default_rng(11)
Y,X=np.mgrid[0:N,0:N]/N
def ruido(beta=1.6,lo=1,hi=256):
    f=np.fft.fftfreq(N)*N;k=np.hypot(*np.meshgrid(f,f));a=np.where((k>=lo)&(k<=hi),1/np.maximum(k,1)**beta,0)
    n=np.real(np.fft.ifft2(np.fft.fft2(R.standard_normal((N,N)))*a));return np.clip((n-n.mean())/(n.std()*5)+.5,0,1)
def estirar(n,k=0,v=8):# rayas: promedia a lo largo de un eje sin romper la repetición
    s=np.zeros_like(n)
    for i in range(v):s+=np.roll(n,i*3,k)
    return s/v
c=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)])/255.
paso=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def mezcla(a,b,t):return a*(1-t[...,None])+b*t[...,None]
def hiladas(nx,ny,junta,tonos,pesos,mortero,trabazon=.5,irregular=.0025,variacion=.09,redondo=.02,hueco=.35):
    """Piezas en hiladas. junta y redondo, en fracción del lado del paño."""
    wx=X+(ruido(1.9,3,60)-.5)*irregular*3;wy=Y+(ruido(1.9,3,60)-.5)*irregular*1.6
    j=np.floor(wy*ny).astype(int);fy=wy*ny-j;des=(j%ny)*trabazon%1;i=np.floor(wx*nx+des).astype(int);fx=wx*nx+des-i
    J=j%ny;I=i%nx
    t=R.choice(len(tonos),(ny,nx),p=np.array(pesos)/sum(pesos));v=1+R.normal(0,variacion,(ny,nx));sale=R.uniform(.8,1,(ny,nx))
    d=np.minimum(np.minimum(fx,1-fx)/nx,np.minimum(fy,1-fy)/ny);m=paso(junta*.5-.0011,junta*.5+.0011,d+(ruido(1.2,20)-.5)*.0022)
    col=np.array([c(q) for q in tonos])[t[J,I]]*v[J,I][...,None]
    grano=ruido(.9,12);mancha=ruido(1.7,2,40);col=col*(.86+.28*grano[...,None])*(.9+.2*mancha[...,None])
    mor=c(mortero)*(.78+.44*ruido(.8,20))[...,None]
    h=m*(sale[J,I]*(.72+.28*paso(junta*.5,junta*.5+redondo,d)))+(1-m)*hueco;h=h*.9+.1*grano
    # La pieza de arriba le hace sombra a la junta: sombra corta, siempre desde arriba.
    s=np.clip(np.roll(h,3,0)-h,0,1);col=mezcla(mor,col,m)*(1-.55*s)[...,None]
    return col,h,(J,I,fx,fy,m)
def chorreo(col,f=.2,claro=0):# mugre que escurre en vertical
    n=estirar(ruido(1.3,6,120),0,40);t=paso(.5,.78,n)*f;return mezcla(col,col*(.55 if not claro else 1.35),t)
pieles=[]
def piel(nombre,lado,col,h):pieles.append((nombre,lado,np.clip(col,0,1),np.clip(h,0,1)))
# 0 tolete limpio: 24 x 7 cm, salmón, junta gris hundida
col,h,_=hiladas(8,28,.0066,['#b9715a','#ad664f','#c27d64','#a55d49','#b86d53','#c98a70'],[5,5,4,3,4,1],'#8d857b');piel('tolete',2.,chorreo(col,.16),h)
# 1 tolete quemado: mezcla de piezas casi negras y claras
col,h,_=hiladas(8,28,.007,['#9a6a52','#845846','#66493f','#a87c62','#8c6250','#b48d70'],[6,4,1.4,3,5,1],'#7e776e',irregular=.004,variacion=.08);piel('quemado',2.,chorreo(col,.22),h)
# 2 bloque hueco del 5: 33 x 23 cm, estrías horizontales y mortero embarrado
col,h,(J,I,fx,fy,m)=hiladas(6,8,.0095,['#c07850','#b56c46','#ca8860','#aa6444'],[5,4,3,2],'#9a958b',irregular=.004,variacion=.07,redondo=.008)
e=.5+.5*np.cos(fy*2*np.pi*7);h=h-.16*m*(1-e);col=col*(1-.2*m*(1-e))[...,None]
b=paso(.6,.72,ruido(1.5,4,60))*(1-paso(.0,.055,np.minimum(np.minimum(fx,1-fx)/6*2,np.minimum(fy,1-fy)/8*2)));col=mezcla(col,c('#a39d92')*(.8+.4*ruido(.9,16))[...,None],b);h=np.maximum(h,.78*b);piel('bloque',2.,chorreo(col,.2),h)
# 3 piedra laja en listones de largo y tono distintos
filas=22;alto=R.uniform(.6,1.5,filas);B=np.r_[0,np.cumsum(alto/alto.sum())];j=np.clip(np.searchsorted(B,Y[:,0],side='right')-1,0,filas-1)
col=np.zeros((N,N,3));h=np.zeros((N,N));T=['#b7a08a','#a58d78','#c9b7a2','#94796a','#bfa594','#8a7a6e','#d3c5b2','#a98876']
for f in range(filas):
    y0,y1=round(B[f]*N),round(B[f+1]*N);x=int(R.integers(0,N));fin=x+N
    while x<fin:
        w=min(int(R.integers(38,130)),fin-x)
        if fin-x-w<30:w=fin-x
        ix=np.arange(x,x+w)%N;yy=np.arange(y0,y1);t=c(R.choice(T))*R.uniform(.82,1.12);s=R.uniform(.45,1)
        dx=np.minimum(np.arange(w),w-1-np.arange(w));dy=np.minimum(yy-y0,y1-1-yy);r=paso(-.5,2.2,np.minimum(dx[None,:],dy[:,None]))
        col[np.ix_(yy,ix)]=t;h[np.ix_(yy,ix)]=s*r;x+=w
g=ruido(1.1,8);v=estirar(ruido(1.2,8),1,10);col=col*(.72+.5*g)[...,None]*(.84+.32*v)[...,None];h=h*.82+.18*g
col*=(1-.6*np.clip(np.roll(h,3,0)-h,0,1))[...,None]*(.45+.55*paso(.06,.3,h))[...,None];piel('laja',1.5,col,h)
# 4 tableta vitrificada: 6 x 24 cm, café rojizo parejo, junta clara
col,h,_=hiladas(8,30,.0042,['#8a4f3e','#7e4637','#955a47','#85493a'],[4,4,3,3],'#a49a8c',trabazon=0,irregular=.0006,variacion=.05,redondo=.006,hueco=.55);piel('tableta',2.,col*1.02,h)
# 5 pañete pintado: neutro, con pintura que se cayó y grietas finas
g=ruido(1.8,1,80);col=np.ones((N,N,3))*(.86+.12*g+.05*ruido(.8,30))[...,None];q=ruido(1.75,3,140);t=paso(.755,.77,q);borde=paso(.74,.758,q)*(1-t)
col=mezcla(col,c('#a49c90')*(.85+.3*ruido(1,16))[...,None],t);col=col+.05*borde[...,None];z=np.abs(ruido(1.7,2,60)-.5);gr=(1-paso(.0,.004,z))*paso(.52,.62,ruido(1.9,1,8));col*=(1-.45*gr)[...,None]
piel('pelado',3.,chorreo(col,.2),.62-.24*t-.3*gr+.07*ruido(.9,20)+.1*borde)
# 6 graniplast: grumo grueso pintado
g=ruido(.75,34,150);u=paso(.42,.66,g);col=np.ones((N,N,3))*(.72+.3*u)[...,None]*(.92+.14*ruido(1.8,1,20))[...,None];piel('graniplast',1.4,chorreo(col,.14),.25+.7*u)
# 7 cemento crudo: llana, parches y humedad
g=ruido(1.7,1,90);w=estirar(ruido(1.2,5,90),1,26);col=c('#a09a90')*(.74+.34*g+.2*w)[...,None];t=paso(.6,.63,ruido(1.8,2,24));col=mezcla(col,col*c('#cfc8bc')*1.25,t*.7);piel('cemento',3.,chorreo(col,.34),.5+.3*(w-.5)+.18*(ruido(.8,24)-.5)+.12*t)
# 8 ladrillo pintado: sólo relieve bajo la pintura, con esquinas peladas
col,h,(J,I,fx,fy,m)=hiladas(8,28,.0066,['#e2e0da','#d8d6d0','#e8e6e0'],[1,1,1],'#c4c2bb',variacion=.03,hueco=.5);t=paso(.82,.84,ruido(1.6,5,150))*m;col=mezcla(col,c('#a8664f')*(.8+.4*ruido(1,14))[...,None],t);piel('pintado',2.,chorreo(col,.2),h*.9)
# 9 canto de placa: concreto rústico con piedra a la vista
P=R.uniform(0,1,(520,2));d1=np.full((N,N),9.);d2=d1.copy();ident=np.zeros((N,N),int)
for k,(a,b) in enumerate(P):
    dx=np.abs(X-a);dy=np.abs(Y-b);d=np.hypot(np.minimum(dx,1-dx),np.minimum(dy,1-dy))*R.uniform(.85,1.2);n=d<d1;d2=np.where(n,d1,np.minimum(d2,d));ident=np.where(n,k,ident);d1=np.where(n,d,d1)
s=paso(.001,.011,d2-d1)*(R.uniform(0,1,520)<.45)[ident];t=R.choice(5,520);pt=np.array([c(q) for q in('#8f877a','#a69c8c','#7c746a','#b3a998','#97836f')])[t[ident]];base=c('#a39b8d')*(.72+.5*ruido(1,8))[...,None]
piel('canto',.8,mezcla(base,pt*(.8+.36*ruido(1,20))[...,None],s),.3+.6*s*(1-paso(0,.03,d1)*.4)+.1*ruido(1,20))
# Techos: el canal corre a lo largo de v; cada lámina tiene su tono y su edad.
def laminas(nx,ny,ondas,tonos,pesos,perfil,traslapo=.02):
    j=np.floor(Y*ny).astype(int);i=np.floor(X*nx).astype(int);fy=Y*ny-j;t=R.choice(len(tonos),(ny,nx),p=np.array(pesos)/sum(pesos));v=R.uniform(.82,1.1,(ny,nx))
    o=perfil(X*ondas%1);col=np.array([c(q) for q in tonos])[t[j,i]]*v[j,i][...,None]*(.7+.38*o)[...,None];h=.15+.6*o+.2*(1-fy)
    col*=(1-.5*(1-paso(0,traslapo*ny,fy)))[...,None];return col,h,(t[j,i],fy,o)
seno=lambda f:.5+.5*np.cos(2*np.pi*f)
# 10 eternit: gris claro, hongo negro en los valles, alguna teja transparente
col,h,(t,fy,o)=laminas(4,2,22,['#b4b2ab','#a3a19a','#c2c0b9','#8f8d86','#dcd8c4'],[5,5,3,3,1.3],seno);moho=paso(.46,.72,ruido(1.5,3,90)*.75+.3*(1-o));col=mezcla(col,c('#4c4b44')*(.8+.4*ruido(1,12))[...,None],moho*.45*(t<4));piel('eternit',4.,col,h)
# 11 zinc acanalado: óxido que baja desde los traslapos
col,h,(t,fy,o)=laminas(5,2,48,['#a9adad','#969a9b','#b9bcbb'],[4,4,2],lambda f:paso(.05,.3,f)*(1-paso(.55,.8,f)));q=estirar(ruido(1.4,3,110),0,44);ox=paso(.6,.84,q+.16*(1-fy)-.02);col=mezcla(col,c('#84492b')*(.65+.7*ruido(1.1,10))[...,None],ox*.85);piel('zinc',4.,col,h)
# 12 teja de barro
nx,ny=12,8;j=np.floor(Y*ny).astype(int);f=X*nx%1;i=np.floor(X*nx).astype(int);fy=Y*ny-j;cob=np.sin(np.pi*np.clip(f/.62,0,1));can=(f>.62);o=np.where(can,.12+.1*np.cos((f-.81)/.19*np.pi),cob);T=np.array([c(q) for q in('#a45c40','#ad6648','#98543b','#b27254','#8c5140')]);t=R.choice(5,(ny,nx),p=[.3,.27,.2,.13,.1])
col=T[t[j,i]]*(.42+.62*o)[...,None]*R.uniform(.84,1.12,(ny,nx))[j,i][...,None]*(.6+.4*paso(0,.12,fy))[...,None]*(.82+.36*ruido(1,8))[...,None];mus=paso(.6,.74,ruido(1.6,3,60));col=mezcla(col,c('#5c5a42'),mus*.6);piel('teja',2.4,col,.1+.7*o+.2*(1-fy))
# 13 plancha: cemento con charcos secos, parches de impermeabilizante
g=ruido(1.8,1,60);col=c('#9d978c')*(.7+.4*g+.16*ruido(.8,20))[...,None];ch=ruido(1.9,2,20);an=np.exp(-((ch-.56)/.012)**2);col*=(1-.2*an-.1*paso(.5,.66,ch))[...,None];t=paso(.6,.8,ruido(1.5,2,60));col=mezcla(col,c('#b4b4b0')*(.85+.2*g)[...,None],t*.5);piel('plancha',5.,col,.5+.1*g+.1*t)
# 14 baldosa de fachada: 20 x 20, jaspeada
col,h,(J,I,fx,fy,m)=hiladas(9,9,.006,['#cdbfa8','#c4b49b','#d4c8b4'],[3,3,2],'#8a8276',trabazon=0,irregular=.0004,variacion=.03,redondo=.004,hueco=.55);v=np.abs(ruido(1.6,3,80)-.5);col=mezcla(col,col*c('#b89d80'),(1-paso(0,.05,v))*m*.7);piel('baldosa',1.8,col,h)
# 15 adobe encalado: para las casas viejas
g=ruido(1.7,2,60);col=np.ones((N,N,3))*(.8+.2*g)[...,None];t=paso(.72,.75,ruido(1.75,2,70));bar,hb,_=hiladas(5,14,.01,['#96755a','#8a6a50'],[1,1],'#7d6450',irregular=.006);col=mezcla(col,bar,t);piel('adobe',2.,chorreo(col,.3),.6+.3*(g-.5)-.35*t+.2*t*hb)
g=ruido(1.8,1,80);z=np.abs(ruido(1.7,2,60)-.5);gr=(1-paso(.0,.0025,z))*paso(.58,.66,ruido(1.9,1,8));t=paso(.62,.63,ruido(1.9,1,9));col=np.ones((N,N,3))*((.87+.12*g+.05*ruido(.8,30))*(1-.3*gr)*(1-.05*t))[...,None]
piel('panete',4.,chorreo(col,.16),.6-.25*gr+.07*ruido(.9,20)+.03*t)
# --- Pisos ---
# adoquín de arcilla rosado: 20 x 10 cm, la hilada cruza la calle; aceite y tierra en las juntas
col,h,_=hiladas(10,20,.0035,['#ad8674','#a17c6b','#b5907d','#96735f','#a98d7e'],[5,4,3,2,2],'#766b60',irregular=.0015,variacion=.06,redondo=.006,hueco=.55);t=paso(.5,.95,ruido(1.7,1,14));col=mezcla(col,col*.74,t);piel('adoquin',2.,col,h)
# losas de concreto fundidas en sitio, 3.6 m, con junta de brea, grietas y manchas de aceite
g=ruido(1.8,1,80);col=c('#a19c93')*(.76+.34*g+.12*ruido(.8,30))[...,None];d=np.minimum(np.minimum(X,1-X),np.minimum(Y,1-Y));z=np.abs(ruido(1.75,2,70)-.5);gr=(1-paso(0,.003,z))*paso(.5,.6,ruido(1.9,1,6));q=.55*paso(.62,.98,ruido(1.9,1,24));ju=1-paso(.0022,.0042,d)
col*=(1-.42*q)[...,None]*(1-.62*gr)[...,None]*(1-.68*ju)[...,None];piel('losas',3.6,col,.6+.1*ruido(1,20)-.4*ju-.3*gr)
# asfalto viejo: parches rectos más negros, piel de cocodrilo, polvo claro acumulado
g=ruido(.75,30,200);col=c('#6f6d6a')*(.68+.62*g)[...,None]*(.86+.26*ruido(1.8,1,20))[...,None];h=.4+.5*g
for x0,y0,w,l,f in((.08,.12,.3,.22,.7),(.55,.5,.36,.17,.62),(.2,.7,.2,.24,.8)):
    bx=paso(0,.006,np.minimum(X-x0+.01*(ruido(1.6,4,60)-.5),x0+w-X))*paso(0,.006,np.minimum(Y-y0+.01*(ruido(1.6,4,60)-.5),y0+l-Y));col=mezcla(col,col*f,bx);h=h+.12*bx
z=np.abs(ruido(1.35,9,70)-.5);gr=(1-paso(0,.006,z))*paso(.56,.66,ruido(1.9,1,7));col*=(1-.6*gr)[...,None];po=paso(.52,.78,ruido(1.7,1,30));col=mezcla(col,c('#a79a86')*(.8+.35*g)[...,None],po*.55);piel('asfaltoViejo',4.2,col,h-.35*gr)
# andén de cemento esmaltado: cortes cada metro, cada paño de otro tono
j=np.floor(Y*3).astype(int);i=np.floor(X*3).astype(int);v=R.uniform(.84,1.12,(3,3))[j,i];g=ruido(1.7,1,90);col=c('#aaa49a')*(v*(.8+.3*g+.1*ruido(.8,30)))[...,None];fx=np.abs(X*3-np.round(X*3));fy=np.abs(Y*3-np.round(Y*3));ju=1-paso(.006,.013,np.minimum(fx,fy));z=np.abs(ruido(1.75,2,60)-.5);gr=(1-paso(0,.003,z))*paso(.54,.64,ruido(1.9,1,6));q=paso(.7,.92,ruido(1.6,3,50));col*=(1-.45*ju)[...,None]*(1-.5*gr)[...,None]*(1-.26*q)[...,None];piel('anden',3.,col,.6-.3*ju-.3*gr+.08*ruido(1,20))
# tablón rojo de 30 cm: unos gastados, otros repuestos en cemento
col,h,(J,I,fx,fy,m)=hiladas(8,8,.0045,['#a8553c','#9a4c36','#b8674a','#8d4a3a','#c07c4a','#96908a'],[6,5,3,3,1,1],'#8b847a',trabazon=0,irregular=.001,variacion=.07,redondo=.008,hueco=.6);t=paso(.55,.8,ruido(1.7,2,40));col=mezcla(col,c('#8a8074')*(.8+.4*ruido(1,12))[...,None],t*.4);piel('tablon',2.4,col,h)
# damero de tablón rojo y crema que cada vecino pone frente a su casa
col,h,(J,I,fx,fy,m)=hiladas(8,8,.0045,['#a8553c','#b8674a'],[3,2],'#8b847a',trabazon=0,irregular=.001,variacion=.05,redondo=.008,hueco=.6);v=((I+J)%2)*m;col=mezcla(col,c('#cfc6b4')*(.86+.24*ruido(1,12))[...,None],v);t=paso(.55,.85,ruido(1.7,2,40));col=mezcla(col,c('#8a8074')*(.8+.4*ruido(1,12))[...,None],t*.4);piel('damero',2.4,col,h)
# tolete con junta blanca ancha
col,h,_=hiladas(7,20,.0092,['#a85a44','#9c5140','#b2644c'],[4,3,2],'#d9d4c8',irregular=.0008,variacion=.05,redondo=.008,hueco=.6);piel('juntaBlanca',1.8,chorreo(col,.12),h)
# mosaico de piedritas verticales de varios colores
col,h,_=hiladas(22,9,.0032,['#8b7866','#a8957c','#6d6258','#b9a78e','#7f8272','#94664f','#c4b8a4'],[4,4,3,3,2,2,2],'#5f574e',irregular=.0025,variacion=.12,redondo=.007,hueco=.4);piel('mosaico',1.3,col,h)
# El sol y la exposición del juego saturan: acercar los ladrillos a su gris.
for k,(f,b) in {'tolete':(.8,1.16),'quemado':(.78,1.3),'bloque':(.7,1.12),'tableta':(.82,1.2),'laja':(.9,1.12),'teja':(.85,1.3),'adoquin':(.9,1.05),'tablon':(.85,1.1)}.items():
    j=next(i for i,q in enumerate(pieles) if q[0]==k);n,l,col,h=pieles[j];m=(col@[.2126,.7152,.0722])[...,None];pieles[j]=(n,l,np.clip((m+(col-m)*f)*b,0,1),h)
HONDO={'teja':.05,'eternit':.03,'zinc':.03};tabla={}
def guardar(fam):
    """Escribe la hoja de una familia ('' es la común) y vacía la lista para la siguiente."""
    A=np.zeros((N*len(pieles),N*2,3))
    for k,(n,l,col,h) in enumerate(pieles):
        assert n not in tabla,'Piel repetida: '+n
        A[k*N:(k+1)*N,:N]=col;A[k*N:(k+1)*N,N:]=h[...,None];tabla[n]=[k,l,fam,HONDO.get(n,.011)]
    r=f'{raiz}/casas/pieles{fam}.webp';Image.fromarray((A*255+.5).astype('uint8')).save(r,quality=86,method=6);print('pieles',fam or 'comunes',len(pieles),os.path.getsize(r)//1024,'KB')
    # Muestra con sol rasante para juzgarlas sin abrir el juego.
    o=Image.new('RGB',(4*400,-(-len(pieles)//4)*400))
    for k,(n,l,col,h) in enumerate(pieles):
        gy=np.roll(h,1,0)-np.roll(h,-1,0);gx=np.roll(h,1,1)-np.roll(h,-1,1);s=np.clip(1+1.5*(gx*.5-gy*.8),.35,1.6)
        o.paste(Image.fromarray((np.clip(col*s[...,None],0,1)*255).astype('uint8')).resize((396,396),Image.LANCZOS),((k%4)*400,(k//4)*400))
    o.save(f'/tmp/pieles{fam}.jpg',quality=88);pieles.clear()
if __name__=='__main__':
    import glob,importlib.util,sys,zlib
    guardar('')
    for p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),'familias','*_pieles.py'))):
        n=os.path.basename(p)[:-10];e=importlib.util.spec_from_file_location(n,p);M=importlib.util.module_from_spec(e);e.loader.exec_module(M);R=np.random.default_rng(zlib.crc32(n.encode()));M.pieles(sys.modules['__main__']);guardar('-'+n)
    open(raiz+'/casasPieles.js','w').write('// Lo escribe source/casas/pieles.py: nombre -> [capa, lado en metros, familia, hondo del relieve en metros].\nexport const pieles={'+','.join(f"{n}:[{k},{l:g},'{f}',{h:g}]" for n,(k,l,f,h) in tabla.items())+'}\n')
