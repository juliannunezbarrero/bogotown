// Ejecutar con Node tras npm ci. Las fuentes del taller siguen siendo síncronas
// para sus herramientas de validación. En el juego se cede al planificador de
// ciudad entre edificios y al iterar los pisos de los modelos más grandes.
import {parse} from 'acorn'
import {minify} from 'terser'
import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

function recorrer(n,visitar,padre,abuelo){
 if(!n?.type||visitar(n,padre,abuelo)===false)return
 for(const hijo of Object.values(n)){
  if(Array.isArray(hijo))for(const item of hijo)recorrer(item,visitar,n,padre)
  else recorrer(hijo,visitar,n,padre)
 }
}
function porTurnos(src){
 const arbol=parse(src,{ecmaVersion:'latest',sourceType:'module'})
 const detalle=arbol.body.find(n=>n.declaration?.id?.name==='detalle').declaration
 const funciones=new Map(arbol.body.filter(n=>n.type==='FunctionDeclaration').map(n=>[n.id.name,n]))
 const directas=new Set()
 recorrer(detalle.body,(n,p)=>{
  if(/Function/.test(n.type))return false
  if(n.type==='CallExpression'&&p.type==='ExpressionStatement')directas.add(n)
 })
 // Solo transformar funciones privadas que se invocan siempre como
 // instrucciones directas de detalle. Nunca cambiar callbacks ni expresiones.
 recorrer(arbol,(n,p)=>{
  if(n.type==='Identifier'&&funciones.has(n.name)&&funciones.get(n.name).id!==n&&
     !(directas.has(p)&&p.callee===n))funciones.delete(n.name)
 })
 const cambios=[]
 const insertar=(pos,t)=>cambios.push([pos,t])
 for(const f of [detalle,...funciones.values()]){
  insertar(f.start+8,'*')
  recorrer(f.body,(n,p)=>{
   if(/Function/.test(n.type))return false
   if(f===detalle&&directas.has(n)){
    const delegar=funciones.has(n.callee.name)
    insertar(p.start,delegar?'{yield;yield* ':'{yield;')
    insertar(p.end,'}')
   }
   if(f!==detalle&&/^(For|ForOf|ForIn|While)Statement$/.test(n.type)){
    insertar(n.body.start,'{yield;')
    insertar(n.body.end,'}')
    return false
   }
  })
 }
 for(const [pos,t] of cambios.reverse().sort((a,b)=>b[0]-a[0]))src=src.slice(0,pos)+t+src.slice(pos)
 return src
}

for(const [i,numero] of [92,94,100,85,72,116].entries()){
 const fuente=await readFile(new URL('./taller/'+(i+1)+'.mjs',import.meta.url),'utf8')
 const {code}=await minify(porTurnos(fuente),{module:true,compress:false,format:{max_line_len:1100}})
 const destino=new URL('../../dist/calle'+numero+'.js',import.meta.url)
 const js='// Generado por source/ciclo/compilar.mjs desde taller/'+(i+1)+'.mjs\n'+code+'\n'
 if(process.argv.includes('--verificar'))assert.ok(await readFile(destino,'utf8')===js,'Regenerar calle '+numero)
 else await writeFile(destino,js)
}
