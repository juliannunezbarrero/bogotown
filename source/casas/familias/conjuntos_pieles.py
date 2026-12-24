"""Muros, seto y andenes de los conjuntos cerrados."""
import numpy as np
def pieles(p):
    c,X,Y=p.c,p.X,p.Y
    def baja(q,f,b=1.):# el sol del juego satura: acercar cada tono a su gris
        m=(np.clip(q,0,1)@[.2126,.7152,.0722])[...,None];return (m+(q-m)*f)*b
    # Ladrillo salmón parejo de la ciudadela: pieza limpia, junta delgada del mismo tono
    col,h,_=p.hiladas(8,28,.0052,['#b06a50','#a8624a','#b87358','#a05c46','#bd7a5e'],[6,5,4,2,2],'#927a6b',irregular=.0008,variacion=.045,redondo=.012,hueco=.5);p.piel('co_salmon',2.,baja(p.chorreo(col,.13),.84,1.1),h)
    # Ladrillo prensado claro, moteado entre arena y naranja
    col,h,_=p.hiladas(8,28,.0056,['#bd8c6c','#b17d5e','#c89d7e','#a8745a','#d0ab8c'],[6,5,4,2,2],'#a39a8c',irregular=.001,variacion=.06,redondo=.012,hueco=.45);p.piel('co_arena',2.,baja(p.chorreo(col,.15),.82,1.08),h)
    # Seto podado: hoja menuda, huecos oscuros
    g=p.ruido(.7,24,150);m=p.ruido(1.4,5,60);v=c('#3f5a2c')*(.42+.95*g*(.55+.75*m))[...,None];t=p.paso(.62,.8,g)*p.paso(.4,.7,m);v=p.mezcla(v,c('#7d9350')*(.8+.4*p.ruido(1,20))[...,None],t*.7);p.piel('co_seto',1.6,baja(v,.8),.15+.8*g)
    # Pisos: v=0 junto al sardinel y v crece hacia el predio (2,57 m). La fila de arriba de la hoja es v=1.
    w=(1-Y)*3.;on=(p.ruido(1.7,2,40)-.5)
    def pasto(tono='#5d7440'):
        g=p.ruido(.75,30,220);m=p.ruido(1.7,1,30);q=c(tono)*(.5+.72*g+.32*(m-.5))[...,None];t=p.paso(.6,.78,p.ruido(1.7,2,50));return baja(p.mezcla(q,c('#8d8058')*(.7+.5*g)[...,None],t*.55),.74),.35+.5*g
    def senda(a,b,paño,tono,junta=.012):# franja dura entre dos metros, en losas
        d=np.minimum(w+on*.05-a,b-w+on*.05);z=np.abs(X*3/paño-np.round(X*3/paño))*paño;j=p.paso(junta*.4,junta,z);k=np.floor(X*3/paño+.5).astype(int)%7;v=np.array([1,.93,1.05,.97,1.08,.9,1.02])[k]
        q=c(tono)*(v*(.78+.3*p.ruido(1.7,1,90)+.1*p.ruido(.8,30)))[...,None]*(.5+.5*j)[...,None];return p.paso(0,.03,d),q,.72*j
    # Senda de concreto entre dos franjas de pasto: andén de la ciudadela y de los conjuntos
    v,h=pasto();s,q,k=senda(1.02,2.16,1.5,'#a9a398');p.piel('co_senda',3.,p.mezcla(v,q,s),h*(1-s)+k*s)
    # Berma ancha de San José de Bavaria: casi todo pasto, un sendero angosto junto al muro
    v,h=pasto('#64803f');s,q,k=senda(1.72,2.42,1.,'#9d978b');p.piel('co_berma',3.,p.mezcla(v,q,s),h*(1-s)+k*s)
    # Loseta gris con franja de adoquín rojo hacia el predio
    col,h,_=p.hiladas(15,15,.0032,['#a9a49b','#a09b92','#b1aca2'],[4,3,2],'#7d786f',trabazon=0,irregular=.0006,variacion=.04,redondo=.004,hueco=.55)
    r,hr,_=p.hiladas(15,30,.0032,['#a35f49','#97553f','#ad6a52'],[4,3,2],'#7a6a60',irregular=.0008,variacion=.06,redondo=.005,hueco=.55);t=p.paso(.98,1.,w)*(1-p.paso(2.2,2.22,w));m=p.paso(.5,.9,p.ruido(1.7,1,20));col=p.mezcla(col,baja(r,.8),t);p.piel('co_loseta',3.,p.mezcla(col,col*.8,m),h*(1-t)+hr*t)
    # Tablón rojo con listas crema atravesadas
    col,h,_=p.hiladas(10,10,.0036,['#a4513b','#984834','#ae5c44'],[4,3,2],'#857c70',trabazon=0,irregular=.0006,variacion=.06,redondo=.006,hueco=.6);i=np.floor(X*10).astype(int)%5;t=((i==0)|(np.floor(Y*10).astype(int)%10==4)).astype(float);col=p.mezcla(col,col[...,:1]*c('#d8cbb6')*1.75,t*.85);m=p.paso(.55,.9,p.ruido(1.7,2,40));p.piel('co_listas',3.,baja(p.mezcla(col,c('#8a8074')*(.8+.4*p.ruido(1,12))[...,None],m*.4),.68),h)
