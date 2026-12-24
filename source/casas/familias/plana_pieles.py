"""Enchapes y ladrillos que se ven en Patio Bonito, Engativá, Suba, La Coruña y Usme y no en Bosa."""
def piedras(p,n,junta,tonos,mortero,bajo=.05):
    """Piedra suelta en mortero: celdas alrededor de n puntos, repetidas sin costura."""
    np=p.np;P=p.R.uniform(0,1,(n,2));e=p.R.uniform(.85,1.2,n);d1=np.full((p.N,p.N),9.);d2=d1.copy();q=np.zeros((p.N,p.N),int);wx=p.X+(p.ruido(1.8,3,40)-.5)*.03;wy=p.Y+(p.ruido(1.8,3,40)-.5)*.03
    for k,(a,b) in enumerate(P):
        dx=np.abs(wx-a);dy=np.abs(wy-b);dx=np.minimum(dx,np.abs(1-dx));dy=np.minimum(dy,np.abs(1-dy));d=np.hypot(dx,dy)*e[k];m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));q=np.where(m,k,q);d1=np.where(m,d,d1)
    s=p.paso(junta*.4,junta,d2-d1);t=p.R.choice(len(tonos),n);v=p.R.uniform(.82,1.14,n);col=np.array([p.c(x) for x in tonos])[t[q]]*(v[q]*(.72+.5*p.ruido(1.2,6)))[...,None]
    h=.2+.7*s*(1-p.paso(0,.16,d1)*.35)+.08*p.ruido(1,20);col=p.mezcla(p.c(mortero)*(.8+.4*p.ruido(1,16))[...,None],col,s);return col*(1-.5*np.clip(np.roll(h,3,0)-h,0,1))[...,None],h
def pieles(p):
    # Fachaleta en listón: grises y negros (La Coruña) y cremas (Engativá).
    col,h,_=p.hiladas(3,20,.0022,['#8b8c8c','#55575a','#b9b8b4','#3c3e42','#d3d1cb','#727476'],[4,3,3,2,2,3],'#3a3a3a',trabazon=.35,irregular=.001,variacion=.08,redondo=.004,hueco=.3);p.piel('pl_listonGris',1.6,col*(.8+.36*p.estirar(p.ruido(1.2,8),1,12))[...,None],h)
    col,h,_=p.hiladas(3,18,.0022,['#cfc3ae','#bfae95','#ddd4c3','#a8967e','#c7b8a0','#94877a'],[5,4,4,2,3,1],'#6e6558',trabazon=.5,irregular=.001,variacion=.06,redondo=.004,hueco=.3);p.piel('pl_listonCrema',1.8,col*(.84+.3*p.estirar(p.ruido(1.2,8),1,12))[...,None],h)
    # Piedra de río y laja irregular en mortero, el primer piso de Engativá y La Gaitana.
    col,h=piedras(p,90,.018,['#a8987f','#8f8370','#b9ab93','#7c766c','#9c8468'],'#857f74');p.piel('pl_piedra',2.,col,h)
    # Ladrillo pintado de oscuro con la junta delineada en blanco.
    col,h,_=p.hiladas(5,16,.013,['#4a4e4e','#5b5f5e','#3f4343'],[3,2,2],'#d6d6cc',irregular=.004,variacion=.06,redondo=.01,hueco=.5);p.piel('pl_delineado',1.6,p.chorreo(col,.1),h)
    # Enchape blanco de 60 x 48 con la junta sucia.
    col,h,_=p.hiladas(4,5,.0035,['#dedfdd','#d6d8d7','#e4e4e1'],[3,2,2],'#7c7e80',trabazon=0,irregular=.0003,variacion=.015,redondo=.002,hueco=.6);p.piel('pl_blanco',2.4,p.chorreo(col,.24),h)
    # Bloque claro y mortero embarrado: el medianero de María Paz y El Jazmín.
    col,h,(J,I,fx,fy,m)=p.hiladas(6,9,.012,['#c3a282','#b59274','#cfb394','#a98768'],[5,4,3,2],'#a29c90',irregular=.005,variacion=.07,redondo=.008);b=p.paso(.58,.7,p.ruido(1.5,4,60))*(1-m*.4);col=p.mezcla(col,p.c('#aaa397')*(.8+.4*p.ruido(.9,16))[...,None],b*.8);p.piel('pl_bloqueClaro',2.,p.chorreo(col,.22),h)
    # Ladrillo naranja de Suba, parejo y con junta delgada.
    col,h,_=p.hiladas(8,26,.0046,['#c08660','#b67b56','#c9926c','#ae7350'],[5,4,3,2],'#93826f',irregular=.001,variacion=.05,redondo=.008,hueco=.45);p.piel('pl_naranja',2.,p.chorreo(col,.14),h)
    # Ladrillo barnizado de rojo, con la junta también roja: Santa Librada.
    col,h,_=p.hiladas(8,26,.007,['#93493b','#883f33','#9e5444'],[4,3,2],'#5e3029',irregular=.002,variacion=.05,redondo=.014,hueco=.3);p.piel('pl_rojo',2.,p.chorreo(col,.12),h)
    # Andén de piedra de río que cada vecino incrusta en el cemento.
    col,h=piedras(p,420,.012,['#a7a196','#8b867c','#bdb6a8','#75716a','#9a8b78'],'#6f6b63');p.piel('pl_guijarro',1.6,col,h)
    # Asfalto de barrio: gris parejo y liso, huella de llantas, zanjas de acueducto tapadas y polvo en los bordes.
    np=p.np;X,Y=p.X,p.Y;g=p.ruido(.8,40,220);col=p.c('#716f6c')*(.86+.24*g)[...,None]*(.9+.2*p.ruido(1.9,1,14))[...,None];h=.5+.22*g
    col*=(1-.1*(.5+.5*np.cos(4*np.pi*X)))[...,None]
    for x0,y0,w,a,f in((.1,.1,.5,.07,.86),(.62,.45,.09,.4,1.12)):
        b=p.paso(0,.008,np.minimum(X-x0+.008*(p.ruido(1.6,4,60)-.5),x0+w-X))*p.paso(0,.008,np.minimum(Y-y0,y0+a-Y+.008*(p.ruido(1.6,4,60)-.5)));col=p.mezcla(col,col*f,b);h=h+.05*b
    z=np.abs(p.ruido(1.7,3,60)-.5);r=(1-p.paso(0,.004,z))*p.paso(.5,.6,p.ruido(1.9,1,6));col=p.mezcla(col*(1-.5*r)[...,None],p.c('#8f897e'),p.paso(.62,.9,p.ruido(1.7,1,30))*.35);p.piel('pl_asfalto',5.,col,h-.3*r)
