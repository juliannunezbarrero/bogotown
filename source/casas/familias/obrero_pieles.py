"""Pieles del barrio obrero consolidado: tres ladrillos bien pegados, piedra, enchapes y pisos."""
def pieles(p):
    np=p.np;X,Y=p.X,p.Y;R=p.R
    # Los ladrillos se bajan de saturación como los comunes: el sol del juego los enciende.
    def suave(col,f,b):m=(col@[.2126,.7152,.0722])[...,None];return np.clip((m+(col-m)*f)*b,0,1)
    # ladrillo prensado de las urbanizaciones: rojo parejo, junta delgada
    col,h,_=p.hiladas(8,26,.0045,['#b4644a','#ab5b43','#bd6e52','#a35540'],[5,4,3,2],'#93857a',irregular=.0008,variacion=.045,redondo=.008,hueco=.45);p.piel('ob_prensado',2.,p.chorreo(suave(col,.84,1.14),.14),h)
    # tolete recocido de La Estrada: naranja con piezas cafés, junta gris ancha
    col,h,_=p.hiladas(8,25,.0085,['#b06a48','#a45c3e','#8a4d38','#bd7a54','#744437'],[5,5,3,3,1.4],'#9a9185',irregular=.003,variacion=.09);p.piel('ob_recocido',2.,p.chorreo(suave(col,.84,1.16),.2),h)
    # ladrillo crema de Fontibón y Restrepo
    col,h,_=p.hiladas(8,26,.006,['#cbb185','#c2a678','#d4bd95','#b89a6c'],[5,4,3,2],'#93897a',irregular=.0016,variacion=.055,redondo=.012,hueco=.42);p.piel('ob_crema',2.,p.chorreo(suave(col,.8,1.02),.22),h)
    # placas de piedra gris de los locales de Restrepo: 60 x 40
    col,h,(J,I,fx,fy,m)=p.hiladas(4,6,.0032,['#c4c0b6','#b8b4aa','#cfccc3'],[3,2,2],'#7c776e',irregular=.0002,variacion=.035,redondo=.003,hueco=.6);v=np.abs(p.ruido(1.6,3,80)-.5);col=p.mezcla(col,col*p.c('#a8a298'),(1-p.paso(0,.04,v))*m*.6);p.piel('ob_placa',2.4,p.chorreo(col,.16),h)
    # piedra irregular amarilla y café, pegada como rompecabezas
    N=p.N;P=R.uniform(0,1,(46,2));d1=np.full((N,N),9.);d2=d1.copy();ident=np.zeros((N,N),int);wx=(p.ruido(1.8,3,50)-.5)*.05;wy=(p.ruido(1.8,3,50)-.5)*.05
    for k,(a,b) in enumerate(P):
        dx=np.abs((X+wx-a)%1);dy=np.abs((Y+wy-b)%1);d=np.hypot(np.minimum(dx,1-dx),np.minimum(dy,1-dy));n=d<d1;d2=np.where(n,d1,np.minimum(d2,d));ident=np.where(n,k,ident);d1=np.where(n,d,d1)
    s=p.paso(.008,.024,d2-d1);T=np.array([p.c(q) for q in('#c0a478','#a98d66','#cdb68e','#94795a','#b59c7c')])[R.choice(5,46,p=[.3,.25,.2,.13,.12])];col=T[ident]*R.uniform(.88,1.1,46)[ident][...,None]*(.8+.36*p.ruido(1.1,8))[...,None];col=p.mezcla(p.c('#7d7466')*(.85+.3*p.ruido(1,16))[...,None],col,s);p.piel('ob_piedra',1.6,col,.25+.6*s*(.8+.2*p.ruido(1.2,6)))
    # enchape de listón beige de Garcés Navas y Versalles
    col,h,_=p.hiladas(5,20,.0022,['#c9b29a','#bda58c','#d5c2ac','#b0967e','#c4ab96'],[4,4,3,2,3],'#84776a',trabazon=.37,irregular=.0006,variacion=.05,redondo=.01,hueco=.5);p.piel('ob_liston',2.,p.chorreo(col,.1),h)
    # andén de adoquín gris de Restrepo
    col,h,_=p.hiladas(10,20,.004,['#9b978f','#8f8b84','#a7a39a','#86827b'],[4,3,3,2],'#66625b',irregular=.0012,variacion=.045,redondo=.006,hueco=.6);t=p.paso(.5,.9,p.ruido(1.7,1,14));p.piel('ob_adoquin',2.,p.mezcla(col,col*.8,t),h)
    # asfalto de barrio en uso: gris medio, grano fino, sellos negros de grieta y un par de remiendos
    g=p.ruido(.6,60,230);col=p.c('#5b5957')*(.9+.18*g)[...,None]*(.9+.2*p.ruido(1.9,1,16))[...,None];h=.5+.12*g
    for x0,y0,w,a,f in((.1,.55,.3,.26,.93),(.58,.12,.22,.36,.95)):
        bx=p.paso(0,.012,np.minimum(X-x0,x0+w-X))*p.paso(0,.012,np.minimum(Y-y0,y0+a-Y));col=p.mezcla(col,col*f,bx)
    z=np.abs(p.ruido(1.7,2,40)-.5);gr=(1-p.paso(0,.0035,z))*p.paso(.5,.6,p.ruido(1.9,1,6));col=col*(1-.42*gr)[...,None];po=p.paso(.55,.9,p.ruido(1.8,1,24));p.piel('ob_asfalto',5.4,p.mezcla(col,p.c('#7d7872')*(.9+.2*g)[...,None],po*.35),h-.15*gr)
