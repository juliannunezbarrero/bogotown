// Entre la Carrera 60 y el canal: sede principal, plazoleta y parqueadero del Centro de Alto Rendimiento, Plaza de
// los Artesanos y campo de golf público de nueve hoyos. Las canchas, la nave y la pista del Centro están en
// deportesSalitre.js y parquesSalitre.js; las mallas, en source/predios/cerramientos/carrera60.json. Los lagos del
// golf son de las celdas.
import {tools} from './parquesSalitre.js'
import {explanada,bahias} from './predioPolicia.js'
import {pared,tapa,rect} from './deportesSalitre.js'
import {cupo} from './cupos.js'
const {hypot,min,max,ceil,floor,round,cos,sin,atan2,abs,PI}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
const contiene=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const ladrillo='#d9a184',claro='#c9c5ba',vidrio='#3e4a4d',verde='#5f8a52',teja='#d99a80'
const PASTO=.17,PISO=.2,GIRO=-.476

// ---------- Centro de Alto Rendimiento ----------
// Volúmenes de la sede: [huella, alto, cubierta, muro]. De ladrillo, salvo el vestíbulo y la galería de vidrio.
export const sede=[
 [[[-2549.2,3500.7],[-2495.5,3473],[-2478.9,3505.4],[-2532.5,3533]],9,'#8b8a84','ladrillo'],
 [[[-2523.7,3529.6],[-2478.9,3505.4],[-2472,3518.8],[-2517,3543]],6.2,'#aaaca8','ladrillo'],
 [[[-2517,3543],[-2472,3518.8],[-2463.3,3535.6],[-2508.8,3558.6]],7.6,'#8f9294','ladrillo'],
 [[[-2487.1,3489.4],[-2467.5,3479.3],[-2445.6,3522],[-2463.3,3535.6]],5,'#8d9a9b','vidrio'],
 [[[-2500.7,3565.7],[-2459.8,3544.6],[-2454.6,3554.8],[-2495.5,3575.8]],4.6,'#cdd3d1','vidrio']]
export const piscina=[[-2538,3557.9],[-2528.9,3553.2],[-2522.3,3566],[-2531.4,3570.7]]
const terraza=[[-2538.3,3545],[-2522.8,3537],[-2508.5,3560.5],[-2521,3568.6],[-2529.5,3552]]
// Patio de ladrillo con galería alrededor, plaza de abajo y explanada gris.
export const patio=[[-2467,3479],[-2426.8,3457.9],[-2396.5,3515.9],[-2435.2,3536.5]]
export const plaza=[[-2430.1,3541],[-2395.8,3523.4],[-2375.9,3562],[-2412,3580.5]]
const explanadaGris=[[-2412,3580.5],[-2375.9,3562],[-2367,3577.5],[-2341,3594.6],[-2347.4,3611],[-2374.6,3597.6],[-2392.5,3587.5]]
export const asfalto=[[-2513,3601.5],[-2505,3594.5],[-2492,3599.5],[-2461,3606.6],[-2436,3593.4],[-2416,3587.7],[-2394.5,3591.4],[-2332,3630],[-2314,3636],[-2269,3659.5],[-2252,3670],[-2240,3690],[-2243,3712],[-2262,3725.5],[-2366,3675],[-2434,3639.5],[-2474,3618.6],[-2490,3627]]
const islas=[[[-2459.6,3614.5],[-2450.3,3609.2],[-2441.4,3615.8],[-2439.2,3623.1],[-2449.1,3624.5]],[[-2439,3605.3],[-2432.3,3600.4],[-2421.5,3606.9],[-2420.5,3615.6],[-2430,3615.2]]]
const cajones=[[[-2437.5,3623.9],[-2382.5,3650.6]],[[-2419.8,3601.9],[-2357.5,3634]],[[-2341.5,3676],[-2276.6,3709]],[[-2314,3659.5],[-2262,3687.5]]]

// ---------- Plaza de los Artesanos ----------
// Ocho carpas blancas de 25 m. Las siete primeras son huellas de Catastro; la octava sale de OpenStreetMap.
export const carpas=[[[-2559.2,2869.6],[-2581.5,2880.9],[-2592.7,2858.6],[-2570.4,2847.3]],[[-2606.7,2891.9],[-2630.1,2904.3],[-2642,2880.6],[-2618.6,2868.2]],
 [[-2547,2893.7],[-2569.3,2905],[-2580.6,2882.7],[-2558.3,2871.4]],[[-2534.8,2917.8],[-2557.1,2929.1],[-2568.4,2906.8],[-2546.1,2895.5]],
 [[-2603.5,2927.7],[-2626.9,2940.1],[-2638.7,2916.4],[-2615.3,2904]],[[-2522.6,2941.9],[-2544.9,2953.2],[-2556.2,2930.9],[-2533.9,2919.6]],
 [[-2612.2,2939.6],[-2599.7,2963],[-2623.1,2975.4],[-2635.6,2952]],[[-2577,2944.6],[-2566,2968],[-2589,2979],[-2600.2,2955.6]]]
const paseo=[[-2617,2860.2],[-2603.4,2853.2],[-2546.3,2957.3],[-2562,2965.5]]
const tablado=[[-2640.3,2838.5],[-2614.7,2825.5],[-2603.4,2853.2],[-2617,2860.2]]
const mercado=[[-2593,2990],[-2560,2972],[-2546,2968],[-2541,2992],[-2541.5,3001.5],[-2576,3002.8],[-2595,3000]]
export const edificios=[
 [[[-2574.2,3033.7],[-2574.9,3004.1],[-2565,3003.7],[-2564.4,3033.4]],6.4,'#b9bbb7'],
 [[[-2564.9,3003.7],[-2529.8,3005.8],[-2529.6,3011.5],[-2564.8,3010.4]],6.4,'#9fa29f'],
 [[[-2538.9,3010.9],[-2529.6,3011.2],[-2527.9,3046.1],[-2538.2,3046.1]],6.4,'#b9bbb7']]
export const pabellon=[[-2544.8,3038.2],[-2537.6,3061.5],[-2560.9,3068.7],[-2568.7,3044.9]]
export const teatro={c:[-2536.6,2976.6],r:11.8}
const parqueo=[[-2634.4,3035],[-2603.5,3020],[-2579.5,3037],[-2576,3074.5],[-2577,3083],[-2634,3083.5]]
const cajonesArte=[[[-2632,3050],[-2582,3046]],[[-2632,3071.5],[-2582,3067.5]]]

// ---------- Campo de golf público ----------
export const golf=[[-1932,3271],[-1944.2,3126.8],[-1949.7,3115.8],[-1965.2,3109],[-1991.2,3112.6],[-2051,3107.8],[-2142,3074.8],[-2164.8,3114],[-2189.8,3100.7],[-2453,2934.8],[-2489,2991],[-2506,3017.5],[-2500,3073.4],[-2386.6,3071.7],[-2239.5,3175.6],[-2229.4,3182.4],[-2235,3192.6],[-2140,3251.8],[-1981.6,3301.4]]
// Nueve hoyos cortos: [x, z, semiejes y giro del green], areneros y salidas.
export const hoyos=[[-2194.2,3197.7,9,7,.2],[-2157.6,3169.7,6.5,9.5,.3],[-2122.8,3158.8,8,9,.8],[-2018.6,3157.9,8.5,10.5,.4],[-1975.8,3155.5,9.5,11,.4],[-2022.4,3215.3,9.5,8.5,.2],[-2053.5,3251.8,8,9,.4],[-2026.8,3264.7,6.5,7.5,.4],[-1956.2,3243.5,8,8.5,.5]]
const areneros=[[-2166,3168.4],[-2133.6,3161.5],[-2027.5,3163],[-1986,3164.2],[-1961.5,3233.2]]
const salidas=[[-2142.4,3125],[-2148.1,3198.5],[-2098.1,3184.4],[-2013.1,3187],[-1950.2,3157.5],[-2052,3228.1],[-1984.3,3244.9],[-2086.5,3260.7],[-1946,3268]]
const luces=[[-2122.8,3117.5],[-2066.6,3130],[-2016.3,3136.5],[-1968.8,3137],[-2096.7,3193.9],[-2046.9,3220.3],[-1949.3,3198.1],[-1947,3241.7]]
const practicas=[[-2508.3,2948,5,8,.5],[-2499,2972,8,7,.3]]
// Campo de tiro: salidas techadas en arco al occidente y postes altos de la red a los dos lados.
const techado=[[-2489.5,2990.5],[-2473.8,2963.6],[-2455.8,2939]]
export const redes=[[[-2486,2994],[-2241,3170]],[[-2449,2938],[-2193,3101]]]
export const casaClub=[[-2187.6,3144.5],[-2185.5,3157.9],[-2199,3160.7],[-2200.5,3151.8],[-2206.7,3147],[-2210.2,3151.8],[-2226.5,3143.6],[-2217.5,3130.6],[-2205.9,3133.6],[-2196.5,3145.4]]
const galpon=[[-2478.1,2937.3],[-2499.7,2922.8],[-2494.7,2915.3],[-2473.1,2929.8]]
const ovalo=([x,z,a,b,f],m=0,n=14)=>Array.from({length:n},(_,i)=>{const t=i*2*PI/n,u=(a+m)*cos(t)*(1+.08*sin(2*t+x)),v=(b+m)*sin(t);return [x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)]})

const propios={'-10_14':[2214807040,2214807042,2214807043],'-9_14':[2215192066],'-10_12':[2214798849,2214798850,2214798851,2214798852,2214798853,2214798854,2214798855,2214798856,2214798857,2214798858,2214798859],'-9_13':[2215187968]}
const mios=new Set(Object.values(propios).flat())
export const sustituye=(id,sector)=>propios[sector]?.includes(id)??false
// Bajo las carpas se camina: sólo chocan los parales, en murosInstitucionales.
const huellas={2214807042:sede.map(s=>s[0]),2214798857:edificios.map(e=>e[0]),2214798858:[pabellon],2215187968:[casaClub],2214798859:[galpon],
 2214798856:[Array.from({length:12},(_,i)=>[teatro.c[0]+teatro.r*cos(i*PI/6),teatro.c[1]+teatro.r*sin(i*PI/6)])]}
export const huellasNacional=p=>mios.has(p)?huellas[p]??[]:undefined
// Predios con piso base de pasto, sin andén ni mobiliario de calle.
export const predioCAR=[[-2622,3106],[-2611,3335],[-2605,3474],[-2602,3489],[-2591,3507],[-2581,3520],[-2574.5,3532],[-2568.5,3549],[-2565,3560],[-2559,3573],[-2550.5,3582],[-2538.5,3595],[-2494,3617.5],[-2402,3664.5],[-2370.5,3680],[-2303,3714.5],[-2262,3738],[-2237,3712],[-2234,3690],[-2248,3666],[-2272,3650],[-2320,3626],[-2262,3520],[-2160,3400],[-2140,3256],[-2237,3195],[-2230,3185],[-2387,3075],[-2502,3076]]
export const predioArte=[[-2657.6,2834],[-2655.4,2853],[-2649,2894],[-2645,2928],[-2643.4,2966],[-2640.6,2992],[-2636.2,3037],[-2635.6,3084.5],[-2570,3086],[-2560,3071],[-2526.5,3062.5],[-2519,3046],[-2518.5,2990],[-2515.5,2964],[-2520,2938],[-2534,2905],[-2548,2868],[-2561,2842],[-2585,2824.5],[-2625,2822.5]]
const explanadaArte=[[-2639.5,2966],[-2613,2977],[-2600.5,2955.5],[-2577,2944],[-2565,2969],[-2560,2972],[-2593,2990],[-2595,3000],[-2576,3002.8],[-2576,3034],[-2603.5,3020],[-2634.4,3035]]
const enPasto=(x,z)=>contiene(golf,x,z)||contiene(predioCAR,x,z)||contiene(predioArte,x,z)
const orilla=(x,z)=>{let m=Infinity;for(let i=0;i<golf.length;i++){const [a,b]=golf[i],[c,e]=golf[(i+1)%golf.length],u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
const claros=[explanadaArte,...sede.map(s=>s[0]),piscina,terraza,patio,plaza,explanadaGris,asfalto,...carpas,...edificios.map(e=>e[0]),pabellon,paseo,tablado,mercado,parqueo,casaClub,galpon]
const enCampoTiro=(x,z)=>contiene([redes[0][0],redes[0][1],redes[1][1],redes[1][0]],x,z)
// ¿El andén de este sardinel, con sus 2,5 m, pisa el asfalto del parqueadero?
function sobreAsfalto(a,b,n,k,l){
 for(let i=0,t=max(1,ceil(l));i<=t;i++)for(const s of [0,.5,1]){const p=mix(a,b,i/t);if(contiene(asfalto,(p[0]+n[0]*s)/k,(p[1]+n[1]*s)/k))return true}
 return false
}
export function arboladoOnce(id,d){
 const [i,j]=id.split('_').map(Number)
 if(i<-10||i>-8||j<12||j>15)return
 d[3]=d[3].filter(([x,z])=>(islas.some(q=>contiene(q,x,z))||!claros.some(q=>contiene(q,x,z)))&&!hoyos.some(h=>hypot(x-h[0],z-h[1])<max(h[2],h[3])+3)&&hypot(x-teatro.c[0],z-teatro.c[1])>teatro.r+5&&!enCampoTiro(x,z)&&!(contiene(golf,x,z)&&orilla(x,z)>9&&round(abs(x*7+z*3))%9))
 // Los greens genéricos de la celda se dibujan aquí con su forma.
 d[2]=d[2].filter(([t,r])=>t!==4||!contiene(golf,...medio(r)))
 // Los corredores del parqueadero no llevan andén: sus sardineles, aún en decímetros, se cortan donde entran.
 if(j>=14)d[4]=(d[4]??[]).flatMap(t=>{
  const k=abs(t[0]?.[1])>9000?10:1,sale=[];let tramo=[]
  const cierra=()=>{if(tramo.length>1)sale.push(tramo);tramo=[]}
  for(let i=1;i<t.length;i++){
   const [a,b]=[t[i-1],t[i]],l=dist(a,b)/k,n=l>.05?[-(b[1]-a[1])/l*2.5,(b[0]-a[0])/l*2.5]:[0,0]
   const pasos=sobreAsfalto(a,b,n,k,l)
   if(!pasos){if(!tramo.length)tramo.push(a);tramo.push(b)}else cierra()
  }
  cierra();return sale
 })
 if(!d[0].carrera60){const previo=d[0].sinAnden;d[0].sinAnden=(x,z)=>previo?.(x,z)||enPasto(x,z);d[0].tonoPasto??=0x99d49d;d[0].carrera60=true}
}
export const parqueaderos=[{id:'alto.rendimiento',suelo:PISO,cupos:[]},{id:'plaza.artesanos',suelo:PISO,cupos:[]}]
for(const [n,filas] of [cajones,cajonesArte].entries())for(const [a,b] of filas){
 const l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of [-1,1])for(let i=0;(i+1)*2.6<=l;i++){const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f;parqueaderos[n].cupos.push(cupo(x,z,atan2(-v[0]*f,v[1]*f),{ocupado:(i*31+round(abs(x+z))*13)%23<10}))}
}
const postesRed=redes.flatMap(([a,b])=>{const n=ceil(dist(a,b)/15);return Array.from({length:n+1},(_,i)=>mix(a,b,i/n))})
const parales=q=>[...q,...q.map((p,i)=>mix(p,q[(i+1)%4],.5))]
// Pilares interiores de la galería del patio, cada 6 m.
const pilares=(()=>{const c=medio(patio),q=patio.map(p=>mix(p,c,.13)),r=[];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],n=round(dist(a,b)/6);for(let j=0;j<n;j++)r.push(mix(a,b,j/n))}return r})()
export function murosInstitucionales(id,poner){
 const aqui=p=>celdaDe(p)===id,muro=(a,b)=>{const m=mix(a,b,.5);if(aqui(m))poner(...m,dist(a,b),.3,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const p of [...carpas.flatMap(parales),...pilares])if(aqui(p))poner(...p,.4,.4,0)
 for(const p of [...postesRed,...luces])if(aqui(p))poner(...p,.5,.5,0)
 for(let i=1;i<techado.length;i++)muro(techado[i-1],techado[i])
 for(let i=0;i<4;i++)muro(piscina[i],piscina[(i+1)%4])
}

// ---------- Dibujo ----------
const haciaAfuera=(a,b,m)=>(b[0]-a[0])*(m[1]-a[1])-(b[1]-a[1])*(m[0]-a[0])>0
function muros(k,q,y,a,b,col,mat){const m=medio(q);for(let i=0;i<q.length;i++){const p=q[i],e=q[(i+1)%q.length];pared(k,...(haciaAfuera(p,e,m)?[p,e]:[e,p]),y,a,b,b,col,mat)}}
function lados(q,f){const m=medio(q);for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=dist(a,b),s=haciaAfuera(a,b,m)?1:-1,o=[(b[1]-a[1])/l*s,-(b[0]-a[0])/l*s];f(a,b,l,atan2(b[1]-a[1],b[0]-a[0]),(d,e=0)=>[a[0]+(b[0]-a[0])*d/l+o[0]*e,a[1]+(b[1]-a[1])*d/l+o[1]*e])}}
const cotaMayor=(k,q)=>Math.max(...q.map(p=>k.altura(...p)))
function volumen(k,[q,alto,cubierta,tipo='ladrillo'],fondo=-3){
 const y=cotaMayor(k,q)+.15
 if(tipo==='vidrio'){
  muros(k,q,y,fondo,.7,claro);muros(k,q,y,.7,alto,vidrio,'glass')
  if(k.n)lados(q,(a,b,l,f,P)=>{const n=max(1,round(l/3.2));for(let i=0;i<=n;i++)k.segment(P(l*i/n,.05),y-.3,P(l*i/n,.05),y+alto,.08,'#cfd3d0')})
 }else{
  muros(k,q,y,fondo,alto+.35,ladrillo,'clay')
  if(k.n)lados(q,(a,b,l,f,P)=>{if(l<9)return;const n=round(l/6);for(let i=0;i<n;i++)k.box(P((i+.5)*l/n,.04),y+alto-2.3,l/n-1.1,1.5,.1,vidrio,f,'glass')})
 }
 tapa(k,q,y+alto,cubierta);return y
}
function* sedeDibujo(k){
 for(const s of sede){volumen(k,s);yield}
 if(k.n){
  // Chimeneas de la franja central y costillas de las dos cubiertas de vidrio.
  const y=cotaMayor(k,sede[1][0]);for(let i=0;i<5;i++)k.box(mix([-2512,3530],[-2488,3517.5],i/4),y+6,1.1,1.9,3.2,'#c98f73',GIRO,'clay')
  for(const [q,n,h,lado] of [[sede[3][0],12,5.05,3],[sede[4][0],8,4.65,1]]){const g=cotaMayor(k,q)+.15+h;for(let i=0;i<=n;i++)k.segment(mix(q[0],q[lado],i/n),g,mix(q[4-lado],q[2],i/n),g,.1,'#e2e5e2')}
 }
 yield
 // Piscina exterior sobre su terraza de ladrillo.
 yield* explanada(k,terraza,PISO,teja,'pavers')
 k.ground(rect(medio(piscina),12.8,17,GIRO),PISO+.02,'#d8c9b4','paving',true)
 k.ground(piscina,PISO+.07,'#3f93b8','solid',true);if(k.agua!=='solid')k.ground(piscina,PISO+.1,0xffffff,k.agua,true)
 if(k.n)lados(piscina,(a,b)=>k.segment(a,PISO+.12,b,PISO+.12,.16,'#e6e4dc',true))
 yield
}
function* patioDibujo(k){
 yield* explanada(k,patio,PISO,teja,'pavers');yield* explanada(k,plaza,PISO,teja,'pavers');yield* explanada(k,explanadaGris,PISO-.01,'#b3b0a8','paving')
 // Galería cubierta alrededor del patio y pasos techados hacia la plaza y la nave.
 const c=medio(patio),y=cotaMayor(k,patio)+PISO,q=patio.map(p=>mix(p,c,.13))
 for(let i=0;i<4;i++){const j=(i+1)%4;tapa(k,[patio[i],patio[j],q[j],q[i]],y+3.3,'#a9876f');for(const [a,b] of [[q[i],q[j]],[patio[j],patio[i]]]){pared(k,a,b,y,2.9,3.3,3.3,claro);pared(k,b,a,y,2.9,3.3,3.3,claro)}}
 yield
 if(k.n){for(const p of pilares)k.box(p,k.altura(...p)-.2,.4,y+3-k.altura(...p),.4,claro,GIRO);yield}
 for(const [a,b,w] of [[[-2425.5,3493.2],[-2401.3,3449.7],4.6],[[-2418.6,3524],[-2409.4,3541.6],6]]){
  const f=atan2(b[1]-a[1],b[0]-a[0]),n=ceil(dist(a,b)/6);k.box(mix(a,b,.5),y+3.4,dist(a,b),.3,w,'#9da3a5',f)
  if(k.n)for(let i=0;i<=n;i++)for(const s of [-1,1]){const p=mix(a,b,i/n),e=[p[0]-sin(f)*s*(w/2-.3),p[1]+cos(f)*s*(w/2-.3)];k.segment(e,k.altura(...e)-.2,e,y+3.4,.13,claro)}
 }
 // Franjas claras donde la plaza baja a la explanada.
 for(let i=0;i<4;i++)k.strip(mix(plaza[3],plaza[0],.02+i*.012),mix(plaza[2],plaza[1],.02+i*.012),.42,PISO+.03+i*.01,i%2?'#cfc6b2':'#bdb39e','solid',true)
 yield
}
function* parqueaderoCAR(k){
 yield* explanada(k,asfalto,PASTO-.005,'#bcbcbf','road')
 for(const q of islas){yield* explanada(k,q,PISO+.05,'#8bc682','grass');if(k.n)for(let i=0;i<q.length;i++)k.strip(q[i],q[(i+1)%q.length],.25,PISO+.07,'#d2cfc4','solid',true)}
 for(const c of cajones)yield* bahias(k,c)
}
// Carpa de membrana: mástil central, aristas tensas hacia ocho puntas y faldón ondulado.
function carpa(k,q){
 const c=medio(q),y=k.altura(...c)+.15,n=k.n===2?4:k.n?2:1,puntas=q.flatMap((p,i)=>[[p,4.2],[mix(mix(p,q[(i+1)%4],.5),c,.09),5]])
 const alto=(h,t)=>h+(10.6-h)*(.42*t+.58*t**2.6)
 for(let i=0;i<8;i++){
  const [a,ha]=puntas[i],[b,hb]=puntas[(i+1)%8]
  for(let j=0;j<n;j++){
   const t=j/n,s=(j+1)/n,A=[mix(a,c,t),alto(ha,t)],B=[mix(b,c,t),alto(hb,t)],D=[mix(b,c,s),alto(hb,s)],E=[mix(a,c,s),alto(ha,s)],v=(j===n-1?[A,B,D]:[A,B,D,E]).map(([p,h])=>k.absolute(p,y+h))
   k.b.face('solid',v,i%2?'#e6e3d8':'#dedbcf');k.b.face('solid',[...v].reverse(),'#cfcdc2')
  }
 }
 k.segment(c,y+10.4,c,y+11.3,.12,'#c9cdca')
 if(!k.n)return
 for(const [p,h] of puntas){k.segment(p,k.altura(...p)-.3,p,y+h,.13,'#cfd2cf');if(k.n===2){const o=mix(p,c,-.13);k.segment(p,y+h,o,k.altura(...o)+.1,.03,'#8f9694')}}
}
function* artesanosDibujo(k){
 yield* explanada(k,explanadaArte,PISO-.015,'#a5a5a6','road')
 for(const q of [paseo,tablado,mercado])yield* explanada(k,q,PISO,teja,'pavers')
 for(const q of carpas){k.ground(q,PISO+.01,'#c7a58f','pavers',true);carpa(k,q);yield}
 // Recuadros grises del paseo.
 if(k.n)for(let i=0;i<7;i++)lados(rect(mix([-2606,2866],[-2557,2955],(i+.5)/7),7,7,1.067),(a,b)=>k.strip(a,b,.35,PISO+.03,'#93a099','solid',true))
 yield
 // Gradas bajas de ladrillo al norte.
 for(let i=0;i<4;i++){const p=mix([-2613.5,2853],[-2619.5,2841.5],i/3);k.box(p,k.altura(...p)-.1,25,.35+.3*i,2.4,i%2?'#bf7e63':'#c98a6e',GIRO,'clay')}
 yield
 // Teatro circular con corona de losa gris.
 const {c,r}=teatro,y=k.altura(...c)+.15,n=k.n===2?24:12,P=(a,s)=>[c[0]+s*cos(a),c[1]+s*sin(a)],aro=s=>Array.from({length:n},(_,i)=>P(i*2*PI/n,s))
 muros(k,aro(r-3.2),y,-1.8,5.6,ladrillo,'clay');tapa(k,aro(r-3.2),y+5.4,'#77756f')
 yield
 for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n,m=(a+b)/2;if(m>PI*.75&&m<PI*1.5)continue;pared(k,P(b,r),P(a,r),y,3.9,4.3,4.3,claro);pared(k,P(a,r),P(b,r),y,3.9,4.3,4.3,claro);tapa(k,[P(a,r-3.2),P(a,r),P(b,r),P(b,r-3.2)],y+4.3,'#b5b8b6');if(k.n&&i%2===0)k.segment(P(a,r-.4),y-1.2,P(a,r-.4),y+3.9,.18,claro)}
 yield
 for(const e of edificios){volumen(k,e,-1.8);yield}
 yield* explanada(k,[[-2564.2,3033.2],[-2564.6,3010.6],[-2539.2,3011.2],[-2538.8,3036.6]],PISO,teja,'pavers')
 // Pabellón de cuatro aguas.
 const g=volumen(k,[pabellon,5.4,'#b9bbb7'],-1.8),m=medio(pabellon),A=pabellon.map(p=>mix(p,m,-.05))
 for(let i=0;i<4;i++){const v=[A[(i+1)%4],A[i]].map(p=>k.absolute(p,g+5.5)).concat([k.absolute(m,g+9)]);k.b.face('solid',v,i%2?'#d5dde2':'#e4eaed');k.b.face('solid',[v[1],v[0],v[2]],i%2?'#d5dde2':'#e4eaed')}
 yield
 yield* explanada(k,parqueo,PISO,'#bcbcbf','road');for(const q of cajonesArte)yield* bahias(k,q)
}
function* golfDibujo(k){
 for(const h of [...hoyos,...practicas]){
  yield* explanada(k,ovalo(h,2.6),PASTO+.012,'#8ccb78','grass');yield* explanada(k,ovalo(h),PASTO+.03,'#c2f294','grass')
  if(!k.n)continue
  const p=[h[0]+1.4,h[1]-.8],y=k.altura(...p);k.segment(p,y+.1,p,y+2.3,.022,'#f2f1ea')
  const f=[k.absolute(p,y+2.28),k.absolute(p,y+1.86),k.absolute([p[0]+.62,p[1]+.16],y+2.07)];k.b.face('solid',f,'#c8322b');k.b.face('solid',[...f].reverse(),'#c8322b')
 }
 for(const [i,[x,z]] of areneros.entries()){const q=ovalo([x,z,3.6,2,1+i*.3],0,10);k.ground(q,PASTO+.05,'#dccbab','solid',true);if(k.n===2)for(let j=0;j<10;j++)k.segment(q[j],PASTO+.04,q[(j+1)%10],PASTO+.04,.12,'#86b06c',true)}
 yield
 for(const [i,p] of salidas.entries()){const q=rect(p,4.6,4.6,-GIRO);k.ground(q,PASTO+.05,'#7fa86a','solid',true);if(k.n)lados(q,(a,b)=>k.segment(a,PASTO+.06,b,PASTO+.06,.09,'#cfcabb',true));if(i%4===3)yield}
 for(const p of luces){const y=k.altura(...p);k.segment(p,y-.3,p,y+13,.17,'#b9bdb9');k.box(p,y+12.8,2.6,.3,.5,'#d6d9d3',-GIRO)}
 yield
}
function* campoTiro(k){
 // Postes de la red y cables. La malla de abajo va con los cerramientos.
 let n=0
 for(const [a,b] of redes){const t=ceil(dist(a,b)/15);for(let i=0;i<=t;i++){
  const p=mix(a,b,i/t),y=k.altura(...p);k.segment(p,y-.4,p,y+16,.16,'#7d8a84')
  if(i){const q=mix(a,b,(i-1)/t);for(const h of k.n===2?[9.6,11.2,12.8,14.4,15.9]:k.n?[12,15.9]:[15.9])k.segment(q,k.altura(...q)+h,p,y+h,.035,'#46524d')}
  if(++n%8===0)yield
 }}
 // Salidas techadas en arco, abiertas hacia el campo.
 for(let i=1;i<techado.length;i++){
  const a=techado[i-1],b=techado[i],l=dist(a,b),f=atan2(b[1]-a[1],b[0]-a[0]),y=max(k.altura(...a),k.altura(...b)),P=(d,o)=>[a[0]+cos(f)*d-sin(f)*o,a[1]+sin(f)*d+cos(f)*o]
  const s=-sin(f)*(-2300-a[0])+cos(f)*(3060-a[1])>0?1:-1
  k.ground([P(0,-1.6*s),P(l,-1.6*s),P(l,4.6*s),P(0,4.6*s)],PISO+.05,'#b9b5aa','paving',true);k.box(P(l/2,0),y-.6,l,3.4,.25,ladrillo,f,'clay')
  for(const [o,O,h,H] of [[-1.8,1.4,2.7,3.6],[1.4,5,3.6,3]]){const v=[P(-.4,o*s),P(l+.4,o*s),P(l+.4,O*s),P(-.4,O*s)].map((p,j)=>k.absolute(p,y+(j<2?h:H)));k.b.face('solid',v,verde);k.b.face('solid',[...v].reverse(),verde)}
  if(k.n)for(let j=0,t=round(l/3.2);j<=t;j++){const p=P(l*j/t,4.5*s);k.segment(p,y-.3,p,y+3.05,.07,'#4a5e44');if(j<t&&k.n===2)k.ground(rect(P(l*(j+.5)/t,2.9*s),1.6,1.6,f),PISO+.08,'#4f8a4b','solid',true)}
  yield
 }
 for(const [q,h] of [[galpon,3.1],[casaClub,3]]){const y=volumen(k,[q,h,verde],-1.6),A=q.map(p=>mix(p,medio(q),-.06));muros(k,A,y,h,h+.4,verde);tapa(k,A,y+h+.4,'#6a9660');yield}
}
const piezas=[[[-2495,3520],sedeDibujo],[[-2412,3520],patioDibujo],[[-2350,3650],parqueaderoCAR],[[-2580,2950],artesanosDibujo],[[-2060,3200],golfDibujo],[[-2300,3050],campoTiro]].map(([p,f])=>[celdaDe(p),f])
export const celdasCarrera60=['-10_12','-10_13','-10_14','-10_15','-9_12','-9_13','-9_14','-9_15','-8_12','-8_13']
export function* dibujar(b,t,n,_d,altura,T,mats={}){
 let k
 for(const [id,f] of piezas)if(id===t.id){k??=Object.assign(tools(b,altura,T,n),{agua:mats?.estanque?'estanque':'solid'});yield* f(k)}
}
export async function prepararCelda(id){
 const {cargarPagina}=await import('./relieve.js'),[i,j]=id.split('_').map(Number)
 if(i>=-10&&i<=-8&&j>=12&&j<=15)await Promise.all([[-2400,3000],[-2400,3300],[-2400,3600],[-2050,3200],[-2700,3000],[-2700,3500]].map(q=>cargarPagina(...q)))
}
