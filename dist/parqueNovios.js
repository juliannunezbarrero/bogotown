// Parque de los Novios (Parque Metropolitano El Lago), Calle 63 con Carrera 36A.
// Trazado de OpenStreetMap (ODbL) cotejado con la aérea; materiales y colores, de fotos de calle. El espejo del lago y la portería peatonal siguen en
// parquesSalitre.js, y la reja en source/predios/cerramientos/novios.json.
import {tools,laminasDeAgua} from './parquesSalitre.js'
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs}=Math
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const celdasNovios=['-6_13','-6_14','-6_15','-6_16','-7_13','-7_14','-7_15','-7_16']

// Sendero principal de ladrillo alrededor de los dos lagos y su arco sur entre los árboles.
export const anillo=[[-1676.6,3819],[-1664,3814.9],[-1633.7,3804.9],[-1608.6,3792.6],[-1603.6,3786.7],[-1601,3779.6],[-1604.2,3765.1],[-1608.8,3753.3],[-1609.5,3741],[-1604,3722],[-1597.5,3704],[-1587,3688],[-1583,3668],[-1585,3638],[-1582,3615],[-1580.6,3588],[-1578,3555],[-1578,3524],[-1583.7,3506.9],[-1596.9,3450],[-1605.9,3419.9],[-1603.8,3397.1],[-1596.3,3363.7],[-1593.2,3341],[-1592.2,3334.2],[-1592.8,3321.2],[-1598.3,3312.4],[-1610.2,3308.1],[-1631.2,3304.4],[-1646.4,3305.9],[-1664,3314.8],[-1672.1,3319],[-1686.8,3328.1],[-1705,3342.1],[-1717.1,3353.1],[-1733.2,3366.1],[-1754.7,3388.2],[-1757.9,3395],[-1756.3,3405.3],[-1751,3416.5],[-1738,3434.3],[-1728.8,3445.3],[-1715,3455],[-1700.8,3460.3],[-1689.4,3461.1],[-1684.1,3468.7],[-1684.5,3477.9],[-1693.9,3485.3],[-1704.4,3488.5],[-1722.5,3505.1],[-1727.4,3513.1],[-1729.3,3523.4],[-1728.9,3537.5],[-1733.8,3549],[-1745.3,3563.5],[-1752.3,3568.8],[-1774.2,3573.9],[-1786.1,3578.4],[-1799,3585.4],[-1804.9,3590.4],[-1807.7,3600.9],[-1808.3,3613.3],[-1810.8,3629.7],[-1814.8,3695],[-1811.2,3710.7],[-1810.4,3723.8],[-1804,3751.1],[-1797.4,3764.1],[-1790.9,3774.1],[-1782.1,3786.6],[-1772.5,3797.3],[-1767.5,3804.4],[-1721.8,3804.3],[-1701.8,3802.8],[-1694.1,3803.6],[-1686.6,3808.2],[-1676.6,3819]]
export const arco=[[-1767.5,3804.4],[-1764.5,3815.4],[-1760.4,3822.1],[-1752.3,3825.9],[-1731.9,3829.8],[-1725.3,3832.2],[-1695,3828.6],[-1676.6,3819]]
// Desde la portería: los dos ramales que suben al arco.
export const entradas=[[[-1711,3866],[-1713.9,3853.5],[-1725.3,3832.2]],[[-1713.9,3853.5],[-1695,3828.6]]]
// Puentes peatonales y mirador: [desde, hasta, ancho]. El tablero va a 0,55 m y baja en las puntas.
export const puentes=[[[-1624.6,3492.8],[-1605.6,3497.3],2.4],[[-1771.7,3623.9],[-1766.9,3614.1],2],[[-1637.4,3722.3],[-1624.9,3733.1],2.4],[[-1763.4,3791.2],[-1756.1,3776.8],8.6]]
const tablero=.55,rampa=1.8
// Cabañas de asado, numeradas en OSM. [x, z, giro]
export const cabanas=[[-1666.3,3292.9,.4],[-1651.7,3294.6,0],[-1636.8,3295,0],[-1611.5,3326,.3],[-1626.4,3388.7,1.1],[-1657.2,3475.7,.2],[-1643.2,3703.6,.8],[-1596,3629.1,.1],[-1607.9,3578,.2],[-1620.4,3410.6,1.2],[-1767.4,3513.2,.7],[-1804.8,3541.4,.5],[-1826.5,3648.1,.1],[-1822.8,3723,.1],[-1803.8,3794.3,.9],[-1748.4,3814,.1],[-1735.1,3821.1,.2]]
// Parqueadero de la 63: borde interior y exterior, de occidente a oriente.
const parqueadero=[[-1696.5,3863.4],[-1611,3842.6],[-1608.6,3851.2],[-1697.5,3871.7]]
const caucho=[[-1604.8,3755.6],[-1602.9,3764.7],[-1599,3776.7],[-1600.3,3783.8],[-1598.8,3790.3],[-1595.6,3791.4],[-1587.7,3787.8],[-1582,3781.6],[-1579.3,3772.8],[-1586,3768],[-1588.8,3757.8],[-1592.7,3752.4],[-1598.1,3751.2]]
// Plazas de ladrillo que las celdas traen sólo como contorno peatonal.
const plazas={
 '-6_13':[[[-1601.2,3182.1],[-1556,3128.9],[-1546.8,3153.1],[-1547.5,3158.8],[-1550,3162.8],[-1555.8,3167.1],[-1567.2,3171.1],[-1573.8,3177.5],[-1577.1,3184.7],[-1584.3,3186.2]]],
 '-6_15':[[[-1609.9,3840.7],[-1570.4,3830.6],[-1541.3,3799],[-1536.3,3799.1],[-1536,3836.4],[-1537.8,3840],[-1541.2,3842.4],[-1577.4,3853],[-1607,3853]]],
 '-6_16':[[[-1607,3853],[-1577.4,3853],[-1605.2,3860.7]]],
 '-7_15':[[[-1844.9,3819.8],[-1846.5,3803.3],[-1829.1,3801.1],[-1820.2,3830],[-1810.3,3851.1],[-1818.7,3845.8],[-1826.6,3832.5]]]
}
// Predios de catastro que se cambian por el edificio real.
const propios=new Set([2215974400,2215974403])
// Volúmenes: [centro, giro, largo, fondo, alto del muro, remate del techo]
const embarcadero=[[-1675.6,3802.2],-.162,19.6,5.6,2.6,1.1]
export const cafeteria=[[[-1806.7,3580.3],2.187,13.4,5.6,2.7,1.2],[[-1801.4,3571.8],.631,12.2,5.6,2.7,1.2],[[-1794.8,3574.7],.631,5,5.6,2.6,.9]]
const caseta=[[-1693.7,3870.7],-.227,3.6,2,2.4,.7]
const tarima=[[-1748.5,3605],-.35,15,11]
const lago=[-1700,3700],orillaBaranda=[[-1769.45,3639.89],[-1780.44,3653.15],[-1789.37,3660.24],[-1796.12,3667.6],[-1798.65,3673.9],[-1799.64,3681.85],[-1800.58,3704.31],[-1800.68,3710.42],[-1799.98,3722.92],[-1798.81,3736.73],[-1796.19,3748.48],[-1791.4,3757.46],[-1785.33,3765.81],[-1779.54,3772.12],[-1774.87,3776.59],[-1769.94,3779.91],[-1763.7,3783.31],[-1749.58,3790.78],[-1734.13,3797.46],[-1722.47,3800.44],[-1705.93,3800.85],[-1665.18,3797.94],[-1651.31,3795.1],[-1638.65,3789.64],[-1630.63,3785.02],[-1622.71,3779.71],[-1616.02,3772.2],[-1613.55,3766.23],[-1613.16,3757.79],[-1616.36,3749.71]]

const aSegmento=([x,z],[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++)m=min(m,aSegmento(p,l[i-1],l[i]));return m}
const dentro=([x,z],r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const marco=([x,z],f)=>{const u=cos(f),v=sin(f);return (s,d)=>[x+u*s-v*d,z+v*s+u*d]}
const planta=([c,f,l,d],m=0)=>{const P=marco(c,f);return [P(-l/2-m,-d/2-m),P(l/2+m,-d/2-m),P(l/2+m,d/2+m),P(-l/2-m,d/2+m)]}
const senderos=[anillo,arco,...entradas],edificios=[embarcadero,...cafeteria,caseta]

// Remuestrea la línea y une los bordes a inglete. Devuelve [punto, normal].
function guia(linea,paso){
 const p=[linea[0]]
 for(let i=1;i<linea.length;i++)for(let n=ceil(dist(linea[i-1],linea[i])/paso),j=1;j<=n;j++)p.push(mix(linea[i-1],linea[i],j/n))
 const cerrada=dist(p[0],p.at(-1))<.1,N=p.length
 return p.map((q,i)=>{
  const a=p[i?i-1:cerrada?N-2:0],b=p[i<N-1?i+1:cerrada?1:N-1],l=dist(a,b)||1
  return [q,[-(b[1]-a[1])/l,(b[0]-a[0])/l]]
 })
}

// --- Datos de la celda: arbolado, plazas y colisión del agua -------------------------------
export function arboladoOnce(id,d){
 if(!celdasNovios.includes(id)||d[2].some(z=>z[2]==='simonBolivar'&&z[3]==='novios'))return
 // Las sendas grises que repiten el sendero de ladrillo, y los contornos de plaza.
 const redibujada=([t,r])=>t===6&&r.every(p=>senderos.some(l=>aLinea(p,l)<6))
 const contorno=([t,r])=>t===8&&(plazas[id]??[]).some(q=>r.length>1&&r.every(p=>aLinea(p,[...q,q[0]])<1.6))
 d[2]=d[2].filter(z=>!redibujada(z)&&!contorno(z))
 for(const q of plazas[id]??[])d[2].push([5,q])
 // 'simonBolivar' marca el agua que ya dibuja su módulo: sirve al mapa y a la colisión.
 for(const r of laminasDeAgua(id))d[2].push([3,r,'simonBolivar','novios'])
 // Aunque el lago no toque la celda, la marca evita repetir el cambio.
 if(!d[2].some(z=>z[3]==='novios'))d[2].push([8,[],'simonBolivar','novios'])
 d[1]=d[1].filter(([pid])=>!propios.has(pid))
 const claros=[parqueadero,caucho,planta(tarima,1),...edificios.map(e=>planta(e,1.2)),...(plazas[id]??[])]
 d[3]=d[3].filter(([x,z])=>{
  const p=[x,z]
  return !senderos.some(l=>aLinea(p,l)<2)&&!claros.some(r=>dentro(p,r))&&
   !cabanas.some(c=>dist(p,c)<3)&&!puentes.some(([a,b,w])=>aSegmento(p,a,b)<w/2+.6)
 })
}
export function pisoMuelle(x,z,r=0){
 if(x< -1780||x> -1600||z<3480||z>3800)return null
 for(const [a,b,w] of puentes){
  const l=dist(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v,t=abs((z-a[1])*u-(x-a[0])*v)
  if(t>w/2-r||s< -.4||s>l+.4)continue
  return .19+(tablero-.19)*max(0,min(1,s/rampa,(w>5?Infinity:l-s)/rampa))
 }
 return null
}
export function murosInstitucionales(id,rect){
 const aqui=c=>celdaDe(c)===id
 for(const [c,f,l,d] of edificios)if(aqui(c))rect(...c,l,d,f,0,false)
 if(aqui(tarima[0]))rect(...tarima[0],tarima[2],tarima[3],tarima[1],0,false)
 for(const [x,z,f] of cabanas)if(aqui([x,z])){rect(x,z,1.6,.8,f);const P=marco([x,z],f);rect(...P(2.4,-1.2),.8,.7,f)}
}

// --- Dibujo --------------------------------------------------------------------------------
const teja='#a8705a',blanco='#e4dfd3',madera='#8b7a63',baranda='#8d918f',hierro='#33403a'
function* sendero(k,id,linea,w=2.7){
 const g=guia(linea,k.n?3.6:7.2);let piezas=0
 for(let i=1;i<g.length;i++){
  const [a,na]=g[i-1],[b,nb]=g[i]
  if(celdaDe(mix(a,b,.5))!==id)continue
  const L=(p,n,s)=>[p[0]+n[0]*s,p[1]+n[1]*s]
  const banda=(s,t,h,c,m,u=0,v=1)=>{
   const A=mix(a,b,u),B=mix(a,b,v),NA=mix(na,nb,u),NB=mix(na,nb,v)
   k.ground([L(A,NA,s),L(B,NB,s),L(B,NB,t),L(A,NA,t)],h,c,m,true)
  }
  banda(-w/2,w/2,.2,'#cfc6bf','pavers')
  if(k.n)for(const s of [-1,1])banda(s*w/2-.13,s*w/2+.13,.215,'#cfc9ba','solid')
  // Franja de concreto que atraviesa el ladrillo.
  if(k.n===2)banda(-w/2+.13,w/2-.13,.21,'#bdb7a8','solid',0,.1)
  if(++piezas%8===0)yield
 }
 yield
}
// Techo de teja a cuatro aguas sobre un rectángulo. y es la cota absoluta del alero.
function techo(k,[c,f,l,d],y,alza,color=teja,alero=.5){
 const P=marco(c,f),L=l/2+alero,D=d/2+alero,r=max(0,L-D)
 const caras=[[[-L,-D,0],[L,-D,0],[r,0,1],[-r,0,1]],[[L,D,0],[-L,D,0],[-r,0,1],[r,0,1]],[[L,-D,0],[L,D,0],[r,0,1]],[[-L,D,0],[-L,-D,0],[-r,0,1]]]
 for(const q of caras){
  const v=q.filter((a,i)=>!i||dist(a,q[i-1])>.02||a[2]!==q[i-1][2]).map(([s,t,h])=>k.absolute(P(s,t),y+h*alza))
  k.b.face('clay',v.slice().reverse(),color)
  // Por debajo se ve el entablado.
  if(k.n===2)k.b.face('solid',v,'#6f5a45')
 }
}
function casa(k,e,frentes){
 const [c,f,l,d,h,alza]=e,P=marco(c,f),y=max(...planta(e).map(p=>k.altura(...p)))+.1
 k.box(c,y-.9,l,h+.9,d,blanco,f)
 techo(k,e,y+h,alza)
 if(!k.n)return
 k.box(c,y-.85,l+.1,1.25,d+.1,'#7a5548',f)
 for(const [s,t,w,color] of frentes)k.box(P(s,t*d/2),y+(color?.05:1),w,color?2.05:1.1,.12,color??'#3d4f4b',f,color?'solid':'glass')
}
function* cabana(k,[x,z,f]){
 const c=[x,z],P=marco(c,f),y=k.altura(x,z)
 k.ground(planta([c,f,4.2,4.2]),.19,'#b9b4a6','solid',true)
 for(const s of [-1,1])for(const t of [-1,1]){const p=P(s*1.6,t*1.6);k.segment(p,k.altura(...p),p,y+2.25,.075,madera)}
 techo(k,[c,f,3.4,3.4],y+2.2,.85,teja,.35)
 if(k.n===2){
  k.box(c,y+.7,1.6,.08,.8,'#b7b2a4',f);k.box(c,y+.15,.5,.55,.35,'#a29d90',f)
  for(const t of [-.8,.8])k.box(P(0,t),y+.15,1.6,.3,.3,'#a29d90',f)
  // Asador de ladrillo con su parrilla.
  k.box(P(2.4,-1.2),y,.8,.85,.7,'#7a5548',f);k.box(P(2.4,-1.2),y+.85,.7,.05,.6,'#2b2d2c',f)
 }
 yield
}
function* puente(k,[a,b,w]){
 const l=dist(a,b),n=k.n?ceil(l/1.5):2,f=atan2(b[1]-a[1],b[0]-a[0]),P=marco(a,f),mirador=w>5
 const h=s=>.19+(tablero-.19)*max(0,min(1,s/rampa,(mirador?Infinity:l-s)/rampa))
 for(let i=0;i<n;i++){
  const s=l*i/n,e=l*(i+1)/n,q=[[s,-w/2],[e,-w/2],[e,w/2],[s,w/2]].map(([u,v])=>k.pos(P(u,v),h(u)+.02))
  k.b.face('solid',q.slice().reverse(),i%2?'#8f8068':'#9a8a70')
  for(const v of [-w/2,w/2])k.box(P((s+e)/2,v),k.altura(...P((s+e)/2,v))+h((s+e)/2)-.3,l/n+.02,.32,.12,'#6b5c48',f)
 }
 yield
 if(!k.n)return
 const lados=[[[0,-w/2],[l,-w/2]],[[0,w/2],[l,w/2]]];if(mirador)lados.push([[l,-w/2],[l,w/2]])
 for(const [A,B] of lados){
  const m=max(1,ceil(dist(A,B)/2)),q=i=>mix(A,B,i/m)
  for(let i=0;i<=m;i++){
   const p=q(i),y=h(p[0])
   k.segment(P(...p),y,P(...p),y+1.05,.05,madera,true)
   if(i)for(const z of [.55,1.02])k.segment(P(...q(i-1)),h(q(i-1)[0])+z,P(...p),y+z,.04,madera,true)
  }
  yield
 }
}
function* barandaLago(k,id){
 const g=guia(orillaBaranda,2.6);let piezas=0
 for(let i=1;i<g.length;i++){
  const fuera=j=>{const [p,n]=g[j],s=n[0]*(p[0]-lago[0])+n[1]*(p[1]-lago[1])>0?1:-1;return [p[0]+n[0]*s*1.1,p[1]+n[1]*s*1.1]}
  const a=fuera(i-1),b=fuera(i),m=mix(a,b,.5)
  if(celdaDe(m)!==id||puentes.some(([p,q,w])=>aSegmento(m,p,q)<w/2+1.4)||dentro(m,planta(embarcadero,2.6)))continue
  k.segment(a,.1,a,1,.06,baranda,true);k.segment(b,.1,b,1,.06,baranda,true)
  for(const h of [.5,.92])k.segment(a,h,b,h,.045,baranda,true)
  if(++piezas%6===0)yield
 }
 yield
}
function* muelleBotes(k){
 const [c,f,l,d]=embarcadero,P=marco(c,f),y=k.altura(...P(0,-d))+.5
 casa(k,embarcadero,[[-5,-1,2.4],[0,-1,2.4],[5,-1,2.4],[-8,1,1.1,'#2f6244'],[3,1,8,'#3f7f68']])
 yield
 // Tablero flotante hacia el agua y botes de pedal amarrados en fila.
 k.box(P(0,-d/2-1.1),y,l+1,.16,2.2,'#9a8a70',f)
 if(!k.n)return
 const colores=['#d9772c','#2f62a8','#c9343a','#e3c03a','#3a8f5a','#2f62a8','#d9772c']
 for(let i=0;i<7;i++){
  const u=-8.1+i*2.7,v=-d/2-3.9,color=colores[i]
  for(const s of [-.55,.55])k.box(P(u+s,v),y-.2,.5,.42,2.7,color,f)
  k.box(P(u,v+.3),y+.12,1.5,.1,1.5,'#e9e6dc',f)
  if(k.n===2){k.box(P(u,v+.85),y+.2,1.4,.5,.14,'#e9e6dc',f);k.box(P(u,v+.3),y+1.5,1.6,.07,1.7,color,f)
   for(const s of [-.7,.7])k.segment(P(u+s,v+.95),y+.2,P(u+s,v+.95),y+1.52,.035,hierro)}
  yield
 }
 yield
}
function* escenario(k){
 const [c,f,l,d]=tarima,P=marco(c,f),y=k.altura(...c)
 k.box(c,y-.6,l,1.45,d,'#b9b4a6',f)
 // Lona blanca de dos picos sobre mástiles, abierta hacia el agua.
 const nx=k.n===2?8:4,nz=k.n===2?4:2
 const H=(u,v)=>{const s=abs(u*2%1),pico=1-abs(2*s-1);return y+3.6+2.9*pico*(1-.75*v)-.7*v}
 const Q=(i,j)=>{const u=i/nx,v=j/nz;return k.absolute(P((u-.5)*(l+2),(v-.5)*(d+2)),H(u===1?.9999:u,v))}
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const q=[Q(i,j),Q(i+1,j),Q(i+1,j+1),Q(i,j+1)]
  for(const t of [[q[0],q[1],q[2]],[q[0],q[2],q[3]]]){k.b.face('solid',t.slice().reverse(),'#eef0ee');k.b.face('solid',t,'#d6d9d6')}
 }
 for(const s of [-l/2-1,0,l/2+1])for(const t of [-d/2-1,d/2+1]){const p=P(s,t);k.segment(p,k.altura(...p),p,y+(t<0?3.6:2.9),.09,'#c8ccca')}
 yield
}
function* estacionamiento(k,id){
 const [a,b,c,d]=parqueadero,n=24
 for(let i=0;i<n;i++){
  const m=mix(a,b,(i+.5)/n);if(celdaDe(m)!==id)continue
  k.ground([mix(a,b,i/n),mix(a,b,(i+1)/n),mix(d,c,(i+1)/n),mix(d,c,i/n)],.185,'#bdb6b0','pavers',true)
  if(k.n)for(const t of [0,.5]){
   const p=mix(a,b,(i+t)/n),q=mix(d,c,(i+t)/n)
   k.strip(p,mix(p,q,.5),.1,.2,'#e6e2d6','solid',true)
  }
  if(i%8===7)yield
 }
 yield
}
// Letrero de lámina de la entrada, con letras de trazos rectos.
const letras={P:'0004 0424 2422 2202',A:'0003 0314 1423 2320 0222',R:'0004 0424 2422 2202 1220',Q:'0004 0424 2420 2000 1120',U:'0400 0020 2024',E:'0004 0424 0222 0020',D:'0004 0414 1423 2321 2110 1000',L:'0400 0020',O:'0004 0424 2420 2000',S:'2404 0402 0222 2220 2000',N:'0004 0420 2024',V:'0410 1024',I:'1014',G:'2404 0400 0020 2022 2212'}
function letrero(k,c,f){
 // Sobresale por encima de la tapia.
 const y=k.altura(...c)+1.3,P=marco(c,f)
 for(const s of [-2.2,2.2])k.segment(P(s,0),y-1.5,P(s,0),y+1.1,.07,hierro)
 k.box(c,y+1,5,1.5,.12,'#1f5d3f',f)
 if(k.n<2)return
 for(const [texto,h,Y] of [['PARQUE EL LAGO',.34,1.9],['DE LOS NOVIOS',.34,1.3]]){
  const e=h/4,paso=e*3.1,x0=-texto.length*paso/2
  for(const [i,ch] of [...texto].entries())for(const t of (letras[ch]??'').split(' ').filter(Boolean)){
   const [A,B,C,D]=[...t].map(Number),q=(u,v)=>k.absolute(P(x0+i*paso+u*e,.075),y+Y+v*e)
   const l=hypot(C-A,D-B),nx=-(D-B)/l*.24,ny=(C-A)/l*.24
   k.b.face('solid',[q(A+nx,B+ny),q(A-nx,B-ny),q(C-nx,D-ny),q(C+nx,D+ny)],'#f3f1e8')
  }
 }
}
function* portada(k){
 casa(k,caseta,[[0,1,1.4],[-1.1,-1,.9,'#2f6244']])
 // Remate de teja de la tapia blanca (el muro sale de novios.json).
 const a=[-1731,3875.4],b=[-1721,3873.8],m=mix(a,b,.5)
 techo(k,[m,atan2(b[1]-a[1],b[0]-a[0]),dist(a,b),.3],k.altura(...m)+1.9,.22,teja,.18)
 letrero(k,[-1726,3872.4],-.16)
 // Astas verdes de la plazoleta.
 for(const [x,z] of [[-1719.6,3875.6],[-1717.8,3875.8],[-1716,3876]]){const y=k.altura(x,z);k.segment([x,z],y,[x,z],y+9,.07,'#2f6244')}
 yield
}
function* fuente(k){
 const c=[-1717,3685],P=marco(c,-.31),y=k.altura(...c)+.42,e=[[-8.5,-8],[8.5,-8],[8.5,8],[-8.5,8]]
 for(let i=0;i<4;i++)k.segment(P(...e[i]),y,P(...e[(i+1)%4]),y,.12,'#b9bdb8')
 // Surtidor: hilos de agua que suben y caen alrededor de la boquilla.
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,q=(r)=>[c[0]+cos(a)*r,c[1]+sin(a)*r]
  k.segment(q(.1),y,q(.7),y+4,.05,'#dfe9ea');k.segment(q(.7),y+4,q(1.9),y,.035,'#dfe9ea')
 }
 yield
}
export function* dibujar(b,t,n,_d,altura,T){
 if(!celdasNovios.includes(t.id))return
 const k=tools(b,altura,T,n),aqui=c=>celdaDe(c)===t.id
 for(const l of senderos)yield* sendero(k,t.id,l,l===entradas[1]?2.2:2.7)
 yield* estacionamiento(k,t.id)
 for(const c of cabanas)if(aqui(c))yield* cabana(k,c)
 for(const p of puentes)if(aqui(mix(p[0],p[1],.5)))yield* puente(k,p)
 if(n)yield* barandaLago(k,t.id)
 for(const e of cafeteria)if(aqui(e[0])){casa(k,e,[[-2,1,1.4],[1.5,1,1.4],[-1.5,-1,1,'#6b4a35'],[1.5,-1,1.4]]);yield}
 if(aqui(embarcadero[0]))yield* muelleBotes(k)
 if(aqui(tarima[0]))yield* escenario(k)
 if(aqui([-1717,3685])&&n)yield* fuente(k)
 if(aqui(caseta[0]))yield* portada(k)
 if(t.id==='-6_15'){k.ground(caucho,.195,'#35647c','solid',true);k.ground([[-1601.5,3768],[-1592,3766.5],[-1590,3776],[-1599,3777]],.21,'#9c6468','solid',true);yield}
}
