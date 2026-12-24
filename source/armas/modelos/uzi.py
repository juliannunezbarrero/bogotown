# Ajuste del Uzi (frankestudios71). Corre dentro de convertir.py.
# La malla trae la culata metálica a medio plegar: brazos bajo la parte de
# atrás del cajón, tirantes en diagonal y la cantonera colgando detrás de la
# empuñadura. Para el juego (una mano) se quita la culata entera y queda el
# Uzi sin culata (445 mm). También se quitan los pernos de la bisagra de la
# culata (y > 40,5, z 1,9 a 4,1); se conserva el bloque trasero del cajón.
# Coordenadas de la malla importada: cañón hacia -Y, arriba +Z, cajón de
# z 2,1 a 12,3 y de y -40 a 39,3; la culata ocupa y > 15,8 por debajo de z 1,9.
cuerpo=bpy.data.objects['Uzi_Uzi_0']
activar(cuerpo);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
# Cuerpo de la empuñadura (las cachas de polímero); los tornillos quedan metal.
cachas={'Uzi_Uzi_0.020','Uzi_Uzi_0.099','Uzi_Uzi_0.100','Uzi_Uzi_0.148'}
quitar=[];n=0
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('Uzi_Uzi_0')]:
 P=np.array([v.co[:] for v in o.data.vertices])
 if P[:,1].min()>=15.8 and P[:,2].min()<1.9:quitar.append(o);continue
 if P[:,1].min()>=40.5 and P[:,2].min()>=1.9 and P[:,2].max()<=4.1:quitar.append(o);continue
 if o.name in cachas:o.name='Cachas.'+o.name
for o in quitar:n+=len(o.data.polygons);bpy.data.objects.remove(o)
print('ajuste uzi: culata quitada',len(quitar),'trozos',n,'caras')
