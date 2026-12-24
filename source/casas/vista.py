"""Dibuja la calle con el procesador, sin GPU ni navegador, con las texturas y una sombra de sol.
Uso: vista.py <salida.jpg> nombre:x,z,a,pitch[,alto] [nombre:...]   (a: mirar hacia (sin a, -cos a))
Sirve para revisar forma, color, piezas y texturas. No muestra árboles, carros, gente ni reflejos."""
import sys,json,os,subprocess,tempfile,re,math,numpy as np
from numba import njit
from PIL import Image,ImageDraw
aqui=os.path.dirname(os.path.abspath(__file__));D=os.path.join(aqui,'..','..','dist')
W,H=1100,620
@njit(fastmath=True,cache=True)
def pintar(P,uv,col,mat,tipo,capa,hojas,off,dim,base,zb,im,sol,L,sm,SM,so,camara,sombra):
    h,w=zb.shape
    for t in range(P.shape[0]):
        a=P[t]
        if a[0,2]<.15 or a[1,2]<.15 or a[2,2]<.15:continue
        x0=max(0,int(min(a[0,0],a[1,0],a[2,0])));x1=min(w-1,int(max(a[0,0],a[1,0],a[2,0]))+1);y0=max(0,int(min(a[0,1],a[1,1],a[2,1])));y1=min(h-1,int(max(a[0,1],a[1,1],a[2,1]))+1)
        if x0>x1 or y0>y1:continue
        A=(a[1,0]-a[0,0])*(a[2,1]-a[0,1])-(a[1,1]-a[0,1])*(a[2,0]-a[0,0])
        if abs(A)<1e-9:continue
        i0=1/a[0,2];i1=1/a[1,2];i2=1/a[2,2]
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                X=x+.5;Y=y+.5
                l1=((X-a[0,0])*(a[2,1]-a[0,1])-(Y-a[0,1])*(a[2,0]-a[0,0]))/A;l2=((a[1,0]-a[0,0])*(Y-a[0,1])-(a[1,1]-a[0,1])*(X-a[0,0]))/A;l0=1-l1-l2
                if l0<0 or l1<0 or l2<0:continue
                iz=l0*i0+l1*i1+l2*i2
                if sombra:iz=l0*a[0,2]+l1*a[1,2]+l2*a[2,2];iz=1e4-iz
                if iz<=zb[y,x]:continue
                q0=l0*i0/iz;q1=l1*i1/iz;q2=l2*i2/iz
                if sombra:q0=l0;q1=l1;q2=l2
                U=q0*uv[t,0,0]+q1*uv[t,1,0]+q2*uv[t,2,0];V=q0*uv[t,0,1]+q1*uv[t,1,1]+q2*uv[t,2,1];m=mat[t];k=tipo[m];r=base[m,0];g=base[m,1];b=base[m,2];rel=1.
                if k:
                    o=off[m];hh=dim[m,0];ww=dim[m,1]
                    if k==1:
                        px=min(ww-1,max(0,int(U*ww)));py=min(hh-1,max(0,int(V*hh)));p=o+(py*ww+px)*4
                        if hojas[p+3]<115:continue
                    else:
                        c=math.floor(U/128);U-=c*128+64;U-=math.floor(U);V-=math.floor(V);px=min(511,int(U*512));py=min(511,int((1-V)*512));p=o+((int(c)*512+py)*ww+px)*4
                        if p<0 or p+4>hojas.shape[0]:continue
                        py2=(py+2)%512;p2=o+((int(c)*512+py2)*ww+px)*4;px2=(px+2)%512;p3=o+((int(c)*512+py)*ww+px2)*4;rel=1+((hojas[p+3]-hojas[p2+3])*.0035+(hojas[p+3]-hojas[p3+3])*.0018)
                    r=(hojas[p]/255.)**2.2;g=(hojas[p+1]/255.)**2.2;b=(hojas[p+2]/255.)**2.2
                zb[y,x]=iz
                if sombra:continue
                wx=q0*so[t,0,0]+q1*so[t,1,0]+q2*so[t,2,0];wy=q0*so[t,0,1]+q1*so[t,1,1]+q2*so[t,2,1];wz=q0*so[t,0,2]+q1*so[t,1,2]+q2*so[t,2,2];lz=0.
                sx=int(wx);sy=int(wy);luz=1.
                if 0<=sx<SM and 0<=sy<SM and sm[sy,sx]>1e4-wz+.12:luz=0.
                e=L[t]*luz*rel;f=.62
                d=1/iz;ne=1-math.exp(-d/900)
                cr=q0*col[t,0,0]+q1*col[t,1,0]+q2*col[t,2,0];cg=q0*col[t,0,1]+q1*col[t,1,1]+q2*col[t,2,1];cb=q0*col[t,0,2]+q1*col[t,1,2]+q2*col[t,2,2]
                im[y,x,0]=r*cr*(2.5*e+.5*f)*(1-ne)+.62*ne;im[y,x,1]=g*cg*(2.35*e+.56*f)*(1-ne)+.72*ne;im[y,x,2]=b*cb*(2.05*e+.68*f)*(1-ne)+.85*ne
def cargar(x,z):
    f=tempfile.mktemp(suffix='.bin');node=os.path.expanduser('~/.nvm/versions/node/v24.13.1/bin/node');r=subprocess.run([node,aqui+'/vista.mjs',f,f'{x},{z}'],capture_output=True,text=True)
    if r.returncode:sys.exit(r.stdout+r.stderr[-3000:])
    print(r.stdout.strip(),r.stderr.strip()[-600:]);b=open(f,'rb').read();os.remove(f);n=int.from_bytes(b[:4],'little');c=json.loads(b[4:4+n]);v=np.frombuffer(b,np.float32,c['n']*24,4+n).reshape(-1,3,8).astype(np.float64);return c,v,np.frombuffer(b,np.int32,c['n'],4+n+c['n']*96)
BASE={'road':(.09,.09,.095),'grass':(.10,.17,.06),'paving':(.42,.42,.42),'old':(.35,.33,.30),'cement':(.4,.39,.37),'glass':(.25,.32,.38),'steel':(.45,.46,.47),'paint':(.8,.78,.72),'hilo':(1,1,1),'solid':(1,1,1),'urbano':(.55,.5,.46)}
def vista(x,z,a,pitch,alto=1.65):
    c,v,mat=cargar(x,z);n=len(c['nombres']);tipo=np.zeros(n,np.int64);off=np.zeros(n,np.int64);dim=np.zeros((n,2),np.int64);base=np.full((n,3),.45);H_=[];tot=0
    for k,m in enumerate(c['nombres']):
        base[k]=BASE.get(m,(.4,.38,.35))
        for pre,t,arch in(('carpinteria',1,'carpinteria'),('pielPopular',2,'pieles')):
            if m.startswith(pre):
                i=Image.open(f'{D}/casas/{arch}{m[len(pre):]}.webp')
                if t==1:q=np.asarray(i.convert('RGBA'))
                else:q=np.asarray(i.convert('RGB'));q=np.dstack([q[:,:512],q[:,512:,0]])
                tipo[k]=t;off[k]=tot;dim[k]=q.shape[:2];H_.append(q.reshape(-1).astype(np.float32));tot+=H_[-1].size
    hojas=np.concatenate(H_) if H_ else np.zeros(4,np.float32);p=v[:,:,:3];nor=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);nor/=np.maximum(np.linalg.norm(nor,axis=1,keepdims=True),1e-9)
    ojo=np.array([x,c['suelo']+alto,z]);nor*=np.where(np.einsum('ij,ij->i',nor,ojo-p[:,0])<0,-1,1)[:,None];sol=np.array([-.52,.62,.42]);sol/=np.linalg.norm(sol);L=np.clip(nor@sol,0,1)
    # Mapa de sombra en paralelo al sol.
    e1=np.cross([0,1,0],sol);e1/=np.linalg.norm(e1);e2=np.cross(sol,e1);SM=2400;esc=SM/200.;so=np.stack([((p-ojo)@e1)*esc+SM/2,((p-ojo)@e2)*esc+SM/2,500-(p-ojo)@sol],-1);sm=np.zeros((SM,SM));vac=np.zeros((1,1,3))
    uv=v[:,:,3:5];col=v[:,:,5:8];pintar(so.copy(),uv,col,mat,tipo,0,hojas,off,dim,base,sm,vac,sol,L,sm,SM,so,ojo,True)
    f=np.array([math.sin(a)*math.cos(pitch),math.sin(pitch),-math.cos(a)*math.cos(pitch)]);d=np.cross(f,[0,1,0]);d/=np.linalg.norm(d);u=np.cross(d,f);foc=W/2/math.tan(math.radians(42));q=p-ojo
    # Recortar contra el plano cercano para no perder el piso que pasa bajo la cámara.
    X=q@d;Y=q@u;Z=q@f;cerca=.3;todo=np.stack([X,Y,Z],-1);ok=(Z>cerca).all(1);par=(Z>cerca).any(1)&~ok;P=[todo[ok]];UV=[uv[ok]];C=[col[ok]];M=[mat[ok]];LL=[L[ok]];S=[so[ok]]
    for i in np.nonzero(par)[0]:
        g=[np.concatenate([todo[i,j],uv[i,j],col[i,j],so[i,j]]) for j in range(3)];o=[]
        for j in range(3):
            A,B=g[j],g[(j+1)%3]
            if A[2]>cerca:o.append(A)
            if (A[2]>cerca)!=(B[2]>cerca):o.append(A+(B-A)*(cerca-A[2])/(B[2]-A[2]))
        for j in range(1,len(o)-1):
            t=np.array([o[0],o[j],o[j+1]])[None];P.append(t[:,:,:3]);UV.append(t[:,:,3:5]);C.append(t[:,:,5:8]);S.append(t[:,:,8:11]);M.append(mat[i:i+1]);LL.append(L[i:i+1])
    P=np.concatenate(P);Z=P[:,:,2];pant=np.stack([W+P[:,:,0]/Z*foc*2,H-P[:,:,1]/Z*foc*2,Z],-1);im=np.zeros((H*2,W*2,3));g=np.linspace(0,1,H*2)[:,None];im[:]=(np.array([.32,.52,.86])*(1-g)+np.array([.8,.88,.95])*g)[:,None]
    pintar(pant,np.concatenate(UV),np.concatenate(C),np.concatenate(M),tipo,0,hojas,off,dim,base,np.zeros((H*2,W*2)),im,sol,np.concatenate(LL),sm,SM,np.concatenate(S),ojo,False)
    im=im*.92;im=np.clip((im*(2.51*im+.03))/(im*(2.43*im+.59)+.14),0,1)**(1/2.2);return Image.fromarray((im*255).astype('uint8')).resize((W,H),Image.LANCZOS)
if __name__=='__main__':
    q=[a.split(':') for a in sys.argv[2:]];o=Image.new('RGB',(W,H*len(q)))
    for k,(n,v) in enumerate(q):i=vista(*map(float,v.split(',')));ImageDraw.Draw(i).text((8,8),n,fill='white',stroke_width=2,stroke_fill='black',font_size=26);o.paste(i,(0,k*H))
    o.save(sys.argv[1],quality=88)
