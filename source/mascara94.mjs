// Muestreo binario en el plano x,z, resolución de 20 cm. Se decodifica en GPU
// como R8 para recortar las mallas antiguas de los sectores, incluida pintura.
import {gzipSync} from 'node:zlib'
import {writeFile} from 'node:fs/promises'
import {hueco94} from '../dist/hundido.js'
const nx=1600,nz=2425,datos=new Uint8Array(nx*nz)
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)
 if(hueco94(-550+(i+.5)/5,-640+(j+.5)/5))datos[j*nx+i]=255
const salida=gzipSync(datos,{level:9})
await writeFile(new URL('../dist/ciudad/hueco94.bin',import.meta.url),salida)
console.log('Máscara 94',datos.reduce((s,v)=>s+v,0)/255/25,'m2',salida.length,'bytes')
