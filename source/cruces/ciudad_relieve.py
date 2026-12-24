"""Calles planas de lado a lado en la franja `ciudad`: el terreno bajo cada calzada toma la cota de su eje.

  uv run -q --with numpy,scipy,pillow python -I source/cruces/ciudad_relieve.py <red.pkl o bogota.osm.pbf> <baldosas 2025> [ciudad_ideca]

Va entre relieve_ideca.py ciudad y relieve_ideca.mjs ciudad, y reescribe datos/relieve_ciudad.json.gz. La rejilla del juego es de
8 m: un canal, un talud o un sardinel alto junto a la vía la dejaban ladeada hasta 20 %. No toca lo que queda a más de
14 m de una calle, ni el largo de las vías: sólo su sección."""
import gzip,json,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
sys.path.insert(0,str(Path(__file__).resolve().parent));_a=sys.argv;sys.argv=[*_a[:3],'ninguno'];ZONA=_a[3] if len(_a)>3 else 'ciudad'
from ciudad_datos import mdt,sigue,R,clase,esbus,espuente,semi,carriles,DATOS,CONF
f=DATOS/f'relieve_{ZONA}.json.gz';F=json.loads(gzip.decompress(f.read_bytes()))
g0=min(r[1] for r in F)-4;g1=max(r[1]+len(r[2]) for r in F)+4;h0=min(r[0] for r in F)-4;h1=max(r[0] for r in F)+5
Y=np.full((h1-h0,g1-g0),np.nan)
for gz,gx,c,_ in F:Y[gz-h0,gx-g0:gx-g0+len(c)]=np.array(c)/40
V=np.zeros_like(Y)
for gz,gx,c,v in F:V[gz-h0,gx-g0:gx-g0+len(c)]=v
hay=np.isfinite(Y);s=nd.distance_transform_edt(~hay,return_indices=True)[1];Y=Y[s[0],s[1]]
# Muestras cada 3 m del eje de cada calle a ras.
ejes=[];fino=[];peso=[];vanos=[];llegadas=[]
for t in json.loads((DATOS/'ciudad.json').read_text())['tableros']:
    P=np.array(t['eje'])
    if not t.get('estribo') or not ((P[:,0]/8-g0>0)&(P[:,0]/8-g0<hay.shape[1])&((P[:,1]+115)/8-h0>0)&((P[:,1]+115)/8-h0<hay.shape[0])).any():continue
    L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];a,b=[w if v is None else v for v,w in zip(t['pie'],(0,L[-1]))]
    d=np.linspace(a+6,b-6,max(2,int((b-a)/3)));vanos.append((np.interp(d,L,P[:,0])/8-g0,(np.interp(d,L,P[:,1])+115)/8-h0,t['semi']))
    for k in t['estribo']:
        # A un puente sobre el río se llega por un terraplén largo: 150 m, y los últimos 90 van soltando la cota.
        g=150 if t.get('cauce') else 60
        d=np.arange(max(0,a-g),a+.1,3) if k==0 else np.arange(b,min(L[-1],b+g)+.1,3)
        s=np.clip((g-(a-d if k==0 else d-b))/90,0,1) if t.get('cauce') else np.ones(len(d))
        if len(d)>2:llegadas.append((np.interp(d,L,P[:,0])/8-g0,(np.interp(d,L,P[:,1])+115)/8-h0,t['semi'],s*s*(3-2*s)))
for i,(t,n,p) in R.items():
    if not clase(t):continue
    corte=False
    if t.get('tunnel','no')!='no' or t.get('covered')=='yes':
        # Un tramo corto que OSM marca túnel bajo un puente en ladera: es la calle del corte, a cielo abierto.
        if not any(np.hypot(vx-(p[0][0]+p[-1][0])/16+g0,vz-((p[0][1]+p[-1][1])/2+115)/8+h0).min()*8<20 for vx,vz,_ in vanos) or np.hypot(p[0][0]-p[-1][0],p[0][1]-p[-1][1])>60:continue
        p=sigue(i,True,40)[::-1]+list(p)+sigue(i,False,40);corte=True
    P=np.array(p);u=(P[:,0]/8-g0,(P[:,1]+115)/8-h0)
    if u[0].max()<0 or u[0].min()>hay.shape[1]-1 or u[1].max()<0 or u[1].min()>hay.shape[0]-1:continue
    L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
    if L[-1]<4:continue
    d=np.linspace(0,L[-1],max(2,int(L[-1]/3)+1));X,Z=np.interp(d,L,P[:,0]),np.interp(d,L,P[:,1]);gx,gz=X/8-g0,(Z+115)/8-h0
    ok=(gx>1)&(gx<hay.shape[1]-2)&(gz>1)&(gz<hay.shape[0]-2)
    if not ok.any() or not hay[np.clip(gz,0,hay.shape[0]-1).astype(int),np.clip(gx,0,hay.shape[1]-1).astype(int)][ok].any():continue
    # Un puente no manda en el suelo: ni el que ya se levanta ni el que cruza un canal.
    if espuente(t):continue
    # Junto al vano de un puente en ladera, la calle que llega a él tampoco: si no, tapa el corte por donde pasa la otra.
    fuera=np.zeros(len(gx),bool)
    for vx,vz,w in vanos:
        k=np.argmin(np.hypot(vx[:,None]-gx[None],vz[:,None]-gz[None]),0);d=np.hypot(vx[k]-gx,vz[k]-gz)*8
        if d.min()>40:continue
        ux,uz=np.gradient(vx)[k],np.gradient(vz)[k];rx,rz=np.gradient(gx),np.gradient(gz)
        fuera|=(d<9)&(np.abs(ux*rx+uz*rz)>.94*np.hypot(ux,uz)*np.hypot(rx,rz))
    if fuera.all():continue
    gx,gz=gx[~fuera],gz[~fuera]
    if len(gx)<2:continue
    # Bajo ese vano la cota sale de las baldosas de 2 m: la rejilla de 8 m ya trae emborronado el corte.
    c=np.full(len(gx),np.nan)
    for vx,vz,_ in vanos:
        for k in np.nonzero(np.min(np.hypot(vx[:,None]-gx[None],vz[:,None]-gz[None]),0)*8<16)[0]:c[k]=mdt((gx[k]+g0)*8,(gz[k]+h0)*8-115)
    # En esos tramos de túnel, justo debajo de la losa el relieve trae el puente: se pasa derecho de un lado al otro.
    for vx,vz,w in vanos if corte else []:
        tapado=np.min(np.hypot(vx[:,None]-gx[None],vz[:,None]-gz[None]),0)*8<w+5;ok2=np.isfinite(c)&~tapado
        if tapado.any() and ok2.sum()>1:c[tapado]=np.interp(np.nonzero(tapado)[0],np.nonzero(ok2)[0],c[ok2])
    fino.append(c);peso.append(2 if esbus(t) else {'motorway':12,'trunk':12,'primary':12,'secondary':6,'tertiary':3}.get(clase(t),1));ejes.append((gx,gz,min(semi(min(5,carriles(t)),esbus(t)),8)))
def ladeo(A):
    r=[]
    for gx,gz,w in ejes:
        if len(gx)<3:continue
        dx,dz=np.gradient(gx),np.gradient(gz);l=np.hypot(dx,dz)+1e-9;a,b=-dz/l*w/8,dx/l*w/8
        r.append(np.abs(nd.map_coordinates(A,[gz+b,gx+a],order=1,mode='nearest')-nd.map_coordinates(A,[gz-b,gx-a],order=1,mode='nearest'))/(2*w))
    r=np.concatenate(r);return round(float((r>.05).mean()*100),2),round(float(r.max()*100),1)
print('ciudad_relieve:',ZONA,len(ejes),'calles; más de 5 % de lado a lado (% de puntos, máximo):',ladeo(Y),end=' -> ')
# `_misma_cota` ([[x,z,r],...]): donde los carriles de TransMilenio van en una trinchera propia, más hondos que las calzadas
# y a pocos metros, la rejilla no da: toman la cota de la calzada vecina, con transición de `r` a 2,5 r.
for x,z,r in CONF.get('_misma_cota',[]):
    mix=np.concatenate([np.c_[gx,gz,nd.gaussian_filter1d(nd.map_coordinates(Y,[gz,gx],order=1,mode='nearest'),5,mode='nearest')] for (gx,gz,w),m in zip(ejes,peso) if np.ndim(m)==0 and m>=12])
    for k,((gx,gz,w),m) in enumerate(zip(ejes,peso)):
        if np.ndim(m) or m!=2:continue
        d=np.hypot((gx+g0)*8-x,(gz+h0)*8-115-z);t=np.clip((2.5*r-d)/(1.5*r),0,1);t=t*t*(3-2*t)
        if not t.any():continue
        q=np.hypot(mix[:,None,0]-gx,mix[:,None,1]-gz)*8;v=np.exp(-(q/14)**2);y=nd.map_coordinates(Y,[gz,gx],order=1,mode='nearest');meta=np.where(v.sum(0)>1e-3,(v*mix[:,2:3]).sum(0)/np.maximum(v.sum(0),1e-9),y)
        fino[k]=np.where(t>0,nd.gaussian_filter1d(y+(meta-y)*t,8,mode='nearest'),fino[k]);peso[k]=np.maximum(m,12*t)
antes=Y.copy();H,W=Y.shape
# Una calle chica que corre a menos de 14 m de una avenida y a más de 2,5 m de su cota va sobre un muro: ahí no nivela.
from scipy.spatial import cKDTree
grandes=np.concatenate([np.c_[gx,gz,nd.map_coordinates(Y,[gz,gx],order=1,mode='nearest')] for (gx,gz,w),m in zip(ejes,peso) if np.max(m)>=12]);arbol=cKDTree(grandes[:,:2])
for k,((gx,gz,w),m) in enumerate(zip(ejes,peso)):
    if np.max(m)>=6:continue
    d,q=arbol.query(np.c_[gx,gz]);sirve=~((d*8<14)&(np.abs(grandes[q,2]-nd.map_coordinates(Y,[gz,gx],order=1,mode='nearest'))>2.5))
    if not sirve.all():ejes[k]=(gx[sirve],gz[sirve],w);fino[k]=fino[k][sirve]
fino=[c for (gx,_,_),c in zip(ejes,fino) if len(gx)>1];peso=[m for (gx,_,_),m in zip(ejes,peso) if len(gx)>1];ejes=[e for e in ejes if len(e[0])>1]
for _ in range(3):
    S=np.zeros_like(Y);Q=np.zeros_like(Y);M=np.zeros_like(Y)
    # Donde dos calles corren pegadas a distinta cota manda la avenida: el muro lo absorbe la calle chica.
    for (gx,gz,w),c,mando in zip(ejes,fino,peso):
        y=nd.map_coordinates(Y,[gz,gx],order=1,mode='nearest');y=nd.gaussian_filter1d(np.where(np.isfinite(c),c,y),3,mode='nearest');r=(w+14)/8;k=int(np.ceil(r))
        i0,j0=np.floor(gx).astype(int),np.floor(gz).astype(int)
        for a in range(-k,k+2):
            for b in range(-k,k+2):
                i,j=i0+a,j0+b;v=(i>=0)&(i<W)&(j>=0)&(j<H);d=np.hypot(i-gx,j-gz)*8;v&=d<w+14
                if not v.any():continue
                q=(mando[v] if np.ndim(mando) else mando)*np.exp(-(np.maximum(0,d[v]-w*.6)/4.5)**2);np.add.at(S,(j[v],i[v]),q*y[v]);np.add.at(Q,(j[v],i[v]),q)
                t=np.clip((w+14-d[v])/7,0,1);np.maximum.at(M,(j[v],i[v]),t*t*(3-2*t))
    Y=np.where(Q>1e-9,Y+(S/np.maximum(Q,1e-9)-Y)*M,Y)
# El cauce junto a cada losa sobre agua: el juego apoya el agua en el terreno, así que bajo su lámina va plano y hondo.
# Las calles a ras que corren al lado conservan su cota.
losas=[t for t in json.loads((DATOS/'ciudad.json').read_text())['tableros'] if (t.get('losa') or t.get('cauce')) and not t.get('senda')];celdas={}
def aguas(i,j):
    if (i,j) not in celdas:
        f2=next((q for q in(DATOS.parents[2]/f'dist/ciudad/{c}{i}_{j}.bin' for c in('urbana/','norte/','')) if q.exists()),None)
        celdas[i,j]=[(t,np.array(r)/10) for t,r,*_ in json.loads(gzip.decompress(f2.read_bytes()))[2] if t in(3,9,10)] if f2 else []
    return celdas[i,j]
calles=np.concatenate([np.c_[gx,gz,np.full(len(gx),w)] for gx,gz,w in ejes]);n=0
# La calle a ras que quedó debajo de una losa, entre pie y pie, ya no se ve: no frena la excavación.
for t in losas:
    P=np.array(t['eje']);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];v=np.arange(t['pie'][0]+12,t['pie'][1]-12,3.);px,pz=np.interp(v,L,P[:,0])/8-g0,(np.interp(v,L,P[:,1])+115)/8-h0
    calles=calles[np.min(np.hypot(calles[:,None,0]-px,calles[:,None,1]-pz),1)*8>3]
for t in losas:
    P=np.array(t['eje']);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];m=sum(t['pie'])/2;cx,cz=np.interp(m,L,P[:,0]),np.interp(m,L,P[:,1])
    j,i=np.mgrid[int((cz+115)/8)-h0-16:int((cz+115)/8)-h0+17,int(cx/8)-g0-16:int(cx/8)-g0+17];q=(j>=0)&(j<H)&(i>=0)&(i<W);j,i=j[q],i[q];X,Z=(i+g0)*8.,(j+h0)*8.-115
    if len(X)<100:continue
    d=np.full(len(X),1e9);u,v=int(np.floor((cx+128)/256)),int(np.floor((cz+243)/256))
    for a in(-1,0,1):
        for b in(-1,0,1):
            for tipo,r in aguas(u+a,v+b):
                if tipo==3:
                    s=np.zeros(len(X),bool)
                    for (x0,z0),(x1,z1) in zip(r,np.roll(r,-1,0)):
                        if z0!=z1:s^=((z0>Z)!=(z1>Z))&(X<(x1-x0)*(Z-z0)/(z1-z0)+x0)
                    d[s]=0;r=np.r_[r,r[:1]]
                medio=0 if tipo==3 else 2.6 if tipo==9 else 6.6
                for (x0,z0),(x1,z1) in zip(r,r[1:]):
                    k=np.clip(((X-x0)*(x1-x0)+(Z-z0)*(z1-z0))/((x1-x0)**2+(z1-z0)**2+1e-9),0,1);d=np.minimum(d,np.maximum(0,np.hypot(X-x0-k*(x1-x0),Z-z0-k*(z1-z0))-medio))
    lejos=np.hypot(X-cx,Z-cz);mojado=(d<4.5)&(lejos<100)
    if mojado.sum()<3:continue
    # Una sola cota de lado a lado, que sólo cambia a lo largo del río: la más honda del relieve a 12 m de su eje, y al
    # menos 3 m bajo las dos orillas de la losa. Los taludes caben en los 9 m que siguen a la lámina.
    linea=[]
    for r2 in {k for k in R if R[k][0].get('waterway') and R[k][0].get('tunnel','no')=='no'}:
        q2=np.array(R[r2][2]);
        if np.hypot(q2[:,0]-cx,q2[:,1]-cz).min()>400:continue
        L2=np.r_[0,np.cumsum(np.hypot(*np.diff(q2,axis=0).T))];d2=np.arange(0,L2[-1]+.1,6);x2,z2=np.interp(d2,L2,q2[:,0]),np.interp(d2,L2,q2[:,1]);v2=np.hypot(x2-cx,z2-cz)<170
        if v2.sum()<4:continue
        x2,z2=x2[v2],z2[v2];y2=np.array([np.nanmin([mdt(a+u2,b+w2) for u2,w2 in((0,0),(6,0),(-6,0),(0,6),(0,-6),(9,9),(-9,9),(9,-9),(-9,-9))]) for a,b in zip(x2,z2)])
        ok3=np.isfinite(y2)
        if ok3.sum()>3:linea.append(np.c_[x2[ok3],z2[ok3],nd.gaussian_filter1d(y2[ok3],14,mode='nearest')])
    if not linea:continue
    linea=np.concatenate(linea);k=np.argmin(np.hypot(X[:,None]-linea[None,:,0],Z[:,None]-linea[None,:,1]),1);y=linea[k,2]
    orilla=min(mdt(float(np.interp(v,L,P[:,0])),float(np.interp(v,L,P[:,1]))) for v in t['pie']);y=np.minimum(y,orilla-3)
    M=np.clip((14-d)/8,0,1)*np.clip((128-lejos)/32,0,1);c=calles[(np.abs(calles[:,0]*1-(cx/8-g0))<20)&(np.abs(calles[:,1]-((cz+115)/8-h0))<20)]
    if len(c):M=M*np.clip((np.min(np.hypot(X[:,None]/8-g0-c[None,:,0],(Z[:,None]+115)/8-h0-c[None,:,1])*8-c[None,:,2],1)-1)/5,0,1)
    M=M*M*(3-2*M);Y[j,i]=np.minimum(Y[j,i],Y[j,i]+(y-Y[j,i])*M);n+=1
    # En el borde de la franja sólo entra parte del relieve nuevo: el cauce entra completo.
    V[j,i]=np.maximum(V[j,i],255*M)
print('cauces',n,end=' ')
# Al final, la calle que llega al estribo conserva su cota: manda hasta 5 m más allá de su borde.
for gx,gz,w,suelta in llegadas:
    y=np.array([mdt((a+g0)*8,(b+h0)*8-115) for a,b in zip(gx,gz)]);ok=np.isfinite(y)
    if ok.sum()<3:continue
    y=nd.gaussian_filter1d(np.interp(np.arange(len(y)),np.nonzero(ok)[0],y[ok]),2,mode='nearest')
    j,i=np.mgrid[max(0,int(gz.min())-4):int(gz.max())+5,max(0,int(gx.min())-4):int(gx.max())+5];d=np.hypot(i[...,None]-gx,j[...,None]-gz)*8;k=d.argmin(-1);m=np.clip((w+13-d.min(-1))/8,0,1);m=m*m*(3-2*m)*suelta[k]
    # Cada punto es de la calle que tenga más cerca el borde: la de abajo corre a veces a 12 m de la que llega.
    c=calles[(np.abs(calles[:,0]-gx.mean())<14)&(np.abs(calles[:,1]-gz.mean())<14)];c=c[np.min(np.hypot(c[:,None,0]-gx,c[:,None,1]-gz),1)*8>2.5] if len(c) else c
    if len(c):o=np.min(np.hypot(i[...,None]-c[:,0],j[...,None]-c[:,1])*8-c[:,2],-1);m=m*np.clip((o-(d.min(-1)-w)-4)/5,0,1)
    q=(j>=0)&(j<H)&(i>=0)&(i<W);Y[j[q],i[q]]+=((y[k]-Y[np.clip(j,0,H-1),np.clip(i,0,W-1)])*m)[q]
# Bajo los puentes de ladera (`fino`) el barranco no cae a más de 55 %: el juego sigue el tablero por su altura sobre el
# suelo y con más de 86 cm por metro lo pierde. Sólo se rellena el talud; las calles de abajo no se tocan.
for t in json.loads((DATOS/'ciudad.json').read_text())['tableros']:
    if not t.get('fino'):continue
    P=np.array(t['eje']);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];a,b=[w if v is None else v for v,w in zip(t['pie'],(0,L[-1]))]
    d=np.arange(max(0,a-16),min(L[-1],b+16)+.1,2.);gx,gz=np.interp(d,L,P[:,0])/8-g0,(np.interp(d,L,P[:,1])+115)/8-h0
    if not ((gx>2)&(gx<W-3)&(gz>2)&(gz<H-3)).all():continue
    y=nd.map_coordinates(Y,[gz,gx],order=1);falta=(y[None]-.55*np.abs(d[:,None]-d[None])).max(1)-y
    j,i=np.mgrid[int(gz.min())-3:int(gz.max())+5,int(gx.min())-3:int(gx.max())+5];q=(j>=0)&(j<H)&(i>=0)&(i<W);j,i=j[q],i[q];r=np.hypot(i[:,None]-gx,j[:,None]-gz)*8;k=r.argmin(1)
    m=np.clip((t['semi']+15-r.min(1))/8,0,1)
    c=calles[(np.abs(calles[:,0]-gx.mean())<16)&(np.abs(calles[:,1]-gz.mean())<16)]
    c=c[[np.min(np.hypot(q[0]-gx,q[1]-gz)[(d<a)|(d>b)],initial=9e9)*8>6 for q in c]] if len(c) else c # la propia calle que llega no cuenta
    if len(c):m=m*np.clip((np.min(np.hypot(i[:,None]-c[None,:,0],j[:,None]-c[None,:,1])*8-c[None,:,2],1)-1)/6,0,1)
    Y[j,i]+=falta[k]*m*m*(3-2*m)
print(ladeo(Y),'mayor cambio',round(float(np.abs(Y-antes)[hay].max()),1),'m')
for r in F:k=slice(r[1]-g0,r[1]-g0+len(r[2]));r[2]=[int(round(v*40)) for v in Y[r[0]-h0,k]];r[3]=[int(round(v)) for v in V[r[0]-h0,k]]
f.write_bytes(gzip.compress(json.dumps(F,separators=(',',':')).encode(),9,mtime=0))
