"""Cotas SRTM con transición al MDT existente. Separación de 8 m por página."""
from base import *
from scipy.ndimage import map_coordinates,gaussian_filter,distance_transform_edt
def codificar(a):
    a=np.rint(a).astype('<i4')
    a[1:]-=a[:-1];a[:,1:]-=a[:,:-1]
    assert a.max()<32767 and a.min()>-32768
    return gzip.compress(a.astype('<i2').tobytes(),compresslevel=7,mtime=0)
def leer_mdt(p,n):
    return np.frombuffer(gzip.decompress(p.read_bytes()),'<i2').reshape(-1,n).cumsum(0).cumsum(1)
def baldosa(lon):
    return np.frombuffer(gzip.decompress((cache/f'N04W0{lon}.hgt.gz').read_bytes()),'>i2').reshape(3601,3601)
src=np.column_stack([baldosa(75),baldosa(74)[:,1:]]).astype('f4')
src[src<-500]=2550
src=gaussian_filter(src,.97)
def consultar(x,z):
    d=.889**2+.4579**2
    lon=-74.0526848+(.889*x-.4579*z)/(d*110954)
    lat=4.6771797+(-.4579*x-.889*z)/(d*110585)
    return map_coordinates(src,[(5-lat)*3600,(75+lon)*3600],order=1,mode='nearest')-2550
def fundir(fijos,grid,ancho):
    if np.all(np.isnan(fijos)):return grid
    d,indices=distance_transform_edt(np.isnan(fijos),return_indices=True)
    w=np.maximum(0,1-d/ancho)
    base=fijos[tuple(indices)]-grid[tuple(indices)]
    # Suavizar diferencias entre cotas a ambos lados del borde.
    diff=gaussian_filter(base,4)
    return grid+w*w*(3-2*w)*(diff+(base-diff)*np.maximum(0,1-d/6))
if __name__=='__main__':
    dir=dist/'ciudad'
    mdt=dir/'mdt'
    dest=dir/'urbana';(dest/'mdt').mkdir(parents=True,exist_ok=True)
    ant={tuple(map(int,p.stem.split('_'))):leer_mdt(p,103)/40 for p in mdt.glob('*.bin')}
    pags={(round(i/3),round(j/3)) for i,j in nuevas()}-ant.keys()
    for i,j in sorted(pags):
        # Un halo común permite reconstruir dos páginas vecinas de forma idéntica.
        pad=68;N=103+pad*2
        z,x=np.mgrid[:N,:N]-51-pad
        nueva=consultar(i*768+x*8,j*768+z*8-115)
        if any((i+u,j+v) in ant for u in range(-1,2) for v in range(-1,2)):
            fij=np.full((N,N),np.nan)
            for (a,b),datos in ant.items():
                u=pad+(a-i)*96;v=pad+(b-j)*96
                if u>=N or v>=N or u<=-103 or v<=-103:continue
                fij[max(0,v):v+103,max(0,u):u+103]=datos[max(0,-v):min(103,N-v),max(0,-u):min(103,N-u)]
            nueva=fundir(fij,nueva,41)
        (dest/'mdt'/(nombre(i,j)+'.bin')).write_bytes(codificar(40*nueva[pad:-pad,pad:-pad]))
    # Retícula de horizonte con el detalle original intacto en Chicó.
    z,x=np.mgrid[-432:624,-400:301]
    nuevo=consultar(x*48,z*48)
    fijos=np.full(nuevo.shape,np.nan)
    fijos[224:224+417,316:316+242]=leer_mdt(dir/'relieve.bin',242)/2
    (dest/'horizonte.bin').write_bytes(codificar(2*fundir(fijos,nuevo,18)))
    print(len(pags),len(ant),nuevo.shape)
