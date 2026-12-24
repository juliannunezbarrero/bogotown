// Pasa a trazos las letras (<text>) de los logos de los centros comerciales hechos desde fotos.
//   node source/centrosRevisados/logos.mjs            reescribe las fichas; se puede repetir
//   node source/centrosRevisados/logos.mjs --revisar  sólo dice cuáles siguen con texto
// Luego: compilar.py de cada carpeta.
import {readFileSync,writeFileSync} from 'node:fs'
import {trazar} from '../../dist/letrasTrazo.js'
const carpeta=new URL('../edificios_foto/',import.meta.url)
export const fichas=['carrera68/2214008322','calle26-sur/2207335936','calle100/165028599','calle100/184155897','carrera11/1229084319','carrera7-norte/2218800640','zona-t/841219340','zona-t/2014804331','zona-t/1624162788']
const entidades={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",'&apos;':"'"}
const n=v=>+v.toFixed(2)
// La firma manuscrita de Archies no sale de estas letras: queda por dibujar.
const aparte=/Archies/
export function aTrazos(svg){
 if(aparte.test(svg))return svg
 const grupos=[]
 return svg.replace(/<g\b([^>]*?)(\/?)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g,(todo,g,vacio,atributos,contenido)=>{
  if(todo==='</g>'){grupos.pop();return todo}
  if(atributos===undefined){if(!vacio)grupos.push(g);return todo}
  // Lo que el grupo hereda y no se repite en el texto.
  const A=Object.fromEntries([...grupos,atributos].flatMap(a=>[...a.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]])))
  if(/<tspan/.test(contenido))throw Error('tspan sin convertir: '+todo.slice(0,120))
  const t=contenido.replace(/&\w+;|&#39;/g,e=>entidades[e]??e).trim(),em=parseFloat(A['font-size']??16),peso=A['font-weight']??'',familia=A['font-family']??''
  const {ancho,piezas}=trazar(t,em,{negrita:/bold|[6-9]00/.test(peso),negra:/Black|Impact/.test(familia)||/900/.test(peso),serifa:/Georgia|Times|(^|[^-])serif/.test(familia)&&!/sans/.test(familia),inclina:/italic|oblique/.test(A['font-style']??'')?.2:0,aire:parseFloat(A['letter-spacing'])||0})
  const k=A.textLength?parseFloat(A.textLength)/(ancho||1):1,x=parseFloat(A.x??0)-(A['text-anchor']==='middle'?ancho*k/2:A['text-anchor']==='end'?ancho*k:0),y=parseFloat(A.y??0)+(/middle|central/.test(A['dominant-baseline']??'')?em*.36:0)
  const d=piezas.map(p=>{const s=p.reduce((r,[a,b],i)=>{const [c,e]=p[(i+1)%p.length];return r+a*e-b*c},0);return 'M'+(s<0?[...p].reverse():p).map(([a,b])=>n(x+a*k)+' '+n(y-b)).join('L')+'Z'}).join('')
  const pasa=[...atributos.matchAll(/([\w:-]+)="([^"]*)"/g)].filter(m=>/^(fill|stroke|opacity|transform)/.test(m[1])).map(m=>` ${m[1]}="${m[2]}"`).join('')
  return `<path${pasa} d="${d}"/>`
 })
}
if(import.meta.url==='file://'+process.argv[1]){
 let quedan=0
 for(const f of fichas){
  const ruta=new URL(f+'.json',carpeta),texto=readFileSync(ruta,'utf8'),d=JSON.parse(texto);let c=0
  for(const l of d.logos??[])if(l.svg?.includes('<text')&&!aparte.test(l.svg)){c++;if(!process.argv.includes('--revisar'))l.svg=aTrazos(l.svg)}
  if(c&&!process.argv.includes('--revisar')){const s=texto.match(/^\{\n( *)/)?.[1].length,j=s===undefined?JSON.stringify(d):JSON.stringify(d,null,s||1);writeFileSync(ruta,(s===0?j.replace(/^ +/gm,''):j)+(texto.endsWith('\n')?'\n':''))}
  quedan+=c;console.log(f,c)
 }
 if(process.argv.includes('--revisar')&&quedan)process.exit(1)
}
