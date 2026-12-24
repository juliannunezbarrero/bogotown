"""Pieles de norte: fábricas y bodegas de Puente Aranda y ladrillo residencial del norte. Lados de 3 m o
más en lo industrial: las naves pasan de 60 m de frente y la piel viaja en la parte entera de u."""
import numpy as np
def pieles(p):
    X,Y,N=p.X,p.Y,p.N;c=p.c;paso=p.paso;mez=p.mezcla;ruido=p.ruido
    gris=lambda col,f,b:(lambda m:np.clip((m+(col-m)*f)*b,0,1))((col@[.2126,.7152,.0722])[...,None])
    # Ladrillo de fábrica: hilada larga, hollín parejo, sales blancas abajo del chorreo
    col,h,_=p.hiladas(12,42,.0044,['#a4684f','#996048','#ad745a','#8d5642','#7f5445'],[5,5,3,2,1],'#8f867a',irregular=.002,variacion=.07,redondo=.012)
    col=mez(col,c('#b9ab9c')*np.ones_like(col),.32*paso(.6,.85,ruido(1.7,2,30)));p.piel('no_fabrica',3.,gris(p.chorreo(col,.34),.74,1.12),h)
    # Bloque de cemento pintado: neutro, lo tiñe la receta
    col,h,(J,I,fx,fy,m)=p.hiladas(8,15,.0036,['#dedcd6','#d6d4cd','#e4e2dc'],[1,1,1],'#c2c0b8',variacion=.025,irregular=.001,redondo=.006,hueco=.62)
    t=paso(.86,.89,ruido(1.9,2,90));col=mez(col,c('#b0aaa0')*(.8+.4*ruido(1,14))[...,None],t);p.piel('no_bloque',3.,p.chorreo(p.chorreo(col,.26),.14),h*.8-.12*t)
    # Lámina trapezoidal de fachada: neutra, canal vertical cada 25 cm, traslapo a media altura
    f=X*12%1;o=paso(.08,.2,f)*(1-paso(.52,.64,f));fy=Y*2%1;tr=1-paso(0,.012,fy);n=p.estirar(ruido(1.3,5,120),0,44)
    col=np.ones((N,N,3))*((.7+.24*o)*(.88+.2*ruido(1.8,1,12))*(1-.4*tr))[...,None];ox=paso(.7,.9,n+.2*(1-paso(0,.3,fy)));col=mez(col,c('#7a4a32')*(.7+.6*ruido(1.1,10))[...,None],ox*.6)
    p.piel('no_lamina',3.,p.chorreo(col,.22),.2+.62*o+.1*tr)
    # Cubierta de bodega: gris lavado, canal cada 22 cm a lo largo de v, tejas traslúcidas y óxido
    f=X*36%1;o=.5+.5*np.cos(2*np.pi*f);i=np.floor(X*9).astype(int);j=np.floor(Y*4).astype(int);fy=Y*4%1;v=p.R.uniform(.88,1.08,(4,9))[j,i]
    col=c('#a6a6a0')*(v*(.7+.36*o))[...,None];tl=(((i==2)&(j==1))|((i==6)&(j==3)))*1.;col=mez(col,c('#d3d2bd')*(.78+.25*o)[...,None],tl);q=p.estirar(ruido(1.4,3,110),0,44);ox=paso(.58,.84,q+.14*(1-fy))
    col=mez(col,c('#7d5240')*(.65+.7*ruido(1.1,10))[...,None],ox*.6*(1-tl));col=mez(col,c('#54534b')*np.ones_like(col),.4*paso(.5,.76,ruido(1.5,3,60)));col*=(1-.42*(1-paso(0,.03,fy)))[...,None]
    p.piel('no_cubierta',8.,col,.15+.6*o+.2*(1-fy))
    # Ventanería de fábrica: cuadrícula de ángulo, vidrios sucios, unos pintados y otros rotos
    nx,ny=9,6;i=np.floor(X*nx).astype(int);j=np.floor(Y*ny).astype(int);fx=X*nx%1;fy=Y*ny%1;d=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy))
    T=np.array([c(k) for k in('#5c6c6a','#6d7d79','#4b5859','#8b9690','#a9ada4','#262b2d')]);t=p.R.choice(6,(ny,nx),p=[.34,.28,.22,.08,.04,.04])[j,i];col=T[t]*(.72+.34*(1-fy)+.24*ruido(1.6,1,30))[...,None]
    col=mez(col,c('#a89f8e')*np.ones_like(col),.4*paso(.55,.85,ruido(1.5,2,60)));mu=1-paso(.05,.08,d);gr=1-paso(.004,.012,np.abs(Y*2%1-.5)*0+np.minimum(X*2%1,1-X*2%1)/2);mu=np.maximum(mu,gr)
    col=mez(col,c('#6f716c')*(.8+.3*ruido(1,20))[...,None],mu);p.piel('no_vidrio',3.,col,.3+.6*mu)
    # Calle de zona industrial: losa gastada que ya parece asfalto, polvo pardo, aceite y juntas rotas
    g=ruido(.8,26,190);col=c('#6f6b66')*(.78+.32*g)[...,None]*(.84+.32*ruido(1.8,1,16))[...,None];h=.45+.35*g
    po=paso(.42,.76,ruido(1.8,1,20));col=mez(col,c('#857b6c')*(.84+.28*g)[...,None],po*.6)
    d=np.minimum(X,1-X);z=np.abs(ruido(1.7,2,70)-.5);gr=(1-paso(0,.005,z))*paso(.5,.6,ruido(1.9,1,7));ju=1-paso(.002,.0045,np.minimum(d,np.minimum(Y,1-Y))+(ruido(1.4,10)-.5)*.004)
    ac=np.zeros((N,N))
    for _ in range(9):
        a,b,r=p.R.uniform(0,1),p.R.uniform(0,1),p.R.uniform(.03,.11);dx=np.abs(X-a);dy=np.abs(Y-b);e=np.hypot(np.minimum(dx,1-dx),np.minimum(dy,1-dy)*.8)+(ruido(1.6,3,60)-.5)*.13;ac=np.maximum(ac,(1-paso(r*.35,r,e))*p.R.uniform(.25,.5))
    bx=paso(.55,.7,ruido(1.9,1,5))*.6;col=mez(col,col*.8,bx)
    col*=(1-.62*ac)[...,None]*(1-.6*gr)[...,None]*(1-.5*ju)[...,None];p.piel('no_asfalto',5.,col,h-.3*gr-.3*ju+.08*bx)
    # Andén roto: paños hundidos, pasto en las juntas, aceite de los talleres
    j=np.floor(Y*2).astype(int);i=np.floor(X*2).astype(int);v=p.R.uniform(.8,1.1,(2,2))[j,i];g=ruido(1.7,1,90);col=c('#8f8a80')*(v*(.76+.36*g+.1*ruido(.8,30)))[...,None];fx=np.abs(X*2-np.round(X*2));fy=np.abs(Y*2-np.round(Y*2));e=np.minimum(fx,fy)+(ruido(1.5,6,90)-.5)*.05
    ju=1-paso(.006,.014,e);pasto=(1-paso(.012,.05,e))*paso(.5,.66,ruido(1.8,2,24));z=np.abs(ruido(1.7,2,60)-.5);gr=(1-paso(0,.0045,z))*paso(.46,.58,ruido(1.9,1,6));q=paso(.62,.9,ruido(1.7,2,40))
    col*=(1-.5*ju)[...,None]*(1-.55*gr)[...,None]*(1-.42*q)[...,None];col=mez(col,c('#59623c')*(.6+.8*ruido(.7,40))[...,None],pasto);p.piel('no_anden',3.,col,.6-.3*ju-.3*gr+.2*pasto*ruido(.6,50))
    # Ladrillo prensado de las casas del norte: naranja parejo, junta delgada
    col,h,_=p.hiladas(8,29,.0046,['#b67257','#b06b51','#bc7a5f','#a9654c'],[5,4,3,2],'#998d80',irregular=.0012,variacion=.032,redondo=.012,hueco=.42);p.piel('no_ladrillo',2.,gris(p.chorreo(col,.1),.8,1.24),h)
