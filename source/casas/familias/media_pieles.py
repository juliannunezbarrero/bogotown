"""Pieles de los barrios de clase media: pasto, andén con franja verde, piedra bogotana, ladrillo prensado."""
def pieles(p):
    np,c,ruido,paso,mezcla,X,Y=p.np,p.c,p.ruido,p.paso,p.mezcla,p.X,p.Y
    def cesped():
        g=ruido(.55,30,220);m=ruido(1.7,1,24);col=c('#66763f')*(.5+.95*g)[...,None]*(.8+.4*m)[...,None]
        return mezcla(col,c('#93895a')*(.6+.7*g)[...,None],paso(.6,.85,ruido(1.6,2,30))*.5),g
    def losa(tono,cortes):
        g=ruido(1.7,1,90);v=p.R.uniform(.9,1.08,(cortes,cortes));j=np.floor(Y*cortes).astype(int);i=np.floor(X*cortes).astype(int)
        col=c(tono)*(v[j,i]*(.8+.3*g+.1*ruido(.8,30)))[...,None];d=np.minimum(np.abs(X*cortes-np.round(X*cortes)),np.abs(Y*cortes-np.round(Y*cortes)))/cortes
        ju=1-paso(.0018,.004,d);z=np.abs(ruido(1.75,2,60)-.5);gr=(1-paso(0,.003,z))*paso(.55,.65,ruido(1.9,1,6));return col*(1-.45*ju)[...,None]*(1-.45*gr)[...,None],.55-.3*ju-.25*gr+.08*ruido(1,20)
    col,g=cesped();p.piel('me_pasto',3.,col,.3+.6*g)
    # Andén de Mandalay y Modelia: la v mide metros desde el sardinel (0 abajo). Franja de pasto y luego losa.
    d=(1-Y)*3;b=(ruido(1.5,4,70)-.5)*.34;verde=paso(.2,.24,d+b*.2)*(1-paso(1.02,1.08,d+b));col,h=losa('#a8a49a',3);cs,hs=cesped();tierra=paso(.62,.7,ruido(1.6,3,40))
    cs=mezcla(cs,c('#7d6d55')*(.7+.5*hs)[...,None],tierra*.7);p.piel('me_verde',3.,mezcla(col,cs,verde),h*(1-verde)+(.35+.5*hs)*verde)
    # Losa con cintas de ladrillo, la de los edificios de Prado Pinzón.
    col,h=losa('#aaa69c',2);f=(X*2)%1;cinta=(f<.09)*1.;t=p.R.choice(4,64);k=np.array([c(q) for q in('#9c5a45','#a8654e','#8f513f','#b0705a')])[t[np.floor(Y*30).astype(int)%64]];k=k*(.8+.35*ruido(1,14))[...,None]
    p.piel('me_cinta',3.,mezcla(col,k,cinta),h)
    # Piedra bogotana amarilla, aserrada, en piezas de 60 x 30.
    col,h,_=p.hiladas(3,6,.0036,['#c0ae8e','#b5a281','#cbba9c','#ac9878','#c5b395'],[5,4,4,2,3],'#94835f',irregular=.0008,variacion=.05,redondo=.006,hueco=.5);v=p.estirar(ruido(1.3,3,90),1,26);col*=(.84+.32*v)[...,None];p.piel('me_piedra',1.8,p.chorreo(col,.22),h)
    # Piedra muñeca abujardada: beige, grumo marcado a golpe de cincel.
    g=ruido(.8,22,120);u=paso(.36,.68,g);col,h,(J,I,fx,fy,m)=p.hiladas(4,6,.0045,['#b5a58a','#aa997d','#bfb096'],[4,3,3],'#8c7b5c',irregular=.003,variacion=.05,redondo=.01);p.piel('me_muneca',2.,p.chorreo(col*(.84+.24*u)[...,None],.16),.2+.55*u*m+.2*h)
    # Ladrillo prensado, parejo y anaranjado, junta fina: el de los conjuntos y casas de los setenta.
    col,h,_=p.hiladas(8,28,.0048,['#a9614a','#a05a45','#b26a52','#97543f'],[5,4,3,2],'#8f8073',irregular=.0014,variacion=.05,redondo=.012);m=(col@[.2126,.7152,.0722])[...,None];p.piel('me_ladrillo',2.,p.chorreo(np.clip((m+(col-m)*.7)*1.2,0,1),.12),h)
    # Teja ondulada roja de fibrocemento, desteñida por el sol.
    col,h,(t,fy,o)=p.laminas(3,3,17,['#8d463c','#97503f','#834039','#a05c4a'],[5,4,3,2],p.seno);mo=paso(.55,.78,ruido(1.5,3,80)*.8+.24*(1-o));p.piel('me_tejaRoja',3.,mezcla(col*1.12,c('#554a40')*(.8+.4*ruido(1,12))[...,None],mo*.5),h)
    # Seto recortado: hoja menuda, hueco oscuro.
    g=ruido(.45,40,200);k=ruido(1.2,8,60);col=c('#50652f')*(.22+1.35*paso(.36,.7,g)*(.6+.7*k))[...,None];p.piel('me_seto',1.3,mezcla(col,c('#8c9a4c'),paso(.66,.8,g)*.45),.2+.7*g)
