// Texturas comunes en ASTC para el celular: dist/texturas/celular. La gráfica las lee sin abrirlas, así que 63 MB quedan en unos 4.
//
//   node source/texturas_celular.mjs            rehace sólo las que cambiaron
//   node source/texturas_celular.mjs --todas
//
// Necesita un Mac con Xcode: el conversor es TextureConverter, de Apple. Por eso no va en al_dia.mjs; prueba_texturasCelular.mjs
// avisa si una original cambió y falta correrlo. Quedan por fuera las que llevan transparencia (oak, ash, arbolado): el conversor
// la bota. También cesped y granos_asfalto, que son puro grano y es donde más se notaba.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'
import {gzipSync} from 'node:zlib'
const RAIZ=fileURLToPath(new URL('../',import.meta.url)),SALIDA=RAIZ+'dist/texturas/celular/',REGISTRO=RAIZ+'source/texturas_celular.json'
// Bloque de cada una: entre más grande, menos pesa y menos detalle guarda. Escogidos mirando fotos de un iPhone, para que la
// descarga quede casi igual a la de las webp. El andén (concrete_pavement y concrete_floor) es donde se nota perder grano.
export const BLOQUES={red_brick:8,red_bricks_04:8,red_bricks_04N:8,concrete_wall_004:10,concrete_pavement_02:6,concrete_pavement_02N:8,
 concrete_floor_02:6,red_brick_pavers:10,asphalt_02:8,asphalt_02N:8,cortezas:8,wooden_lounge:8,lebombo:10}
export const huella=k=>createHash('sha256').update(readFileSync(`${RAIZ}dist/${k}.webp`)).update(`${BLOQUES[k]}`).digest('hex').slice(0,16)
function convertir(k,taller){
 const png=`${taller}/${k}.png`,ktx=`${taller}/${k}.ktx`,lado=BLOQUES[k]
 execFileSync('sips',['-s','format','png',`${RAIZ}dist/${k}.webp`,'--out',png],{stdio:'ignore'})
 // Los relieves (N) no son colores: sus mipmaps se promedian sin gamma. Three no voltea una textura comprimida: ya va volteada.
 execFileSync('xcrun',['TextureConverter',`--compression_format=ASTC${lado}x${lado}`,'--compression_quality=Normal','--flip_y',
  ...k.endsWith('N')?[]:['--gamma_in=sRGB','--gamma_out=sRGB'],`--output=${ktx}`,png],{stdio:'ignore'})
 writeFileSync(`${SALIDA}${k}.bin`,gzipSync(readFileSync(ktx),{level:9}))
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const antes=existsSync(REGISTRO)?JSON.parse(readFileSync(REGISTRO)):{},todas=process.argv.includes('--todas'),taller=mkdtempSync(tmpdir()+'/texturas-')
 mkdirSync(SALIDA,{recursive:true})
 try{
  for(const k of Object.keys(BLOQUES)){
   if(!todas&&antes[k]===huella(k)&&existsSync(`${SALIDA}${k}.bin`))continue
   convertir(k,taller);console.log(k,Math.round(readFileSync(`${SALIDA}${k}.bin`).length/1024)+' KB')
  }
 }finally{rmSync(taller,{recursive:true,force:true})}
 writeFileSync(REGISTRO,JSON.stringify(Object.fromEntries(Object.keys(BLOQUES).map(k=>[k,huella(k)])),null,1)+'\n')
}
