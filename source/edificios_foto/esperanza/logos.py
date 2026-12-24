# Letreros de La Esperanza en trazos propios: cada letra es una línea vectorial, sin fuentes. Escribe `logos` en las fichas.
#   python3 source/edificios_foto/esperanza/logos.py      (antes de compilar.py esperanza)
# Formas y colores vistos en fotos de calle, mar-2025. "Desde 19.." de la panadería no se lee y no se dibujó.
import json,os
AQUI=os.path.dirname(os.path.abspath(__file__))
# Alto 100; y crece hacia abajo. [ancho, trazo]
L={
'H':(66,'M0 0V100M66 0V100M0 50H66'),'Y':(70,'M0 0L35 50L70 0M35 50V100'),'A':(76,'M0 100L38 0L76 100M14 66H62'),'T':(64,'M0 0H64M32 0V100'),
'P':(56,'M0 100V0H30A28 27 0 0 1 30 54H0'),'L':(50,'M0 0V100H50'),'C':(72,'M70 22A38 50 0 1 0 70 78'),'E':(54,'M54 0H0V100H54M0 49H46'),
'F':(52,'M52 0H0V100M0 49H44'),'I':(0,'M0 0V100'),'N':(66,'M0 100V0L66 100V0'),'S':(58,'M55 18C48 -4 4 -6 4 25C4 54 56 42 56 74C56 106 6 104 0 80'),
'V':(70,'M0 0L35 100L70 0'),'O':(80,'M40 0A40 50 0 1 0 40 100A40 50 0 1 0 40 0'),'R':(60,'M0 100V0H32A27 26 0 0 1 32 52H0M30 52L60 100'),
'M':(84,'M0 100V0L42 66L84 0V100'),'2':(56,'M2 24C6 -8 54 -8 54 26C54 48 20 68 2 100H56'),'4':(62,'M46 100V0L0 70H62'),
'a':(50,'M50 34V100M50 66A25 33 0 1 0 0 66A25 33 0 1 0 50 66'),'c':(46,'M46 44A26 33 0 1 0 46 90'),'o':(54,'M27 34A27 33 0 1 0 27 100A27 33 0 1 0 27 34'),
't':(32,'M12 8V82Q12 100 32 98M0 36H30'),'e':(50,'M2 66H50A24 33 0 1 0 44 90'),'l':(0,'M0 0V100'),'i':(0,'M0 36V100M0 8V14'),
's':(42,'M40 46C34 30 4 30 4 50C4 70 41 62 41 82C41 104 6 104 0 88'),'m':(72,'M0 100V34M0 54C6 30 36 28 36 56V100M36 54C42 30 72 28 72 56V100'),
'b':(50,'M0 0V100M0 66A25 33 0 1 1 50 66A25 33 0 1 1 0 66'),' ':(30,'')}
def texto(t,x,y,alto,color,g,sep=22,inclina=0):
    """Trazo de `t` con la esquina superior izquierda en x,y. Devuelve svg y ancho."""
    k=alto/100;r=[];u=g/k/2
    for c in t:
        w,d=L[c]
        if d:r.append(f'<path transform="translate({x+u*k:.1f} {y:.1f}) scale({k:.3f})" d="{d}"/>')
        x+=(w+2*u+sep)*k
        u=g/k/2
    s=f'<g fill="none" stroke="{color}" stroke-width="{g/k:.1f}" stroke-linejoin="miter" stroke-miterlimit="1.6" stroke-linecap="butt">{"".join(r)}</g>'
    if inclina:s=f'<g transform="skewX({inclina})">{s}</g>'
    return s,x-sep*k
svg=lambda w,h,*q:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}">'+''.join(q)+'</svg>'
F={}
# Hyatt Place: letras claras y finas con el cuadro de colores a la izquierda.
a,w=texto('HYATT PLACE',86,16,58,'#eef0f0',7,30)
cuadro=''.join(f'<rect x="{6+x*20}" y="{14+y*20}" width="18" height="18" fill="{c}"/>' for x,y,c in [(0,0,'#5b8fc7'),(1,0,'#7a5aa0'),(2,0,'#d9793b'),(0,1,'#6fae54'),(1,1,'#e3b23c'),(2,1,'#3f7fb5'),(0,2,'#c84f6a'),(1,2,'#4aa3a0'),(2,2,'#8a8f98')])
F[2216019475]=[dict(cara='frente',a0=21.6,a1=28,y0=4.3,y1=5.05,p=3.1,svg=svg(w+8,90,cuadro,a))]
# Fitness24Seven: naranja, con el 24 blanco, entre dos rayas.
a,x=texto('FITNESS',70,20,56,'#f09a4a',14,14);b,y=texto('24',x+12,20,56,'#eef1f4',14,14);c,z=texto('SEVEN',y+12,20,56,'#f09a4a',14,14)
rayas=f'<path d="M8 74H56M{z+14:.0f} 74H{z+62:.0f}" stroke="#f09a4a" stroke-width="7"/>'
# Hornitos: pan naranja y letras claras sobre la franja café.
pan='<path d="M10 58C4 30 30 16 52 22C72 27 80 48 66 64C50 78 16 78 10 58Z" fill="#e2762f"/><path d="M22 50C32 36 46 34 60 40M26 62C38 50 50 50 62 54" fill="none" stroke="#4b302c" stroke-width="5"/>'
d,v=texto('HORNITOS',92,24,46,'#ece6dc',10,18)
F[2216019630]=[dict(cara='frente',a0=4.6,a1=18,y0=18,y1=19.2,p=-.2,svg=svg(z+70,96,a,b,c,rayas)),dict(cara='frente',a0=3,a1=8,y0=3.1,y1=4,p=-.25,svg=svg(v+8,92,pan,d))]
# Risot: tablero negro, R roja en su cuadro y HOTEL debajo.
r1,x=texto('R',16,14,52,'#ffffff',12);r2,y=texto('isot',72,14,52,'#f4f4f2',10,20);h,z=texto('HOTEL',72,80,22,'#f4f4f2',5,30)
F[2216019576]=[dict(cara='frente',a0=4.4,a1=6.9,y0=3.32,y1=4.4,p=-1,svg=svg(max(y,z)+12,112,'<rect width="100%" height="100%" fill="#151416"/><rect x="6" y="6" width="58" height="68" fill="#c3262e"/>',r1,r2,h))]
# Hotel Macao: cuatro renglones cromados al centro de la fachada.
q=[];W=300
for t,alto,g,yy,sep in [('HMC',78,12,8,30),('Hotel',34,5,104,24),('Macao',66,10,150,22),('Colombia',30,5,232,26)]:
    _,an=texto(t,0,0,alto,'#fff',g,sep);s,_=texto(t,(W-an)/2,yy,alto,'#d5d9dc',g,sep);q.append(s)
F[2215630395]=[dict(cara='frente',a0=7.3,a1=10.5,y0=9.6,y1=12.6,p=.9,svg=svg(W,276,*q))]
for i,l in F.items():
    p=f'{AQUI}/{i}.json';d=json.load(open(p));d['logos']=l;json.dump(d,open(p,'w'),indent=1,ensure_ascii=False)
if os.environ.get('MUESTRA'):
    for i,l in F.items():
        for k,g in enumerate(l):open(f"{os.environ['MUESTRA']}/{i}_{k}.svg",'w').write(g['svg'])
