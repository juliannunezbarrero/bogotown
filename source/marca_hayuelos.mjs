// node source/marca_hayuelos.mjs
// Prepara dist/marcaHayuelos.svg, el atlas de rótulos del centro comercial.
// Las letras son contornos vectoriales de Droid Sans (Apache 2.0, incluida
// en three/examples/fonts/droid). El símbolo de Hayuelos se dibuja con
// cuatro losetas redondeadas y una H blanca ramificada, a partir de las
// fotos de la fachada. Los nombres de terceros usan la tipografía libre más
// cercana disponible y no reproducen sus archivos oficiales.
import {readFileSync,writeFileSync} from 'node:fs'
const fuente=n=>JSON.parse(readFileSync(new URL('../node_modules/three/examples/fonts/droid/droid_sans_'+n+'.typeface.json',import.meta.url)))
const fuentes={regular:fuente('regular'),bold:fuente('bold')}
const r=v=>+v.toFixed(2)

// Convierte un texto en un trazado SVG. x0 y base en píxeles del atlas.
// La caja de la fuente fija la escala para que ascendentes, tildes y
// descendentes queden dentro de la región con un margen frente al mipmap.
function trazo(texto,{tipo='regular',region,ancho,espacio=0,margen=.1,rango}){
 const f=fuentes[tipo],[x0,y0,x1,y1]=regiones[region],m=(y1-y0)*margen
 ancho??=x1-x0-2*m
 const medir=[...texto].map(l=>{const g=f.glyphs[l];if(!g)throw Error('Sin glifo '+l);return g})
 // Extremos verticales reales de los contornos del texto.
 let bajo=Infinity,alto=-Infinity
 for(const g of medir){
  const t=(g.o||'').trim().split(/\s+/)
  // Los números alternan x e y dentro de cada orden.
  let j=0
  while(j<t.length){
   const c=t[j++],n={m:2,l:2,q:4,b:6,z:0}[c]
   for(let k=1;k<n;k+=2){const y=+t[j+k];bajo=Math.min(bajo,y);alto=Math.max(alto,y)}
   j+=n
  }
 }
 if(rango)[bajo,alto]=[Math.min(bajo,rango[0]),Math.max(alto,rango[1])]
 const em=medir.reduce((a,g)=>a+g.ha+espacio,0)-espacio
 // Escala uniforme: limitar por alto o por ancho y centrar en la región.
 const s=Math.min((y1-y0-2*m)/(alto-bajo),ancho/em)
 const base=(y0+y1)/2+(alto+bajo)/2*s,izquierda=(x0+x1)/2-em*s/2
 let avance=0,d=''
 for(const g of medir){
  const t=(g.o||'').trim().split(/\s+/)
  const X=x=>r(izquierda+(avance+x)*s),Y=y=>r(base-y*s)
  for(let i=0;i<t.length;){
   const c=t[i++]
   if(c==='m'){d+=`M${X(+t[i])} ${Y(+t[i+1])}`;i+=2}
   else if(c==='l'){d+=`L${X(+t[i])} ${Y(+t[i+1])}`;i+=2}
   else if(c==='q'){d+=`Q${X(+t[i+2])} ${Y(+t[i+3])} ${X(+t[i])} ${Y(+t[i+1])}`;i+=4}
   else if(c==='b'){d+=`C${X(+t[i+2])} ${Y(+t[i+3])} ${X(+t[i+4])} ${Y(+t[i+5])} ${X(+t[i])} ${Y(+t[i+1])}`;i+=6}
   else if(c==='z'){d+='Z'}
  }
  avance+=g.ha+espacio
 }
 return d
}
// Regiones del atlas en píxeles. hayuelos.js usa las mismas cifras.
export const regiones={
 simbolo:[0,0,256,256],nombre:[256,0,1280,256],estrella:[1280,0,1536,256],
 falabella:[0,256,1024,512],cinepolis:[1024,256,2048,512],
 bodytech:[0,512,1024,640],panamericana:[1024,512,2048,640],subtitulo:[0,640,1024,704],
 // Segunda ronda: Jumbo y easy en la torre de la calle 19A, Smart Fit en la
 // cara norte de Jumbo y aviso «No Pase» bajo la losa.
 jumbo:[0,704,320,1024],easy:[320,704,640,1024],smartfit:[640,704,1408,832],
 nopase:[640,832,1152,896],
 // Tercera ronda: aviso amarillo de la boca este de la calle 20 y nombre de
 // McDonald's sobre la plataforma de Jumbo (solo texto, sin el logotipo).
 sotano:[640,896,2048,960],mcdonalds:[1408,704,2048,832],sotanoTexto:[720,896,1968,960],
 // Señal de PARE en la primera columna gris del costado sur (pano U2p, rumbo 178).
 pare:[1152,832,1216,896],pareTexto:[1161,852,1207,876],
 jumboTexto:[48,812,272,900],jumboSub:[70,904,250,950],easyTexto:[366,792,594,896],easySub:[390,904,570,950],
 // Cierre: placa de la portería de Alcázar de Modelia
 // y nombre en el tótem de precios de Terpel. El
 // nombre se inclina 12° como el logotipo del tótem; el sol se dibuja en 3D.
 alcazar:[1536,0,2048,128],alcazarTexto:[1650,12,2036,116],terpel:[1536,128,2048,256],
 // Revisión: panel de «vanti» del tótem (pano Ak8, feb. 2022), fondo azul
 // oscuro, nombre en minúsculas y visto amarillo.
 vanti:[1216,832,1408,896],vantiTexto:[1224,840,1350,888]
}
const losa=(x,y,l,c,rx=22)=>`<rect x="${x}" y="${y}" width="${l}" height="${l}" rx="${rx}" fill="${c}"/>`
const simbolo=[
 losa(10,10,114,'#7cbf3f'),losa(132,10,114,'#f29a2e'),
 losa(10,132,114,'#2f8fd2'),losa(132,132,114,'#a7cf3a'),
 // H ramificada: dos troncos, travesaño y brotes abiertos en las puntas.
 `<g fill="#ffffff"><rect x="72" y="104" width="32" height="140" rx="15"/><rect x="152" y="104" width="32" height="140" rx="15"/>`,
 `<rect x="80" y="112" width="96" height="30"/>`,
 `<rect x="74" y="28" width="28" height="100" rx="14"/><rect x="154" y="28" width="28" height="100" rx="14"/>`,
 `<rect x="70" y="44" width="26" height="80" rx="13" transform="rotate(-28 83 118)"/>`,
 `<rect x="160" y="44" width="26" height="80" rx="13" transform="rotate(28 173 118)"/></g>`
].join('')
const blanco=(d,c='#ffffff')=>`<path fill="${c}" d="${d}"/>`
// Logos circulares de Cencosud: disco de color con aro blanco. El texto se
// traza con la misma fuente libre; no es el archivo oficial de la marca.
const disco=([x0,y0,x1,y1],c)=>{const cx=(x0+x1)/2,cy=(y0+y1)/2,R=(x1-x0)/2-8
 return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff"/><circle cx="${cx}" cy="${cy}" r="${R-12}" fill="${c}"/>`}
// Aviso rojo de «No Pase» con el disco tachado a cada lado.
const prohibido=(cx,cy,R)=>`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffffff" stroke-width="5"/><path d="M${cx-R*.7} ${cy+R*.7}L${cx+R*.7} ${cy-R*.7}" stroke="#ffffff" stroke-width="5"/>`
// Octágono rojo con borde blanco de la señal de PARE.
const octagono=(cx,cy,R)=>{const p=r=>Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return (i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}).join('')+'Z'
 return '<path fill="#ffffff" d="'+p(R)+'"/><path fill="#c8202a" d="'+p(R-3)+'"/>'}
// Flecha oscura del aviso del sótano.
const flecha=(cx,cy,R)=>`<path fill="#2a2622" d="M${cx-R*.6} ${cy-R}L${cx+R*.7} ${cy}L${cx-R*.6} ${cy+R}L${cx-R*.1} ${cy}Z"/>`
// Estrella de cinco puntas con trazo hueco, como el símbolo de la torre de Calle 20.
function estrella(cx,cy,R,rr){
 const p=(k,rad)=>{const a=-Math.PI/2+k*Math.PI/5;return `${r(cx+rad*Math.cos(a))} ${r(cy+rad*Math.sin(a))}`}
 let ext='',int=''
 for(let k=0;k<10;k++){ext+=(k?'L':'M')+p(k,k%2?R*.45:R);int+=(k?'L':'M')+p(10-k,(10-k)%2?rr*.45:rr)}
 return `<path fill="#ffffff" fill-rule="evenodd" d="${ext}Z${int}Z"/>`
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1024" viewBox="0 0 2048 1024">
${simbolo}
${blanco(trazo('Hayuelos',{tipo:'bold',region:'nombre',rango:[-240,760]}))}
${estrella(1408,128,100,62)}
${blanco(trazo('falabella.',{region:'falabella',rango:[-20,780]}))}
${blanco(trazo('Cinépolis',{tipo:'bold',region:'cinepolis',rango:[-240,800]}))}
${blanco(trazo('BODYTECH',{tipo:'bold',region:'bodytech',rango:[0,720],espacio:60}))}
${blanco(trazo('PANAMERICANA',{tipo:'bold',region:'panamericana',rango:[0,720],espacio:30}))}
${blanco(trazo('CENTRO COMERCIAL Y EMPRESARIAL',{tipo:'bold',region:'subtitulo',rango:[0,720],espacio:40}))}
${disco(regiones.jumbo,'#6cb33f')}
${blanco(trazo('JUMBO',{tipo:'bold',region:'jumboTexto',rango:[0,720],margen:.04}))}
${blanco(trazo('cencosud',{region:'jumboSub',rango:[-20,780],margen:.04}))}
${disco(regiones.easy,'#e2231a')}
${blanco(trazo('easy',{tipo:'bold',region:'easyTexto',rango:[-240,780],margen:.04}))}
${blanco(trazo('cencosud',{region:'easySub',rango:[-20,780],margen:.04}))}
${blanco(trazo('smartfit',{tipo:'bold',region:'smartfit',rango:[-240,780]}))}
<rect x="640" y="832" width="512" height="64" fill="#d7262e"/>
${prohibido(678,864,20)}${prohibido(1114,864,20)}
${blanco(trazo('No Pase',{tipo:'bold',region:'nopase',ancho:300,rango:[0,740]}))}
<rect x="640" y="896" width="1408" height="64" fill="#e8b21a"/>
${flecha(672,928,18)}${flecha(2016,928,18)}
${blanco(trazo('ENTRADA SÓTANO PARQUEO',{tipo:'bold',region:'sotanoTexto',rango:[0,720],espacio:30}),'#2a2622')}
${octagono(1184,864,30)}
${blanco(trazo('PARE',{tipo:'bold',region:'pareTexto',rango:[0,720],margen:.02}))}
${blanco(trazo("McDonald's",{tipo:'bold',region:'mcdonalds',rango:[-20,780]}))}
<rect x="1544" y="8" width="496" height="112" rx="6" fill="#efe6cf"/>
<path fill="#4b5a3a" d="M1598 26L1630 64L1598 102L1566 64Z"/><path fill="#efe6cf" d="M1598 44L1614 64L1598 84L1582 64Z"/>
${blanco(trazo('ALCÁZAR DE MODELIA',{tipo:'bold',region:'alcazarTexto',rango:[0,900],espacio:20}),'#3b3128')}
<g transform="translate(40.8 0) skewX(-12)">${blanco(trazo('TERPEL',{tipo:'bold',region:'terpel',rango:[0,720],espacio:10,margen:.14}))}</g>
<rect x="1216" y="832" width="192" height="64" fill="#1f2b55"/>
${blanco(trazo('vanti',{tipo:'bold',region:'vantiTexto',rango:[-20,760],margen:.08}))}
<path fill="none" stroke="#f2c230" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M1360 862L1372 878L1398 842"/>
</svg>
`
if(process.argv[1]?.endsWith('marca_hayuelos.mjs')){
 writeFileSync(new URL('../dist/marcaHayuelos.svg',import.meta.url),svg)
 console.log('dist/marcaHayuelos.svg',svg.length,'bytes')
}
