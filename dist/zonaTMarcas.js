// Avisos de los locales de la T, dibujados en vector mirando cada letrero en foto (ago y nov de 2025).
// Cada aviso es una lista de cintas: [ancho, color, puntos…] en una caja de alto 1 con x hacia la derecha de quien mira.
// Nada sale de una fuente.
const {cos,sin,PI,hypot}=Math
const arco=(x,y,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// Trazos por letra de palo seco: [avance, ...líneas].
const L={
 P:[.56,[[0,0],[0,1],...arco(.29,.73,.27,.27,90,-90),[0,.46]]],
 U:[.68,[[0,1],...arco(.34,.34,.34,.34,180,360),[.68,1]]],
 L:[.46,[[0,1],[0,0],[.46,0]]],
 B:[.58,[[0,.52],[0,1],...arco(.3,.76,.24,.24,90,-90),[0,.52],[0,0],...arco(.31,.26,.27,.26,-90,90),[0,.52]]],
 E:[.5,[[.5,1],[0,1],[0,0],[.5,0]],[[0,.52],[.44,.52]]],
 A:[.76,[[0,0],[.38,1],[.76,0]],[[.13,.3],[.63,.3]]],
 R:[.6,[[0,0],[0,1],...arco(.29,.74,.26,.26,90,-90),[0,.48]],[[.3,.48],[.6,0]]],
 S:[.54,[...arco(.27,.745,.25,.255,35,270),...arco(.27,.245,.27,.245,90,-145)]],
 H:[.64,[[0,0],[0,1]],[[.64,0],[.64,1]],[[0,.52],[.64,.52]]],
 K:[.6,[[0,0],[0,1]],[[.58,1],[.04,.44]],[[.22,.62],[.6,0]]],
 O:[.88,[...arco(.44,.5,.44,.5,90,450,18)]],
 Y:[.68,[[0,1],[.34,.46],[.68,1]],[[.34,.46],[.34,0]]],
 V:[.74,[[0,1],[.37,0],[.74,1]]],
 I:[.02,[[0,0],[0,1]]],
 N:[.68,[[0,0],[0,1],[.68,0],[.68,1]]],
 T:[.64,[[0,1],[.64,1]],[[.32,1],[.32,0]]],
 C:[.72,[...arco(.42,.5,.42,.5,48,312,14)]],
 D:[.68,[[0,0],[0,1],...arco(.24,.5,.44,.5,90,-90),[0,0]]],
 F:[.48,[[0,0],[0,1],[.48,1]],[[0,.52],[.42,.52]]],
 G:[.76,[...arco(.42,.5,.42,.5,48,360,12),[.46,.5]]],
 M:[.82,[[0,0],[0,1],[.41,.3],[.82,1],[.82,0]]],
 Z:[.62,[[0,1],[.62,1],[0,0],[.62,0]]],
 Q:[.88,[...arco(.44,.5,.44,.5,90,450,18)],[[.5,.3],[.86,-.06]]],
 W:[1,[[0,1],[.26,0],[.5,.8],[.74,0],[1,1]]],
 J:[.46,[[.46,1],...arco(.22,.26,.24,.26,0,-170)]],
 X:[.68,[[0,1],[.68,0]],[[0,0],[.68,1]]],
 "'":[.02,[[0,1],[0,.72]]],
 '&':[.72,[[.7,0],[.2,.62],...arco(.33,.8,.17,.2,200,-20,8),[.12,.42],...arco(.29,.24,.27,.24,140,330,9),[.7,.48]]],
}
// Una palabra con esos trazos. `aire` separa letras; `remates` agrega las patas de la letra de cervecería.
export function palabra(texto,{g=.16,aire=.2,ancho=1,color,remates=0}){
 const r=[];let x=0
 for(const c of texto){
  if(c===' '){x+=.42;continue}
  const [av,...lineas]=L[c]
  for(const l of lineas){
   r.push([g,color,l.map(([a,b])=>[x+a*ancho,b])])
   if(remates)for(const [a,b] of [l[0],l.at(-1)])if((b===0||b===1)&&!'OCS'.includes(c))r.push([g*.45,color,[[x+a*ancho-remates,b],[x+a*ancho+remates,b]]])
  }
  x+=av*ancho+aire
 }
 return centrar(r,x-aire)
}
export const centrar=(l,w)=>l.map(([g,c,p])=>[g,c,p.map(([a,b])=>[a-w/2,b])])
const BLANCO=0xf4f3ee,ROJO=0xd3212c,ORO=0xc9a45c
// Totto: letra de contorno doble, las dos T unidas por el travesaño y los dos puntos encima.
const cuerpoTotto=[
 [[0,1],[.72,1]],[[.36,1],[.36,0]],
 arco(1.22,.5,.36,.42,90,450,18),
 [[1.74,1],[2.98,1]],[[2.08,1],[2.08,0]],[[2.64,1],[2.64,0]],
 arco(3.5,.5,.36,.42,90,450,18)
]
const totto=centrar([
 ...cuerpoTotto.map(l=>[.3,BLANCO,l]),...cuerpoTotto.map(l=>[.17,0x1b1c1f,l]),
 [.24,0xe8792b,[[1.98,1.36],[2.2,1.36]]],[.24,0xe2b13c,[[2.52,1.36],[2.74,1.36]]]
],3.86)
// Vapiano: mayúsculas de pincel, con la A sin cerrar abajo y el punto sobre la I.
const vapiano=(()=>{
 const l=[],v=(x,k)=>l.push([.15,ROJO,k.map(([a,b])=>[x+a,b])])
 v(0,[[0,.98],[.4,.02],[.86,1.04]]);v(1.02,[[0,0],[.42,1],[.84,0]]);v(1.02,[[.18,.3],[.7,.36]])
 v(2.06,[[0,0],[.02,1],...arco(.36,.72,.3,.28,90,-90),[.02,.42]])
 v(2.96,[[0,0],[0,.78]]);l.push([.17,ROJO,[[2.88,1.06],[3.05,1.06]]])
 v(3.2,[[0,0],[.42,1],[.84,0]]);v(3.2,[[.18,.32],[.7,.32]])
 v(4.26,[[0,0],[0,1],[.7,0],[.7,1]]);v(5.2,arco(.48,.5,.46,.46,90,450,16))
 return centrar(l,6.14)
})()
// Bruder: letra gótica quebrada. Cada asta lleva su corte en rombo arriba y abajo.
const bruder=(()=>{
 const l=[],c=0xf0dfbb
 const asta=(x,a,b)=>{l.push([.17,c,[[x,a],[x,b]]]);for(const y of [a,b])l.push([.13,c,[[x-.12,y+.07],[x+.12,y-.07]]])}
 asta(.12,.08,.94);l.push([.1,c,[[-.12,.86],[.1,1.04],[.42,.98],[.62,.84],[.56,.62],[.2,.54]]],[.16,c,[[.2,.54],[.62,.44],[.66,.2],[.4,.02],[.1,.06]]])
 asta(1,.06,.6);l.push([.12,c,[[1.04,.56],[1.2,.66],[1.34,.56]]])
 asta(1.6,.06,.6);asta(2.02,.06,.6);l.push([.08,c,[[1.6,.04],[1.8,-.02],[2.02,.1]]])
 l.push([.16,c,[[2.86,.92],[2.98,.5],[2.94,.16],[2.7,0]]],[.16,c,[[2.72,.62],[2.46,.48],[2.46,.16],[2.7,0]]],[.09,c,[[2.72,.62],[2.94,.5]]])
 l.push([.16,c,[[3.62,.4],[3.6,.54],[3.42,.64],[3.26,.48],[3.26,.16],[3.44,0],[3.66,.12]]],[.07,c,[[3.28,.3],[3.62,.42]]])
 asta(3.96,.06,.6);l.push([.12,c,[[4,.56],[4.16,.66],[4.3,.56]]])
 return centrar(l,4.3)
})()
const isola=centrar([
 [.13,ROJO,[[0,0],[0,.6]]],[.15,ROJO,[[-.075,.84],[.075,.84]]],
 [.13,ROJO,[...arco(.42,.45,.17,.15,40,270,7),...arco(.42,.15,.19,.15,90,-140,7)]],
 [.13,ROJO,arco(1.02,.3,.27,.3,90,450,14)],[.13,ROJO,[[1.52,0],[1.52,1]]],
 [.13,ROJO,arco(1.98,.3,.25,.3,90,450,14)],[.13,ROJO,[[2.25,0],[2.25,.62]]]
],2.25)
export const marcasT={
 totto,vapiano,bruder,isola,
 pull:palabra('PULL&BEAR',{g:.19,aire:.31,color:BLANCO}),
 bershka:palabra('BERSHKA',{g:.2,aire:.34,ancho:1.18,color:BLANCO}),
 oysho:palabra('OYSHO',{g:.075,aire:.2,ancho:1.02,color:0xe9e2d3}),
 cerveceria:palabra('LA CERVECERIA',{g:.16,aire:.34,color:ORO,remates:.11})
}
// La tilde de «cervecería», sobre la I que va de penúltima.
marcasT.cerveceria.push((()=>{const i=marcasT.cerveceria.filter(([g])=>g===.16).at(-3)[2][0][0];return [.13,ORO,[[i-.04,1.16],[i+.16,1.36]]]})())
// Caras de cuatro puntos de una cinta, con la esquina a inglete.
export function caras([g,color,p]){
 const n=p.length,cerrada=hypot(p[0][0]-p[n-1][0],p[0][1]-p[n-1][1])<1e-6,lado=[]
 for(let i=0;i<n;i++){
  const a=p[i?i-1:cerrada?n-2:0],b=p[i],c=p[i<n-1?i+1:cerrada?1:n-1]
  let [ux,uy]=[b[0]-a[0],b[1]-a[1]],[vx,vy]=[c[0]-b[0],c[1]-b[1]]
  const l=hypot(ux,uy)||1,m=hypot(vx,vy)||1
  if(b===a||l===1&&!ux&&!uy){ux=vx/m;uy=vy/m}else{ux/=l;uy/=l}
  if(b===c||m===1&&!vx&&!vy){vx=ux;vy=uy}else{vx/=m;vy/=m}
  let nx=-(uy+vy),ny=ux+vx;const h=hypot(nx,ny)||1;nx/=h;ny/=h
  const k=g/2/Math.max(.72,nx*-uy+ny*ux)
  lado.push([[b[0]+nx*k,b[1]+ny*k],[b[0]-nx*k,b[1]-ny*k]])
 }
 return lado.slice(1).map(([a,b],i)=>[color,[lado[i][1],b,a,lado[i][0]]])
}
export const anchoMarca=k=>{let a=1e9,b=-1e9;for(const [g,,p] of marcasT[k])for(const [x] of p){a=Math.min(a,x-g/2);b=Math.max(b,x+g/2)}return b-a}
