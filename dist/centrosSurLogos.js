// Logos de los centros comerciales del sur, en vector: contornos y trazos propios, medidos sobre las vistas de calle de
// cada aviso. Ninguna imagen ni fuente de terceros.
// logo: {w,h,p:[pieza]} con la y hacia abajo. pieza: [color, contornos] rellena (del segundo en adelante, huecos) o
// [color, líneas, grueso] si es trazo.
const {cos,sin,PI,hypot,max}=Math
const G=PI/180
const arco=(x,y,rx,ry,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*G;return [x+rx*cos(t),y+ry*sin(t)]})
const disco=(x,y,r,s=r,n=18)=>arco(x,y,r,s,0,360,n).slice(0,-1)
const caja=(x,y,w,h,r=0)=>r?[...arco(x+w-r,y+r,r,r,-90,0,3),...arco(x+w-r,y+h-r,r,r,0,90,3),...arco(x+r,y+h-r,r,r,90,180,3),...arco(x+r,y+r,r,r,180,270,3)]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
const mueve=(ls,x,y,s=1,incl=0)=>ls.map(l=>l.map(([a,b])=>[x+(a+incl*(100-b))*s,y+b*s]))

// Cada letra es un esqueleto de líneas; altura de mayúscula 100 y ojo de minúscula 34 a 100.
const ojo=(x,r=22)=>arco(x+r,67,r,33,0,360,14)
const L={
 a:[52,x=>[ojo(x),[[x+44,34],[x+44,100]]]],b:[52,x=>[[[x,0],[x,100]],ojo(x)]],c:[42,x=>[arco(x+22,67,22,33,-48,-312,12)]],
 d:[52,x=>[ojo(x),[[x+44,0],[x+44,100]]]],e:[50,x=>[[[x+2,68],[x+44,68],...arco(x+22,67,22,33,0,-305,12)]]],
 g:[52,x=>[ojo(x),[[x+44,34],[x+44,112],...arco(x+23,112,21,18,0,150,6)]]],i:[14,x=>[[[x+5,36],[x+5,100]],[[x+5,8],[x+5,16]]]],l:[14,x=>[[[x+5,0],[x+5,100]]]],
 m:[82,x=>[[[x,34],[x,100]],[[x,60],...arco(x+18,54,18,20,180,360,7),[x+36,100]],[[x+36,60],...arco(x+54,54,18,20,180,360,7),[x+72,100]]]],
 n:[52,x=>[[[x,34],[x,100]],[[x,60],...arco(x+21,56,21,22,180,360,8),[x+42,100]]]],
 o:[54,x=>[ojo(x)]],p:[52,x=>[[[x,34],[x,134]],ojo(x)]],r:[34,x=>[[[x,34],[x,100]],[[x,62],...arco(x+22,58,22,24,180,285,5)]]],
 s:[42,x=>[[...arco(x+18,50,16,15,-25,-260,7),...arco(x+18,84,18,16,-95,155,8)]]],t:[36,x=>[[[x+12,12],[x+12,84],...arco(x+25,84,13,16,180,80,5)],[[x,38],[x+30,38]]]],
 u:[52,x=>[[[x,34],[x,72],...arco(x+21,74,21,26,180,0,8),[x+42,34]],[[x+42,60],[x+42,100]]]],
 x:[48,x=>[[[x,34],[x+42,100]],[[x+42,34],[x,100]]]],y:[48,x=>[[[x,34],[x+22,96]],[[x+44,34],[x+16,112],[x+4,130]]]],
 v:[48,x=>[[[x,34],[x+21,100],[x+42,34]]]],z:[46,x=>[[[x,36],[x+40,36],[x,98],[x+42,98]]]],
 A:[84,x=>[[[x,100],[x+36,0],[x+72,100]],[[x+14,66],[x+58,66]]]],B:[70,x=>[[[x,0],[x,100]],[[x,0],...arco(x+34,24,24,24,-90,90,7),[x,48]],[[x,48],...arco(x+36,74,26,26,-90,90,7),[x,100]]]],
 C:[78,x=>[arco(x+36,50,36,50,-42,-318,14)]],D:[78,x=>[[[x,0],...arco(x+28,50,40,50,-90,90,10),[x,100],[x,0]]]],E:[62,x=>[[[x+54,0],[x,0],[x,100],[x+54,100]],[[x,50],[x+46,50]]]],
 F:[60,x=>[[[x+52,0],[x,0],[x,100]],[[x,50],[x+44,50]]]],G:[80,x=>[[...arco(x+36,50,36,50,-42,-360,14),[x+40,50]]]],H:[78,x=>[[[x,0],[x,100]],[[x+66,0],[x+66,100]],[[x,50],[x+66,50]]]],
 I:[18,x=>[[[x+5,0],[x+5,100]]]],J:[54,x=>[[[x+42,0],[x+42,72],...arco(x+22,74,20,26,0,165,7)]]],K:[70,x=>[[[x,0],[x,100]],[[x+58,0],[x,58]],[[x+20,38],[x+60,100]]]],
 L:[58,x=>[[[x,0],[x,100],[x+50,100]]]],M:[92,x=>[[[x,100],[x,0],[x+40,70],[x+80,0],[x+80,100]]]],N:[78,x=>[[[x,100],[x,0],[x+66,100],[x+66,0]]]],
 O:[88,x=>[arco(x+38,50,38,50,0,360,18)]],P:[68,x=>[[[x,100],[x,0],...arco(x+32,28,26,28,-90,90,7),[x,56]]]],R:[72,x=>[[[x,100],[x,0],...arco(x+32,27,26,27,-90,90,7),[x,54]],[[x+30,54],[x+60,100]]]],
 S:[68,x=>[[...arco(x+29,26,27,25,-25,-265,8),...arco(x+29,75,29,25,-92,155,8)]]],T:[68,x=>[[[x,0],[x+60,0]],[[x+30,0],[x+30,100]]]],U:[78,x=>[[[x,0],[x,66],...arco(x+33,66,33,34,180,0,9),[x+66,0]]]],
 V:[80,x=>[[[x,0],[x+34,100],[x+68,0]]]],X:[74,x=>[[[x,0],[x+64,100]],[[x+64,0],[x,100]]]],Y:[74,x=>[[[x,0],[x+32,52],[x+64,0]],[[x+32,52],[x+32,100]]]],Z:[70,x=>[[[x,0],[x+60,0],[x,100],[x+62,100]]]],
 1:[36,x=>[[[x,18],[x+20,0],[x+20,100]]]],2:[62,x=>[[...arco(x+26,28,26,28,-170,40,8),[x,100],[x+54,100]]]],4:[66,x=>[[[x+40,100],[x+40,0],[x,68],[x+56,68]]]],5:[62,x=>[[[x+48,0],[x+4,0],[x,46],...arco(x+24,70,26,30,-110,150,9)]]],8:[66,x=>[arco(x+27,25,23,25,0,360,12),arco(x+27,75,27,25,0,360,12)]],' ':[34,()=>[]]
}
// Devuelve {l:líneas, w:largo}. esp: aire extra entre letras; an: ancho relativo.
function letras(t,{x=0,y=0,s=1,esp=8,an=1,incl=0}={}){
 const r=[];let q=0
 for(const c of t){const [w,f]=L[c];for(const l of f(0))r.push(l.map(([a,b])=>[x+(q+a*an+incl*(100-b))*s,y+b*s]));q+=w*an+esp}
 return {l:r,w:(q-esp-8*an)*s}
}

// ---- Centro Mayor: cadena de nueve discos que sube y baja, y nombre en gris con ce y eme mayúsculas ----
const cm=letras('CentroMayor',{esp:15,an:.9}),D=[[18,-52,8,'#a4473f'],[46,-66,12,'#2f4f9a'],[86,-72,16,'#d77a55'],[134,-76,20,'#4f9a4a'],[192,-60,26,'#b83c48'],[252,-46,18,'#d8a13e'],[302,-48,18,'#5aa650'],[342,-54,12,'#2f4f9a'],[370,-58,8,'#6b8a4a']]
export const centroMayor={w:cm.w,h:100,p:[...D.map(([x,y,r,c])=>[c,[disco(x,y,r)]]),['#55595c',cm.l,14]]}
export const centroMayorClaro={...centroMayor,p:centroMayor.p.map(p=>p[2]?['#e8e8e4',p[1],p[2]]:p)}

// ---- Falabella: cursiva delgada, inclinada, de astas muy altas ----
const fb=letras('alabella',{x:62,esp:11,an:.9,incl:.2})
export const falabella={w:fb.w+84,h:100,p:[['#3f7a52',[[[78,-34],[66,-44],[54,-30],[36,90],[22,130],[4,132]],[[22,38],[74,38]],...fb.l.map(l=>l.map(([x,y])=>[x+(y<0?0:y<30?(30-y)*.35:0),y<30?y-30:y]))],9],['#3f7a52',[disco(fb.w+76,96,7)]]]}

export const falabellaGris={...falabella,p:falabella.p.map(([,...q])=>['#878c8d',...q])}

// ---- Éxito: minúsculas negras sobre amarillo y punto rojo ----
const ex=letras('exito',{x:42,y:22,s:1.12,esp:17})
export const exito={w:ex.w+92,h:176,p:[['#f4c01e',[caja(0,0,ex.w+92,176)]],['#26231f',ex.l,20],['#26231f',[[[72,40],[92,18]]],14],['#cf2f2b',[disco(ex.w+62,140,12)]]]}

// ---- Easy: óvalo blanco abierto con su botón, nombre amarillo sobre rojo ----
const es=letras('easy',{x:58,y:52,s:.84,esp:17}),nc=letras('cencosud',{x:98,y:182,s:.25,esp:12})
export const easy={w:290,h:236,p:[['#d2342c',[caja(0,0,290,236)]],['#f3f1ec',[arco(145,118,112,96,-38,300,30)],9],['#f3f1ec',[arco(236,44,13,13,0,360,14)],7],['#f2c230',es.l,19],['#f3f1ec',nc.l,5]]}

// ---- Compensar: cinco puntos naranja unidos y nombre negro en minúsculas ----
const cp=letras('compensar',{esp:16})
export const compensar={w:cp.w,h:100,p:[['#e8682c',[[[150,-142],[226,-86]],[[226,-142],[150,-86]],[[188,-114],[264,-128]]].map(l=>l.map(([x,y])=>[x+cp.w/2-200,y])),26],...[[150,-142],[226,-142],[188,-114],[150,-86],[226,-86],[264,-128]].map(([x,y])=>['#e8682c',[disco(x+cp.w/2-200,y,24)]]),['#26282a',cp.l,17]]}

// ---- Bodytech: flecha blanca y nombre pesado sobre placa gris ----
const bt=letras('BODYTECH',{x:190,y:30,s:.8,esp:20})
export const bodytech={w:bt.w+226,h:140,p:[['#3f4347',[caja(0,0,bt.w+226,140)]],['#f1f2f1',[[[50,28],[168,28],[90,118],[98,72],[84,54]]]],['#f1f2f1',bt.l,22]]}

// ---- City Park: medallón de colores y nombre blanco ----
const cy=letras('CITY PARK',{esp:18})
export const cityPark={w:cy.w,h:100,p:[['#6d2f86',[disco(cy.w/2,-150,132,128,26)]],['#d8415a',[disco(cy.w/2-72,-196,52)]],['#e9a33a',[disco(cy.w/2+8,-226,46)]],['#3fa06a',[disco(cy.w/2+82,-178,54)]],['#2f86c4',[disco(cy.w/2-58,-104,50)]],['#c43f8a',[disco(cy.w/2+44,-96,52)]],['#f3efe6',[disco(cy.w/2-4,-152,38,44)]],['#f1f1ee',cy.l,22]]}

// ---- Plaza de las Américas: manchas de colores con sol y nombre blanco en dos renglones ----
const pa=letras('Plaza',{x:70,y:56,s:.94,esp:24}),pd=letras('de las',{x:418,y:112,s:.3,esp:18}),am=letras('Americas',{x:24,y:166,s:1.04,esp:30})
export const plazaAmericas={w:680,h:300,p:[['#a51f56',[disco(110,96,78,74)]],['#a51f56',[disco(238,92,66,72)]],['#4f9a3a',[[[10,120],[60,150],[190,300],[40,262],[0,200]]]],['#1f8a6c',[[[250,120],[352,20],[440,150],[560,262],[500,322],[400,262],[300,318],[240,240]]]],
 ['#e08a24',[disco(492,70,92)]],['#c93437',[[[470,190],[640,60],[676,130],[640,240],[540,282]]]],['#8f1d4c',[[[90,210],[300,220],[250,300],[150,290]]]],
 ['#f6f4ee',pa.l,21],['#f6f4ee',pd.l,8],['#f6f4ee',am.l,25],['#f6f4ee',[[[282,184],[302,158]]],14]]}

// ---- Olímpica: llama abierta y mayúsculas inclinadas sobre fucsia ----
const ol=letras('OLIMPICA',{x:178,y:70,s:.8,esp:20,incl:.16})
export const olimpica={w:ol.w+230,h:220,p:[['#cf1f4b',[caja(0,0,ol.w+230,220)]],['#2f3f94',[[[60,112],[104,60],[150,106],[142,142],[80,146]]]],['#f5f3f1',[[[94,140],[58,136],[50,104],[78,92],[104,52],[126,84],[158,98],[152,134],[122,140]]],13],['#f5f3f1',ol.l,21]]}

// ---- Panamericana: óvalo blanco sobre rojo ----
const pn=letras('PANAMERICANA',{x:190,y:42,s:.5,esp:20})
export const panamericana={w:pn.w+380,h:134,p:[['#df4a2c',[caja(0,0,pn.w+380,134)]],['#f1efe9',[caja(140,24,pn.w+100,86,42)]],['#2b2c33',pn.l,13]]}

// ---- Cine Colombia: dos ces dobles enlazadas y el nombre debajo ----
const ci=letras('CINE COLOMBIA',{x:30,y:214,s:.27,esp:22})
export const cineColombia={w:360,h:270,p:[['#e8e4d2',[caja(0,0,360,270)]],['#2c3040',[118,238].flatMap(x=>[66,40].map(r=>arco(x,104,r*1.05,r,-42,-318,18))),17],['#2c3040',ci.l,8]]}

// ---- Galerías: molinete rojo y nombre en pincel negro; el lema rojo no se distingue bien en la foto ----
const gl=letras('Galerias',{x:150,y:0,s:1.05,esp:12,an:.86,incl:.12}),aspa=[[[62,70],[8,-22],[40,-34],[66,0]],[[62,70],[116,-30],[126,20],[96,44]],[[62,70],[122,150],[84,168],[58,120]],[[62,70],[6,160],[0,112],[26,84]]]
export const galerias={w:gl.w+190,h:120,p:[...aspa.map(a=>['#d02a30',[a]]),['#8f1d22',[disco(62,70,9)]],['#25262a',gl.l,11],['#25262a',[[[gl.w+150,62],[gl.w+186,48],[gl.w+180,30]]],5]]}

// ---- D1: de blanca y uno en disco amarillo sobre rojo ----
export const d1={w:200,h:230,p:[['#e7e5df',[caja(0,0,200,230)]],['#d3262c',[caja(10,10,180,210)]],['#f4f2ee',[[[38,40],[38,192]],[[38,40],...arco(72,112,70,74,-78,60,8),[38,192]]],25],['#f0b428',[disco(148,74,32)]],['#d3262c',[[[138,62],[150,52],[150,96]]],9]]}

// ---- Cine Colombia sobre muro claro, en azul ----
export const cineAzul={...cineColombia,p:cineColombia.p.slice(1).map(([c,...r])=>['#2b3f7c',...r])}

// ---- Bodytech en letras sueltas y Plaza 54 ----
const bs=letras('BODYTECH',{esp:22}),pl=letras('PLAZA',{esp:20}),n54=letras('54',{x:206,y:128,s:.95,esp:24}),ccp=letras('Centro Comercial',{y:246,s:.32,esp:16})
export const bodytechLetras={w:bs.w,h:100,p:[['#565b60',bs.l,27]]}
export const plaza54={w:pl.w,h:280,p:[['#d9dcdd',pl.l,9],['#d9dcdd',n54.l,24],['#d9dcdd',ccp.l,5]]}

// ---- Ciudad Tunal: tres figuras que se abrazan y el nombre ----
const cc=letras('Centro Comercial',{x:170,y:40,s:.4,esp:16}),ct=letras('Ciudad Tunal',{x:150,y:104,s:.72,esp:16})
export const ciudadTunal={w:ct.w+160,h:180,p:[['#4a9ad8',[disco(150,-120,24,34)]],['#d94f7a',[disco(66,-54,26,30)]],['#7ab23c',[disco(20,30,24,28)]],['#4a9ad8',[[...arco(130,4,48,52,200,370,9)]],24],['#7a5aa0',[[[88,14],[60,60],[44,110]]],20],['#7ab23c',[[[20,60],[26,130]]],16],['#33271f',cc.l,7],['#33271f',ct.l,14]]}

// ---- Paseo Villa del Río: hoja de cuatro colores y nombre a mano sobre negro ----
const ps=letras('paseo',{x:34,y:206,s:1.1,esp:14}),p1=letras('Centro Comercial',{x:44,y:178,s:.24,esp:16}),p2=letras('Villa del Rio',{x:110,y:360,s:.36,esp:18})
export const paseo={w:460,h:420,p:[['#24262b',[caja(0,0,460,420)]],['#2a8f9a',[[[314,14],[278,50],[272,104],[292,152],[314,186],[320,110]]]],['#d9b23c',[[[314,14],[370,6],[382,60],[358,120],[370,160],[324,128],[306,72]]]],['#e27a34',[[[370,6],[404,22],[408,80],[388,150],[370,160],[358,120],[382,60]]]],['#3f9a52',[[[404,22],[428,72],[420,120],[388,150],[408,80]]]],['#c92c52',[[[306,72],[324,128],[370,160],[388,150],[370,196],[348,206],[316,180],[296,130]]]],
 ['#f1efe9',ps.l,17],['#f1efe9',p1.l,5],['#f1efe9',p2.l,8]]}

// ---- Señales del garaje y flecha del mural ----
const senal=t=>{const l=letras(t,{esp:20,an:.8});return {w:l.w,h:100,p:[['#efefea',l.l,20]]}}
export const entrada=senal('ENTRADA'),salida=senal('SALIDA')
export const flecha={w:100,h:100,p:[['#eef0ee',[disco(50,50,48)]],['#2a4f8c',[[[76,50],[28,50]],[[48,28],[26,50],[48,72]]],10]]}

// ---------- Dibujo ----------
const area=p=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)
// Línea a triángulos, con las esquinas a inglete y media punta de más en cada extremo.
function grueso(l,w){
 const q=l.filter((a,i)=>!i||hypot(a[0]-l[i-1][0],a[1]-l[i-1][1])>.05),n=q.length,cerrada=n>3&&hypot(q[0][0]-q[n-1][0],q[0][1]-q[n-1][1])<.5,p=cerrada?q.slice(0,-1):q,m=p.length
 const dir=(a,b)=>{const d=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d]}
 const r=p.map((c,i)=>{
  const a=i||cerrada?dir(p[(i-1+m)%m],c):null,b=i<m-1||cerrada?dir(c,p[(i+1)%m]):null,u=a??b,v=b??a,x=-(u[1]+v[1]),y=u[0]+v[0],k=w/2/max(.42,(x*x+y*y)/2),e=!a?-w*.32:!b?w*.32:0
  return [[c[0]+x*k+u[0]*e,c[1]+y*k+u[1]*e],[c[0]-x*k+u[0]*e,c[1]-y*k+u[1]*e]]
 }),c=[]
 for(let i=1;i<m+(cerrada?1:0);i++){const [a,b]=r[i-1],[d,e]=r[i%m];c.push([a,d,e],[a,e,b])}
 return c
}
const listos=new Map()
// Triángulos [color, capa, puntos], una sola vez por nivel; de lejos, con menos puntos.
export function triangulos(logo,T,fino=true){
 let m=listos.get(logo);if(!m)listos.set(logo,m=[])
 if(m[+fino])return m[+fino]
 const r=[],menos=l=>fino||l.length<7?l:l.filter((_,i)=>i%3===0||i===l.length-1)
 logo.p.forEach(([c,ls,w],i)=>{
  if(w){for(const l of ls)for(const t of grueso(menos(l),w))if(Math.abs(area(t))>.05)r.push([c,i,t]);return}
  const V=ls.map(l=>menos(l).map(([x,y])=>new T.Vector2(x,y))),todos=V.flat()
  for(const t of T.ShapeUtils.triangulateShape(V[0],V.slice(1)))r.push([c,i,t.map(k=>[todos[k].x,todos[k].y])])
 })
 for(const q of r)if(area(q[2])<0)q[2].reverse()
 return m[+fino]=r
}
