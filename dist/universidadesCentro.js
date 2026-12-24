// Universidades del centro: Jorge Tadeo Lozano, Central, Distrital (Macarena A), Técnico Central La Salle, Uniempresarial y San Mateo.
// Volúmenes de OSM y Catastro, fachadas medidas contra foto de calle.
// En cada frente t corre de izquierda a derecha visto desde afuera, y es la altura y s sale hacia afuera.
import {anchoLetras,trazar} from './letrasCalle.js'
const predios={
 '8_30':[1305351724,1596026168,1279951714,71010995,1781341008],
 '8_31':[1034762702,932167034,928133718,1767966661,908767010,1201056944,945234747],
 '8_27':[723342013],
 '3_33':[2219562556],
 '6_33':[2220381716,2220381717],
 '4_29':[2219849272]
}
export const celdasUniversidades=Object.keys(predios)
export const prediosUniversidades=Object.values(predios).flat()
export const sustituye=(id,sector)=>predios[sector]?.includes(id)??false

const {hypot,min,max,round,floor,ceil,abs,sign,cos,sin,PI}=Math
const frente=(a,z)=>{const l=hypot(z[0]-a[0],z[1]-a[1]),d=[(z[0]-a[0])/l,(z[1]-a[1])/l];return {o:[(a[0]+z[0])/2,(a[1]+z[1])/2],d,n:[-d[1],d[0]],l}}
const en=(f,t,s=0)=>[f.o[0]+f.d[0]*t+f.n[0]*s,f.o[1]+f.d[1]*t+f.n[1]*s]
const caja4=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]
const areaDe=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)

const ladrillo='#b8604a',ladrilloClaro='#c98d66',concreto='#d6d1c6',concretoGris='#b3b1ab',rosado='#d0a184',losa='#dcd8cd'
const vidrio='#4d6068',oscuro='#23282a',aluminio='#b9bdb9',verde='#6d9682',teja='#a9604c',gris='#9a9b98',hierro='#24282a',madera='#4b3c34'

// ------------------------------------------------------------------ Piezas
function taller(b,altura,T,n){
 // Cara con la normal hacia (nx,ny,nz); sólo de tres o cuatro puntos.
 function poli(m,c,p,nx,ny,nz){
  const [a,q,r]=p,ux=q[0]-a[0],uy=q[1]-a[1],uz=q[2]-a[2],vx=r[0]-a[0],vy=r[1]-a[1],vz=r[2]-a[2]
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
  if(x*x+y*y+z*z<1e-10)return
  if(x*nx+y*ny+z*nz<0)p=p.slice().reverse()
  const plano=abs(ny)>.8,h=hypot(nx,nz)||1
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,p.flatMap(([x,y,z])=>plano?[x%100*.5,z%100*.5]:[((x%100)*nz-(z%100)*nx)/h*.5,y%50*.5]))
 }
 // w={f,y}: un frente y la cota de su piso.
 const P=(w,t,y,s)=>{const q=en(w.f,t,s);return [q[0],w.y+y,q[1]]}
 const cara=(w,m,c,p,s)=>poli(m,c,p.map(([t,y])=>P(w,t,y,s)),w.f.n[0],0,w.f.n[1])
 const panel=(w,m,c,t0,t1,y0,y1,s=0)=>cara(w,m,c,[[t0,y0],[t1,y0],[t1,y1],[t0,y1]],s)
 const lado=(w,m,c,t,y0,y1,s0,s1,l)=>poli(m,c,[P(w,t,y0,s0),P(w,t,y0,s1),P(w,t,y1,s1),P(w,t,y1,s0)],w.f.d[0]*l,0,w.f.d[1]*l)
 const tapa=(w,m,c,t0,t1,y,s0,s1,l=1)=>poli(m,c,[P(w,t0,y,s0),P(w,t1,y,s0),P(w,t1,y,s1),P(w,t0,y,s1)],0,l,0)
 function caja(w,m,c,t0,t1,y0,y1,s0,s1,{fondo=y0>.3,techo=true,lados=true}={}){
  panel(w,m,c,t0,t1,y0,y1,s1)
  if(lados){lado(w,m,c,t0,y0,y1,s0,s1,-1);lado(w,m,c,t1,y0,y1,s0,s1,1)}
  if(techo)tapa(w,m,c,t0,t1,y1,s0,s1);if(fondo)tapa(w,m,c,t0,t1,y0,s0,s1,-1)
 }
 // Cubierta o soffito de contorno libre.
 function plano(p,y,m,c,l=1){for(const q of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[]))poli(m,c,q.map(i=>[p[i][0],y,p[i][1]]),0,l,0)}
 const vara=(w,c,a,q,r,m='solid',L=n===2?6:4)=>{const u=P(w,...a),v=P(w,...q);b.rod(m,c,[u[0],u[1]-altura(u[0],u[2]),u[2]],[v[0],v[1]-altura(v[0],v[2]),v[2]],r,r,L)}
 const suelo=p=>min(...p.map(q=>altura(...q))),cima=p=>max(...p.map(q=>altura(...q)))
 // Los frentes de un contorno, todos mirando hacia afuera.
 const frentes=p=>{const s=areaDe(p)>0;return p.map((a,i)=>{const z=p[(i+1)%p.length];return s?frente(z,a):frente(a,z)})}
 return {n,b,altura,P,poli,cara,panel,lado,tapa,caja,plano,vara,suelo,cima,frentes}
}

// Fachada de pisos corridos: antepecho, cinta de ventanas y pilastras. e describe el edificio:
// {m,c,y0,pisos,h,sill,luz,paso,pil:[ancho,fondo,color],losa:[alto,color]|null,vidrio}
function cintas(k,w,t0,t1,e,{pisos=e.pisos,desde=0,pilastras=true}={}){
 const {n}=k,L=t1-t0;if(L<1.6)return
 const N=max(1,round(L/e.paso)),[a,s,c]=e.pil
 for(let i=desde;i<pisos;i++){
  const y=e.y0+i*e.h+e.sill,x0=t0+(e.margen??0),x1=t1-(e.margen??0)
  k.panel(w,'glass',e.vidrio??vidrio,x0,x1,y,y+e.luz,.04)
  if(!n)continue
  if(e.losa&&n===2)k.caja(w,'cement',e.losa[1],t0-.14,t1+.14,y-e.losa[0],y,0,.14,{lados:false})
  else if(e.losa)k.panel(w,'cement',e.losa[1],t0,t1,y-e.losa[0],y,.06)
  if(!pilastras)continue
  for(let j=0;j<=N;j++){
   const t=x0+(x1-x0)*j/N
   if(n===2){
    k.caja(w,'cement',c,max(t0,t-a/2),min(t1,t+a/2),y,y+e.luz,.04,s,{techo:false,fondo:false})
    // Marco de la hoja, a media luz.
    if(j<N&&e.hoja!==false)k.panel(w,'solid',aluminio,t+(x1-x0)/N/2-.03,t+(x1-x0)/N/2+.03,y,y+e.luz,.055)
   }else if(e.calle)k.panel(w,'cement',c,max(t0,t-a/2),min(t1,t+a/2),y,y+e.luz,.07)
  }
 }
}
// Edificio por contorno: muros hasta el suelo, cintas en los lados que las tienen y cubierta con antepecho.
// caras[i]: 'ciega', 'fuera' (la dibuja otro) o una función (w,L).
function edificio(k,p,y,H,e,caras={},{techo=gris,base=0,mTecho='cement'}={}){
 const f=k.frentes(p),piso=k.suelo(p)-y-.5
 for(const [i,q] of f.entries()){
  const w={f:q,y},L=q.l/2,c=caras[i]??caras.todas
  if(c==='fuera')continue
  k.panel(w,e.m,e.c,-L,L,base||piso,H)
  if(typeof c==='function')c(w,L);else if(c!=='ciega')cintas(k,w,-L,L,e)
  if(k.n===2&&q.l>1)k.caja(w,'cement',e.alero??losa,-L-.12,L+.12,H-.22,H,-.25,.12,{lados:false})
 }
 k.plano(p,y+H-(k.n?.35:0),mTecho,techo)
 if(base)k.plano(p,y+base,'cement',e.soffito??'#8d8a83',-1)
}

// Escribe entre t0 y t1 (o centrado en t0 si no hay t1), con las letras separadas de su placa.
function letrero(k,w,texto,t0,t1,y,alto,s,c,{grueso=.12,sep=.14}={}){
 if(!k.n)return
 if(t1!=null)sep=((t1-t0)/alto-anchoLetras(texto,0))/(texto.length-1)
 else t0-=anchoLetras(texto,sep)*alto/2
 for(const p of trazar(texto,alto,{grueso,sep,pasos:k.n===2?16:8}))k.cara(w,'solid',c,p.map(([u,v])=>[t0+u,y+v]),s)
}

// ------------------------------------------------------------------ Universidad Jorge Tadeo Lozano
// Ladrillo con cintas de ventana entre losas claras, el lenguaje de los módulos 1 a 6.
const clasico={m:'ladrilloFoto',c:ladrillo,y0:4.3,h:3.1,pisos:4,sill:1.25,luz:1.75,paso:2.75,pil:[.26,.2,losa],losa:[.2,losa],vidrio}
const mod1=[[2081.3,7632.2],[2093.7,7632.9],[2091.6,7664.6],[2079.2,7663.9]]
const mod2=[[2037.4,7638.2],[2080.7,7640.7],[2079.7,7656],[2029.8,7653.8],[2030.3,7637.6]]
const mod3=[[2010.3,7628.2],[2023.6,7629],[2022.6,7645.4],[2008.9,7644.2]]
const mod4=[[2022,7653.6],[2029.8,7654],[2028.2,7678.1],[2027.7,7683.9],[2019.8,7683.4]]
const mod5=[[2028.2,7678.2],[2054.3,7679.8],[2053.4,7693.1],[2027.2,7691.5]]
const mod6=[[2013.7,7683.1],[2027.7,7684],[2027,7694.8],[2013,7693.9]]
const union=[[2018.5,7694.4],[2027,7694.9],[2025,7711.9],[2018.6,7711.4]]
const mod7=[[1983.9,7708.8],[2025.9,7712],[2024.5,7729.3],[1982.9,7726.1]]
const mod7bajo=[[1984.6,7709.4],[2025.3,7712.4],[2024.3,7726],[1983.8,7722.8]]
const mod7a=[[1935.9,7703.2],[1945.2,7703.9],[1945,7706.7],[1978.3,7711],[1976.5,7724],[1935.4,7718.6]]
const alaCarrera5=[[1935.7,7690.2],[1945.6,7690.9],[1945.2,7703.9],[1935.9,7703.2]]
const mod8=[[2027.2,7691.5],[2046.7,7692.8],[2046.2,7699.8],[2026.7,7698.5]]
const mod9=[[1964.9,7622.8],[1974.4,7624],[1972.4,7650.3],[1963.4,7649.6]]
const mod10=[[1983.4,7625],[1996.9,7626],[1992.2,7677.3],[1972.6,7675.6],[1974.2,7653.6],[1983.9,7654.5]]
const mod11=[[1997,7626.4],[2010.2,7627.6],[2008.5,7645.6],[2019.2,7647.1],[2016.2,7679.4],[1992.4,7677.3]]
const mod13=[[2075,7691.9],[2092.3,7692.5],[2091.4,7707.7],[2073.9,7706.6]]
const biblioAlta=[[2108.2,7689],[2157.2,7692.3],[2152.7,7746],[2105.7,7741.3],[2105.7,7722.4]]
const biblioBaja=[[2110.8,7697.5],[2153.5,7700.2],[2151,7741.4],[2109.3,7737.8]]
const porteria=caja4(2073,2082.4,7673,7684.9)
// Los tres marcos de ladrillo de la entrada: [x del fondo, x del frente, z norte, z sur, alto, grueso].
const marcos=[[2087.6,2089,7673.3,7684.9,8.7,1.05],[2086.5,2087.6,7674.3,7683.9,7.9,.95],[2085.4,2086.5,7675.2,7683,7.1,.8]]
export const portal=frente([2089,7684.9],[2089,7673.3])
export const frenteCalle23=frente([2030.3,7637.6],[2080.7,7640.7]).n[1]>0?frente([2080.7,7640.7],[2037.4,7638.2]):frente([2030.3,7637.6],[2080.7,7640.7])

const pies=marcos.flatMap(([x0,x1,z0,z1,,g])=>[caja4(x0,x1,z0,z0+g),caja4(x0,x1,z1-g,z1)])
// Universidad Central: dos torres de doce pisos sobre la Calle 21 y la Carrera 5, unidas por el campus de vidrio,
// la sede blanca de la Calle 21 y las casas de la manzana, que el catastro trae como un solo bloque.
const torreSur=[[1942.9,7813.6],[1983.4,7817],[1984,7839.8],[1944.4,7836.2]]
const torreNorte=[[1938.2,7764.2],[1974.5,7766.2],[1977,7792],[1940,7790.2]]
const campusVidrio=[[1952.3,7790.8],[1977,7792],[1981.4,7816.8],[1956.4,7814.7]]
const basaCentral=[[1983.4,7817],[1994.6,7818.6],[1995.6,7840.6],[1984,7839.8]]
const sedeBlanca=[[1997,7811],[2012,7807],[2033.4,7808],[2033,7846.8],[2013,7844.6],[1996.8,7841]]
const sedeCalle21=[[2033.4,7808],[2041.5,7808],[2043.6,7836],[2062,7837.6],[2062.8,7849.2],[2033,7846.8]]
const naveBlanca=[[2012,7796.6],[2057,7799.6],[2056.6,7808],[2012,7806.8]]
const alaBlanca=[[2057,7808],[2063.6,7807.6],[2064.6,7836],[2057.8,7836]]
// [contorno, alto, muro]: casas y edificios bajos de la Calle 22 y la Carrera 4.
const casasCentral=[
 [[[2002.5,7746.8],[2009.4,7747.8],[2008.6,7760.5],[2001.4,7759.4]],7,'#c9b083'],[[[2010.6,7747.6],[2018.3,7748.2],[2016.8,7763.6],[2009.4,7762.9]],7.4,'#d8d0bd'],
 [[[2020.2,7748.8],[2033,7749.6],[2032.4,7763.8],[2019.4,7763]],9.8,'#c7b79a'],[[[2035.6,7751.2],[2046.6,7752],[2045.4,7765.4],[2034.7,7764.6]],10,'#b8735a'],
 [[[2048,7752.4],[2060.4,7753.8],[2058.6,7766.5],[2046.2,7764.8]],9.6,'#e0dac9'],[[[2033.8,7765.5],[2043.8,7766.3],[2042.4,7792],[2034.6,7794.6]],8.4,'#e8e5dc'],
 [[[2046.9,7767.1],[2058,7768],[2057.2,7777.1],[2046.1,7776.2]],6.4,'#d6c8ab'],[[[2054.7,7778.1],[2083.3,7779.6],[2082.8,7788.7],[2054.1,7787.2]],6.6,'#d2c7b2'],
 [[[2073,7770],[2097,7771.4],[2097.2,7788.6],[2083.6,7788.4],[2083.4,7779.4],[2072.6,7778.6]],7.2,'#c08a5e'],[[[2087,7756.6],[2095.4,7757.6],[2096.4,7770.6],[2087.2,7770]],7,'#dcd3bf'],
 [[[2067.4,7789.4],[2097.4,7790.6],[2099.4,7799.4],[2067.3,7798.4]],7,'#b9c0b4'],[[[2084.6,7800.6],[2099,7800.2],[2100.6,7816.6],[2085,7817]],7.4,'#cda56b'],
 [[[2068.9,7813.4],[2082.8,7813.2],[2083.4,7829.8],[2068.4,7830]],6.6,'#e2dccd']]
// Distrital, Macarena A: bandas de 11 m que bajan por la ladera, en el sentido de sus terrazas.
const macarena=[[2119.2,6761.6],[2125.8,6773.2],[2129.6,6771],[2132.6,6776.2],[2136.5,6774],[2139.6,6779.2],[2143.2,6777.1],[2149.2,6787.5],[2153.1,6785.4],[2159,6795.8],[2163,6793.8],[2169.1,6804.4],[2176.4,6798],[2190.6,6792.4],[2196.3,6802.6],[2198.2,6801.4],[2204.6,6812.4],[2208.3,6810.2],[2214.2,6820.6],[2218.1,6818.6],[2224,6828.8],[2228,6827],[2236.8,6843.2],[2227.4,6848.4],[2230.4,6854.2],[2222.2,6858.8],[2219,6853.1],[2205,6857.6],[2200.4,6849.3],[2204.9,6846.8],[2202.2,6842],[2193.6,6846.4],[2190.8,6841.1],[2195.2,6838.2],[2189.4,6828],[2183.9,6833.4],[2177.8,6827.8],[2171.6,6831.3],[2175.2,6838],[2174.8,6843.4],[2161.5,6850.8],[2163.8,6854.7],[2159,6859.1],[2153.4,6856],[2148.4,6847.5],[2148.8,6842.5],[2154.6,6837.3],[2163,6827.6],[2157,6817.8],[2149.7,6817.8],[2141.4,6822.4],[2135.7,6816.2],[2140,6813.6],[2137.3,6808.5],[2128.4,6813.3],[2125.6,6808],[2130.4,6805.6],[2127.4,6800.2],[2119.2,6804.8],[2116.4,6799.6],[2120.7,6797],[2117.8,6791.7],[2109,6796.6],[2101.7,6783.4],[2106.9,6774.6],[2113,6765.1]]
// Técnico Central La Salle.
const principal=[[702.8,8460.4],[714.4,8411],[727.7,8413.9],[716,8463]]
const enlace=[[708.9,8409.6],[711.8,8396.9],[733.4,8401.6],[730,8412.8]]
const alaNorte=[[715.5,8397.4],[720.1,8378],[737,8381.6],[733.4,8401.6]]
const alaBolivar=[[729.6,8376.6],[735,8347.6],[744.6,8349.2],[739.2,8378.6]]
const cuerpo17=[[685.6,8457.8],[689.9,8433.2],[704.6,8436.4],[699.6,8459.8]]
const alaPatio=[[730.7,8411.4],[734.3,8396.9],[774,8406.6],[770.3,8421.1]]
const claustro=[[[770.5,8474.1],[757.1,8471],[768.7,8422],[782,8425]],[[813,8454.4],[809.4,8467.8],[774,8459],[777.3,8445.1]],[[781.6,8424.1],[785.3,8409.5],[820.2,8418.2],[816.5,8432.8]]]
const talleres=[[774.5,8396.4],[785.6,8354.9],[821.4,8361],[810.6,8405.6]]
const calle16bis=[[807.7,8474.2],[822.8,8417.9],[831.2,8420.1],[816.4,8475.4]]
// Uniempresarial y San Mateo.
const torreUni=[[1528.6,8303.4],[1554.3,8306],[1552.5,8331.6],[1527.7,8328.8]]
const cuerpoUni=[[1502.8,8283.4],[1555.4,8290.9],[1554.4,8305.8],[1529,8302.9],[1525.7,8311.4],[1521.2,8314.3],[1516.5,8315],[1511.6,8313.4],[1508.5,8310.6],[1508,8325.8],[1501.6,8324.8]]
const sanMateo=[[1054.4,7152.8],[1074.4,7164.3],[1072.3,7171],[1082.3,7177],[1082.6,7180.8],[1053.4,7225.2],[1035.3,7215.9]]

const muros={
 1767966661:[sedeBlanca,sedeCalle21,naveBlanca,alaBlanca,...casasCentral.map(c=>c[0])],
 908767010:[torreSur,torreNorte,campusVidrio],
 1201056944:[],
 945234747:[basaCentral],
 723342013:[macarena],
 2219562556:[principal,enlace,alaNorte,alaBolivar,cuerpo17,alaPatio,...claustro,talleres,calle16bis],
 2220381716:[torreUni],
 2220381717:[cuerpoUni],
 2219849272:[sanMateo],
 1596026168:[mod1],
 1279951714:[],
 71010995:[mod9],
 1781341008:[...pies,caja4(2073,2082.4,7673,7673.6),caja4(2073,2082.4,7684.3,7684.9),...[2073,2081.9].flatMap(x=>[caja4(x,x+.5,7673.6,7677.4),caja4(x,x+.5,7680.5,7684.3)])],
 1305351724:[mod2,mod3,mod4,mod5,mod6,union,mod7bajo,mod7a,alaCarrera5,mod8,mod10,mod11],
 1034762702:[mod13],
 932167034:[],
 928133718:[biblioBaja]
}
export const huellasNacional=id=>muros[id]
const plantas=Object.values(muros).flat()
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
// Árboles del mapa que caían dentro de los edificios o tapando la entrada.
// Hilera de árboles de la plazoleta de San Mateo, vista en la foto y en la aérea.
export const sembrados=[[1079.7,7208.8],[1097.7,7197.6],[1098,7181.6],[1089.5,7220.2],[1076.5,7223],[1091.2,7231.2],[1071.5,7233.5],[1088,7207],[1102.1,7174.2]]
export function arboladoOnce(id,d){
 if(id==='4_29')for(const [i,[x,z]] of sembrados.entries())if(!d[3].some(a=>Math.hypot(a[0]-x,a[1]-z)<4))d[3].push([x,z,6+i%3,i%3])
 if(predios[id])d[3]=d[3].filter(([x,z])=>!plantas.some(r=>dentro([x,z],r))&&!(x>2083&&x<2098&&z>7671&&z<7688))
}

function modulo1(k){
 const y=k.cima(mod1)+.15,H=21.6
 const e={...clasico,calle:true}
 const fachada=(w,L)=>{
  // Primer piso: pilares de ladrillo y ventanales en cuadrícula sobre zócalo.
  const N=max(2,round(2*L/4.1)),a=2*L/N
  for(let j=0;j<N;j++){
   const t0=-L+j*a+.4,t1=-L+(j+1)*a-.4
   k.panel(w,'glass',oscuro,t0,t1,1.35,4.2,.03)
   if(k.n===2){for(let i=1;i<4;i++)k.panel(w,'solid','#8d8c84',t0+(t1-t0)*i/4-.03,t0+(t1-t0)*i/4+.03,1.35,4.2,.05);for(const q of [2.05,2.75,3.45])k.panel(w,'solid','#8d8c84',t0,t1,q,q+.05,.05);k.panel(w,'solid',oscuro,t0+.5,t0+1.3,.45,.6,.02)}
  }
  k.caja(w,'cement',losa,-L-.2,L+.2,4.35,4.62,0,k.n===2?.55:.2)
  cintas(k,w,-L,L,e)
  // Franja clara bajo el último piso y su cinta corrida.
  k.panel(w,'cement',losa,-L,L,16.75,H,.03)
  cintas(k,w,-L,L,{...e,y0:17.1,pisos:1,sill:1.0,luz:2.0,losa:null})
 }
 edificio(k,mod1,y,H,e,{todas:fachada},{techo:verde})
}
function modulo2(k){
 const y=k.cima(mod2)+.1,H=21.4,e={...clasico,calle:true}
 const alto=(w,L)=>{
  cintas(k,w,-L,L,e)
  k.panel(w,'cement','#c9c6bc',-L,L,16.7,H,.03)
  cintas(k,w,-L,L,{...e,y0:17.4,pisos:1,sill:1.0,luz:1.9,losa:null})
 }
 // Sobre la Calle 23 va en columnas: el primer piso queda al fondo, en sombra.
 const calle=(w,L)=>{
  alto(w,L)
  k.panel(w,'glass',oscuro,-L,L,.1,3.6,.04)
  for(let j=0,N=8;j<=N;j++)k.caja(w,'cement',losa,-L+(2*L-.5)*j/N,-L+(2*L-.5)*j/N+.5,-.6,4.2,0,.3)
  k.caja(w,'cement',losa,-L,L,3.9,4.3,0,.5,{lados:false})
  // UNIVERSIDAD DE BOGOTA JORGE TADEO LOZANO, de punta a punta de la franja.
  letrero(k,w,'UNIVERSIDAD DE BOGOTA JORGE TADEO LOZANO',-L+1.2,L-1.2,17.0,.82,.09,'#55534e',{grueso:.11})
 }
 edificio(k,mod2,y,H,e,{0:calle,todas:alto},{techo:verde})
}
function modulo3(k){
 const y=k.suelo(mod3)+.2,e={...clasico,y0:6.6,pisos:4,h:3,sill:1.2,luz:1.35,paso:1.9,pil:[.3,.24,'#d2cabb'],margen:.9}
 const base=(w,L)=>{
  k.panel(w,'cement','#cfc7b8',-L,L,-1,6.75,.04)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){const a=2*L/3,t=-L+j*a;k.panel(w,'glass',vidrio,t+.55,t+a-.55,i?4.35:1.1,i?6.0:2.8,.07);if(k.n===2)k.caja(w,'cement',losa,t+.45,t+a-.45,i?4.2:.95,i?4.35:1.1,.04,.16)}
  cintas(k,w,-L,L,e)
  k.caja(w,'cement',losa,-L,L,6.6,6.8,0,.3,{lados:false})
 }
 edificio(k,mod3,y,19.4,e,{0:base,1:'ciega',3:'ciega',2:base},{techo:'#b9b6ae'})
 const p=mod3.map(([x,z])=>[x+(2016-x)*.25,z+(7637-z)*.25]);edificio(k,p,y+19.2,2.7,{...e,m:'cement',c:'#a9a69d',y0:0,pisos:1,sill:.8,luz:1.4,margen:.2},{},{techo:gris})
}
function modulo5(k){
 const y=k.cima(mod5)-.6,H=28.4
 const e={...clasico,y0:.4,h:3.1,pisos:8,sill:1.35,luz:1.55,paso:2.9,pil:[.24,.16,'#c9c9c4'],vidrio:'#62808d'}
 const remate=(w,L)=>{cintas(k,w,-L,L,e);k.panel(w,'cement','#a9aaa6',-L,L,25.6,H,.03);cintas(k,w,-L,L,{...e,y0:25.3,pisos:1,sill:.9,luz:1.2,losa:null})}
 // Costado oriental: escalera de vidrio en cuadrícula y muro ciego de prefabricado rosado.
 const torre=(w,L)=>{k.panel(w,'cement',rosado,-L,L,-1.5,H,.05)}
 edificio(k,mod5,y,H,e,{0:remate,1:torre,2:remate,3:'ciega'},{techo:'#a5a7a5'})
 const t=[[2049.9,7687.6],[2055.6,7687.9],[2055.2,7694.8],[2049.5,7694.4]],f=k.frentes(t),Ht=31.6
 for(const q of f){
  const w={f:q,y},L=q.l/2
  k.panel(w,'cement',rosado,-L,L,-1.5,Ht)
  if(q.n[0]<-.8||q.n[1]<-.8)continue
  k.panel(w,'glass','#54666b',-L+.5,L-.5,1.2,Ht-2.6,.04)
  if(!k.n)continue
  for(const u of [-L+.5,0,L-.5])k.panel(w,'cement','#c9c8c2',u-.14,u+.14,1.2,Ht-2.6,.08)
  for(let i=0;i<=9;i++)k.panel(w,'cement','#c9c8c2',-L+.4,L-.4,1.2+i*3.08,1.45+i*3.08,.09)
  // Barandas amarillas de la escalera, visibles tras el vidrio.
  if(k.n===2)for(let i=0;i<9;i++)k.panel(w,'solid','#c8a33a',-L+.6,L-.6,2.3+i*3.08,2.38+i*3.08,.06)
  if(k.n===2)for(let i=1;i<20;i++)k.panel(w,'solid','#b88b70',-L,L,i*1.5,i*1.5+.03,.02)
 }
 k.plano(t,y+Ht,'cement',rosado)
 // Antena de la cubierta.
 if(k.n){const w={f:f[0],y};k.vara(w,'#c7c9c6',[0,Ht,-3],[0,Ht+17,-3],.12,'solid',4)}
}
function modulo7(k){
 const y=k.cima([[2025,7729],[2024,7726]])+.15,y1=5.2,H=25.4,granito='#6f3a33',panelGris='#aaa3a0'
 const bajo=k.frentes(mod7bajo),piso=k.suelo(mod7bajo)-y-.5
 for(const q of bajo){
  const w={f:q,y},L=q.l/2
  k.panel(w,'cement',granito,-L,L,piso,y1)
  if(q.n[1]<.8)continue
  // Frente de granito vinotinto sobre la Calle 22, con sus ventanas altas y las rejillas verdes.
  for(const [a,e] of [[-14,-9.6],[-6.4,-.2],[4,13]]){k.panel(w,'glass',oscuro,a,e,3.4,4.8,.03);if(k.n===2)for(let t=a;t<=e+.01;t+=(e-a)/5)k.panel(w,'solid',aluminio,t-.03,t+.03,3.4,4.8,.05)}
  for(const [a,e,s,r] of [[-19.4,-17.4,-1,1.4],[-14.8,-12.6,-.6,.7],[-10.6,-8.6,-.6,.8]])k.panel(w,'solid','#33483b',a,e,s,r,.03)
 }
 k.plano(mod7,y+y1,'cement','#6f716e',-1)
 for(const q of k.frentes(mod7)){
  const w={f:q,y},L=q.l/2,calle=abs(q.n[1])>.8
  k.panel(w,'cement',panelGris,-L,L,y1,H)
  if(k.n===2)k.caja(w,'cement','#8f8b88',-L,L,H-.2,H,-.25,.1,{lados:false})
  if(!calle){
   // Costados de panel con una rendija por piso.
   if(k.n)for(let i=0;i<6;i++)k.panel(w,'glass',vidrio,2,4.4,y1+1.5+i*3.3,y1+2+i*3.3,.03)
   continue
  }
  const N=k.n===2?30:0,a=-L+3.2,e=L-1.2
  for(let i=0;i<6;i++){
   const v=y1+1.35+i*3.3
   k.panel(w,'glass',vidrio,a,e,v,v+1.7,.03)
   if(k.n)k.panel(w,'solid','#d9dbd9',a,e,v+1.42,v+1.7,.06)
   // Aletas verticales de la fachada, una por ventana.
   for(let j=0;j<=N&&N;j++){const t=a+(e-a)*j/N;k.lado(w,'cement','#c5c6c6',t-.03,v-.15,v+1.85,0,.72,-1);k.lado(w,'cement','#c5c6c6',t+.03,v-.15,v+1.85,0,.72,1);k.panel(w,'cement','#d6d7d6',t-.03,t+.03,v-.15,v+1.85,.72)}
   if(k.n===1)for(let j=0;j<=15;j++){const t=a+(e-a)*j/15;k.panel(w,'cement','#c5c6c6',t-.12,t+.12,v,v+1.7,.09)}
  }
  if(q.n[1]>0&&k.n)for(let j=0;j<6;j++){const t=-L+.8+(2*L-1.6)*j/5,p=en(q,t,-.6);k.vara(w,'#4c6455',[t,k.altura(...p)-y+.05,-.6],[t,y1,-.6],.2)}
 }
 k.plano(mod7,y+H-.3,'cement','#8b8d8b')
}
function resto(k){
 // Módulo 4 y 6, de ladrillo; la unión de corredores abiertos; el 7A, de ladrillo claro sobre la Calle 22.
 edificio(k,mod4,k.cima(mod4)+.1,20.6,{...clasico,y0:1.6,pisos:6,paso:3.2},{},{techo:verde})
 edificio(k,mod6,k.cima(mod6)+.1,22.6,{...clasico,y0:.5,pisos:7,paso:3.4},{},{techo:verde})
 edificio(k,union,k.cima(union)+.1,18.9,{...clasico,m:'cement',c:'#8f8478',y0:.2,pisos:6,sill:1.1,luz:1.9,paso:8,pil:[.3,.12,'#8f8478'],losa:null,vidrio:oscuro,hoja:false},{},{techo:verde})
 const claro={...clasico,c:ladrilloClaro,y0:3.7,h:3.2,pisos:6,sill:1.2,luz:1.5,paso:3.1,vidrio:'#5a6a6c'}
 edificio(k,mod7a,k.cima(mod7a)+.1,24.2,claro,{0:'ciega',2:'ciega',3:'ciega',5:'ciega',4:(w,L)=>{
  cintas(k,w,-L,L,claro)
  k.panel(w,'glass',oscuro,-L+1,L-1,.6,3.1,.03)
  for(let j=0;j<=7;j++)k.caja(w,'cement',losa,-L+(2*L-.6)*j/7,-L+(2*L-.6)*j/7+.6,-1,3.5,0,.25)
  k.caja(w,'cement',losa,-L,L,3.5,3.9,0,.35,{lados:false})
 }},{techo:'#8f9290'})
 edificio(k,alaCarrera5,k.cima(alaCarrera5)+.1,17.8,{...claro,pisos:4},{0:'ciega',2:'ciega'},{techo:'#8f9290'})
 // Patios del costado de la Carrera 5: bajos, con cubierta de lámina.
 const bajo=(p,H,c,techo,pisos=1)=>edificio(k,p,k.cima(p)+.1,H,{...clasico,m:c===ladrillo?'ladrilloFoto':'cement',c,y0:0,h:3.1,pisos,sill:1,luz:1.4,paso:3.6,losa:null},{},{techo})
 bajo(mod8,4.2,ladrillo,verde);bajo(mod9,7,'#e2dccb','#a8aaa8',2);bajo(mod10,4.6,'#d8d2c2','#7d8284');bajo(mod11,6.8,'#d8d2c2','#8d9294',2)
}
function modulo13(k){
 const y=k.cima(mod13)+.1,H=19.6,e={...clasico,y0:3.5,h:3.05,pisos:5,sill:1.25,luz:1.35,paso:1.5,losa:[.16,losa],hoja:false}
 edificio(k,mod13,y,H,e,{
  // Hacia la entrada, muro de ladrillo con ventanas sueltas en columna.
  0:(w,L)=>{for(let i=0;i<4;i++)for(const t of k.n?[-L+5,L-6]:[-L+5]){k.panel(w,'glass',vidrio,t-.6,t+.6,5+i*3.05,6.2+i*3.05,.03);if(k.n===2)k.caja(w,'cement',losa,t-.72,t+.72,4.86+i*3.05,5+i*3.05,0,.14)}},
  // Sobre la Carrera 4 la planta baja se abre en sombra.
  1:(w,L)=>{cintas(k,w,-L,L,e);k.panel(w,'solid',oscuro,-L+1,L-4,-.2,2.9,.03)}
 },{techo:verde})
 const p=[[2077,7697],[2086,7697.4],[2085.6,7703],[2076.7,7702.4]];edificio(k,p,y+H-.4,3.3,{...clasico,y0:0,pisos:0},{todas:'ciega'},{techo:verde})
}
function entrada(k){
 const y=k.altura(2088,7679)+.62,w={f:portal,y},{n}=k
 for(const [i,[x0,x1,z0,z1,H,g]] of marcos.entries()){
  const f=frente([x1,z1],[x1,z0]),v={f,y},L=f.l/2,s=x0-x1
  for(const a of [-1,1])k.caja(v,'ladrilloFoto',ladrillo,a<0?-L:L-g,a<0?-L+g:L,-.9,H-g*.95,s,0,{techo:false,fondo:false})
  k.caja(v,'ladrilloFoto',ladrillo,-L,L,H-g*.95,H,s,0,{fondo:true})
  // Espalda del marco, que se ve desde adentro.
  if(i===2)for(const [a,e,q,r] of [[-L,-L+g,-.9,H],[L-g,L,-.9,H],[-L+g,L-g,H-g*.95,H]])k.poli('ladrilloFoto',ladrillo,[k.P(v,a,q,s),k.P(v,e,q,s),k.P(v,e,r,s),k.P(v,a,r,s)],-1,0,0)
  if(n===2)for(const t of [-3,0,3])k.tapa(v,'difusorVirrey','#efe4cc',t-.14,t+.14,H-g*.95-.01,s+.4,s+.68,-1)
 }
 // Portería: cubo de ladrillo con frente de vidrio y la dirección en letras oscuras.
 const f=k.frentes(porteria)
 for(const q of f){
  const v={f:q,y},L=q.l/2,eje=abs(q.n[0])>.8
  k.panel(v,'ladrilloFoto',ladrillo,-L,L,3.7,4.75);if(n===2)k.caja(v,'cement',losa,-L,L,3.55,3.72,-.2,.05,{lados:false})
  for(const a of [-1,1])k.caja(v,'ladrilloFoto',ladrillo,a<0?-L:L-.7,a<0?-L+.7:L,-.9,3.6,-.6,0,{fondo:false,techo:false})
  // Las caras del frente y del patio dejan libre el paso de los torniquetes.
  if(eje){for(const a of [-1,1])k.panel(v,'glass',vidrio,a<0?-L+.7:1.5,a<0?-1.5:L-.7,.05,3.55,-.25);k.panel(v,'glass',vidrio,-1.5,1.5,2.5,3.55,-.25)}
  else k.panel(v,'glass',vidrio,-L+.7,L-.7,.05,3.55,-.25)
  if(n)for(let t=-L+.7;t<=L-.69;t+=(2*L-1.4)/(eje?9:6))k.panel(v,'solid','#5d5348',t-.03,t+.03,eje&&abs(t)<1.45?2.5:.05,3.55,-.22)
  if(n)k.panel(v,'solid','#5d5348',-L+.7,L-.7,2.44,2.52,-.21)
 }
 k.plano(porteria,y+4.7,'cement',teja)
 const v={f:f.find(q=>q.n[0]>.8),y};letrero(k,v,'CARRERA 4 Nº 22-61',0,null,4.02,.42,.05,'#3a2f2b',{grueso:.13,sep:.16})
 // Tres gradas curvas al frente.
 for(let i=0;i<3;i++){
  const N=n===2?14:6,R=5.4+(2-i)*.55,a=y-.02-i*.16,h=.17,pt=(j,r=R)=>{const q=-PI/2+PI*j/N;return [2087.2+cos(q)*r*.62,7679.1+sin(q)*r]}
  for(let j=0;j<N;j++){
   const p=pt(j),q=pt(j+1),o=[2087.2,7679.1]
   k.poli('pavers','#c08a70',[[o[0],a,o[1]],[p[0],a,p[1]],[q[0],a,q[1]]],0,1,0)
   k.poli('ladrilloFoto','#a9644f',[[p[0],a-(i===2?.7:h),p[1]],[q[0],a-(i===2?.7:h),q[1]],[q[0],a,q[1]],[p[0],a,p[1]]],cos(-PI/2+PI*(j+.5)/N),0,sin(-PI/2+PI*(j+.5)/N))
  }
 }
 // Bancas curvas de ladrillo a los dos lados.
 if(n)for(const l of [-1,1]){
  const N=n===2?8:4,c=[2092.2,7679.1],pt=(j,r)=>{const q=(l*(50+34*j/N))*PI/180;return [c[0]-cos(q)*r+2,c[1]+sin(q)*r]}
  for(let j=0;j<N;j++){const p=pt(j,8.6),q=pt(j+1,8.6),u=pt(j,9.5),o=pt(j+1,9.5),yy=x=>k.altura(...x)+.65
   k.poli('cement',losa,[[p[0],yy(p),p[1]],[q[0],yy(q),q[1]],[o[0],yy(o),o[1]],[u[0],yy(u),u[1]]],0,1,0)
   k.poli('ladrilloFoto',ladrillo,[[p[0],yy(p)-.75,p[1]],[q[0],yy(q)-.75,q[1]],[q[0],yy(q),q[1]],[p[0],yy(p),p[1]]],c[0]-p[0],0,c[1]-p[1])}
 }
}
function biblioteca(k){
 const {n}=k,y=k.altura(2110,7697)+.1,S=11,H=29.4,c=concreto
 // Cuerpo bajo, retirado.
 for(const [i,q] of k.frentes(biblioBaja).entries()){
  const w={f:q,y},L=q.l/2
  k.panel(w,'concretoFoto',c,-L,L,-1.5,S+.1)
  if(n===2)for(const v of [3.6,7.2])k.panel(w,'solid','#a8a399',-L,L,v,v+.05,.012)
  if(i===0){
   // Entrada desde la plazoleta: vidriera de dos alturas y, en la esquina, la pantalla.
   k.panel(w,'glass','#39464a',-15,5.5,1.3,S-.2,.04)
   if(n){for(let j=0;j<=4;j++)k.caja(w,'cement',c,-15.2+j*5.12,-14.8+j*5.12,1.2,S,0,.3,{techo:false,fondo:false});for(const v of [4.2,7])k.panel(w,'solid','#7c8482',-15,5.5,v,v+.12,.08)}
   k.caja(w,'solid','#1a1c1d',10.5,18,3.4,7.1,0,.3)
   for(let j=0;j<4;j++)k.caja(w,'pavers','#b87864',-16,6.5,-1.5,1.25-j*.17,0,1.2+j*.42,{fondo:false})
  }
  if(i===3){
   // Carrera 4: ventanas altas corridas, garaje y rejillas.
   k.panel(w,'glass',oscuro,-L+3,L-4,8,10,.03)
   k.panel(w,'glass',oscuro,-L+9,-L+15,3.8,7,.03);k.panel(w,'solid','#4a4742',L-13,L-6,-.8,2.6,.03)
   if(n)for(const t of [-14,-8,L-4.6])for(let v=1;v<2;v+=.25)k.panel(w,'solid','#7f7c75',t,t+4,v,v+.12,.03)
  }
  if(i===2){
   // Calle 22: cilindro de concreto del auditorio, rejilla y balcón con matas.
   const a=-L+2,e=-L+19,N=n===2?8:3,R=2.1
   k.caja(w,'concretoFoto',c,a,e,5.1,8.4,0,R,{fondo:false})
   for(let j=0;j<N;j++){const u=j*PI/2/N,v=(j+1)*PI/2/N,A=[R*cos(u),5.1-R*sin(u)],B=[R*cos(v),5.1-R*sin(v)];k.poli('concretoFoto',c,[k.P(w,a,A[1],A[0]),k.P(w,e,A[1],A[0]),k.P(w,e,B[1],B[0]),k.P(w,a,B[1],B[0])],w.f.n[0]*cos((u+v)/2),-sin((u+v)/2),w.f.n[1]*cos((u+v)/2))
    for(const [t,l] of [[a,-1],[e,1]])k.poli('concretoFoto',c,[k.P(w,t,5.1,0),k.P(w,t,A[1],A[0]),k.P(w,t,B[1],B[0])],w.f.d[0]*l,0,w.f.d[1]*l)}
   k.panel(w,'glass',vidrio,2.5,8,4.1,8.6,.03);k.panel(w,'glass',vidrio,9,L-2,5.1,9,.03)
   k.caja(w,'concretoFoto',c,2.2,L-1.6,3.5,4.1,0,.8);if(n)k.caja(w,'solid','#5b7146',2.5,L-2,4.1,4.75,.2,.7)
   if(n)for(let j=0;j<4;j++)k.panel(w,'solid','#6f6c66',-L+4,-L+16,1+j*.22,1.12+j*.22,.03)
  }
 }
 k.plano(biblioAlta,y+S,'cement','#6b5b51',-1)
 // Caja alta de concreto visto, con la pérgola y el hueco de la entrada en la cara de la plazoleta.
 const f=k.frentes(biblioAlta)
 for(const [i,q] of f.entries()){
  const w={f:q,y},L=q.l/2
  const juntas=(a,e)=>{if(n===2)for(let v=S+3.05;v<H-1;v+=3.05)k.panel(w,'solid','#a29d93',a,e,v,v+.06,.012)}
  if(i===0){
   const a=-L+6,e=-L+22,F=-5.5
   for(const [p,r] of [[-L,a],[e,L]]){k.panel(w,'concretoFoto',c,p,r,S,H);juntas(p,r)}
   k.panel(w,'concretoFoto',c,a,e,H-3,H);k.tapa(w,'concretoFoto',c,a,e,H-3,F,0,-1)
   k.lado(w,'concretoFoto',c,a,S,H-3,F,0,1);k.lado(w,'concretoFoto',c,e,S,H-3,F,0,-1)
   k.panel(w,'glass','#43545a',a,e,S,H-3,F)
   if(n){for(let j=0;j<=4;j++)k.caja(w,'cement',c,a+(e-a)*j/4-.16,a+(e-a)*j/4+.16,S,H-3,F,F+.35,{techo:false,fondo:false});for(const v of [15,19,23])k.panel(w,'cement','#aeb2ae',a,e,v,v+.18,F+.05)
    for(let j=1;j<7;j++)k.caja(w,'concretoFoto',c,a,a+1.4,S+j*2.1,S+j*2.1+.45,-.7,0)}
   continue
  }
  k.panel(w,'concretoFoto',c,-L,L,S,H);juntas(-L,L)
  // Hacia el oriente, quiebrasoles inclinados en franjas.
  if(i===1){for(let j=0;j<4;j++)k.panel(w,'glass',vidrio,-L+4,L-6,S+1.6+j*4.2,S+3.9+j*4.2,.03);if(n===2)for(let j=0;j<4;j++)for(let t=-L+4;t<L-6;t+=2.4)k.caja(w,'cement',c,t-.1,t+.1,S+1.5+j*4.2,S+4+j*4.2,.03,.5,{techo:false,fondo:false})}
 }
 // Terraza de la cubierta: ladrillo, cuatro casetas y el patio central.
 k.plano(biblioAlta,y+H-1.1,'cement',teja)
 if(n){for(const q of f){const w={f:q,y},L=q.l/2;k.poli('concretoFoto',c,[k.P(w,-L,H-1.1,-.4),k.P(w,L,H-1.1,-.4),k.P(w,L,H,-.4),k.P(w,-L,H,-.4)],-q.n[0],0,-q.n[1]);k.tapa(w,'concretoFoto',c,-L,L,H,-.4,0)}
  for(const [x,z,a,o] of [[2121,7712,6,6],[2139,7712,7,6],[2122,7730,6,5],[2141,7728,7,7]]){const p=caja4(x-a/2,x+a/2,z-o/2,z+o/2);edificio(k,p,y+H-1.1,2.6,{...clasico,m:'cement',c:'#b7a290',pisos:0},{todas:'ciega'},{techo:'#c9c4ba'})}}
}
// Plazoleta de la Carrera 4: gres rojo, franjas oscuras y las gradas que suben hacia el oriente.
function plazoleta(k){
 const {b,n,altura}=k,y=.205,paso=n===2?4:8,rojo='#b07a6b',tinta='#a5a5a3'
 const losa=(x0,x1,z0,z1,c,h=y)=>b.face('pavers',[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0]],c,[x0%50*.5,z1%50*.5,x1%50*.5,z1%50*.5,x1%50*.5,z0%50*.5,x0%50*.5,z0%50*.5])
 for(let x=2107;x<2125;x+=paso)for(let z=7658.5;z<7688;z+=paso)losa(x,min(2125,x+paso),z,min(7688,z+paso),tinta)
 for(let x=2132.4;x<2162;x+=paso)for(let z=7660;z<7688;z+=paso)losa(x,min(2162,x+paso),z,min(7688,z+paso),rojo)
 if(!n)return
 for(let i=0;i<5;i++)losa(2107+i*3.7,2107.8+i*3.7,7658.5,7688,rojo,y+.008)
 for(let j=0;j<6;j++)for(let i=0;i<4;i++)losa(2107.8+i*3.7,2110.7+i*3.7,7661+j*4.9,7661.9+j*4.9,rojo,y+.008)
 // Gradas: contrahuellas de ladrillo sobre la pendiente.
 for(let i=0;i<7;i++){const x=2126.2+i*.8,h=.2+.05*(i%2);b.box('pavers','#b06a58',x+.36,h/2+.1,7671.5,.72,h,29)}
}
// Bolardos negros de la Carrera 4, a los dos lados.
const ejeCarrera4=z=>z<7680?2101.8-(z-7623)/57*2.3:2099.5-(z-7680)/67*.4
export const bolardosTadeo=[]
for(let z=7634;z<7742;z+=3.2)for(const l of [-4.1,4.3])bolardosTadeo.push([ejeCarrera4(z)+l,z])


// ------------------------------------------------------------------ Universidad Central
// Aletas de concreto con ritmo de ventana ancha y dos angostas, piso a piso.
function aletas(k,w,t0,t1,y0,pisos,h,c,{fondo=.42,paso=4.4,losaC=c}={}){
 const {n}=k,H=pisos*h;k.panel(w,'glass','#56666c',t0,t1,y0,y0+H,.03)
 for(let i=0;i<=pisos;i++)n?k.caja(w,'concretoFoto',losaC,t0,t1,y0+i*h-.28,y0+i*h+.28,0,n===2?fondo:.12,{lados:false,techo:n===2,fondo:n===2}):i%2||k.panel(w,'concretoFoto',losaC,t0,t1,y0+i*h-.4,y0+i*h+.4,.08)
 if(!n)return
 const N=max(1,round((t1-t0)/paso)),a=(t1-t0)/N
 for(let j=0;j<=N;j++)for(const [q,g] of n===2?[[0,.55],[.5,.32],[.74,.32]]:[[0,.7]]){
  const t=t0+(j+q)*a;if(t>t1+.01)continue
  k.panel(w,'concretoFoto',c,max(t0,t-g/2),min(t1,t+g/2),y0,y0+H,n===2?fondo-.06:.1)
  if(n===2)for(const l of [-1,1])k.lado(w,'concretoFoto',c,max(t0,min(t1,t+l*g/2)),y0,y0+H,0,fondo-.06,l)
 }
}
function central(k){
 const gc='#bdb7ac',malva='#93827c',alto=46.6,h=3.5
 const torre=(p,abierta)=>{
  const y=k.cima(p)+.15,piso=k.suelo(p)-y-.6
  for(const [i,q] of k.frentes(p).entries()){
   const w={f:q,y},L=q.l/2
   // Primer nivel de doble altura, con vidrio al fondo y columnas de concreto a la vista.
   k.panel(w,'glass',oscuro,-L,L,piso,8,-.02)
   if(abierta(i))for(let j=0,N=max(2,round(2*L/9));j<=N;j++){const t=-L+(2*L-1.2)*j/N;k.caja(w,'concretoFoto',gc,t,t+1.2,piso,8,-.02,.35,{techo:false,fondo:false})}
   else k.panel(w,'concretoFoto',gc,-L,L,piso,8,.02)
   if(k.n===2&&abierta(i)){k.panel(w,'solid','#9fa8a6',-L,L,3,3.12,.02);for(let t=-L+1.4;t<L;t+=1.5)k.panel(w,'solid','#33393a',t,t+.06,0,8,.02)}
   aletas(k,w,-L,L,8,11,h,gc,{paso:abierta(i)?4.4:6.2})
  }
  k.plano(p,y+alto,'cement','#a59d8d');return y
 }
 const ys=torre(torreSur,i=>i===2||i===3);torre(torreNorte,i=>i===3)
 // Cajas en voladizo sobre la Calle 21: la malva del centro y la clara del remate de la basa.
 const w={f:k.frentes(torreSur)[2],y:ys}
 k.caja(w,'concretoFoto',malva,-13,5,12.6,20.4,0,1.5,{fondo:true});k.panel(w,'glass','#56666c',-12.4,4.4,13.3,19.7,1.54)
 if(k.n)for(let j=0;j<=12;j++){const t=-12.4+j*1.4;k.caja(w,'concretoFoto',malva,t-.14,t+.14,13.3,19.7,1.5,1.74,{techo:false,fondo:false})}
 if(k.n)k.panel(w,'concretoFoto',malva,-12.4,4.4,16.3,16.8,1.7)
 // Basa oriental de cinco pisos, con su culata ciega y la terraza de baranda de vidrio.
 const yb=ys,Hb=25.5,pb=k.suelo(basaCentral)-yb-.6
 for(const [i,q] of k.frentes(basaCentral).entries()){
  if(i===3)continue
  const v={f:q,y:yb},L=q.l/2
  k.panel(v,'concretoFoto',i===1?'#c4c0b6':gc,-L,L,pb,Hb)
  if(i===2){k.panel(v,'glass',oscuro,-L+1.4,L,-.4,7.6,.03);aletas(k,v,-L,L,8,4,h,gc,{paso:3.8});k.caja(v,'concretoFoto',malva,-L,L,18.2,22.6,0,1.6);k.panel(v,'glass','#56666c',-L+.6,L-.6,18.9,22,1.64);if(k.n)for(let t=-L+.6;t<L;t+=1.5)k.panel(v,'concretoFoto',malva,t-.14,t+.14,18.9,22,1.7)}
  if(i===1&&k.n===2)for(const u of [7,12,17,22])k.panel(v,'solid','#a19d94',-L,L,u,u+.05,.015)
  k.panel(v,'glass','#8fa3a8',-L,L,Hb,Hb+1.1,-.1)
 }
 k.plano(basaCentral,yb+Hb-.05,'cement','#9b958a')
 // Campus vertical: vidrio oscuro entre las dos torres, más bajo y con sus canales de cubierta.
 const yc=ys,Hc=38
 for(const [i,q] of k.frentes(campusVidrio).entries()){
  if(i===0||i===2)continue
  const v={f:q,y:yc},L=q.l/2
  k.panel(v,'glass','#33474a',-L,L,-2.4,Hc)
  if(k.n)for(let u=3.5;u<Hc;u+=3.5)k.panel(v,'solid','#77817f',-L,L,u,u+.16,.04)
  if(k.n===2)for(let t=-L;t<=L;t+=2)k.panel(v,'solid','#77817f',t-.04,t+.04,0,Hc,.05)
 }
 k.plano(campusVidrio,yc+Hc,'glass','#2f4546')
}
function manzanaCentral(k){
 // Sede blanca: cintas oscuras entre franjas de pañete, cuerpos escalonados y portón negro.
 const blanco='#efede6',e={m:'cement',c:blanco,y0:3.4,h:3,pisos:4,sill:.9,luz:1.5,paso:3.3,pil:[.35,.1,blanco],losa:null,vidrio:'#3a454b',margen:.6}
 const calle=(portal)=>(w,L)=>{
  const N=max(1,round(2*L/8)),a=2*L/N
  k.panel(w,'cement','#8d7c62',-L,L,-1.6,.5,.05)
  for(let j=0;j<N;j++){
   const t=-L+j*a,s=j%2?.32:.1
   k.panel(w,'glass',oscuro,t+.6,t+a-.6,.7,2.5,.04)
   k.caja(w,'cement',blanco,t+.1,t+a-.1,3.3,15.4,0,s)
   for(let i=0;i<4;i++){k.panel(w,'glass','#3a454b',t+.6,t+a-.6,4.3+i*3,5.8+i*3,s+.04);if(k.n)for(let q=1;q<5;q++)k.panel(w,'solid','#2c2f31',t+.6+(a-1.2)*q/5-.04,t+.6+(a-1.2)*q/5+.04,4.3+i*3,5.8+i*3,s+.07)}
  }
  if(portal){k.panel(w,'solid','#1d1f21',L-9.4,L-4,-1,3.2,.08);if(k.n===2)for(let t=L-9.2;t<L-4;t+=.35)k.panel(w,'solid','#3a3d40',t,t+.05,2,3.1,.1)}
 }
 const ciego={0:'ciega'}
 edificio(k,sedeBlanca,k.cima(sedeBlanca)+.1,15.8,e,{3:calle(false),4:calle(false)},{techo:'#f1f1ee'})
 edificio(k,sedeCalle21,k.cima(sedeCalle21)+.1,15.8,e,{4:calle(true),0:'ciega'},{techo:'#c9cac8'})
 edificio(k,naveBlanca,k.cima(naveBlanca)+.1,12.4,{...e,pisos:3},ciego,{techo:'#f4f4f1'})
 edificio(k,alaBlanca,k.cima(alaBlanca)+.1,12.4,{...e,pisos:3},{},{techo:'#f1f1ee'})
 for(const [p,H,c] of casasCentral)edificio(k,p,k.cima(p)+.1,H,{m:'cement',c,y0:.1,h:3.1,pisos:floor(H/3.1),sill:1,luz:1.35,paso:3.2,pil:[1.7,.06,c],losa:null,vidrio:'#3c474c',margen:.8,hoja:false,alero:'#a4614b'},{},{techo:H<8?'#9d5f49':'#9a978f'})
}

// ------------------------------------------------------------------ Distrital, sede Macarena A
const recortar=(p,a,b,c)=>{const r=[];p.forEach((q,i)=>{const s=p[(i+1)%p.length],u=a*q[0]+b*q[1]-c,v=a*s[0]+b*s[1]-c;if(u>=0)r.push(q);if(u*v<0)r.push([q[0]+(s[0]-q[0])*u/(u-v),q[1]+(s[1]-q[1])*u/(u-v)])});return r}
function distrital(k){
 const U=.885,V=-.465,rojo='#a4473b',A=11,B=24,u=p=>U*p[0]+V*p[1],v=p=>-V*p[0]+U*p[1]
 const u0=min(...macarena.map(u)),u1=max(...macarena.map(u)),v0=min(...macarena.map(v)),v1=max(...macarena.map(v))
 for(let a=u0;a<u1-1;a+=A)for(let e=v0;e<v1-1;e+=B){
  let p=recortar(macarena,U,V,a);p=recortar(p,-U,-V,-(a+A));p=recortar(p,-V,U,e);p=recortar(p,V,-U,-(e+B))
  p=p.filter((q,i)=>hypot(q[0]-p[(i+1)%p.length][0],q[1]-p[(i+1)%p.length][1])>.15)
  if(p.length<3||abs(areaDe(p))<14)continue
  // Cada terraza queda dos pisos por encima del terreno más alto de su banda.
  const y=k.cima(p),H=6.6,base=k.suelo(p)-y-.6
  for(const q of k.frentes(p)){
   const w={f:q,y},L=q.l/2,cu=abs(q.n[0]*U+q.n[1]*V),m0=u(q.o)-a,m1=v(q.o)-e
   // Los cortes entre bandas sólo se ven por encima de la terraza de abajo.
   const corteAlto=m0>A-.2,corteBajo=m0<.2&&a>u0,corteLado=(m1<.2&&e>v0)||m1>B-.2
   if(corteAlto||corteLado){k.panel(w,'ladrilloFoto',ladrillo,-L,L,-4,H);continue}
   k.panel(w,'ladrilloFoto',ladrillo,-L,L,base,H)
   if(corteBajo){if(L>1.5)k.panel(w,'glass',vidrio,-L+.6,L-.6,H-2.3,H-.8,.04);continue}
   if(L<1.8||cu<.5)continue
   for(const y0 of [1.0,4.1]){k.panel(w,'glass',vidrio,-L+.5,L-.5,y0,y0+1.9,.04);if(k.n)for(let t=-L+.5;t<=L-.4;t+=(2*L-1)/max(2,round(L*1.2)))k.caja(w,'ladrilloFoto',ladrillo,t-.12,t+.12,y0,y0+1.9,0,.2,{techo:false,fondo:false})}
  }
  k.plano(p,y+H,'cement',rojo)
  // Antepecho y lucernarios alargados de la terraza.
  if(k.n===2)for(const q of k.frentes(p))if(q.l>1.2)k.caja({f:q,y},'ladrilloFoto',ladrillo,-q.l/2,q.l/2,H,H+.55,-.3,0,{lados:false})
  const c=[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length]
  if(k.n&&abs(areaDe(p))>240&&dentro(c,p)){
   const f=frente([c[0]+V*4,c[1]-U*4],[c[0]-V*4,c[1]+U*4]),w={f,y:y+H}
   for(const s of [-2.6,2.2]){k.caja(w,'cement','#8c857b',-3.6,3.6,0,.9,s,s+1.7);k.tapa(w,'glass','#2f3a3e',-3.3,3.3,.92,s+.2,s+1.5)}
  }
 }
}

// ------------------------------------------------------------------ Técnico Central La Salle
// Vano con arco: rebajado (r<1) o de medio punto (r=1); marco claro alrededor.
function vano(k,w,c,a,y0,y1,s,r,vid,marco){
 const N=k.n===2?8:k.n?3:2,pt=(g,i)=>{const q=PI*i/N;return [c+cos(q)*(a/2+g),y1+sin(q)*(a/2*r+g)]}
 if(marco&&k.n===2){for(let i=0;i<N;i++)k.cara(w,'cement',marco,[pt(.18,i),pt(.18,i+1),pt(-.02,i+1),pt(-.02,i)],s-.01);for(const l of [-1,1])k.panel(w,'cement',marco,c+l*(a/2+.08)-.1,c+l*(a/2+.08)+.1,y0,y1,s-.01)}
 k.panel(w,'glass',vid,c-a/2,c+a/2,y0,y1,s)
 for(let i=0;i<N;i++)k.cara(w,'glass',vid,[[c,y1],pt(0,i),pt(0,i+1)],s)
 if(k.n===2){for(const t of [-a/6,a/6])k.panel(w,'solid','#55604f',c+t-.03,c+t+.03,y0,y1+a/2*r*.8,s+.02);k.panel(w,'solid','#55604f',c-a/2,c+a/2,y1-.04,y1+.04,s+.02)}
}
// Cuerpo republicano: vanos en dos o tres pisos, trabas de ladrillo, cornisa, mansarda y buhardas.
function republicano(k,p,cara,o){
 const y=k.cima(p)+.2,piso=k.suelo(p)-y-.6,H=o.pisos*o.h+1.4,f=k.frentes(p)
 for(const [i,q] of f.entries()){
  const w={f:q,y},L=q.l/2,rica=i===cara
  k.panel(w,'cement',o.c,-L,L,piso,H);k.panel(w,'cement',o.zocalo,-L,L,piso,.9,.05)
  k.caja(w,'cement',losa,-L,L,H-.55,H,0,k.n===2?.55:.2,{lados:false});if(k.n)k.caja(w,'cement',losa,-L,L,o.h+1.1,o.h+1.35,0,.16,{lados:false})
  const N=max(1,round(2*L/o.paso)),a=2*L/N
  if(rica||k.n===2)for(let j=0;j<N;j++)for(let g=0;g<o.pisos;g++){
   const t=-L+(j+.5)*a,b=1.5+g*o.h,redondo=g===o.pisos-1&&o.arco
   vano(k,w,t,redondo?2:1.9,b,b+(redondo?1.9:2.1),.07,redondo?1:.35,o.vidrio,losa)
   if(rica&&redondo&&k.n)k.caja(w,'cement',losa,t-1.3,t+1.3,b-.55,b-.42,0,.35)
  }
  // De lejos, los costados llevan una cinta por piso.
  if(!rica&&k.n<2&&L>2)for(let g=0;g<o.pisos;g++)k.panel(w,'glass',o.vidrio,-L+1.2,L-1.2,1.9+g*o.h,3.5+g*o.h,.07)
  // Trabas de ladrillo entre vanos, alternando ancho.
  if(rica&&k.n)for(let j=0;j<=N;j++)for(let g=0;g<(k.n===2?floor((H-1.6)/.62):1);g++){
   const t=max(-L+.45,min(L-.45,-L+j*a)),m=k.n===2?(g%2?.45:.28):.33
   k.panel(w,'ladrilloFoto',o.traba,t-m,t+m,k.n===2?1+g*.62:1,k.n===2?1.58+g*.62:H-.6,.04)
  }
 }
 if(!o.mansarda){k.plano(p,y+H,'cement',o.techo);return y}
 const c=[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length],M=o.mansarda
 const dentroDe=q=>{const l=hypot(c[0]-q[0],c[1]-q[1]);return [q[0]+(c[0]-q[0])*1.7/l,q[1]+(c[1]-q[1])*1.7/l]},r=p.map(dentroDe)
 const s=areaDe(p)
 p.forEach((q,i)=>{const z=(i+1)%p.length,g=f[i];k.poli('clay','#9c4a40',[[q[0],y+H,q[1]],[p[z][0],y+H,p[z][1]],[r[z][0],y+H+M,r[z][1]],[r[i][0],y+H+M,r[i][1]]],g.n[0],.45,g.n[1])})
 k.plano(r,y+H+M,'cement','#a2503f')
 // Buhardas con frontón blanco.
 const w={f:f[cara],y},L=w.f.l/2,N=max(1,round(2*L/o.paso)),a=2*L/N
 if(k.n)for(let j=0;j<N;j++){
  const t=-L+(j+.5)*a
  k.caja(w,'cement','#e6e2d6',t-.8,t+.8,H,H+1.7,-1.4,-.1);k.panel(w,'glass',o.vidrio,t-.42,t+.42,H+.35,H+1.45,-.07)
  k.cara(w,'cement','#e6e2d6',[[t-1.05,H+1.7],[t+1.05,H+1.7],[t,H+2.45]],-.02)
  if(k.n===2)for(const l of [-1,1])k.poli('cement','#d8d3c5',[k.P(w,t+l*1.05,H+1.7,-.02),k.P(w,t,H+2.45,-.02),k.P(w,t,H+2.45,-1.5),k.P(w,t+l*1.05,H+1.7,-1.5)],w.f.d[0]*l,1,w.f.d[1]*l)
 }
 return y
}
function lasalle(k){
 const crema='#ecd9a2',base={c:crema,zocalo:'#cfc6b2',h:4.6,pisos:2,paso:4.7,arco:true,traba:'#a9503c',vidrio:'#38564a',mansarda:3.1}
 const y=republicano(k,principal,0,base)
 republicano(k,cuerpo17,0,{...base,c:'#c3beb2',h:3.9,pisos:3,paso:4.2,traba:'#b9785a'})
 const liso={...base,mansarda:0,techo:'#3f6157',arco:true}
 republicano(k,enlace,0,{...liso,h:4.6});republicano(k,alaNorte,0,liso);republicano(k,alaBolivar,0,{...liso,h:4,techo:'#3f6157'})
 republicano(k,alaPatio,0,{...liso,h:3.7,pisos:3,techo:'#2f4a42',traba:'#c9b98c'})
 // Terraza con balaustrada delante del edificio principal.
 const w={f:k.frentes(principal)[0],y},L=w.f.l/2-1
 k.caja(w,'cement','#d9d0bb',-L,L,-2,.9,0,2.6)
 if(k.n){k.caja(w,'cement',losa,-L,L,1.65,1.85,2.3,2.6);for(let j=0;j<=11;j++){const t=-L+(2*L-.5)*j/11;k.caja(w,'cement',losa,t,t+.5,.9,2.05,2.25,2.65)}}
 if(k.n===2)for(let t=-L+.8;t<L;t+=.42)k.vara(w,'#dcd6c8',[t,.9,2.45],[t,1.65,2.45],.07,'cement',4)
 for(const p of claustro)edificio(k,p,k.cima(p)+.1,8.2,{m:'cement',c:'#dccba0',y0:.2,h:3.9,pisos:2,sill:1.1,luz:1.8,paso:3.6,pil:[1.5,.08,'#dccba0'],losa:null,vidrio:'#46534e',hoja:false,margen:.6},{},{techo:'#77787a'})
 edificio(k,talleres,k.cima(talleres)+.1,7.2,{m:'cement',c:'#b9b2a2',y0:3.2,h:3,pisos:1,sill:.8,luz:1.4,paso:4,pil:[.2,.08,'#8d8a80'],losa:null,hoja:false},{},{techo:'#8a8f78'})
 // Carrera 16 Bis: dos pisos de arcos entre pilastras, cornisa verde y portada alta.
 const f=k.frentes(calle16bis),yy=k.cima(calle16bis)+.15,H=9.4,paredC='#d6c7a3',moldura='#7b8a66'
 for(const [i,q] of f.entries()){
  const v={f:q,y:yy},L=q.l/2
  k.panel(v,'cement',paredC,-L,L,-1.6,H);k.caja(v,'cement','#b9ab8c',-L,L,H,H+.9,-.4,.1,{lados:false})
  if(q.n[0]<.8)continue
  k.panel(v,'cement','#a89d86',-L,L,-1.6,.9,.04);k.caja(v,'cement',moldura,-L,L,4.6,4.85,0,.2,{lados:false});k.caja(v,'cement',moldura,-L,L,H-.4,H,0,.4,{lados:false})
  const N=13,a=2*L/N
  for(let j=0;j<N;j++){
   const t=-L+(j+.5)*a
   if(k.n)k.caja(v,'cement','#e3d9c0',t-a/2-.2,t-a/2+.2,.9,H-.4,0,.18,{techo:false,fondo:false})
   if(j===2){
    // Portada: arco grande con abanico, reja de tablero y ático de tres vanos.
    k.panel(v,'solid','#5d6b5a',t-1.9,t+1.9,-.3,3.4,.06);vano(k,v,t,3.9,3.4,3.7,.07,.75,'#7a5a44','#7b8a66')
    if(k.n===2)for(let u=-1.7;u<=1.7;u+=.34)k.panel(v,'solid','#8b9884',t+u-.04,t+u+.04,-.2,3.3,.09)
    k.caja(v,'cement','#e8e6dc',t-3.4,t+3.4,H,H+4.4,-3.6,.12);k.caja(v,'cement',moldura,t-3.6,t+3.6,H+4.4,H+4.75,-3.7,.4)
    for(const u of [-2,0,2])vano(k,v,t+u,1.2,H+1,H+2.8,.16,1,oscuro,'#cfc9b8')
    vano(k,v,t,1.3,5.7,7.4,.07,1,oscuro,'#e3d9c0');continue
   }
   vano(k,v,t,1.9,1.3,2.9,.05,.8,'#3f3630','#c4b795');vano(k,v,t,1.3,5.6,7.5,.05,.5,'#3f3a36','#c4b795')
  }
 }
 k.plano(calle16bis,yy+H+.5,'clay','#a86e56')
}

// ------------------------------------------------------------------ Uniempresarial
function uniempresarial(k){
 const arena='#c2ab86',alu='#c4c8c9',y=k.cima(torreUni)+.1,H=37.4,Hb=21.4
 // Muro cortina de la Calle 16: antepechos de grano, dos hojas por piso y parteluces de aluminio de arriba abajo.
 const cortina=(w,t0,t1,y1)=>{
  k.panel(w,'cement',arena,t0,t1,7.9,y1)
  for(let v=8.9;v<y1-2;v+=3){k.panel(w,'glass','#46607a',t0,t1,v,v+1.8,.04);if(k.n)k.panel(w,'solid',alu,t0,t1,v+.55,v+.63,.07)}
  if(k.n===2)for(let t=t0;t<=t1+.01;t+=(t1-t0)/max(1,round((t1-t0)/1.45)))k.caja(w,'solid',alu,t-.05,t+.05,7.9,y1,0,.2,{techo:false,fondo:false})
 }
 for(const [i,q] of k.frentes(torreUni).entries()){
  const w={f:q,y},L=q.l/2,p=k.suelo(torreUni)-y-.5
  if(i===2){
   // El extremo occidental es más bajo que la torre.
   k.panel(w,'cement','#a6a196',-L,L,p,7.9)
   k.panel(w,'glass',oscuro,-L+.4,L-.4,4.2,7.2,.04);k.panel(w,'solid','#b8babb',-L+.4,L-.4,.5,3.7,.04)
   if(k.n)for(let t=-L+.4;t<L;t+=2.3){k.panel(w,'solid',alu,t-.05,t+.05,3.7,7.4,.08)}
   if(k.n)for(const v of [4.1,6.5,7.2])k.panel(w,'solid',alu,-L+.4,L-.4,v,v+.09,.08)
   k.caja(w,'cement','#d3d0c8',-L-.3,L+.3,7.6,7.95,0,1.9)
   cortina(w,-L,-L+9,Hb);cortina(w,-L+9,L,H);continue
  }
  k.panel(w,'cement','#b7ae9f',-L,L,p,i===3?Hb:H)
  if(i!==3)cintas(k,w,-L,L,{y0:8.2,h:3,pisos:9,sill:.8,luz:1.4,paso:3,pil:[.9,.08,'#b7ae9f'],losa:null,margen:.8,hoja:false})
 }
 const f=k.frentes(torreUni)[2],w={f,y},L=f.l/2,F=-f.l*.96
 k.tapa(w,'cement','#8f8b84',-L,-L+9,Hb,F,0);k.tapa(w,'cement','#8f8b84',-L+9,L,H,F,0);k.lado(w,'cement','#b7ae9f',-L+9,Hb,H,F,0,-1)
 if(k.n)k.caja(w,'cement','#a9a49a',-L+11,L-5,H,H+2.8,-14,-5)
 // Cuerpo bajo con la rotonda y su claraboya.
 const e={m:'cement',c:'#cfc8ba',y0:.4,h:3.3,pisos:6,sill:.9,luz:1.6,paso:3,pil:[.3,.1,'#cfc8ba'],losa:null,vidrio:'#4a5a62'}
 edificio(k,cuerpoUni,k.cima(cuerpoUni)+.1,20.8,e,{1:'ciega',2:'ciega'},{techo:'#77756f'})
 const yr=k.cima(cuerpoUni)+20.9,c=[1517,8304.6],N=k.n===2?16:8,pt=(i,r)=>[c[0]+cos(2*PI*i/N)*r,c[1]+sin(2*PI*i/N)*r]
 for(let i=0;i<N;i++){const a=pt(i,5),b=pt(i+1,5);k.poli('glass','#6d4a40',[[a[0],yr+.7,a[1]],[b[0],yr+.7,b[1]],[c[0],yr+2.3,c[1]]],0,1,0);k.poli('cement','#8d887f',[[a[0],yr-.5,a[1]],[b[0],yr-.5,b[1]],[b[0],yr+.7,b[1]],[a[0],yr+.7,a[1]]],a[0]-c[0],0,a[1]-c[1])}
}

// ------------------------------------------------------------------ Fundación Universitaria San Mateo
function mateo(k){
 const y=k.cima(sanMateo)+.12,piedra='#cdb088',marron='#8a6f55',H=14.2
 const e={m:'cement',c:'#d8c9ac',y0:4.9,h:3.4,pisos:2,sill:1.25,luz:1.95,paso:4.9,pil:[.32,.14,'#e2dac6'],losa:[.16,'#cfc3a8'],vidrio:'#4a5c68'}
 edificio(k,sanMateo,y,H,e,{4:(w,L)=>{
  // Frente a la plazoleta: columnas de piedra, vitrinas con reja, y antepechos de piedra bogotana.
  const N=11,a=2*L/N
  k.panel(w,'glass',oscuro,-L+.4,L-.4,.05,3.7,.03)
  for(let j=0;j<=N;j++){const t=max(-L+.3,min(L-.3,-L+j*a));k.caja(w,'cement',marron,t-.3,t+.3,-1,4.2,0,.5,{techo:false,fondo:false})}
  if(k.n===2)for(let j=0;j<N;j++){const t=-L+(j+.5)*a;for(const v of [1.1,2.1,2.9])k.panel(w,'solid','#c9c7bf',t-a/2+.3,t+a/2-.3,v,v+.05,.06);for(let i=1;i<8;i++)k.panel(w,'solid','#a9a79e',t-a/2+.3+(a-.6)*i/8-.02,t-a/2+.3+(a-.6)*i/8+.02,.1,2.9,.06)}
  k.caja(w,'cement','#d9bd8e',-L,L,4.15,4.65,0,.7,{lados:false})
  for(const v of [4.65,8.1])k.panel(w,'cement',piedra,-L,L,v,v+1.45,.05)
  cintas(k,w,-L,L,e)
  if(k.n===2)for(let i=0;i<2;i++)for(let j=0;j<N;j++)for(let q=1;q<4;q++){const t=-L+(j+q/4)*a;k.panel(w,'solid','#2b3134',t-.03,t+.03,6.15+i*3.4,8.1+i*3.4,.065)}
  k.panel(w,'cement',piedra,-L,L,11.6,H,.06)
  letrero(k,w,'SAN MATEO',-9,null,12.35,1.05,.12,'#3a3d40',{grueso:.17,sep:.14})
 }},{techo:'#aaa59a'})
 const p=[[1053,7164],[1067,7172],[1046,7207],[1038,7203]];edificio(k,p,y+H-.4,3.4,{...e,c:'#d5d2c8',y0:0,pisos:1,sill:.8,luz:1.5,losa:null},{},{techo:'#c3c1ba'})
}

export const accesos=[
 ['Tadeo, marcos de la entrada',[2087.4,7679.1]],['Tadeo, portería',[2082.2,7678.95]],['Tadeo, patio',[2071.5,7679]],
 ['Tadeo, biblioteca',[2126,7695.5]],['Tadeo, plazoleta',[2116,7672]],
 ['Central, Calle 21',[1960,7840.4]],['Central, patio',[2048,7820]],['San Mateo',[1071.2,7206]],['Uniempresarial, Calle 16',[1540,8332.4]]
]
export function* dibujar(b,t,n,datos,altura,T){
 if(!predios[t.id])return
 const k=taller(b,altura,T,n)
 if(t.id==='8_30'){
  modulo1(k);yield
  modulo2(k);yield
  modulo3(k);modulo5(k);yield
  modulo7(k);yield
  resto(k);yield
  entrada(k);plazoleta(k);yield
  if(n===2)for(const [x,z] of bolardosTadeo)b.rod('solid','#2b2e30',[x,.2,z],[x,.72,z],.1,.16,5)
 }
 if(t.id==='8_31'){modulo13(k);yield;biblioteca(k);yield;central(k);yield;manzanaCentral(k)}
 if(t.id==='8_27')distrital(k)
 if(t.id==='3_33')lasalle(k)
 if(t.id==='6_33')uniempresarial(k)
 if(t.id==='4_29')mateo(k)
}
// Para la prueba: letrero, frente, color de la letra y ancho en metros.
export const letreros=[
 ['8_30','CARRERA 4 Nº 22-61','#3a2f2b',[1,0],[4,8]],['8_30','UNIVERSIDAD DE BOGOTA JORGE TADEO LOZANO','#55534e',[0,-1],[38,44]],
 ['4_29','SAN MATEO','#3a3d40',[.848,.53],[5,9]]
]
export const plantasUniversidades=muros
export const sueltos=bolardosTadeo
// Piezas que también usan las universidades de Chapinero.
export {taller,cintas,edificio,letrero,vano,frente,caja4,recortar,areaDe}
