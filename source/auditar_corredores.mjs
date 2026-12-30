// Busca en las calles 72, 85, 92, 94, 100 y 116 (source/ciclo/taller) lo que quedó mal puesto. Dibuja cada celda sin gráficos.
//   node source/auditar_corredores.mjs [calle ...] [--json salida.json]
// «calzada»: algo sólido a la altura de un carro, metido más de MARGEN en una vía de carros.
// «signo»: caja alargada torcida respecto a la vía más cercana, que con el ángulo contrario quedaría paralela a ella.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
globalThis.Path2D??=class{}
const {preparar}=await import('./prueba_carga.mjs')
const {abs,atan2,cos,hypot,max,min,sin,PI}=Math,MARGEN=.45,TALLER=[92,94,100,85,72,116]
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const costado=r=>r.map((a,i)=>[a,r[(i+1)%r.length]]).reduce((a,b)=>hypot(b[1][0]-b[0][0],b[1][1]-b[0][1])>hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])?b:a)
export async function auditar(numeros=TALLER,todas=false){
 const {cargar,mats,T}=await preparar(false),{abrir}=await cargar('ciudad'),{sectorUrbano}=await import('../dist/urbana.js')
 const registro=readFileSync(new URL('../dist/calles.js',import.meta.url),'utf8'),celdas=new Map()
 for(const [,n,ids] of registro.matchAll(/^registrar\((\d+),'([^']+)'/gm))celdas.set(+n,ids.split(' '))
 const memoria=new Map()
 function celda(id){
  if(memoria.has(id))return memoria.get(id)
  const [i,j]=id.split('_').map(Number),f=new URL('../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':max(abs(i),abs(j))>11?'norte/':'')+id+'.bin',import.meta.url)
  const d=existsSync(f)?abrir(JSON.parse(gunzipSync(readFileSync(f))),id):null
  memoria.set(id,d);return d
 }
 const hallazgos=[],errores=[]
 for(const numero of numeros){
  const mod=await import('./ciclo/taller/'+(TALLER.indexOf(numero)+1)+'.mjs')
  for(const id of celdas.get(numero)){
   const [i,j]=id.split('_').map(Number),tramos=[]
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)for(const via of celda((i+u)+'_'+(j+v))?.[0]??[]){
    if(via[1]>2||via[6]||via[0]<200)continue
    for(let k=1;k<via[3].length;k++)tramos.push([via[3][k-1],via[3][k],via[0]/100,via[2]])
   }
   const cerca=(x,z)=>{let mejor=[1e9]
    for(const t of tramos){const [[a,b],[c,e],w]=t,p=c-a,q=e-b,s=max(0,min(1,((x-a)*p+(z-b)*q)/(p*p+q*q||1))),l=hypot(x-a-s*p,z-b-s*q)-w;if(l<mejor[0])mejor=[l,t]}
    return mejor}
   const predios=celda(id)?.[1]??[]
   const anotar=(tipo,x,y,z,mas)=>{
    const pila=(Error().stack.match(/taller\/\d\.mjs:\d+|at (\S+) \(\S*taller\/\d\.mjs:\d+/g)??[]).map(s=>s.replace(/^at /,'').replace(/ \(.*:(\d+)$/,':$1'))
    hallazgos.push({calle:numero,celda:id,tipo,x:+x.toFixed(2),y:+y.toFixed(2),z:+z.toFixed(2),funcion:pila.find(s=>!/^(detalle|b\.|Object)/.test(s))??pila[0],pila:pila.slice(0,4),...mas})
   }
   function mirar(forma,m,puntos){
    const Y=puntos.map(p=>p[1]),bajo=min(...Y),alto=max(...Y)
    if(alto<.42||bajo>2||/letrero|raya|paint/.test(m))return
    let peor=[1e9]
    for(let k=0;k<puntos.length;k++){
     const [x,y,z]=puntos[k]
     if(y>2.2&&bajo<2&&puntos.some(p=>p[1]<2.2))continue
     const [l,t]=cerca(x,z);if(l<peor[0])peor=[l,t,x,y,z]
    }
    if(peor[0]<-MARGEN)anotar('calzada',peor[2],peor[3],peor[4],{dentro:+(-peor[0]).toFixed(2),via:peor[1][3],eje:peor[1].slice(0,2),forma,m,alto:+alto.toFixed(2)})
   }
   const b={
    face(m,p){mirar('cara',m,p)},
    rod(m,c,a,e){mirar('barra',m,[a,e])},
    box(m,c,x,y,z,w,h,d,angulo=0){
     const co=cos(angulo),si=sin(angulo),l=[]
     for(const u of [-w/2,0,w/2])for(const v of [-d/2,d/2])for(const s of [-h/2,h/2])l.push([x+co*u-si*v,y+s,z+si*u+co*v])
     mirar('caja',m,l)
     const largo=max(w,d),corto=min(w,d)
     if(abs(angulo)<.05||!todas&&(largo<.9||largo<corto*1.8)||y-h/2>4&&!predios.some(p=>dentro(p[3],x,z)))return
     // Lo que va sobre un edificio sigue el costado más largo de su planta; lo demás, la vía.
     const planta=predios.find(p=>dentro(p[3],x,z)),[lejos,cual]=cerca(x,z)
     const t=planta?costado(planta[3]):cual;if(!t||!planta&&lejos>14)return
     const eje=atan2(t[1][1]-t[0][1],t[1][0]-t[0][0]),desvio=a=>{const r=((a-eje)%(PI/2)+PI/2)%(PI/2);return min(r,PI/2-r)*180/PI}
     const hoy=desvio(angulo),otro=desvio(-angulo)
     if(todas&&hoy<4&&otro>6)anotar('bien',x,y,z,{angulo})
     if(hoy>(todas?6:9)&&otro<4)anotar('signo',x,y,z,{largo:+largo.toFixed(2),angulo:+angulo.toFixed(3),hoy:+hoy.toFixed(1),otro:+otro.toFixed(1),lejos:+lejos.toFixed(2),via:planta?'predio '+planta[0]:t[3],m})
    }
   }
   const resto=new Proxy(b,{get:(o,k)=>k in o?o[k]:()=>{}}),d0=celda(id);if(!d0)continue
   const t={id,i,j,n:2},tope=p=>p?.[1]>0&&p[1]<400?p[1]/10:12
   try{const d=mod.preparar(t,d0,2)??d0;mod.detalle({b:resto,t,d,n:2,altura:tope,T,mats})}catch(e){errores.push(numero+' '+id+' '+e.message+' '+(e.stack.match(/taller\/\d\.mjs:\d+/)??''))}
  }
 }
 return {hallazgos,errores}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const arg=process.argv.slice(2),k=arg.indexOf('--json'),salida=k<0?null:arg.splice(k,2)[1]
 const {hallazgos,errores}=await auditar(arg.length?arg.map(Number):undefined)
 if(salida)writeFileSync(salida,JSON.stringify(hallazgos))
 const grupos=new Map()
 for(const h of hallazgos){const c=[h.calle,h.tipo,h.funcion.replace(/:\d+$/,'')].join(' ');(grupos.get(c)??grupos.set(c,[]).get(c)).push(h)}
 for(const [c,l] of [...grupos].sort()){const h=l.reduce((a,q)=>(q.dentro??q.largo)>(a.dentro??a.largo)?q:a);console.log(String(l.length).padStart(4),c,h.tipo==='signo'?`${h.largo} m, tuerce ${h.hoy}°, con el otro signo ${h.otro}°`:`${h.dentro} m adentro, ${h.m}, alto ${h.alto}`,`· ${h.via} (${h.x}, ${h.z}) ${h.funcion}`)}
 for(const e of errores)console.log('sin dibujar',e)
 process.exit(0)
}
