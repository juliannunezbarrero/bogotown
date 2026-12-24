"""Pieles de ladera: bloque con mortero embarrado, pañete crudo con humedad, fachaleta clara, lata
reciclada, contención de piedra, zinc remendado, placa estriada de las calles empinadas y andén roto."""
import numpy as np
def pieles(p):
    N,X,Y=p.N,p.X,p.Y;R=np.random.default_rng(97);c=p.c;paso=p.paso;mz=p.mezcla;ru=p.ruido
    # Bloque del 4, naranja pálido y desparejo: junta gruesa escurrida y salitre.
    col,h,(J,I,fx,fy,m)=p.hiladas(6,8,.012,['#bb8a69','#b4805f','#c29a80','#ab7759','#c8a68c'],[5,5,3,1.5,2],'#a7a196',irregular=.005,variacion=.05,redondo=.008)
    e=.5+.5*np.cos(fy*2*np.pi*6);h=h-.15*m*(1-e);col=col*(1-.17*m*(1-e))[...,None];b=paso(.57,.7,ru(1.5,4,60))*(1-paso(0,.075,np.minimum(fy,1-fy)*.32));col=mz(col,c('#aaa498')*(.82+.36*ru(.9,16))[...,None],b);h=np.maximum(h,.78*b)
    s=paso(.62,.85,ru(1.7,2,30));col=mz(col,col*.5+.42,s*.45);p.piel('la_bloque',2.,p.chorreo(col,.24),h)
    # Pañete sin pintar: beige gris, llana a la vista, manchas de humedad.
    g=ru(1.7,1,90);w=p.estirar(ru(1.2,5,90),1,22);col=c('#b3a690')*(.76+.3*g+.16*w)[...,None];t=paso(.56,.72,ru(1.8,1,14));col=mz(col,c('#8b8068')*(.8+.4*g)[...,None],t*.3);z=np.abs(ru(1.7,2,60)-.5);gr=(1-paso(0,.003,z))*paso(.52,.62,ru(1.9,1,8));col*=(1-.4*gr)[...,None];p.piel('la_crudo',5.,p.chorreo(col,.24),.5+.28*(w-.5)+.14*(ru(.8,24)-.5)-.25*gr)
    # Fachaleta clara de listones: crema, miel y café.
    col,h,_=p.hiladas(7,30,.0035,['#c9b08c','#b8946a','#d4c2a4','#a67f5c','#bfa684','#8f6d52'],[5,4,4,3,3,1.4],'#7d7060',trabazon=.37,irregular=.002,variacion=.09,redondo=.006,hueco=.3);p.piel('la_liston',2.1,col,h)
    # Lata reciclada: hojas de zinc paradas, cada una de otro sitio.
    i=np.floor(X*5).astype(int);j=np.floor(Y*2+.31*i).astype(int)%2;T=np.array([c(q) for q in('#8e9294','#7d6a5c','#6f8f92','#8a5a42','#a3a49f','#77807c')]);t=R.choice(6,(2,5),p=[.28,.18,.12,.16,.18,.08]);o=.5+.5*np.cos(X*60*2*np.pi)
    col=T[t[j,i]]*R.uniform(.8,1.1,(2,5))[j,i][...,None]*(.68+.4*o)[...,None];q=p.estirar(ru(1.4,3,110),0,44);col=mz(col,c('#7a4128')*(.7+.6*ru(1.1,10))[...,None],paso(.52,.8,q)*.8);f=X*5-i;col*=(1-.5*(1-paso(0,.03,f)))[...,None];p.piel('la_lata',4.,col,.2+.6*o)
    # Contención: piedra bola pegada con concreto.
    P=R.uniform(0,1,(110,2));d1=np.full((N,N),9.);d2=d1.copy();k0=np.zeros((N,N),int)
    for k,(a,b) in enumerate(P):
        dx=np.abs(X-a);dy=np.abs(Y-b);d=np.hypot(np.minimum(dx,1-dx),np.minimum(dy,1-dy)*1.25);n=d<d1;d2=np.where(n,d1,np.minimum(d2,d));k0=np.where(n,k,k0);d1=np.where(n,d,d1)
    s=paso(.006,.022,d2-d1+(ru(1.2,16)-.5)*.02);T=np.array([c(q) for q in('#8e8779','#9d9482','#7b756b','#a89a82','#867763')]);col=mz(c('#a39d92')*(.76+.4*ru(1,10))[...,None],T[R.choice(5,110)][k0]*(R.uniform(.82,1.12,110)[k0]*(.8+.36*ru(1.2,14)))[...,None],s);v=paso(.6,.8,ru(1.6,2,40));col=mz(col,c('#6c7050'),v*.4);p.piel('la_piedra',2.2,p.chorreo(col,.3),.25+.6*s*(1-paso(0,.09,d1)*.45)+.1*ru(1,16))
    # Techo de zinc remendado: hojas de varias edades, óxido fuerte y alguna de color.
    col,h,(t,fy,o)=p.laminas(5,2,44,['#a4a8a8','#8d8f8d','#b6b9b8','#8c6f5e','#7f9196'],[4,4,3,2.2,.8],lambda f:paso(.05,.3,f)*(1-paso(.55,.8,f)));q=p.estirar(ru(1.4,3,110),0,44);ox=paso(.5,.78,q+.2*(1-fy)-.02);col=mz(col,c('#80462c')*(.65+.7*ru(1.1,10))[...,None],ox*.85);p.piel('la_zinc',4.,col,h)
    # Placa de concreto de calle empinada: estrías a lo ancho para que agarren las llantas.
    g=ru(1.8,1,80);col=c('#8f8b83')*(.76+.34*g+.12*ru(.8,30))[...,None];e=paso(.0,.5,np.cos(Y*30*2*np.pi)*.5+.5+.35*(ru(1.2,6,80)-.5));d=np.minimum(np.minimum(X,1-X),np.minimum(Y,1-Y));ju=1-paso(.002,.0045,d);z=np.abs(ru(1.75,2,70)-.5);gr=(1-paso(0,.003,z))*paso(.52,.62,ru(1.9,1,6));q=paso(.6,.95,ru(1.9,1,20))
    col*=(.86+.14*e)[...,None]*(1-.3*q)[...,None]*(1-.6*gr)[...,None]*(1-.66*ju)[...,None];p.piel('la_placa',3.4,col,.5+.22*e-.4*ju-.3*gr)
    # Andén de ladera: cemento fundido a pedazos, con yerba en las grietas.
    j=np.floor(Y*2).astype(int);v=R.uniform(.8,1.1,(2,3))[j,np.floor(X*3).astype(int)];g=ru(1.7,1,90);col=c('#a39d91')*(v*(.76+.34*g+.12*ru(.8,30)))[...,None];ju=1-paso(.005,.012,np.minimum(np.abs(X*3-np.round(X*3))/1.5,np.abs(Y*2-np.round(Y*2))));z=np.abs(ru(1.7,2,50)-.5);gr=(1-paso(0,.005,z))*paso(.46,.58,ru(1.9,1,7));t=paso(.62,.7,ru(1.8,2,20))
    col=mz(col,c('#857b69')*(.8+.4*g)[...,None],t*.6);col=mz(col,c('#6a7048')*(.7+.5*ru(1,20))[...,None],np.clip(gr+ju*.6*paso(.5,.6,ru(1.6,2,30)),0,1)*.8);p.piel('la_anden',3.,col,.55-.3*ju-.3*gr-.12*t+.08*ru(1,20))
