# Barrido de peso de cada modelo convertido: triángulos, vértices, bytes en
# disco y comprimidos, y avisos frente al presupuesto.
# Uso: python3 source/autos/barrido.py [clave ...]   (sin claves: los publicados en el índice)
import json,os,sys,glob,gzip
aqui=os.path.dirname(os.path.abspath(__file__));dist=os.path.join(aqui,'..','..','dist','autos')
claves=sys.argv[1:] or sorted(json.load(open(os.path.join(dist,'indice.json'))))
filas=[]
for k in claves:
 m=json.load(open(os.path.join(aqui,'meta',k+'.json')))
 c=open(os.path.join(dist,k+'.bin'),'rb').read();c=gzip.decompress(c) if c[:2]==b'\x1f\x8b' else c;largo=int.from_bytes(c[4:8],'little') if c[:4]==b'APR1' else len(c);l=open(os.path.join(aqui,'lejos',k+'.bin'),'rb').read()
 vc=sum(v[1] for v in m['cerca'].values());vl=sum(v[1] for v in m['lejos'].values())
 avisos=[]
 if m['tris'][0]>14000:avisos.append('cerca>14k')
 if m['tris'][1]>1500:avisos.append('lejos>1,5k')
 if largo>450_000:avisos.append('archivo>450KB')
 if vc>1.05*m['tris'][0]:avisos.append('vértices sin compartir')
 peor=max(m['cerca'].items(),key=lambda x:x[1][2])
 filas.append((k,m['tris'][0],vc,largo,len(gzip.compress(c,6)),m['tris'][1],vl,len(l),len(gzip.compress(l,6)),len(m['cerca']),peor[0],peor[1][2]//3,' '.join(avisos)))
filas.sort(key=lambda f:-f[3])
print(f'{"modelo":13}{"tris cerca":>11}{"vért.":>7}{"KB":>6}{"KB gz":>7} |{"tris lejos":>11}{"vért.":>7}{"KB":>5}{"KB gz":>7} | piezas | pieza más pesada | avisos')
for f in filas:print(f'{f[0]:13}{f[1]:>11}{f[2]:>7}{f[3]//1024:>6}{f[4]//1024:>7} |{f[5]:>11}{f[6]:>7}{f[7]//1024:>5}{f[8]//1024:>7} |{f[9]:>7} | {f[10]} {f[11]:>5} | {f[12]}')
n=len(filas);s=lambda i:sum(f[i] for f in filas)
print(f'\n{n} modelos | cerca: {s(1):,} triángulos, {s(3)/1e6:.1f} MB ({s(4)/1e6:.1f} MB comprimido) | lejos: {s(5):,} triángulos, {s(7)/1e6:.2f} MB ({s(8)/1e6:.2f} MB comprimido)')
print(f'promedio por modelo: {s(1)//n:,} triángulos y {s(3)//n//1024} KB de cerca; {s(5)//n:,} triángulos y {s(7)//n//1024} KB de lejos')
