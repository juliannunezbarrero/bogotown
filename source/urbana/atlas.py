from base import *
dest=dist/'ciudad'/'urbana'
celdas=nuevas()
def tabla(c):
    filas={}
    for x,z in sorted(c):
        a=filas.setdefault(x,[])
        if a and a[-1]+1==z:a[-1]=z
        else:a.extend([z,z])
    return json.dumps(filas,separators=(',',':'))
paginas={(round(i/3),round(j/3)) for i,j in existentes()}
otras={(round(i/3),round(j/3)) for i,j in celdas}-paginas
otras={k for k in otras if (dest/'mdt'/(nombre(*k)+'.bin')).exists()}
lugares=[
('centro','Plaza de Bolívar · La Candelaria',4.5981,-74.0758),
('aeropuerto','Aeropuerto El Dorado · Fontibón',4.6900,-74.1309),
('suba','Plaza Fundacional de Suba',4.7414,-74.0839),
('kennedy','Kennedy Central',4.6182,-74.1544),
('usme','Usme Pueblo',4.4727,-74.1261),
('bosa','Bosa Central',4.6097,-74.1839),
('portalnorte','Portal del Norte · Usaquén',4.7544,-74.0467),
('bolivar','Parque Simón Bolívar · Teusaquillo',4.6578,-74.0937),
('santafe','Museo Nacional · Santa Fe',4.6156,-74.0690),
('engativa','Engativá Pueblo',4.7149,-74.1405),
('portaltunal','Portal del Tunal · Tunjuelito',4.5697,-74.1379),
('restrepo','Restrepo · Antonio Nariño',4.5854,-74.1008),
('sancristobal','20 de Julio · San Cristóbal',4.5702,-74.0965),
('tunjuelo','Parque El Tunal · Tunjuelito',4.5748,-74.1284),
('puentearanda','Puente Aranda · Zona Industrial',4.6246,-74.1155),
('martires','Plaza de Paloquemao · Los Mártires',4.6183,-74.0879),
('rafaeluribe','Quiroga · Rafael Uribe Uribe',4.5785,-74.1146),
('campin','El Campín · Teusaquillo',4.6459,-74.0776),
('fontibon','Parque Fundacional de Fontibón',4.6738,-74.1434),
('chapinero','Plaza de Lourdes · Chapinero',4.6490,-74.0632),
('portal80','Portal de la 80',4.7102,-74.1118),
('corabastos','Corabastos',4.6285,-74.1593),
('biblioteca','Biblioteca Virgilio Barco',4.6579,-74.0888),
('parquenovios','Parque de los Novios · Barrios Unidos',4.6554,-74.0828),
('ciudadbolivar','Lucero · Ciudad Bolívar',4.5518,-74.1422),
('portalusme','Portal de Usme',4.5324,-74.1182),
('monserrate','Acceso a Monserrate · Santa Fe',4.602998,-74.060742),
('colina','Colina Campestre',4.7348,-74.0660)]
V=[];G=[];rutas=[];nombres=[]
for k in sorted(celdas):
    v,_,zonas,*_=leer(dest/(nombre(*k)+'.bin'))
    for cm,cl,nom,path,sentido in v:
        l=sh.LineString(np.array(path)/10)
        if l.length<.8:continue
        V.append([cl,nom,[[round(x),round(z)] for x,z in l.simplify(.75).coords]])
        if l.length>9 and nom not in ('Conector','Vía de servicio'):
            rutas.append(l);nombres.append(nom)
    for t,r in zonas:
        if t>5:continue
        p=sh.Polygon(np.array(r)/10)
        if p.area>430:G.append([t,[[round(x),round(z)] for x,z in p.simplify(1.8).exterior.coords][:-1]])
tree=sh.STRtree(rutas)
def destino(tag,name,x,z,radio):
    p=sh.Point(x,z)
    for k in sorted(tree.query(p,predicate='dwithin',distance=radio),key=lambda i:(rutas[i].distance(p)+12*(nombres[i]=='Vía local'),i)):
        l=rutas[k]
        d=max(4,min(l.length-4,l.project(p)))
        q=l.interpolate(d)
        if not all(celda(q.x+u,q.y+v) in celdas for u in (-10,10) for v in (-10,10)):continue
        a=l.interpolate(d-2);b=l.interpolate(d+2)
        return [tag,name,nombres[k],round(q.x,1),round(q.y,1),round(math.atan2(b.x-a.x,a.y-b.y),3),.105]
paradas=[]
for tag,name,lat,lon in lugares:
    x,z=xy(lon,lat)
    if tag=='aeropuerto':
        # Borde occidental de Salidas, en el tablero que pasa sobre Llegadas.
        d=[tag,name,'Terminal 1 · Salidas · Piso 2',-9849.8,2509,-2.18,.08,6.2]
    elif tag=='monserrate':
        # La estación inferior pertenece al atlas anterior (norte/12_31).
        # Proyectar el ancla del IDT sobre su calzada y mirar al acceso.
        vias=leer(dist/'ciudad'/'norte'/(nombre(*celda(x,z))+'.bin'))[0]
        p=sh.Point(x,z)
        avenida='Avenida Carrera 5 Este'
        eje=min((sh.LineString(np.array(r)/10) for _,_,n,r,_ in vias if n==avenida),key=p.distance)
        q=eje.interpolate(eje.project(p))
        X,Z=round(q.x,1),round(q.y,1)
        d=[tag,name,avenida,X,Z,round(math.atan2(x-X,Z-z),3),.105]
    else:
        d=destino(tag,name,x,z,680)
    if d:
        print(tag,d[2:5],round(math.hypot(d[3]-x,d[4]-z)))
        paradas.append(d)
    else:print('Sin eje',name)
anclas=[]
for n,x,z in json.loads((cache/'anclas.json').read_text()):
    a=destino('',n,x,z,175)
    if a:anclas.append(a[1:])
(dest/'atlas.bin').write_bytes(compactar([V,G,anclas]))
print('Atlas',len(V),len(G),len(anclas))
(dist/'urbana.js').write_text("""// Generado por source/urbana/atlas.py. Intervalos inclusivos de z por columna x.
const ciudad="""+tabla(celdas)+"""
const terreno="""+tabla(otras)+"""
function incluir(filas,i,j){
 const fila=filas[i]
 if(fila)for(let k=0;k<fila.length;k+=2)if(j>=fila[k]&&j<=fila[k+1])return true
 return false
}
export const sectorUrbano=(i,j)=>incluir(ciudad,i,j)
export const paginaUrbana=(i,j)=>incluir(terreno,i,j)
export const paradasUrbanas="""+json.dumps(paradas,ensure_ascii=False,indent=1)+'\n')
