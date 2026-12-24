"""Muestras del relieve 2025 de IDECA (CC BY 4.0) para Guaymaral, del aeropuerto a la Calle 201 y de la Carrera 120 a la Autopista.
   uv run -q --with numpy python source/guaymaralZona/relieve.py <resultado.npz>     y luego     node source/cruces/relieve_ideca.mjs
El relieve de antes (SRTM, del año 2000) trae lomas de hasta 6 m en potreros que son planos. Mismo formato y mismas reglas de
source/cruces/relieve_ideca.py, pero lee el relieve ya bajado de toda la ciudad (~/bogotown-t-datos/relieve2025) en vez de volver
a pedirlo. No toca el campo del aeropuerto, que tiene su cota propia, ni la Autopista Norte, ni el sur de la Calle 201.
Junto a la Avenida Boyacá escribe la cota ya fundida, con la misma rampa de boyacaNorte_relieve.py y peso 255, para que en
z -9750, donde pasa el mando de una zona a la otra, no quede un escalón. Allí la vía y su terraplén siguen siendo de esa zona."""
import gzip,json,sys
from pathlib import Path
import numpy as np
datos=Path(__file__).resolve().parents[1]/'cruces/datos'
D=np.load(sys.argv[1]);gx0,gz0=int(D['u0'])*96-51,int(D['v0'])*96-51
i0,i1=(int(v//8)-gx0 for v in(-9300,-3800));j0,j1=(int((v+115)//8)-gz0 for v in(-13600,-9600))
c=np.s_[j0:j1,i0:i1];F,hoy=D['crudo'][c].astype(float),D['hoy'][c].astype(float);falta=D['falta'][c]|~np.isfinite(F)
X,Z=np.meshgrid((np.arange(i0,i1)+gx0)*8.,(np.arange(j0,j1)+gz0)*8.-115)
suave=lambda t:(lambda t:t*t*(3-2*t))(np.clip(t,0,1));orilla=150
autopista=-3868+(Z+9728)*.3215            # borde occidental de su calzada
carrera120=-8700+(Z+9715)*.2175
# Lindero sur del aeropuerto y su prolongación; al oriente sube hasta la Calle 235 para traer la hoya del Humedal Guaymaral,
# donde el relieve viejo ponía una loma de 13 m encima del agua.
norte=np.where(X<-7150,-12190-(X+9100)*.30,np.interp(X,[-7150,-6650,-6250],[-12900,-12950,-13330]))
calle201=np.where(X<-5150,-9750,-9905-(X+5638)*.4706)
w=suave(np.minimum.reduce([autopista-30-X,X-carrera120+60,Z-norte-60,calle201-Z])/orilla)
# La caja y la orilla de franja_boyacaNorte.json, con su misma rampa.
q=json.loads((datos/'franja_boyacaNorte.json').read_text());a,b,e,f=q['caja'];o=q['orilla']
junto=np.hypot(np.maximum(0,np.maximum(a-X,X-e)),np.maximum(0,np.maximum(b-Z,Z-f)))
vecino=np.where(Z<=-9750,suave((o-junto)/o),0)
cota=np.where(vecino>0,hoy+(F-hoy)*np.maximum(w,vecino),F);peso=np.where(vecino>0,255,np.round(255*w)).astype(int)
peso[falta]=0;r=[];n=0
for j in range(X.shape[0]):
    k=np.nonzero(peso[j])[0]
    for t in np.split(k,np.nonzero(np.diff(k)>1)[0]+1):
        if len(t):r.append([int(j+j0+gz0),int(t[0]+i0+gx0),[int(round(v*40)) for v in cota[j,t]],[int(v) for v in peso[j,t]]]);n+=len(t)
s=datos/'relieve_guaymaral.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));print('muestras',n,'bytes',s.stat().st_size)
