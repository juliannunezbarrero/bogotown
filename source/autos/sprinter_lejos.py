# Malla lejana de la Sprinter, hecha por código con las piezas de intermunicipal.py: la reducida de la malla
# original (1.328 triángulos) salía con la parte baja rota. El perfil está medido en dist/autos/sprinter.bin.
# Uso: uv run -q --with numpy,scipy,shapely python -I source/autos/sprinter_lejos.py
# Va después de convertir.py (que escribe el nivel cercano) y antes de juntar.py.
import importlib.util,json,math,os
import numpy as np
aqui=os.path.dirname(os.path.abspath(__file__));clave='sprinter'
e=importlib.util.spec_from_file_location('bus',os.path.join(aqui,'intermunicipal.py'));B=importlib.util.module_from_spec(e);e.loader.exec_module(B)
ficha=os.path.join(aqui,'meta',clave+'.json');meta=json.load(open(ficha));VIA,R,ZD,ZT=meta['ejes'];B.ESCALA=meta['escala']
# Medio ancho y frente (sobre el eje) a cada altura. Las esquinas se recogen .32 m adelante y .12 m atrás.
B.ancho=B.curva((.36,.955),(.8,.99),(1.2,.984),(1.7,.955),(2.1,.905),(2.45,.832),(2.62,.77),(2.70,.66))
nariz=[(.36,3.05),(.6,3.14),(.95,3.17),(1.1,3.09),(1.3,2.84),(1.5,2.39),(1.7,2.13),(2.1,1.67),(2.45,1.22),(2.62,.93),(2.70,.6)]
B.trompa=B.curva(*nariz);B.hombro=B.curva(*[(y,z-.32) for y,z in nariz])
B.cola=B.curva((.36,3.67),(1.2,3.70),(1.9,3.66),(2.45,3.59),(2.62,3.53),(2.70,3.42));B.cadera=lambda y:B.cola(y)-.12
B.Y0,B.Y1,B.AF,B.AT=.36,2.70,2.8,-3.5
B.FD,B.TD,B.KD,B.XD=B.esquina(.985,.32,3.6);B.FT,B.TT,B.KT,B.XT=B.esquina(.985,.12,4.2)
B.A1,B.A0=B.AF+B.KD,B.AT-B.KT;B.todo=B.box(B.A0,B.Y0,B.A1,B.Y1)
pol,rect,frente,atras=B.pol,B.rect,B.frente,B.atras;A0,A1=B.A0,B.A1
# El costado se estira con la nariz: de (z, y) reales a la coordenada a.
de=lambda z,y:(float(-z*B.AF/B.hombro(y)) if z<0 else float(z*B.AT/B.cadera(y)),y)
NEGRO,VIDRIO,CLARO=(28,29,31),B.degradado(1.32,2.12,(66,76,88),(108,118,126)),B.degradado(1.5,2.4,(72,86,100),(116,130,144))
capas=[('chapa',B.UNO,B.todo,0),
 ('moldura',NEGRO,pol(de(-2.75,.36),(A1,.36),(A1,.80),de(-2.72,.80)),0),          # defensa
 ('moldura',NEGRO,rect(A0,de(-2.72,.7)[0],.60,.76),0),('moldura',NEGRO,rect(A0,atras(.99),.36,.60),0),
 ('moldura',(46,48,51),pol((frente(.40),.90),(A1,.88),(A1,1.10),(frente(.47),1.07)),0),   # parrilla
 ('faro',(158,167,174),pol((frente(.56),.90),(frente(.95),.98),de(-2.55,1.24),(frente(.62),1.13)),0),
 ('luna',CLARO,pol((frente(.88),1.56),(A1,1.52),(A1,2.40),(frente(.82),2.36)),0),
 ('luna',VIDRIO,pol(de(-2.02,1.36),de(-1.02,1.32),de(-1.02,2.10),de(-1.50,2.10)),0),
 ('luna',VIDRIO,pol(de(-.84,1.32),de(3.10,1.32),de(3.10,2.10),de(-.84,2.10)),0),
 *[('moldura',NEGRO,pol(de(z,1.32),de(z+.09,1.32),de(z+.09,2.10),de(z,2.10)),0) for z in(.42,1.72)],
 ('luna',VIDRIO,rect(A0,atras(.80),1.36,2.12),0),
 ('faro',(170,26,28),rect(atras(.86),atras(1.),.92,1.42),0)]
m=B.Nivel();cA=[B.AT,B.AF]+[B.AF+B.KD*k for k in(.25,.55)];cY=[1.05,1.5,2.45]
for l in(1,-1):m.carcasa(capas,cA,cY,l)
m.tapa(cA,B.UNO)
B.R=R
for z in(ZD,ZT):
    for l in(-1,1):
        o=lambda x,r,k,n:(l*x,R+r*math.sin(k*2*math.pi/n),z+r*math.cos(k*2*math.pi/n))
        m.cara('moldura',[(l*1.0,max(q[1],.36),q[2]) for q in(o(0,.47,k,10) for k in range(-1,7))],NEGRO,0,(l,0,0))
        m.cara('moldura',[o(1.012,R,k+.5,8) for k in range(8)],B.GOMA,0,(l,0,0));m.cara('moldura',[o(1.024,.22,k,6) for k in range(6)],(158,162,165),0,(l,0,0))
        for k in(4,5,6):m.cara('moldura',[o(1.012,R,k+.5,8),o(1.012,R,k+1.5,8),o(.76,R,k+1.5,8),o(.76,R,k+.5,8)],B.GOMA,0,(0,math.sin((k+1)*math.pi/4),math.cos((k+1)*math.pi/4)))
for r in m.piezas.pop('faro'):r['u']=r['v']=0;m.piezas['moldura'].append(r)
b,meta['lejos'],meta['tris'][1]=m.empacar()
open(os.path.join(aqui,'lejos',clave+'.bin'),'wb').write(b);open(ficha,'w').write(json.dumps(meta,separators=(',',':')))
print('triángulos lejos',meta['tris'][1],'| bytes',len(b),{k:v[2]//3 for k,v in meta['lejos'].items()})
