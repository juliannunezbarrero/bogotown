# Ajuste del Remington 700 (R700V2 de domevans). El glTF trae cada pieza como
# "defaultMaterial.NNN" bajo un vacío con el nombre real; el conversor suelta la
# jerarquía antes de este ajuste, así que aquí se renombran por su orden de
# importación (fijo para este archivo) para que las reglas lean nombres claros.
nombres={'':'Cerrojo','001':'Manija','002':'Tornillo','003':'Anillo','004':'Tornillo','005':'Tornillo',
 '006':'Tornillo','007':'Anillo','008':'Tornillo','009':'Tornillo','010':'Mira','011':'Lente',
 '012':'Perilla','013':'Perilla','014':'Torreta','015':'Culata','016':'Cantonera','017':'Guardamonte',
 '018':'Canon','019':'Riel'}
for o in list(bpy.data.objects):
 if o.type!='MESH' or not o.name.startswith('defaultMaterial'):continue
 n=o.name.split('.')[1] if '.' in o.name else ''
 if n in nombres:o.name=nombres[n]+'_'+(n or '000')
# Centrar a lo ancho sobre el eje del cañón. El conversor centra el ancho con la
# caja del arma, pero la manija del cerrojo sale 5 cm a la derecha y nada sale
# tanto a la izquierda: el cañón, la mira y la culata quedarían 6,7 mm corridos
# hacia +X respecto a la mano y a la línea de mira. Un triángulo de 0,1 mm
# (invisible) en el espejo de la manija respecto al eje (y = 2*0,0125+0,05)
# deja la caja simétrica sobre el cañón.
eje=0.0125;m=bpy.data.meshes.new('Centro');d=0.0002
m.from_pydata([(-0.3,2*eje+0.05,0),(-0.3+d,2*eje+0.05,0),(-0.3,2*eje+0.05,d)],[],[(0,1,2)])
bpy.context.scene.collection.objects.link(bpy.data.objects.new('Centro',m))
