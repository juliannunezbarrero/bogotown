// Avisos de los San Andresitos que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle, sep de 2024
// y abr de 2025). Mismo formato que almacenesMarcas.js: piezas [color,[[x,y]…],capa], centradas en x y apoyadas en y=0.
import {palabra,frase,cinta,arco,mover,inclinar,placa,disco} from './almacenesMarcas.js'
const {max,min}=Math
const linea=(c,p,g)=>cinta(p,g).map(q=>[c,q])
const bloque=(t,c,o={})=>palabra(t,c,{w:.62,h:1,g:.2,r:.2,aire:.12,...o})
const caja=l=>{let a=1e9,b=-1e9;for(const [,p] of l)for(const [x] of p){a=min(a,x);b=max(b,x)}return [a,b]}
// Letra suelta donde el alfabeto común no llega (V, É), pegada al final de lo que ya hay.
const seguido=(...l)=>{let x=0;const o=[];for(const p of l){if(!p.map){x+=p;continue}const [a,b]=caja(p);o.push(...mover(p,x-a,0));x+=b-a+.13}const m=(x-.13)/2;return mover(o,-m,0)}
const V=(c,g=.2)=>[...linea(c,[[-.3,.93],[0,.1]],g),...linea(c,[[0,.1],[.3,.93]],g)]
const Z=(c,g=.2)=>[...linea(c,[[-.28,.9],[.28,.9]],g),...linea(c,[[.26,.86],[-.26,.14]],g),...linea(c,[[-.28,.1],[.28,.1]],g)]
const X=(c,g=.2)=>[...linea(c,[[-.28,.94],[.28,.06]],g),...linea(c,[[.28,.94],[-.28,.06]],g)]
const cifras={0:[arco(.3,.5,.26,.44,90,450,12)],1:[[[.06,.76],[.3,.94],[.3,.02]]],3:[[...arco(.3,.72,.24,.22,150,-90,6),...arco(.3,.27,.27,.24,90,-150,7)]],4:[[[.44,.02],[.44,.96],[.02,.3],[.62,.3]]],8:[arco(.3,.73,.21,.21,90,450,10),arco(.3,.27,.26,.25,90,450,10)],9:[arco(.3,.68,.25,.27,0,360,10),[[.55,.66],[.5,.24],[.28,.02]]]}
const numero=(t,c,g=.16)=>seguido(...[...t].map(k=>cifras[k].flatMap(p=>linea(c,p,g))))
const espejo=l=>l.map(([c,p,z])=>[c,p.map(([x,y])=>[-x,y]),z])
// Canto oscuro detrás de una letra de bulto.
const bulto=(l,c,d=.045)=>[...mover(l.map(([,p,z])=>[c,p,z]),d,-d),...l.map(([k,p,z=0])=>[k,p,z+1])]

// «San Andresito» de la Calle 13: mayúsculas inclinadas de brocha, con el remate de cada trazo hacia afuera.
const brocha={
 S:[[...arco(.42,.76,.3,.2,20,200,5),...arco(.3,.3,.32,.27,60,-150,6)]],
 A:[[[-.12,.12],[.04,.02],[.2,.2],[.62,1]],[[.62,1],[.7,.06]],[[.16,.4],[.78,.42]]],
 N:[[[-.06,.02],[.1,.1],[.3,.94]],[[.3,.94],[.6,.08]],[[.6,.08],[.8,.92],[.94,1]]],
 D:[[[.18,.04],[.32,.94]],[[.02,.86],[.32,.98],...arco(.36,.5,.44,.46,70,-80,6),[.1,.04]]],
 R:[[[.14,.02],[.3,.94]],[[.04,.84],[.34,1],...arco(.44,.74,.26,.22,80,-90,5),[.24,.5]],[[.36,.5],[.62,.14],[.8,.04]]],
 E:[[[.74,.88],...arco(.44,.76,.24,.2,60,250,5),...arco(.36,.28,.32,.26,110,320,6)],[[.3,.54],[.6,.56]]],
 I:[[[.16,.02],[.34,.98]]],
 T:[[[.26,.02],[.46,.92]],[[-.02,.8],[.2,.94],[.86,.98]]],
 O:[[...arco(.44,.5,.4,.46,100,450,11)]]
}
const deBrocha=(t,c,g=.15,aire=.98)=>{const o=[];[...t].forEach((k,i)=>{for(const p of brocha[k])o.push(...mover(linea(c,p,g),i*aire,0))});return o}
const verde='#1f9a3f'
const pino=(x,y)=>[[verde,[[x-.3,y+.16],[x+.3,y+.16],[x,y+.6]],2],[verde,[[x-.23,y+.44],[x+.23,y+.44],[x,y+.84]],2],[verde,[[x-.05,y],[x+.05,y],[x+.05,y+.17],[x-.05,y+.17]],2]]
const persona=(c,a)=>{// figura del logo de Puerto Príncipe: cabeza y brazos en arco, girada alrededor del centro
 const t=a*Math.PI/180,C=Math.cos(t),S=Math.sin(t)
 return [...disco(c,0,1.42,.2,10),...linea(c,arco(0,1.02,.44,.34,200,340,6),.26)].map(([k,p])=>[k,p.map(([x,y])=>[x*C-y*S,x*S+y*C])])
}
export const avisos={
 azules:seguido(bloque('BODEGAS A','#eef0f2',{g:.17}),Z('#eef0f2',.17),bloque('ULES','#eef0f2',{g:.17})),
 entrada:bloque('ENTRADA','#d9d3c4',{g:.2}),
 entradaN:bloque('ENTRADA','#20211f',{g:.13,w:.55,aire:.2}),
 sanjose:bulto(bloque('SAN ANDRESITO SAN JOSE','#cf4a2c',{g:.22}),'#6d2a1c'),
 fundadores:bulto(bloque('BODEGAS FUNDADORES','#cf4a2c',{g:.22}),'#6d2a1c'),
 teo:[...mover(bloque('COMERCIAL','#4a7ec4',{g:.2}),-3.9,0),...mover(bloque('COMERCIAL','#e8eaea',{g:.32,aire:0}),-3.9,0,1,-1),...mover(bloque('TEO','#3f86dc',{g:.24,w:.72}),4,-.12,1.3)],
 canada:bloque('CC CANADA','#dfe1e2',{g:.18}),
 florida:bloque('FLORIDA','#8b8f92',{g:.15,w:.58,aire:.2}),
 textil:seguido(bloque('CENTRO TE','#55595d',{g:.2}),X('#55595d'),bloque('TIL LA','#55595d',{g:.2}),.4,numero('19','#55595d',.2)),
 ...Object.fromEntries(['14','11','10','8'].map(k=>['n'+k,numero(k,'#eceae4')])),...Object.fromEntries(['3','4'].map(k=>['n'+k,numero(k,'#d9d3c4',.2)])),
 bury:bloque('CENTRO COMERCIAL BURY','#4a3a36',{g:.17,aire:.16}),
 textiles:[...mover(bloque('CENTRO COMERCIAL','#e9e9e6',{g:.14}),0,1.9,.62),...mover(frase('Textiles','#e9e9e6',{w:.62,x:.72,g:.2}),0,.92,.95),...mover(seguido(bloque('PUERTO','#e9e9e6',{g:.14}),.4,V('#e9e9e6',.14),bloque('ALLARTA','#e9e9e6',{g:.14})),0,.05,.62)],
 principe:frase('Puerto Principe','#b8246c',{w:.6,x:.62,g:.17,aire:.07}),
 ronda:[['#d8402f',72],['#3f8fd0',0],['#8a3f9a',-72],['#3fa84a',-144],['#c8324a',144]].flatMap(([c,a])=>persona(c,a)),
 andresito:[...mover(deBrocha('SAN',verde),-7.5,.12,.8),...mover(deBrocha('ANDRES',verde),-4.15,0,1.12),...mover(deBrocha('ITO',verde),3.35,.05,1.02)],
 pinos:[...disco('#e2a01f',0,0,1.32,18),...disco('#e4dcbe',0,0,1.04,18,1),...pino(-.4,-.46),...pino(.4,-.42)],
 mina:bloque('LA MINA','#e3a83a',{g:.24}),comercial:bloque('CENTRO COMERCIAL','#e3a83a',{g:.24,aire:.3}),
 bahia:frase('Centro Comercial Bahia','#6d7276',{w:.6,x:.66,g:.13}),tecno:bloque('TECNO','#f1f3f5',{g:.2,aire:.14}),
 caribe:bloque('CC.CARIBE'.replace('.',' '),'#eef0ea',{g:.22}),
 oppo:frase('oppo','#dfeadb',{w:.92,x:.8,g:.2,aire:.06}),
 islasA:bloque('CENTRO COMERCIAL','#eef0ea',{g:.24}),islasB:bloque('ISLAS DE SAN ANDRES','#eef0ea',{g:.22}),
 cepocol:bloque('CEPOCOL','#efe9da',{g:.26,w:.72,aire:.2}),apecol:bloque('APECOL','#e8e6de',{g:.26,w:.72,aire:.2}),
 bacal:bloque('BACAL','#b9c4d2',{g:.2}),
 asocoin:bulto(bloque('ASOCOIN','#2b4f9c',{g:.24,w:.7,aire:.22}),'#c8ccd2',.05),
 marimar:bloque('CENTRO COMERCIAL MARIMAR','#f0eef0',{g:.18,aire:.2}),
 // «Parqueadero» de arriba abajo, en letras doradas.
 parqueadero:[...'Parqueadero'].flatMap((k,i)=>mover(k==='q'?espejo(frase('p','#e8b04a',{w:.8,x:.62,g:.2})):frase(k,'#e8b04a',{w:.8,x:.62,g:.2}),0,-i*1.05)),
 providencia:(()=>{const c='#d23a34',t=[frase('Pro',c,{w:.62,x:.62,g:.17}),[...linea(c,[[-.24,.6],[0,.08]],.17),...linea(c,[[0,.08],[.24,.6]],.17)],frase('idencia',c,{w:.62,x:.62,g:.17})];return inclinar(seguido(...t),.18)})(),
 provicentro:(()=>{const c='#5a5f63',t=[frase('Pro',c,{w:.62,x:.62,g:.16}),[...linea(c,[[-.24,.6],[0,.08]],.16),...linea(c,[[0,.08],[.24,.6]],.16)],frase('icentro',c,{w:.62,x:.62,g:.16})];return seguido(...t)})(),
 bolas:[['#c8323a',-.5,.5],['#3f9a4c',0,.9],['#e0b030',.4,.35],['#3f6fc0',.8,.8],['#c8323a',1.1,.2]].flatMap(([c,x,y])=>disco(c,x,y,.2,10))
}
// Las curvas salen con más tramos de los que se notan a la distancia de un aviso: los cortos se juntan de a dos.
const igual=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<1e-6,corto=q=>Math.hypot(q[1][0]-q[0][0]+q[2][0]-q[3][0],q[1][1]-q[0][1]+q[2][1]-q[3][1])<.75
// Los más grandes conservan su curva.
const enteros=new Set(['andresito','principe','ronda','pinos','sanjose','teo'])
for(const k in avisos){if(enteros.has(k))continue;const o=[];for(let i=0,l=avisos[k];i<l.length;i++){const a=l[i],b=l[i+1];if(b&&a[0]===b[0]&&a[1].length===4&&b[1].length===4&&igual(a[1][1],b[1][0])&&igual(a[1][2],b[1][3])&&corto(a[1])&&corto(b[1])){o.push([a[0],[a[1][0],b[1][1],b[1][2],a[1][3]],a[2]]);i++}else o.push(a)}avisos[k]=o}
export const ancho=k=>{const [a,b]=caja(avisos[k]);return b-a}
export const centroDe=k=>{const [a,b]=caja(avisos[k]);return (a+b)/2}
