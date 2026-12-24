"""Casas de San Luis y del barrio de la Carrera 1 con la receta laderaNorte de source/casas. Va después de celdas.py.
  uv run -q --with shapely python source/laCalera/casas.py
Pide la ficha de cada predio (source/casas/datos.py), publica (publicar.py) y deja como estaban los bloques de otros barrios: si al juntar ramas se
corre publicar.py completo, sobra este paso."""
import json,pathlib,re,subprocess,sys
R=pathlib.Path(__file__).resolve().parents[2];run=lambda *a:subprocess.run([sys.executable,*a],cwd=R,check=True,capture_output=True,text=True).stdout
C=json.loads((R/'source/casas/familias/laCalera_celdas.json').read_text())['laderaNorte'];print(run('source/casas/datos.py',*C).strip())
f=R/'dist/casasIndice.js';antes=f.read_text();S=R/'dist/ciudad/casas';viejos={p.name:p.read_bytes() for p in S.glob('*.json')};run('source/casas/publicar.py')
mios={f"{int(c.split('_')[0])//4}_{int(c.split('_')[1])//4}" for c in C};B=re.compile(r'const bloques=(\{.*?\})');a,t=json.loads(B.search(antes)[1]),f.read_text();b=json.loads(B.search(t)[1])
for k in b:
    if k not in mios and k in a:b[k]=a[k];(S/f'{k}.json').write_bytes(viejos[k+'.json'])
f.write_text(t.replace(B.search(t)[1],json.dumps(b,separators=(',',':'))));print('bloques propios',sorted(mios))
