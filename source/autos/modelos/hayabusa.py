# Moto de alto cilindraje: ver source/autos/motos_grandes.py.
import os,sys
_r=os.path.join(os.path.dirname(os.path.abspath(sys.argv[sys.argv.index("--python")+1])),"motos_grandes.py")
exec(compile(open(_r).read(),_r,"exec"),{"bpy":bpy,"np":np,"cfg":cfg,"activar":activar,"Matrix":Matrix})
