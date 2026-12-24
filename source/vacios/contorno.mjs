// Vista de revisión de una mancha: recorte de Esri (aerea.mjs) con el núcleo de la mancha en rojo
// y, en verde, los bloques de 16 m que pintar.mjs marcaría si se aprobara sola. Sólo para mirar.
// Si la mancha trae recorte, lo dibuja en amarillo y el verde sale recortado.
// Se usa desde pintar.mjs --contorno. Dibuja un SVG y lo pasa a JPG con Chrome sin ventana y sips.
import {writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {recorte,aGeo} from './aerea.mjs'
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
// ¿El punto cae dentro del polígono [[x,z],...]?
export function dentro(pol,x,z){
 let si=false
 for(let k=0,m=pol.length-1;k<pol.length;m=k++){
  const [a,b]=pol[k],[c,d]=pol[m]
  if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))si=!si
 }
 return si
}
export async function contornos({G,M,manchas,W,H,X0,Z0,P},ids,carpeta){
 mkdirSync(carpeta,{recursive:true})
 // Cada entrada: una id del raster, un par [id del raster, rótulo] o {ids del raster, rotulo, recorte}.
 for(const e of ids){
  const {ids:suyas,rotulo,recorte:recortes}=Array.isArray(e)?{ids:[e[0]],rotulo:e[1]}:typeof e==='number'?{ids:[e],rotulo:e}:e
  const partes=suyas.map(id=>manchas[id-1])
  if(!partes.length||partes.some(m=>!m)){console.log('FALTA',rotulo);continue}
  const cajas=partes.map(m=>m.caja),area=partes.reduce((t,m)=>t+m.area,0)
  // Caja local alineada a bloques de 8 píxeles (16 m), con margen para la dilatación.
  const [a,b]=[0,1].map(n=>Math.min(...cajas.map(q=>q[n]))),[c,d]=[2,3].map(n=>Math.max(...cajas.map(q=>q[n])))
  const c0=Math.max(0,(a-8)&~7),r0=Math.max(0,(b-8)&~7),c1=Math.min(W,((c+16)&~7)),r1=Math.min(H,((d+16)&~7))
  const w=c1-c0,h=r1-r0,q0=(r,k)=>(r0+r)*W+c0+k
  let L=new Uint8Array(w*h)
  for(let r=0;r<h;r++)for(let k=0;k<w;k++)if(suyas.includes(M[q0(r,k)]))L[r*w+k]=1
  const nucleo=L.slice()
  if(recortes)for(let r=0;r<h;r++)for(let k=0;k<w;k++)if(L[r*w+k]&&!recortes.some(p=>dentro(p,X0+(c0+k+.5)*P,Z0+(r0+r+.5)*P)))L[r*w+k]=0
  // Misma regla que pintar.mjs: apertura (núcleo dilatado 4 píxeles en cruz sobre concreto)...
  for(let p=0;p<4;p++){
   const n=L.slice()
   for(let r=1;r<h-1;r++)for(let k=1;k<w-1;k++){
    const q=r*w+k
    if(!n[q]&&G[q0(r,k)]===8&&(L[q-1]||L[q+1]||L[q-w]||L[q+w]))n[q]=1
   }
   L=n
  }
  // ...y bloque marcado si la mayoría de su concreto visible es de la mancha.
  const pt=(x,z)=>[x,z]
  const bloques=[]
  for(let br=0;br<h;br+=8)for(let bc=0;bc<w;bc+=8){
   let visible=0,suyo=0
   for(let r=br;r<br+8&&r<h;r++)for(let k=bc;k<bc+8&&k<w;k++)if(G[q0(r,k)]===8){visible++;suyo+=L[r*w+k]}
   if(suyo*2>visible)bloques.push(pt(X0+(c0+bc)*P,Z0+(r0+br)*P))
  }
  const borde=[]
  for(let r=0;r<h;r++)for(let k=0;k<w;k++){
   const q=r*w+k
   if(nucleo[q]&&(!k||!r||k===w-1||r===h-1||!nucleo[q-1]||!nucleo[q+1]||!nucleo[q-w]||!nucleo[q+w]))borde.push(pt(X0+(c0+k)*P,Z0+(r0+r)*P))
  }
  const medio=Math.min(1400,Math.max(c-a+1,d-b+1)*P*.62+80),px=1024,jpg=join(carpeta,rotulo+'-aerea.jpg')
  const centro=[X0+((a+c)/2+.5)*P,Z0+((b+d)/2+.5)*P]
  await recorte(centro[0],centro[1],medio,jpg,'esri',px)
  const [lon0,lat0]=aGeo(...centro),dLat=medio/110585,dLon=medio/110954
  const caja=[lon0-dLon,lat0-dLat,lon0+dLon,lat0+dLat]
  const proy=(x,z)=>{const [lon,lat]=aGeo(x,z);return ((lon-caja[0])/(caja[2]-caja[0])*px).toFixed(1)+','+((caja[3]-lat)/(caja[3]-caja[1])*px).toFixed(1)}
  const cuadro=([x,z],l)=>'M'+proy(x,z)+'L'+proy(x+l,z)+'L'+proy(x+l,z+l)+'L'+proy(x,z+l)+'Z'
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}">
<image href="data:image/jpeg;base64,${(await import('node:fs')).readFileSync(jpg).toString('base64')}" width="${px}" height="${px}"/>
<path d="${bloques.map(p=>cuadro(p,16)).join('')}" fill="#3cff6e" fill-opacity=".22" stroke="#3cff6e" stroke-opacity=".5" stroke-width=".6"/>
<path d="${borde.map(p=>cuadro(p,P)).join('')}" fill="#ff2a2a"/>
<path d="${(recortes||[]).map(p=>'M'+p.map(q=>proy(...q)).join('L')+'Z').join('')}" fill="none" stroke="#ffe600" stroke-width="2.5"/>
<text x="12" y="36" font-family="sans-serif" font-size="22" fill="#fff" stroke="#000" stroke-width=".8">mancha ${rotulo} · ${(area/1e4).toFixed(1)} ha · ${bloques.length} bloques = ${(bloques.length*256/1e4).toFixed(1)} ha · rojo núcleo, verde se pintaría</text>
</svg>`
  const tmp=mkdtempSync(join(tmpdir(),'contorno-')),archivo=join(tmp,'v.svg'),png=join(tmp,'v.png')
  writeFileSync(archivo,svg)
  spawnSync(CHROME,['--headless=new','--disable-gpu','--user-data-dir='+join(tmp,'perfil'),'--hide-scrollbars','--window-size='+px+','+px,'--screenshot='+png,'file://'+archivo],{stdio:'ignore',timeout:60000})
  const salida=join(carpeta,rotulo+'-contorno.jpg')
  spawnSync('sips',['-s','format','jpeg',png,'--out',salida],{stdio:'ignore'})
  rmSync(tmp,{recursive:true,force:true})
  console.log('contorno',rotulo,salida,bloques.length,'bloques')
 }
}
