"""Bancos de ambiente de la terminal, a partir de las voces crudas y de síntesis.
Lo llama grabar_ambiente.py. Escribe en dist/calle:
  sala_hall, sala_bajo, sala_cerca, sala_loza: bucles periódicos por construcción
  sala_sucesos: ruedas, escalera, tos, risas… con un pulso de referencia en 0,05 s
El murmullo son conversaciones de verdad cortadas en sílabas y barajadas: conserva
timbres y entonación, pero no queda ninguna palabra."""
import glob,json,os,re,subprocess
import numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
F=24000;AQUI=os.path.dirname(os.path.abspath(__file__));SALIDA=os.path.join(AQUI,'../../dist/calle')
# Margen repetido antes y después del bucle. Cada decodificador deja un relleno distinto al
# inicio del MP3; como la señal es periódica, cualquier punto de entrada empalma igual.
MARGEN=.2
r=np.random.default_rng(1207)
def leer(f,hz=F):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(hz),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def banda(x,a,b,n=2):
    return sosfilt(butter(n,[a,min(b,F*.49)],'band',fs=F,output='sos'),x)
def bajo(x,f,n=1):return sosfilt(butter(n,min(f,F*.49),fs=F,output='sos'),x)
def sonoridad(x):
    s=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(F),'-ac','1','-i','-','-af','ebur128=framelog=quiet','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode()
    return float(s.split('I:')[-1].split('LUFS')[0])
def recortar(x,umbral=.02):
    v=np.abs(x)>umbral*np.abs(x).max();i=np.argmax(v);j=len(x)-np.argmax(v[::-1]);return x[max(0,i-240):j+1200]
def respuesta(seg,agudos,semilla):
    """Cola difusa: los agudos mueren antes, como en un hall con gente."""
    q=np.random.default_rng(semilla);n=int(seg*F);t=np.arange(n)/F;h=np.zeros(n)
    for a,b,k in ((160,500,1.),(500,1500,.92),(1500,agudos,.62)):h+=banda(q.standard_normal(n),a,b)*np.exp(-6.9*t/(seg*k))
    h*=np.clip(t/.02,0,1);return h/np.sqrt((h**2).sum())
def circular(x,h):
    n=len(x);k=np.zeros(n)
    for i in range(0,len(h),n):k[:len(h[i:i+n])]+=h[i:i+n]
    return np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(k),n)
def sumar(z,x,i):
    """Suma x desde i dando la vuelta: así el bucle no tiene costura."""
    n=len(z);i=int(i)%n
    while len(x):m=min(len(x),n-i);z[i:i+m]+=x[:m];x=x[m:];i=0
def velocidad(x,k):
    n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x)
def silabas(x):
    """Corta en los valles de energía: trozos de una a tres sílabas."""
    paso=int(.01*F);e=np.convolve(x**2,np.ones(3*paso)/(3*paso),'same')[::paso];piso=np.percentile(e,95)*.004;s=[];i=0
    while i<len(e)-20:
        if e[i]<piso:i+=1;continue
        j=min(len(e),i+int(r.uniform(18,34)));fin=min(len(e),j+22);k=j+int(np.argmin(e[j:fin])) if fin>j else len(e)
        q=x[i*paso:k*paso].copy();m=min(len(q)//3,int(.014*F))
        if len(q)>.14*F:q[:m]*=np.linspace(0,1,m);q[-m:]*=np.linspace(1,0,m);s.append(q)
        i=k
    return s
def biblioteca(cruda,avisos):
    voces={}
    for f in sorted(glob.glob(cruda+'/charla_*.mp3')):
        x=recortar(leer(f));voces.setdefault(os.path.basename(f)[7:-5],[[],[]])[0].extend(silabas(x/np.sqrt((x[np.abs(x)>.01]**2).mean())*.1))
    for f in sorted(glob.glob(avisos+'/*_*_*.mp3')):
        v=os.path.basename(f)[:-4].split('_')[2]
        if v in voces:x=recortar(leer(f));voces[v][1].extend(silabas(x/np.sqrt((x[np.abs(x)>.01]**2).mean())*.1))
    return voces
def persona(voces,n,habla,aviso):
    """Pista circular de alguien que habla por turnos con sílabas barajadas."""
    v=list(voces)[r.integers(len(voces))];charla,serio=voces[v];z=np.zeros(n);t=r.uniform(0,n);fin=t+n-F*.6
    k=r.uniform(.86,1.16) if r.random()<.9 else r.uniform(1.28,1.42)
    while t<fin:
        turno=t+F*r.uniform(1.1,4.6)
        while t<min(turno,fin):
            l=serio if serio and r.random()<aviso else charla;q=velocidad(l[r.integers(len(l))],k*r.uniform(.96,1.04))*r.uniform(.6,1.15)
            sumar(z,q,t);t+=len(q)-.02*F+(F*r.uniform(.08,.3) if r.random()<.16 else 0)
        t+=F*r.exponential(2.6*(1-habla)/habla)
    return z
def gentio(voces,seg,cuantos,cerca,lejos,h,mojado,habla=.52,aviso=.3,presencia=.9):
    n=int(seg*F);seco=np.zeros(n);envio=np.zeros(n)
    for i in range(cuantos):
        x=persona(voces,n,habla,aviso);d=cerca*(lejos/cerca)**r.random()
        # Con la distancia se pierden los agudos; el eco del hall llega casi igual de fuerte.
        x=np.tile(x,2);x=bajo(x,9000/(1+d/9))[n:];seco+=x/d;envio+=x/(4+d*.35)
    x=seco+mojado*circular(envio,h)
    # Realce de presencia: sin él el parlante del portátil sólo da un rumor grave.
    return x+presencia*banda(np.tile(x,2),800,3600,1)[n:]
def pasos_lejanos(z,cuantos,g):
    b=leer(SALIDA+'/sonido815.mp3');b=b[int(np.argmax(np.abs(b[:int(.18*F)])))-int(.05*F):] if np.argmax(np.abs(b[:int(.18*F)]))>.05*F else b
    for _ in range(cuantos):
        t=r.uniform(0,len(z));ritmo=r.uniform(.46,.6);k=r.uniform(.9,1.25);v=g*r.uniform(.3,1)
        for i in range(int(r.integers(8,18))):
            a=.2+.32*r.integers(12,18);q=velocidad(b[int(a*F):int((a+.28)*F)],k)*v*np.sin(np.pi*min(1,(i+1)/6))
            sumar(z,q,t+i*ritmo*F*r.uniform(.98,1.02))
def campanilleo(modos,dur,agudo):
    """Golpe de loza: muchos modos sin relación armónica, en pares que baten, y el
    chasquido del contacto. Con pocos modos suena a campana, no a plato."""
    t=np.arange(int(dur*F))/F;x=np.zeros(len(t))
    for f in agudo*(9000/agudo)**r.random(modos):
        d=dur*r.uniform(.03,.13)*(agudo/f)**.4;g=r.uniform(.15,1)*(agudo/f)**.3
        for e in (f,f*r.uniform(1.004,1.02)):x+=g*np.sin(6.2832*e*t+r.uniform(0,6))*np.exp(-t/d)
    m=int(.012*F);x[:m]+=banda(r.standard_normal(m),900,7000)*modos*.22*np.exp(-np.arange(m)/(F*.0025));return x/np.abs(x).max()
def loza():
    q=r.random()
    if q<.45:x=campanilleo(18,.34,r.uniform(900,1900))           # plato o pocillo
    elif q<.8:x=campanilleo(16,.6,r.uniform(2200,3600))*.7       # cubierto
    else:x=campanilleo(9,.8,r.uniform(1500,2400))*.6             # vaso
    if r.random()<.5:y=np.zeros(len(x)+int(.09*F));y[:len(x)]+=x;y[-len(x):]+=x*r.uniform(.3,.8);x=y
    return x
def silla():
    n=int(r.uniform(.25,.6)*F);t=np.arange(n)/F;f=np.cumsum(r.uniform(70,120)+18*np.sin(t*r.uniform(6,14)))/F
    x=banda(r.standard_normal(n)*(.25+np.clip(np.sin(6.2832*f),0,1)**3),260,2600)+.5*banda(((f%1)<.1).astype(float),300,1800)
    return x/np.abs(x).max()*np.clip(t/.04,0,1)*np.clip((n/F-t)/.08,0,1)
def cafeteria(seg,h):
    n=int(seg*F);z=np.zeros(n);t=0
    while t<n:
        # Racimos: alguien recoge una mesa y luego hay calma.
        for i in range(int(r.integers(1,6))):sumar(z,loza()*r.uniform(.08,.6)**1.4,t+i*F*r.uniform(.09,.34))
        t+=F*r.exponential(1.05)
    for _ in range(9):sumar(z,silla()*r.uniform(.05,.2),r.uniform(0,n))
    return z*.8+.55*circular(z,h)
def nivel(x,lufs,pico=.82):
    x=sosfiltfilt(butter(2,70,'high',fs=F,output='sos'),np.tile(x,3))[len(x):2*len(x)]
    x=x*10**((lufs-sonoridad(np.tile(x,2)))/20)
    # Un tope suave quita los picos que obligarían a bajar todo el murmullo.
    return pico*np.tanh(x/pico)
def codificar(x,f,tasa='24k',hz=16000):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(F),'-ac','1','-i','-','-ar',str(hz),'-c:a','libmp3lame','-b:a',tasa,'-compression_level','0','-map_metadata','-1',f],input=x.astype(np.float32).tobytes(),check=True)
def bucle(x,f,**k):
    m=int(MARGEN*F);codificar(np.concatenate([x[-m:],x,x[:m]]),f,**k)

# --- Sucesos ------------------------------------------------------------------
def ruedas():
    """Tres segundos de maleta sobre porcelanato, periódicos: rugido y dos golpes por junta."""
    n=3*F;x=circular(r.standard_normal(n),banda(np.r_[1.,np.zeros(2047)],180,1500));x/=x.std();g=circular(r.standard_normal(n),banda(np.r_[1.,np.zeros(2047)],1500,5200));g/=g.std()
    t=np.arange(n)/F;x=(x*.16+g*.05)*(1+.22*np.sin(6.2832*t*11)+.12*np.sin(6.2832*t*17+1))
    for i in range(6):
        for d,v in ((0,1),(.052,.75)):
            m=int(.05*F);s=np.arange(m)/F;k=(np.sin(6.2832*r.uniform(380,520)*s)+.5*np.sin(6.2832*1310*s)+.5*r.standard_normal(m))*np.exp(-s*95);sumar(x,k*.55*v*r.uniform(.8,1.1),(i*.5+d+r.uniform(-.008,.008))*F)
    return x
def escalera():
    """Motor de la escalera eléctrica y el paso de cada peldaño: 0,8 s por peldaño."""
    n=int(3.2*F);t=np.arange(n)/F;x=sum(a*np.sin(6.2832*f*t+p) for f,a,p in ((100,.5,0),(200,.32,1),(300,.2,2),(487.5,.07,.4),(975,.035,1.7)))
    v=circular(r.standard_normal(n),banda(np.r_[1.,np.zeros(4095)],150,900));x=x*.32+v/v.std()*.1
    for i in range(4):
        m=int(.11*F);s=np.arange(m)/F;sumar(x,(banda(r.standard_normal(m),500,2600)*.8+.4*np.sin(6.2832*168*s))*np.exp(-s*46)*.4,i*.8*F);sumar(x,banda(r.standard_normal(m),900,3000)*np.exp(-s*80)*.2,(i*.8+.37)*F)
    return x
def cinta():
    n=int(3.2*F);t=np.arange(n)/F;v=circular(r.standard_normal(n),banda(np.r_[1.,np.zeros(4095)],120,700));x=v/v.std()*.18+.2*np.sin(6.2832*120*t)+.1*np.sin(6.2832*240*t+1)
    for i in range(8):m=int(.06*F);s=np.arange(m)/F;sumar(x,banda(r.standard_normal(m),300,1600)*np.exp(-s*60)*.3*r.uniform(.5,1),i*.4*F)
    return x
def puerta():
    n=int(1.5*F);t=np.arange(n)/F;e=np.clip(t/.12,0,1)*np.clip((1.15-t)/.25,0,1);x=banda(r.standard_normal(n),380,2100)*e*.5+np.sin(6.2832*(170+60*np.minimum(t,.5))*t)*e*.12
    for a,g in ((.02,.5),(1.12,.9)):m=int(.12*F);s=np.arange(m)/F;x[int(a*F):int(a*F)+m]+=(np.sin(6.2832*92*s)+banda(r.standard_normal(m),300,1400))*np.exp(-s*42)*g
    return x
def espresso():
    n=int(3.1*F);t=np.arange(n)/F;e=np.clip(t/.25,0,1)*np.clip((2.4-t)/.12,0,1);b=.6+.4*bajo(r.standard_normal(n),24)/bajo(r.standard_normal(n),24).std()*.6
    x=(banda(r.standard_normal(n),2100,7600)*.55+banda(r.standard_normal(n),420,900)*.6*np.clip(t-.5,0,1))*e*np.clip(b,.1,1.6)
    for a in (2.6,2.82):m=int(.14*F);s=np.arange(m)/F;x[int(a*F):int(a*F)+m]+=(np.sin(6.2832*210*s)+banda(r.standard_normal(m),500,2400))*np.exp(-s*38)*.9
    return x
def teclado():
    x=np.zeros(int(1.9*F));t=.03
    while t<1.72:
        for d,g in ((0,1),(.07,.45)):m=int(.03*F);s=np.arange(m)/F;i=int((t+d)*F);x[i:i+m]+=(banda(r.standard_normal(m),1600,6200)+.4*banda(r.standard_normal(m),300,700))*np.exp(-s*190)*g*r.uniform(.6,1)
        t+=r.uniform(.09,.2) if r.random()<.85 else r.uniform(.3,.45)
    return x
def bulto():
    m=int(.45*F);s=np.arange(m)/F;return (np.sin(6.2832*(78-30*s)*s)*np.exp(-s*16)+banda(r.standard_normal(m),200,1500)*np.exp(-s*30)*.8)
def en_sala(x,h,mojado,cola):
    y=np.concatenate([x,np.zeros(int(cola*F))]);n=len(y)+len(h);w=np.fft.irfft(np.fft.rfft(y,n)*np.fft.rfft(h,n),n)[:len(y)];y=y+mojado*w
    m=int(.12*F);y[-m:]*=np.linspace(1,0,m);return y
def mezclar(cruda,avisos):
    voces=biblioteca(cruda,avisos);print('sílabas',{k:[len(a),len(b)] for k,(a,b) in voces.items()})
    hall=respuesta(2.3,4200,3);losa=respuesta(.95,5200,4);cafe=respuesta(1.3,5200,5);V=lambda n:recortar(leer(f'{cruda}/{n}.mp3'))
    # Periodos primos entre sí en décimas: la mezcla no se repite en horas.
    a=gentio(voces,37.3,74,5,55,hall,1.45);pasos_lejanos(a,16,.05)
    for n,k,g in (('risa1',1.05,.02),('tos1',1,.03),('nino',1.32,.012),('risa2',.95,.02),('tos2',1,.025)):sumar(a,circular(np.r_[velocidad(V(n),k),np.zeros(3*F)],hall)*g*4,r.uniform(0,len(a)))
    b=gentio(voces,31.1,44,3.4,24,losa,1.25);pasos_lejanos(b,16,.09)
    c=gentio(voces,27.7,9,2.2,7,cafe,.7,habla=.4,aviso=.12,presencia=.4)
    d=cafeteria(33.7,cafe)
    todo={'hall':nivel(a,-20),'bajo':nivel(b,-20),'cerca':nivel(c,-20),'loza':nivel(d,-25)}
    for k,x in todo.items():bucle(x,f'{SALIDA}/sala_{k}.mp3')
    bebe=velocidad(V('llanto'),1.62);S=lambda n,k=1,m=.8,c=.9:en_sala(velocidad(V(n),k),hall,m,c)
    # Pánico: los cuatro gritos, repartidos entre dieciséis personas a distinta distancia.
    p=np.zeros(int(5.2*F))
    for i in range(16):
        q=velocidad(V('susto%d'%(i%4+1)),r.uniform(.84,1.24));t=int(r.uniform(0,1.9)**1.1*F);q=q[:len(p)-t];p[t:t+len(q)]+=bajo(q,r.uniform(2500,8000))*r.uniform(.12,.5)
    sucesos=[('ruedas',ruedas(),1),('escalera',escalera(),1),('cinta',cinta(),1),('puerta',puerta(),0),('espresso',espresso(),0),('teclado',teclado(),0),('bulto',bulto(),0),('loza1',en_sala(np.r_[loza(),np.zeros(1500),loza()*.6],cafe,.4,.4),0),('loza2',en_sala(np.r_[loza(),np.zeros(2600),loza()*.7,loza()*.4],cafe,.4,.4),0),
     ('tos1',S('tos1')[:int(2.3*F)],0),('tos2',S('tos2')[:int(1.9*F)],0),('risa1',S('risa1'),0),('risa2',S('risa2'),0),('nino',S('nino',1.3),0),('bebe',en_sala(bebe,hall,1.,1),0),('siguiente1',S('siguiente1',1,.5,.6),0),('siguiente2',S('siguiente2',1,.5,.6),0),('panico',en_sala(p,hall,1.1,1.6),0)]
    x=[np.zeros(int(.4*F))];x[0][int(.05*F)]=.95;t=.4;tabla={}
    for n,y,ciclo in sucesos:
        y=y/np.abs(y).max()*.8;largo=len(y)/F
        if ciclo:m=int(.1*F);y=np.r_[y[-m:],y,y[:m]];t+=.1
        tabla[n]=[round(t,3),round(largo,3)];x+=[y,np.zeros(int(.12*F))];t+=(len(y)-(int(.1*F) if ciclo else 0))/F+.12
    codificar(np.concatenate(x),SALIDA+'/sala_sucesos.mp3')
    # La tabla de cortes vive en el reproductor: se escribe junto con el banco.
    js=os.path.join(AQUI,'../../dist/sonidoTerminal.js');q=open(js).read();q=re.sub(r'const SUCESOS=\{.*\}',lambda _:'const SUCESOS='+json.dumps(tabla).replace('"','').replace(' ',''),q);open(js,'w').write(q)
    # Medidas: peso, nivel, vaivén de la banda de voz y ruido que añade el MP3.
    for k,o in todo.items():
        f=f'{SALIDA}/sala_{k}.mp3';y=leer(f);e=sosfiltfilt(butter(2,[500,2000],'band',fs=F,output='sos'),y)**2;e=np.convolve(e,np.ones(1200)/1200,'same')[::1200]**.5
        print(k,'%.1f s'%(len(o)/F),os.path.getsize(f)//1024,'KB','%.1f LUFS'%sonoridad(y),'pico %.2f'%np.abs(y).max(),'vaivén %.2f'%(e.std()/e.mean()))
    return todo
