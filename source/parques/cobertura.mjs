// Cobertura del suelo derivada de la imagen aérea, para decidir dónde hay copas de árbol,
// hierba o agua dentro de un parque. La imagen se baja a una carpeta temporal y se descarta:
// al repositorio sólo va la clasificación (una rejilla de 1 m en coordenadas del juego).
//   node source/parques/cobertura.mjs <sitio> <celdas separadas por coma> [--ver salida.png] [--oscuro 50] [--croma .27] [--estricto]
// --oscuro N: en predios sin agua, copa es sólo lo más oscuro que N (el prado seco es áspero y se confunde).
// --croma exige saturación relativa a la hierba, para separarla del concreto cálido de patios y plataformas.
// --estricto: entre edificios, para que ladrillo, teja y pavimento claro no pasen por hierba.
// Escribe source/parques/datos/cobertura_<sitio>.json. Clases: 0 otra cosa (techo, vía,
// suelo desnudo gris), 1 hierba o potrero, 2 copa de árbol, 3 agua.
// Fuente: Esri World Imagery (sólo se mira; ninguna imagen entra al juego).
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {recorte} from '../vacios/aerea.mjs'
import {Rejilla,RAIZ,aGeo,aJuego} from './comun.mjs'
const [sitio,lista]=process.argv.slice(2),oscuro=process.argv.includes('--oscuro')?+process.argv[process.argv.indexOf('--oscuro')+1]:0,ver=process.argv.includes('--ver')?process.argv[process.argv.indexOf('--ver')+1]:null
const croma=process.argv.includes('--croma')?Number(process.argv[process.argv.indexOf('--croma')+1]):0
const estricto=process.argv.includes('--estricto')
const celdas=lista.split(',')
const R=new Rejilla(celdas,1)
const cx=R.X0+R.W/2,cz=R.Z0+R.H/2
// Cuadrados norte arriba de hasta 1024 m de lado (unos 2048 píxeles) que cubran la rejilla girada 27°.
const medio=Math.ceil(Math.max(R.W,R.H)*.5*(Math.cos(.47)+Math.sin(.47)))+10,n=Math.ceil(medio/512),m=medio/n,px=Math.ceil(m*2/.5)
const [lonC,latC]=aGeo(cx,cz),dir=mkdtempSync(tmpdir()+'/cobertura-'),tejas=[]
for(let a=0;a<n;a++)for(let b=0;b<n;b++){
 const lon=lonC+(2*a+1-n)*m/110954,lat=latC+(2*b+1-n)*m/110585,[x,z]=aJuego(lon,lat),jpg=dir+'/'+a+'_'+b+'.jpg'
 for(let intento=0;;intento++){try{await recorte(x,z,m,jpg,'esri',px);break}catch(e){if(intento>=3)throw e;await new Promise(r=>setTimeout(r,3000))}}
 const meta=JSON.parse(readFileSync(jpg+'.json','utf8'))
 const raw=spawnSync('ffmpeg',['-loglevel','error','-i',jpg,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1<<28}).stdout
 if(raw.length!==px*px*3)throw Error('No se pudo leer la imagen')
 tejas.push({caja:meta.cajaLonLat,raw})
}
rmSync(dir,{recursive:true,force:true})
const muestra=(x,z)=>{
 const [lon,lat]=aGeo(x,z)
 for(const {caja:[l0,a0,l1,a1],raw} of tejas){
  const u=Math.floor((lon-l0)/(l1-l0)*px),v=Math.floor((a1-lat)/(a1-a0)*px)
  if(u<0||v<0||u>=px||v>=px)continue
  const k=(v*px+u)*3;return [raw[k],raw[k+1],raw[k+2]]
 }
 return null
}
const clase=new Uint8Array(R.W*R.H),foto=ver?Buffer.alloc(R.W*R.H*3):null
// Por píxel de 1 m: color medio de 4 muestras y aspereza (desviación de la luminancia en una
// ventana de 3 m). Las copas son oscuras, verdes y ásperas; el potrero verde es liso.
const offs=[];for(let a=-1.2;a<=1.21;a+=.6)for(let c=-1.2;c<=1.21;c+=.6)offs.push([a,c])
for(let k=0;k<clase.length;k++){
 const [x,z]=R.centro(k);let r=0,g=0,b=0,n=0,s=0,s2=0,m=0
 for(const [a,c] of offs){const p=muestra(x+a,z+c);if(!p)continue
  const l=(p[0]+p[1]+p[2])/3;s+=l;s2+=l*l;m++
  if(Math.abs(a)<.7&&Math.abs(c)<.7){r+=p[0];g+=p[1];b+=p[2];n++}}
 if(!n)continue
 r/=n;g/=n;b/=n
 const lum=(r+g+b)/3,sat=Math.max(r,g,b)-Math.min(r,g,b),aspereza=Math.sqrt(Math.max(0,s2/m-(s/m)**2))
 if(foto)foto.set([r,g,b],k*3)
 if(oscuro)clase[k]=lum<oscuro?2:sat>=14&&b<=Math.min(r,g)+4&&lum<205?1:0
 else if(lum<46&&sat<20&&aspereza<7)clase[k]=3
 else if(lum<95&&g>=r-6&&g>b+2&&aspereza>7||lum<62&&g>=b-(estricto?-3:3)&&aspereza>4.5)clase[k]=2
 else if(estricto?sat>=17&&b<g-8&&g>=r-11&&lum<165:sat>=14&&sat>=croma*Math.max(r,g,b)&&b<=Math.min(r,g)+4&&lum<205)clase[k]=1
}
// Limpiar copas sueltas de menos de 5x5 m (arbustos) y agua en charcos de sombra pequeños.
for(const [c,r] of [[2,2],[3,2]]){
 const m=R.nueva();for(let k=0;k<clase.length;k++)m.g[k]=clase[k]===c?1:0
 m.abrir(r);for(let k=0;k<clase.length;k++)if(clase[k]===c&&!m.g[k])clase[k]=estricto?0:1
}
// RLE en texto: pares valor,longitud.
const rle=[];for(let k=0;k<clase.length;){let l=1;while(k+l<clase.length&&clase[k+l]===clase[k])l++;rle.push(clase[k],l);k+=l}
const salida=RAIZ+'source/parques/datos/cobertura_'+sitio+'.json'
writeFileSync(salida,JSON.stringify({fuente:'Esri World Imagery, consultada '+new Date().toISOString().slice(0,10)+'; sólo clasificación derivada',
 celdas,P:1,X0:R.X0,Z0:R.Z0,W:R.W,H:R.H,clases:['otra','hierba','copa','agua'],rle}))
const cuenta=[0,0,0,0];for(const c of clase)cuenta[c]++
console.log(sitio,'ha por clase',cuenta.map(v=>(v/1e4).toFixed(1)).join(' '),'->',salida)
if(ver){
 // Vista de control: la clasificación pintada en PPM y pasada a PNG con ffmpeg (norte del juego arriba).
 const col=[[60,60,60],[200,190,90],[20,120,30],[30,80,220]],img=Buffer.alloc(R.W*R.H*3)
 for(let k=0;k<clase.length;k++){const c=col[clase[k]];img.set(c,k*3)}
 const ppm=Buffer.concat([Buffer.from(`P6 ${R.W*2} ${R.H} 255\n`),...Array.from({length:R.H},(_,v)=>Buffer.concat([foto.subarray(v*R.W*3,(v+1)*R.W*3),img.subarray(v*R.W*3,(v+1)*R.W*3)]))])
 spawnSync('ffmpeg',['-loglevel','error','-y','-f','ppm_pipe','-i','-',ver],{input:ppm})
}
