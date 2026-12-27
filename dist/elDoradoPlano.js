// Planta interior de la Terminal 1 de El Dorado: zona pública hasta los
// torniquetes. Ejes propios: u corre hacia el oriente por el ala norte y v hacia
// el ala sur; el origen es la esquina de la fachada. Medidas tomadas a ojo del
// mapa oficial por niveles y ajustadas a los muros de Catastro (error < 2 m).
// Este módulo es puro: lo usan el dibujo, las colisiones, la gente y las pruebas.
const {abs,cos,sin,hypot,max,min,floor,ceil,PI}=Math
export const GIRO=.1642,OX=-9847,OZ=2443.9
const CU=cos(GIRO),SU=sin(GIRO)
export const aMundo=(u,v)=>[OX+u*CU-v*SU,OZ+u*SU+v*CU]
export const aLocal=(x,z)=>{const a=x-OX,b=z-OZ;return [a*CU+b*SU,b*CU-a*SU]}
// Cotas absolutas: Llegadas, Salidas, terraza del nivel 3 y cielo raso.
export const F1=-1,F2=5.18,F3=9.9,TECHO=15.55,LOSA=.55
export const NORTE=-32.6

// Fachada pública, de oriente a sur, con la curva de la esquina.
export const fachada=[[215.9,-32.6],[32.6,-32.5],[26.4,-31.7],[19.2,-29.2],[8.9,-21.5],[3.4,-13.3],[.8,-6],[0,0],[0,87.6]]
// Las 20 puertas del mapa oficial de accesos: 11 en Llegadas y 9 en Salidas. El
// número cambia con el nivel. eje/c: posición sobre u o v en los tramos rectos.
// (u,v) es el centro, t la tangente, n la normal hacia la calle; tramo y s la
// ubican en la fachada. En la curva miden 3,6 m porque ahí no caben cinco.
export const ANCHO_PUERTA=5
const puerta=(tramo,s,num,eje=null,ancho=ANCHO_PUERTA)=>{
 const [a,b]=[fachada[tramo-1],fachada[tramo]],l=hypot(b[0]-a[0],b[1]-a[1]),tu=(b[0]-a[0])/l,tv=(b[1]-a[1])/l,u=a[0]+tu*s,v=a[1]+tv*s
 return {eje,c:eje==='u'?u:eje==='v'?v:s,niveles:[1,2].filter(n=>num[n]),num,n:num[2]??num[1],u,v,tu,tv,nu:tv,nv:-tu,tramo,s,ancho}
}
const norte=(u,n)=>puerta(1,(215.9-u)*hypot(183.3,.1)/183.3,{1:n,2:n},'u'),sur=(v,n)=>puerta(8,v,{1:n+2,2:n},'v')
export const puertas=[
 norte(183,1),norte(146,2),norte(110,3),norte(73.4,4),puerta(2,2.6,{1:5,2:5},null,3.6),
 puerta(4,9,{1:6},null,3.6),puerta(5,3,{1:7},null,3.6),puerta(7,2.35,{1:8,2:6},null,3.6),
 sur(28,7),sur(41.4,8),sur(80,9)
]
// Umbral de una puerta abierta: del paño de vidrio hasta fuera metros en la calle.
const enPuerta=(u,v,nivel,fuera)=>puertas.some(p=>{
 if(!p.num[nivel])return false
 const a=u-p.u,b=v-p.v,d=a*p.nu+b*p.nv;return d>-.1&&d<fuera&&abs(a*p.tu+b*p.tv)<p.ancho/2
})

// Vacíos de doble altura del nivel 2: [u0,v0,u1,v1].
export const vacios=[[78,-44,106.5,NORTE],[113.5,-44,142.5,NORTE],[149.5,-44,179.5,NORTE],[-9,45.4,0,74.6]]
// Vacío de la esquina, alrededor de la escalera curva de la foto.
export const vacioEsquina=[[6.5,-35.2],[8.9,-21.5],[19.2,-29.2],[26.4,-31.7],[28.2,-37],[26.3,-41.2]]
// Losa del nivel 3 y su paso hasta la escalera.
export const losa3=[[-62,43.4,-20,85],[-20,75,-9.2,85]]

export const dentro=(r,u,v)=>{
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,e]=r[j]
  if((b>v)!==(e>v)&&u<(c-a)*(v-b)/(e-b)+a)d=!d
 }
 return d
}
const enRect=([a,b,c,d],u,v,m=0)=>u>=a+m&&u<=c-m&&v>=b+m&&v<=d-m

// Contornos caminables por nivel.
export const suelo1=[[215.9,NORTE],...fachada.slice(1),[-14.8,87.6],[-14.8,-47.6],[27.5,-47.6],[29.5,-44.9],[184.8,-44.9],[184.8,-42.8],[215.9,-42.8]]
export const suelo2=[...fachada,[-81,87.6],[-81,-12.6],[-63.6,-13.4],[-47.4,-18.6],[-35,-27.6],[-27,-23.6],[-16,-20.6],[-8,-31.4],[9,-41.6],[16.6,-49.8],[16.6,-69],[215.9,-69]]
// Fondos que se ven y no se pisan: equipaje, filtros y bandas.
export const equipajeN=[27.5,-76,184.8,-44.9],equipajeS=[-62,-47.6,-14.8,87.6]
export const filtroNal=[[-81,-12.6],[-63.6,-13.4],[-60,-44],[-81,-44]]
export const filtroIntl=[[16.6,-69],[16.6,-49.8],[9,-41.6],[-8,-31.4],[-16,-20.6],[-27,-23.6],[-35,-27.6],[-59,-46],[-50,-78],[-6,-90],[12,-79]]

// Rampas: escaleras fijas y eléctricas. Van de A (abajo) a B (arriba).
// sube 1/-1: sentido de la banda; 0: escalera fija.
const rampa=(a,b,y0,y1,ancho,sube)=>{
 const l=hypot(b[0]-a[0],b[1]-a[1])
 return {a,b,y0,y1,ancho,sube,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l}
}
const RISA=10.72,ANDEN=1.5
// Un par de bandas paralelas separadas 1,7 m entre ejes.
const par=(a,u,v)=>[-1,1].map(s=>{
 const p=[a[0]-v*s*.85,a[1]+u*s*.85]
 return rampa(p,[p[0]+u*RISA,p[1]+v*RISA],F1,F2,1.02,s)
})
const eu=(25-5)/hypot(20,-7),ev=-7/hypot(20,-7)
export const rampas=[
 ...par([179.2-ANDEN-RISA,-38.2],1,0),
 ...par([-4.6,46+ANDEN+RISA],0,-1),
 ...par([24.6-(ANDEN+RISA)*eu,-38.05-(ANDEN+RISA)*ev],eu,ev),
 rampa([78+RISA,-38.4],[78,-38.4],F1,F2,2.6,0),
 rampa([142.5-RISA,-38.4],[142.5,-38.4],F1,F2,2.6,0),
 rampa([-12.2,65.6],[-12.2,75],F2,F3,2.3,0)
]
// Eléctricas: peine a 85 cm de cada quiebre (dos peldaños planos), balaustrada
// hasta 1,2 m y cuerpo hasta 1,5 m. MEDIO es la mitad del ancho por fuera.
export const PEINE=.85,BALAUSTRADA=1.2,CUERPO=1.5,MEDIO=.72
// Cota del peldaño a s metros del pie, con empalme suave de 40 cm en los quiebres.
const suave=x=>x<=-.4?0:x>=.4?x:(x+.4)**2/1.6
export const cotaBanda=(r,s)=>r.y0+(r.y1-r.y0)/r.l*(suave(s)-suave(s-r.l))
// Dónde la rampa ya deja pasar a alguien por debajo: hasta ahí va cerrada al piso.
export const cierreBajo=r=>(2+(r.sube?.95:.42))*r.l/(r.y1-r.y0)
// Descansos que enlazan la banda con la losa, del ancho justo de las dos bandas.
export const descansos=[
 [177.65,-39.05-MEDIO,179.6,-37.35+MEDIO],[-5.45-MEDIO,45.3,-3.75+MEDIO,47.55]
]
// La pareja de la esquina llega por un puente hasta el borde del vacío.
const enEsq=(s,d)=>{const r=rampas[4];return [r.a[0]+r.u*s-r.v*d,r.a[1]+r.v*s+r.u*d]}
const bordeEsq=d=>14.87+(d+1.56)*.0871
export const descansoEsquina=[enEsq(RISA-.05,-MEDIO),enEsq(bordeEsq(-MEDIO),-MEDIO),enEsq(bordeEsq(1.7+MEDIO),1.7+MEDIO),enEsq(RISA-.05,1.7+MEDIO)]
const proyectar=(r,u,v)=>{const a=u-r.a[0],b=v-r.a[1];return [a*r.u+b*r.v,-a*r.v+b*r.u]}
export function enRampa(u,v,y,margen=0){
 for(const r of rampas){
  const [s,d]=proyectar(r,u,v)
  const m=r.sube?PEINE:.05
  if(s<-m||s>r.l+m||abs(d)>r.ancho/2-margen)continue
  const h=r.sube?cotaBanda(r,s):r.y0+(r.y1-r.y0)*max(0,min(1,s/r.l))
  if(abs(h-y)<.62)return {r,s,d,y:h}
 }
 return null
}
const hay2=(u,v)=>{
 if(vacios.some(r=>enRect(r,u,v))||dentro(vacioEsquina,u,v))return descansos.some(r=>enRect(r,u,v))||dentro(descansoEsquina,u,v)
 return true
}
// Andén de Salidas entre la fachada norte y el tablero, y umbral de la fachada sur.
export const andenN=[[215.9,NORTE],[32.6,-32.5],[26.4,-31.7],[19.2,-29.2],[8.9,-21.5],[3.4,-13.3],[.8,-6],[0,0],[0,10],[4,10],[7.4,4],[9.2,-3],[13,-11],[20,-17.6],[29,-21.2],[40,-21.6],[215.9,-20.6]]
export const cercaTerminal=(u,v,m=0)=>u>-84-m&&u<218+m&&v>-92-m&&v<90+m&&(v<-20+m||u<14+m)

// Ascensores: cabina de 2,2 m. El estado lo mueve elDoradoInterior.js.
export const SEMI=1.1
export const ascensores=[
 {u:25.6,v:-45.6,n:[0,1],paradas:[F1,F2],y:F1,meta:F1,abre:1,sentido:1},
 {u:-8.1,v:80,n:[-1,0],paradas:[F1,F2,F3],y:F1,meta:F1,abre:1,sentido:1}
]
export const enCabina=(u,v,m=0)=>ascensores.find(a=>abs(u-a.u)<SEMI-.06+m&&abs(v-a.v)<SEMI-.06+m)??null
// La puerta sólo deja pasar con la cabina detenida y abierta en ese piso.
const puertaCerrada=(a,u,v,r,y)=>{
 const d=(u-a.u)*a.n[0]+(v-a.v)*a.n[1]-SEMI,s=abs((u-a.u)*a.n[1]-(v-a.v)*a.n[0])
 return abs(d)<r*.8+.04&&s<SEMI&&!(abs(a.y-y)<.12&&a.abre>.6)
}
// Piso bajo (u,v) partiendo de la cota y. Null: fuera del edificio.
export function pisoT1(u,v,y){
 if(!cercaTerminal(u,v,2))return null
 const cabina=enCabina(u,v);if(cabina)return abs(cabina.y-y)<.8?cabina.y:null
 const r=enRampa(u,v,y);if(r)return r.y
 let mejor=null,dif=.62
 const probar=h=>{const d=abs(h-y);if(d<dif){dif=d;mejor=h}}
 if(abs(F1-y)<dif&&(dentro(suelo1,u,v)||enPuerta(u,v,1,.7)))probar(F1)
 if(abs(F2-y)<dif&&(dentro(suelo2,u,v)&&hay2(u,v)||dentro(andenN,u,v)||enPuerta(u,v,2,1.5)))probar(F2)
 if(abs(F3-y)<dif&&(losa3.some(q=>enRect(q,u,v))||u<-9.1&&u>-9.3&&v>78.9&&v<81.1))probar(F3)
 return mejor
}

// --- Obstáculos ---------------------------------------------------------------
// Cajas [u0,v0,u1,v1,y0,y1] y segmentos [u,v,U,V,y0,y1]. Mandan en el dibujo
// de muros y muebles grandes y en las colisiones.
export const cajas=[],tabiques=[]
const caja=(u0,v0,u1,v1,y0,y1)=>{const c=[min(u0,u1),min(v0,v1),max(u0,u1),max(v0,v1),y0,y1];cajas.push(c);return c}
const tabique=(a,b,y0,y1)=>tabiques.push([...a,...b,y0,y1])

// Fachada, con los huecos de las puertas en cada nivel.
export const tramosFachada=[]
for(const nivel of [1,2]){
 const y0=nivel===1?F1:F2,y1=nivel===1?F2-.6:TECHO
 for(let i=1;i<fachada.length;i++){
  const a=fachada[i-1],b=fachada[i]
  const l=hypot(b[0]-a[0],b[1]-a[1]),p=s=>[a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l]
  const huecos=puertas.filter(q=>q.tramo===i&&q.num[nivel]).sort((m,n)=>m.s-n.s)
  let s=0
  for(const h of [...huecos,null]){
   const fin=h===null?l:h.s-h.ancho/2
   if(fin-s>.05){tabique(p(s),p(fin),y0,y1);tramosFachada.push([...p(s),...p(fin),nivel])}
   if(h!==null){
    // Hojas fijas a los lados; el centro abre solo.
    tabique(p(fin),p(h.s-1.3),y0,y0+2.6);tabique(p(h.s+1.3),p(h.s+h.ancho/2),y0,y0+2.6)
    s=h.s+h.ancho/2
   }
  }
 }
}
// Barandas de los vacíos, con el paso abierto donde llega cada escalera.
export const barandas=[]
const baranda=(a,b,y)=>{barandas.push([...a,...b,y]);tabique(a,b,y,y+1.1)}
baranda([78,-44],[106.5,-44],F2);baranda([106.5,-44],[106.5,NORTE],F2);baranda([78,-44],[78,-39.8],F2);baranda([78,-37],[78,NORTE],F2)
baranda([113.5,-44],[142.5,-44],F2);baranda([113.5,-44],[113.5,NORTE],F2);baranda([142.5,-44],[142.5,-39.8],F2);baranda([142.5,-37],[142.5,NORTE],F2)
baranda([149.5,-44],[179.5,-44],F2);baranda([149.5,-44],[149.5,NORTE],F2);baranda([179.5,-44],[179.5,-40],F2);baranda([179.5,-36.4],[179.5,NORTE],F2)
baranda([-9,45.4],[-9,74.6],F2);baranda([-9,45.4],[-6.4,45.4],F2);baranda([-2.8,45.4],[0,45.4],F2);baranda([-9,74.6],[0,74.6],F2)
{
 // Los bordes del vacío y los dos costados del puente; el paso queda abierto.
 const q=vacioEsquina,A=-MEDIO-.06,B=1.7+MEDIO+.06
 baranda(q[0],q[5],F2);baranda(q[0],q[1],F2);baranda(q[5],enEsq(bordeEsq(A),A),F2);baranda(enEsq(bordeEsq(B),B),q[4],F2);baranda(q[4],q[3],F2)
 for(const d of [A,B])baranda(enEsq(RISA+BALAUSTRADA,d),enEsq(bordeEsq(d),d),F2)
}
// Nivel 3
baranda([-62,43.4],[-20,43.4],F3);baranda([-20,43.4],[-20,75],F3);baranda([-20,75],[-13.6,75],F3);baranda([-10.8,75],[-9.2,75],F3)
baranda([-9.2,75],[-9.2,78.9],F3);baranda([-9.2,81.1],[-9.2,85],F3);baranda([-62,43.4],[-62,85],F3);baranda([-62,85],[-9.2,85],F3)
// Pasamanos de rampas: sólidos a los lados.
for(const r of rampas)for(const s of [-1,1]){
 const d=s*(r.ancho/2+.08),k=8
 for(let i=0;i<k;i++){
  const t=i/k,q=(i+1)/k,p=f=>[r.a[0]+r.u*r.l*f-r.v*d,r.a[1]+r.v*r.l*f+r.u*d],h=f=>r.y0+(r.y1-r.y0)*f
  // Baja hasta donde alguien de pie pasaría la cabeza por el cuerpo de la rampa.
  tabique(p(t),p(q),h(t)-(r.sube?1.4:.85),h(q)+1)
 }
 // La balaustrada de las eléctricas sigue sobre los dos embarques.
 if(r.sube){
  const p=x=>[r.a[0]+r.u*x-r.v*d,r.a[1]+r.v*x+r.u*d]
  // El remate curvo queda por fuera del choque: se roza al girar, no detiene.
  const e=BALAUSTRADA-.25;tabique(p(-e),p(0),r.y0,r.y0+1);tabique(p(r.l),p(r.l+e),r.y1-.2,r.y1+1)
 }
}
// Cierre bajo cada escalera, donde no se cabe de pie.
for(const r of rampas){
 const x=cierreBajo(r),w=r.sube?MEDIO:r.ancho/2+.17,p=d=>[r.a[0]+r.u*x-r.v*d,r.a[1]+r.v*x+r.u*d]
 tabique(p(-w),p(w),r.y0,r.y0+1.9)
}

// --- Salidas, ala norte: counters internacionales contra la pared -------------
export const mostradores=[] // {u,v,a,aerolinea,n}: a es hacia dónde mira el cliente
const fila=(u0,u1,v,cara,paso,lista,desde)=>{
 const n=floor((u1-u0)/paso);let k=0
 for(let i=0;i<n;i++)mostradores.push({u:u0+(i+.5)*paso,v,cara,aerolinea:lista[floor(k++*lista.length/n)],n:desde+i})
 return n
}
// La franja de counters: mueble de 0,9 m y pasillo del agente detrás.
export const COUNTER_N=-65.2
fila(54,206,COUNTER_N,1,3.05,['Copa Airlines','IBERIA','AIR FRANCE','Lufthansa','avianca','avianca','LATAM','TURKISH AIRLINES'],1)
caja(53,-69.4,207,COUNTER_N-.55,F2,F2+1.1)
caja(16.6,-69.4,45,-69,F2,TECHO);caja(45,-69.4,53,-66.4,F2,F2+4.2);caja(207,-69.4,215.9,-62,F2,F2+4.2)
// Islas nacionales del ala sur: dos frentes, banda en el medio.
export const islas=[[-55,-3,-19,23],[-55,46,-20.5,71.6]]
const nal=[['avianca','avianca','avianca','avianca'],['avianca','avianca','LATAM','LATAM'],['LATAM','LATAM','wingo','wingo'],['wingo','JetSMART','JetSMART','SATENA']]
export const cuerposIsla=[]
for(const [i,[u0,v0,u1,v1]] of islas.entries()){
 fila(u0+1,u1-1,v0+3.4,-1,3,nal[i*2],51+i*24);fila(u0+1,u1-1,v1-3.4,1,3,nal[i*2+1],63+i*24)
 cuerposIsla.push(caja(u0,v0+3.95,u1,v1-3.95,F2,F2+1.1))
 // Cabecera con baños y oficinas.
 caja(u0-9.4,v0+1,u0,v1-1,F2,F2+4.1)
}
// Quioscos de autoservicio y módulos junto a los vacíos.
export const quioscos=[]
for(const [a,b] of [[81,102],[116,140],[152,177]])for(let u=a;u<b;u+=2.4)quioscos.push([u,-47.2,PI])
for(let v=30;v<41;v+=2.6)for(const u of [-46,-38,-30])quioscos.push([u,v+.4,v<35?0:PI])
for(const [u,v] of quioscos)caja(u-.32,v-.28,u+.32,v+.28,F2,F2+1.5)

// --- Locales ------------------------------------------------------------------
// [u0,v0,u1,v1,nivel,cara,nombre,color,tipo]; cara: lado abierto.
export const locales=[
 [34,-50.2,50.5,-39.6,2,'n','Juan Valdez Café',0x7b1f24,'cafe'],[50.5,-50.2,67.6,-39.6,2,'n','Crepes & Waffles',0x3b2a20,'comida'],
 [189.6,-46,201,-36.6,2,'n','Dunkin\'',0xe5631f,'cafe'],[201,-46,212,-36.6,2,'n','Cambios · Exchange',0x1d4e6b,'servicio'],
 [-81,22,-73.4,34,2,'e','OMA',0x8a1f2b,'cafe'],[-81,36,-73.4,48,2,'e','Tostao\'',0x4b2b1b,'cafe'],[-81,50,-73.4,60,2,'e','Farmacia',0x2b7a4b,'tienda'],[-81,62,-73.4,74,2,'e','Artesanías de Colombia',0xb0552a,'tienda'],[-81,76,-73.4,87.4,2,'e','Librería',0x2d3f5e,'tienda'],
 [-81,2,-73.4,14,2,'e','Envío de equipaje',0x35506b,'servicio'],
 [-6,-54,8,-47.6,1,'s','Café Quindío',0x8c3b24,'cafe'],[8,-54,24,-47.6,1,'s','SIM y wifi',0x1c5d86,'servicio'],
 [-20.6,-42,-14.8,-30,1,'e','Cambio de moneda',0x1d4e6b,'servicio'],[-20.6,20,-14.8,30,1,'e','El Corral',0xb3262a,'comida'],[-20.6,56,-14.8,68,1,'e','Dunkin\'',0xe5631f,'cafe'],[-20.6,69,-14.8,81,1,'e','Farmacia',0x2b7a4b,'tienda'],
 [-52,47.6,-38,57.6,3,'s','El Corral',0xb3262a,'comida'],[-38,47.6,-24.6,57.6,3,'s','Frisby',0xd8232a,'comida'],[-57,72,-41,81.4,3,'n','Sandwich Qbano',0xd9542b,'comida'],[-41,72,-24.6,81.4,3,'n','Kokoriko',0xe0a11d,'comida']
]
const cota=n=>[F1,F1,F2,F3][n]
for(const [u0,v0,u1,v1,n,cara,,,tipo] of locales){
 // El mostrador queda 1,2 m adentro del frente abierto; lo demás es macizo.
 const y=cota(n),h=n===3?3.6:n===1?5:4.1
 if(cara==='n')caja(u0,v0+1.2,u1,v1,y,y+h)
 if(cara==='s')caja(u0,v0,u1,v1-1.2,y,y+h)
 if(cara==='e')caja(u0,v0,u1-1.2,v1,y,y+h)
 if(tipo!=='tienda'){
  if(cara==='n')caja(u0+1.4,v0+.35,u1-.5,v0+.95,y,y+1.06)
  if(cara==='s')caja(u0+1.4,v1-.95,u1-.5,v1-.35,y,y+1.06)
  if(cara==='e')caja(u1-.95,v0+1.4,u1-.35,v1-.5,y,y+1.06)
 }
 const w=.16
 if(cara!=='e'){for(const u of [u0,u1])caja(u-w,v0,u+w,v1,y,y+h)}else for(const v of [v0,v1])caja(u0,v-w,u1,v+w,y,y+h)
}

// --- Columnas -----------------------------------------------------------------
export const columnas=[]
const columna=(u,v,y0,y1,r=.52)=>{columnas.push([u,v,y0,y1,r]);caja(u-r,v-r,u+r,v+r,y0,y1)}
for(let u=43;u<214;u+=14.2){if(!(u>33&&u<68))columna(u,-46,F1,TECHO+1.2);columna(u,-52.6,F2,TECHO+1.2)}
for(const v of [-7,8,22.5,36.5,50.5,64.5,83])columna(-16.6,v,F2,v>43?F3-.5:TECHO+1.2)
for(const v of [-7,25.6,40,77])columna(-69,v,F2,TECHO+1.2)
for(const v of [-24,-9,6,34,49,83.6])columna(-12.6,v,F1,F2-.5,.42)
for(const [u,v] of [[-2,-37],[24,-54],[-22,-13]])columna(u,v,F2,TECHO+1.2,.6)

// --- Filtros ------------------------------------------------------------------
// Vidrio esmerilado curvo de Salidas Internacionales y torniquetes.
export const vidrioIntl=[[16.6,-52.4],[16.6,-49.8],[9,-41.6],[0,-36.2],[-8,-31.4],[-12.4,-24.6],[-16,-20.6],[-27,-23.6],[-35,-27.6]]
for(let i=1;i<vidrioIntl.length;i++)tabique(vidrioIntl[i-1],vidrioIntl[i],F2,F2+2.7)
export const torniquetes=[]
for(let v=-68;v<-52.5;v+=1.55)torniquetes.push([16.6,v,'u'])
for(let u=-79.6;u<-64.6;u+=1.55)torniquetes.push([u,-13,'v'])
tabique([16.6,-69],[16.6,-52.4],F2,F2+1.4);tabique([-81,-12.9],[-63.6,-13.4],F2,F2+1.4)
export const bloqueNal=[[-63.6,-13.4],[-47.4,-18.6],[-35,-27.6],[-59,-46]]
for(let i=0;i<4;i++)tabique(bloqueNal[i],bloqueNal[(i+1)%4],F2,TECHO)
// Cierres de fondo del nivel 2.
tabique([-81,87.6],[0,87.6],F2,TECHO);tabique([-81,-12.6],[-81,87.6],F2,TECHO);tabique([215.9,-69],[215.9,NORTE],F2,TECHO)

// --- Llegadas -----------------------------------------------------------------
tabique([-14.8,-47.6],[-14.8,87.6],F1,F2-.6);tabique([-14.8,-47.6],[27.5,-47.6],F1,F2-.6);tabique([27.5,-47.6],[29.5,-44.9],F1,F2-.6)
tabique([29.5,-44.9],[184.8,-44.9],F1,F2-.6);tabique([184.8,-44.9],[184.8,-42.8],F1,F2-.6);tabique([184.8,-42.8],[215.9,-42.8],F1,F2-.6)
tabique([215.9,-42.8],[215.9,NORTE],F1,F2-.6);tabique([-14.8,87.6],[0,87.6],F1,F2-.6)
// Salidas de pasajeros, con baranda para quienes esperan.
export const salidas1=[{u:140,v:-44.9,eje:'u',texto:'Llegadas Internacionales'},{u:-14.8,v:12,eje:'v',texto:'Llegadas Nacionales'}]
export const vallas=[[[133,-41.4],[137.4,-41.4]],[[142.6,-41.4],[147,-41.4]],[[-11,5],[-11,9.6]],[[-11,14.4],[-11,19]]]
for(const [a,b] of vallas)tabique(a,b,F1,F1+1)
export const modulos1=[[57,-41.6,68,-40.2,'Taxis autorizados'],[93,-41.6,103,-40.2,'Alquiler de carros'],[117,-41.6,127,-40.2,'Hoteles y turismo']]
for(const [a,b,c,d] of modulos1)caja(a,b,c,d,F1,F1+1.1)
export const cajeros=[]
for(let i=0;i<5;i++)cajeros.push([-14.2,-26+i*1.5])
caja(-14.8,-27,-13.7,-19,F1,F1+2.1)

// --- Mobiliario ---------------------------------------------------------------
export const informacion=[[-26,-8,F2],[205,-54,F2],[4,-41,F1]]
for(const [u,v,y] of informacion)caja(u-1.8,v-1.2,u+1.8,v+1.2,y,y+1.1)
// Bancas: [u,v,ángulo,puestos,y]
export const bancas=[]
const banca=(u,v,a,n,y)=>{bancas.push([u,v,a,n,y]);const l=n*.31,c=abs(cos(a))>.5;caja(u-(c?l:.35),v-(c?.35:l),u+(c?l:.35),v+(c?.35:l),y,y+.85)}
for(const v of [2,10,16])banca(-3,v,PI/2,5,F2)
// Vestíbulo central, entre las dos alas.
banca(-22,-17.4,.1,6,F2);banca(-3.4,-17,PI/2,5,F2);banca(-34,-16.6,.1,6,F2);banca(26,-63.4,0,6,F2)
for(const u of [92,128,164])banca(u,-49.4,0,6,F2)
for(const u of [58,156,170,200])banca(u,-34.4,0,6,F1)
for(const v of [6,50,58,66])banca(-1.4,v,PI/2,5,F1)
for(const v of [-2,18])banca(-70.8,v,PI/2,5,F2)
// Mesas de la terraza y de los cafés.
export const mesas=[]
for(let u=-58;u<-22;u+=4.1)for(const v of [61.4,64.8,68.2])mesas.push([u,v,F3])
for(const u of [36.4,40,46.6,53.6,61,64.8])mesas.push([u,-52.4,F2])
for(const v of [25,31,39,45])mesas.push([-71.2,v,F2])
for(const [u,v,y] of mesas)caja(u-.38,v-.38,u+.38,v+.38,y,y+.75)
// Filas: zigzag de cintas frente a los counters. [u0,v0,u1,v1,carriles,cara]
export const filas=[]
// Sentido de cada carril: verdadero si avanza de u0 a u1.
export const ida=(q,i)=>q.cara>0?i%2===0:i%2===1
const cola=(u0,v0,u1,v1,carriles,cara)=>filas.push({u0,v0,u1,v1,carriles,cara})
for(const [a,b] of [[56,70],[75,89],[95,109],[114,128],[133,147],[152,166],[172,186],[190,204]])cola(a,-62.9,b,-57.7,4,1)
for(const [i,[u0,v0,u1,v1]] of islas.entries()){
 const m=(u0+u1)/2
 if(i)for(const [a,b] of [[u0+2,m-1.5],[m+1.5,u1-2]])cola(a,v0-1.3,b,v0+1.4,2,-1)
 else for(const [a,b] of [[u0+2,m-1.5],[m+1.5,u1-2]])cola(a,v0-3.6,b,v0+1.2,3,-1)
 for(const [a,b] of [[u0+2,m-1.5],[m+1.5,u1-2]])cola(a,v1-1.2,b,v1+(i?1.4:3.2),i?2:3,1)
}
for(const q of filas){
 const paso=(q.v1-q.v0)/q.carriles
 q.lineas=[]
 for(let i=0;i<=q.carriles;i++){
  const v=q.v0+i*paso,corte=1.15
  // Alternan el extremo abierto para formar la serpentina; la del frente abre
  // donde termina el último carril y la de atrás donde empieza el primero.
  const n=q.carriles,frente=q.cara>0?0:n,borde=i===0||i===n
  const alU1=!borde?i%2===0:i===frente?ida(q,q.cara>0?0:n-1):!ida(q,q.cara>0?n-1:0)
  q.lineas.push([alU1?q.u0:q.u0+corte,v,alU1?q.u1-corte:q.u1,v])
 }
 for(const [a,b,c,d] of q.lineas)tabique([a,b],[c,d],F2,F2+.95)
}

// Papeleras y materas.
export const papeleras=[[30,-56,F2],[70,-52,F2],[111,-46,F2],[147,-46,F2],[185,-48,F2],[-11,-2,F2],[-22,31,F2],[-12,44,F2],[-12,86,F2],[52,-34,F1],[88,-34,F1],[132,-34,F1],[-2,20,F1],[-2,36,F1]]
export const materas=[[-5,6,F2],[-5,14,F2],[72,-37,F2],[149.4,-46.6,F2],[-30,83,F3],[-55,60,F3],[-1.6,-12,F2],[214,-36,F2],[-79.6,17,F2],[-12.8,28,F1],[60,-43.6,F1],[-28,-17.2,F2],[22.4,-66.8,F2],[-44,-13.2,F2]]
for(const [u,v,y] of papeleras)caja(u-.22,v-.22,u+.22,v+.22,y,y+.95)
for(const [u,v,y] of materas)caja(u-.42,v-.42,u+.42,v+.42,y,y+1.1)
// Pies de los tableros de llegadas que se apoyan junto a la fachada.
for(const [u,v] of [[150.9,-33.36],[153.7,-33.36],[-1.26,33.5],[-1.26,36.1]])caja(u-.1,v-.1,u+.1,v+.1,F1,F1+2.2)
for(const a of ascensores){
 const q=[[a.u-SEMI,a.v-SEMI],[a.u+SEMI,a.v-SEMI],[a.u+SEMI,a.v+SEMI],[a.u-SEMI,a.v+SEMI]]
 for(let i=0;i<4;i++){const b=q[i],c=q[(i+1)%4],n=[c[1]-b[1],b[0]-c[0]];if(n[0]*a.n[0]+n[1]*a.n[1]<=0)tabique(b,c,F1,a.paradas.at(-1)+3)}
}
// --- Índice de colisiones -----------------------------------------------------
const celdas=new Map(),LADO=8,clave=(i,j)=>i*4096+j
const meter=(o,u0,v0,u1,v1)=>{
 for(let i=floor(u0/LADO);i<=floor(u1/LADO);i++)for(let j=floor(v0/LADO);j<=floor(v1/LADO);j++){
  const k=clave(i,j);if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push(o)
 }
}
for(const c of cajas)meter({c},c[0]-.5,c[1]-.5,c[2]+.5,c[3]+.5)
for(const s of tabiques)meter({s},min(s[0],s[2])-.5,min(s[1],s[3])-.5,max(s[0],s[2])+.5,max(s[1],s[3])+.5)
// Radio del cuerpo r a la cota de los pies y.
export function chocaT1(u,v,r,y){
 for(const a of ascensores)if(puertaCerrada(a,u,v,r,y))return 1
 for(const {c,s} of celdas.get(clave(floor(u/LADO),floor(v/LADO)))??[]){
  const y0=c?c[4]:s[4],y1=c?c[5]:s[5]
  if(y1<y+.32||y0>y+1.6)continue
  if(c){
   const a=max(c[0]-u,0,u-c[2]),b=max(c[1]-v,0,v-c[3])
   if(a*a+b*b<r*r)return 1
  }else{
   const du=s[2]-s[0],dv=s[3]-s[1],t=max(0,min(1,((u-s[0])*du+(v-s[1])*dv)/(du*du+dv*dv||1)))
   if(hypot(u-s[0]-t*du,v-s[1]-t*dv)<r*.8+.04)return 1
  }
 }
 return 0
}
// Muros a ras para lo que se mueve afuera (carros): [x,z,X,Z] por tramo.
export const murosExteriores=()=>tramosFachada.filter(t=>t[4]===1).map(([a,b,c,d])=>[...aMundo(a,b),...aMundo(c,d)])

// Adentro de la terminal, a más de 40 cm del vidrio, también en la curva.
export const enRecinto=(u,v)=>{
 if(!(dentro(suelo1,u,v)||dentro(suelo2,u,v)))return false
 for(let i=1;i<fachada.length;i++){
  const [a,b]=fachada[i-1],[c,d]=fachada[i],x=c-a,y=d-b,t=max(0,min(1,((u-a)*x+(v-b)*y)/(x*x+y*y)));if(hypot(u-a-t*x,v-b-t*y)<.4)return false
 }
 return true
}
// Contorno de la losa de Salidas: la fachada con las muescas de los vacíos.
export const losa2=(()=>{
 const p=[[215.9,NORTE]]
 for(const [a,b,c,d] of [vacios[2],vacios[1],vacios[0]])p.push([c,d],[c,b],[a,b],[a,d])
 p.push([32.6,-32.5],[26.4,-31.7],...vacioEsquina.slice(4),vacioEsquina[0],[8.9,-21.5],[3.4,-13.3],[.8,-6],[0,0])
 const [a,b,c,d]=vacios[3];p.push([c,b],[a,b],[a,d],[c,d],[0,87.6],...suelo2.slice(fachada.length))
 return p
})()

// Local de comida cuyo mostrador está al alcance, para comprar con E.
const cartas={'Crepes & Waffles':'crepeDorado','Dunkin\'':'donaDorado','El Corral':'hamburguesaDorado','Frisby':'polloDorado','Kokoriko':'polloDorado','Sandwich Qbano':'sandwichDorado'}
export function comidaCerca(u,v,y){
 for(const [u0,v0,u1,v1,n,cara,nombre,,tipo] of locales){
  if(tipo!=='cafe'&&tipo!=='comida'||abs(cota(n)-y)>.6)continue
  const d=cara==='n'?v0-v:cara==='s'?v-v1:u-u1,s=cara==='e'?v:u,[a,b]=cara==='e'?[v0,v1]:[u0,u1]
  if(d>-.4&&d<1.9&&s>a&&s<b){
   const [x,z]=aMundo(cara==='e'?u1:u,cara==='n'?v0:cara==='s'?v1:v)
   return {tipo:cartas[nombre]??'cafeDorado',local:nombre,x,z}
  }
 }
 return null
}


// --- COUNTERS: estorbos de la operación ----------------------------------------
// Van después del índice, así que cada caja se registra aquí mismo.
const estorboOp=(u0,v0,u1,v1,y0,y1)=>{const c=caja(u0,v0,u1,v1,y0,y1);meter({c},c[0]-.5,c[1]-.5,c[2]+.5,c[3]+.5)}
// El cuerpo de los counters: antes el choque empezaba medio metro adentro.
estorboOp(53,COUNTER_N-.56,207,COUNTER_N+.02,F2,F2+1.1)
for(const [u0,v0,u1,v1] of islas){estorboOp(u0,v0+3.38,u1,v0+3.96,F2,F2+1.1);estorboOp(u0,v1-3.96,u1,v1-3.38,F2,F2+1.1)}
// Pendones y medidores de equipaje de mano, al costado de cada fila: [u,v,cara,fila].
export const pendonesOp=[],medidoresOp=[]
for(const [i,q] of filas.entries()){
 const afuera=q.cara>0?q.v1-.55:q.v0+.55,junto=q.cara>0?q.v0+1:q.v1-1
 pendonesOp.push([q.u0-.8,afuera,q.cara,i]);estorboOp(q.u0-1.13,afuera-.25,q.u0-.47,afuera+.25,F2,F2+2)
 // En las islas el paso entre filas es angosto: el medidor sólo va en la primera.
 if(q.v1-q.v0>4&&(q.v0<-50||q.u0<-50)){medidoresOp.push([q.u0-.85,junto,q.cara,i]);estorboOp(q.u0-1.18,junto-.5,q.u0-.52,junto+.5,F2,F2+1.5)}
}
// Carritos portaequipaje anidados junto al tabique de Llegadas: [u0,v,cuántos].
export const carritosOp=[[33.6,-44.3,16],[88,-44.3,11]]
for(const [u,v,n] of carritosOp)estorboOp(u-.6,v-.35,u+n*.26+.5,v+.35,F1,F1+1.05)
// --- LOCALES: mobiliario añadido -----------------------------------------------
// Todo lo que estorba al caminar y no estaba en la planta original. El dibujo
// de elDoradoMobiliario.js lee estas mismas listas.
const cajaL=(u0,v0,u1,v1,y0,y1)=>{const c=caja(u0,v0,u1,v1,y0,y1);meter({c},c[0]-.5,c[1]-.5,c[2]+.5,c[3]+.5);return c}
for(const [u0,v0,u1,v1,n,cara,,,tipo] of locales){
 // Ejes del frente: s a lo largo y d hacia adentro, como en el dibujo.
 const y=cota(n),l=cara==='e'?v1-v0:u1-u0
 const meterL=(a,b,d,e,h)=>cara==='n'?cajaL(u0+a,v0+d,u0+b,v0+e,y,y+h):cara==='s'?cajaL(u0+a,v1-e,u0+b,v1-d,y,y+h):cajaL(u1-e,v0+a,u1-d,v0+b,y,y+h)
 if(tipo==='tienda'){meterL(.16,l*.3+.03,0,1.2,2.7);meterL(l*.7-.03,l-.16,0,1.2,2.7)} // vitrinas a los lados de la entrada
 else meterL(.2,1.34,.3,1.2,2) // nevera, panera, costales o tótem junto a la barra
}
// Papeleras triples: cada punto se alarga sobre el eje que no corta el paso.
export const ejePapelera=(u,v)=>[-11,-2,111,147].includes(u)?'v':'u'
for(const [u,v,y] of papeleras){const e=ejePapelera(u,v)==='u';cajaL(u-(e?.66:.24),v-(e?.24:.66),u+(e?.66:.24),v+(e?.24:.66),y,y+1.05)}
// Terraza: barras altas junto a la baranda, jardineras, basuras y sillas de bebé.
export const barrasAltas=[...[-60,-50.4,-40.8,-31.2].map(u=>[u,43.95,u+7,43.95]),[-20.55,45.6,-20.55,51],[-20.55,52.4,-20.55,57.8]]
for(const [a,b,c,d] of barrasAltas)a===c?cajaL(a-.8,b,a+.22,d,F3,F3+1.08):cajaL(a,b-.22,c,b+.8,F3,F3+1.08)
export const jardineras=[[-47.75,62.2,67.4],[-35.45,62.2,67.4]]
for(const [u,a,b] of jardineras)cajaL(u-.21,a,u+.21,b,F3,F3+1.2)
export const estacionesBasura=[[-38,58.03,1],[-41,71.6,-1]] // último valor: hacia dónde abre en v
for(const [u,v] of estacionesBasura)cajaL(u-.95,v-.28,u+.95,v+.28,F3,F3+1.3)
export const sillasBebe=[[-39.5,58.05,1],[-40.12,58.05,1],[-42.5,71.58,-1],[-43.12,71.58,-1]]
for(const [u,v] of sillasBebe)cajaL(u-.26,v-.27,u+.26,v+.27,F3,F3+1)
// Servicios sueltos de los dos pisos de abajo.
export const puntosCarga=[[-3.4,-14.5,F2],[94.7,-49.4,F2],[60.7,-34.4,F1],[-1.4,54,F1]]
for(const [u,v,y] of puntosCarga)cajaL(u-.32,v-.32,u+.32,v+.32,y,y+1.1)
export const dispensadoras=[[-14.72,-17.7,3,F1],[-80.95,18.4,2,F2]] // u de la espalda, v inicial, cuántas
for(const [u,v,n,y] of dispensadoras)cajaL(u,v,u+.8,v+n,y,y+1.95)
export const telefonos=[-14.76,-13.4,-11.6,F1],buzon=[-14.35,-10.7,F1]
cajaL(telefonos[0],telefonos[1],telefonos[0]+.45,telefonos[2],F1,F1+2);cajaL(buzon[0]-.27,buzon[1]-.27,buzon[0]+.27,buzon[1]+.27,F1,F1+1.35)
export const carritos=[[62.3,-33.9,0,7,F1],[188.4,-33.9,0,8,F1],[-1.15,82.9,PI/2,7,F1]] // u, v, sentido y cuántos encajados
for(const [u,v,a,n,y] of carritos){const l=.95+.27*(n-1);a?cajaL(u-.32,v-.05,u+.32,v+l,y,y+1.05):cajaL(u-.05,v-.32,u+l,v+.32,y,y+1.05)}
export const stands=[[38,-36.2,F1]]
for(const [u,v,y] of stands)cajaL(u-1.5,v-.95,u+1.5,v+.95,y,y+1.15)
