"""Muros, techos y verdes de las casas antiguas."""
import numpy as np
def pieles(p):
    c=p.c;N=p.N;R=p.R;ru=p.ruido;paso=p.paso;mez=p.mezcla
    # Ladrillo inglés: pieza corta, tonos vino y casi negros, junta clara gastada.
    col,h,_=p.hiladas(9,26,.0058,['#80564a','#6f473c','#8b6252','#5a3f39','#98705d','#4a3733'],[6,5,4,3,2,1.2],'#9a9082',irregular=.003,variacion=.08,redondo=.014)
    p.piel('an_ingles',2.,p.chorreo(col,.24),h)
    # Encalado viejo de tierra: humedad que sube, capas de pintura caídas y mugre bajo la cornisa.
    g=ru(1.7,1,80);col=np.ones((N,N,3))*(.8+.17*g+.05*ru(.8,30))[...,None];q=ru(1.7,2,110);cal=paso(.64,.655,q);t=paso(.77,.785,q)
    col=mez(col,np.ones(3)*.97,cal*(1-t)*.75);tierra=c('#a08a70')*(.74+.42*ru(1,16))[...,None];col=mez(col,tierra,t);z=np.abs(ru(1.6,3,90)-.5);gr=(1-paso(0,.0035,z))*paso(.52,.62,ru(1.9,1,8));col*=(1-.4*gr)[...,None]
    p.piel('an_gastado',3.,p.chorreo(col,.34),.62-.12*cal-.3*t-.25*gr+.08*ru(.9,20))
    # Teja plana inglesa: escamas cortas de barro oscuro.
    col,h,(J,I,fx,fy,m)=p.hiladas(14,18,.0036,['#88594a','#764c3f','#946653','#66433a','#9c705c'],[5,5,3,3,1.6],'#3c2c28',irregular=.002,variacion=.09,redondo=.004,hueco=.2)
    col*=(.62+.5*paso(0,.4,1-fy))[...,None];mus=paso(.6,.76,ru(1.6,3,60));col=mez(col,c('#55543e')*(.8+.4*ru(1,14))[...,None],mus*.5);p.piel('an_tejuela',2.4,col,.2+.65*fy*m+.1*h)
    # Granito pulido de los zócalos de los cincuenta, en placas.
    d=ru(.25,60,256);e=ru(.4,40,200);col=c('#8d8882')*(.55+.95*d)[...,None];col=mez(col,c('#2c2b2b'),paso(.58,.66,e)*.8);col=mez(col,c('#c9bfb2'),paso(.62,.7,d)*.7)
    X,Y=p.X,p.Y;ju=1-paso(.0016,.003,np.minimum(np.abs(X*2-np.round(X*2))/2,np.abs(Y*2-np.round(Y*2))/2));p.piel('an_granito',1.6,col*(1-.55*ju)[...,None],.6-.3*ju)
    # Tableta de gres crema, vertical y angosta.
    col,h,_=p.hiladas(26,8,.0036,['#bcab92','#b09e85','#c6b7a0','#a3917a'],[5,4,3,2],'#857a69',trabazon=0,irregular=.0006,variacion=.05,redondo=.004,hueco=.5);p.piel('an_gres',1.9,p.chorreo(col,.22),h)
    # Sillares de piedra bogotana, almohadillados.
    col,h,_=p.hiladas(3,6,.008,['#b3a993','#a69c87','#beb5a1','#9b917d'],[4,4,3,2],'#6f6452',irregular=.001,variacion=.05,redondo=.02,hueco=.3);p.piel('an_sillar',2.4,p.chorreo(col*(.86+.28*ru(1.3,4,120))[...,None],.36),h)
    # Seto y enredadera: hojas chicas con hondura.
    f=ru(.7,18,150);q=ru(1.3,4,40);col=mez(c('#1f2a16')*np.ones((N,N,1)),c('#5b7038')*np.ones((N,N,1)),paso(.34,.7,f*.7+q*.3));col=mez(col,c('#8a9a54')*np.ones((N,N,1)),paso(.62,.78,f)*.7);p.piel('an_seto',1.6,col,f)
