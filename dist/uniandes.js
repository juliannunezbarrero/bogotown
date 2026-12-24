import {anchoLetras,trazar} from './letrasCalle.js'
// Huellas OSM contrastadas con el catastro de los sectores norte. Coordenadas X/Z en metros.
const campus={
 "Parque Espinosa":["10_31",0,"grass",[[2496.1,7911.0],[2494.3,7912.6],[2480.3,7925.4],[2479.1,7926.4],[2464.8,7939.5],[2461.4,7942.5],[2452.6,7950.6],[2450.4,7952.6],[2445.4,7957.1],[2428.2,7972.5],[2431.1,7974.0],[2434.3,7975.1],[2437.8,7975.7],[2443.2,7975.4],[2502.0,7964.5],[2509.4,7956.0]]],
 "G":["10_32",17,"brick",[[2479.7,8107.4],[2486.7,8147.7],[2498.9,8146.1],[2496.8,8131.9],[2494.7,8117.7],[2505.1,8118.2],[2521.2,8119.0],[2523.2,8101.6],[2522.7,8092.0],[2504.8,8090.0],[2506.9,8103.8]]],
 "El Bobo":["10_32",0,"grass",[[2582.2,8112.2],[2575.2,8112.1],[2524.4,8126.2],[2537.2,8163.5],[2592.9,8146.2],[2595.4,8131.3],[2595.4,8122.7],[2592.2,8116.7]]],
 "O (Henry Yerly)":["10_32",11,"panel",[[2672.6,8110.5],[2660.5,8117.3],[2658.2,8118.6],[2655.0,8143.6],[2651.5,8171.3],[2663.6,8175.3]]],
 "Q":["10_32",25,"panel",[[2672.8,8172.9],[2666.8,8180.7],[2642.5,8212.3],[2647.7,8216.2],[2641.9,8223.9],[2646.8,8228.4],[2674.6,8191.8],[2677.2,8193.8],[2681.2,8188.6],[2679.0,8186.9],[2683.5,8181.0]]],
 "H":["10_32",11,"brick",[[2547.9,8162.1],[2534.5,8165.1],[2538.0,8181.0],[2547.6,8178.9],[2548.3,8182.3],[2552.2,8181.4],[2550.4,8173.2]]],
 "J":["10_32",13,"brick",[[2563.3,8166.9],[2565.8,8167.1],[2582.8,8168.4],[2580.1,8201.0],[2560.6,8199.5]]],
 "M":["10_32",12,"brick",[[2547.5,8182.9],[2540.8,8182.4],[2539.0,8182.2],[2536.7,8208.2],[2545.2,8208.9],[2546.1,8198.6],[2547.3,8184.6]]],
 "N":["10_32",10,"brick",[[2646.3,8164.3],[2646.4,8151.2],[2646.5,8136.9],[2641.5,8136.9],[2635.4,8136.9],[2620.9,8137.0],[2620.8,8164.0],[2637.4,8164.2]]],
 "B":["10_32",12.5,"bobo",[[2574.8,8108.5],[2574.3,8106.7],[2574.0,8105.4],[2569.6,8089.2],[2528.0,8100.5],[2527.9,8116.8],[2537.4,8114.2],[2538.0,8116.5],[2538.5,8118.4],[2540.2,8117.9]]],
 "Rgc":["10_32",13,"historic",[[2532.7,8032.9],[2536.6,8058.2],[2530.6,8059.3],[2532.5,8071.2],[2533.1,8073.8],[2557.2,8068.8],[2554.9,8056.0],[2551.7,8056.6],[2548.4,8057.1],[2543.7,8030.9]]],
 "Y":["10_32",5,"historic",[[2551.4,7985.0],[2551.1,7981.9],[2528.4,7978.9],[2533.9,8027.8],[2556.0,8025.2],[2555.4,8020.6],[2553.3,8001.7]]],
 "Ch":["10_32",9,"historic",[[2491.3,8087.2],[2504.1,8089.2],[2506.9,8103.8],[2498.1,8103.6],[2497.2,8098.6],[2496.2,8092.6],[2492.3,8092.3]]],
 "Z":["10_32",6,"brick",[[2533.9,8027.8],[2528.4,7978.9],[2488.7,7983.8],[2494.4,8032.4],[2522.0,8029.1]]],
 "U (La Capilla) Biblioteca arte y diseño":["11_32",9,"chapel",[[2696.1,8016.5],[2693.6,8020.8],[2692.3,8023.2],[2712.2,8034.6],[2716.1,8028.0]]],
 "R":["11_32",8,"historic",[[2718.6,8024.0],[2727.3,7998.5],[2715.1,7994.4],[2710.2,8008.8],[2706.3,8019.9]]],
 "C":["10_32",18,"c",[[2601.5,8115.4],[2604.3,8114.8],[2606.7,8114.5],[2611.5,8123.2],[2645.3,8106.0],[2641.3,8099.3],[2641.4,8081.3],[2634.8,8081.0],[2622.8,8080.4],[2610.4,8079.8],[2604.9,8079.6],[2592.2,8082.6],[2597.5,8101.5],[2598.5,8105.1]]],
 "V":["11_32",8,"campito",[[2656.8,8035.7],[2651.6,8018.8],[2640.1,8022.1],[2636.2,8009.4],[2662.3,8001.6],[2671.7,8031.0]]],
 "K2":["11_32",5,"campito",[[2656.6,8037.2],[2658.4,8046.1],[2645.4,8048.6],[2643.6,8039.9],[2648.6,8039.1]]],
 "K - Departamento de Arquitectura":["11_32",8,"campito",[[2673.5,8034.0],[2660.4,8037.4],[2667.7,8065.6],[2680.4,8062.3],[2677.6,8051.6]]],
 "X (Villa Paulina)":["11_32",5,"historic",[[2755.0,8000.9],[2753.8,8013.1],[2766.3,8014.3],[2767.6,8002.0],[2774.3,8002.7],[2775.3,7992.2],[2748.6,7989.6],[2747.5,8000.2]]],
 "F":["10_32",6,"historic",[[2616.4,8056.3],[2615.9,8064.4],[2615.3,8072.5],[2620.1,8072.7],[2621.7,8072.7],[2622.8,8080.4],[2634.8,8081.0],[2646.5,8074.2],[2639.9,8062.1],[2637.7,8058.5],[2635.9,8056.1],[2633.7,8053.4],[2630.8,8051.2],[2627.4,8049.6],[2624.3,8049.0],[2622.7,8048.9],[2621.4,8049.0],[2621.0,8056.8]]],
 "S1":["11_32",10,"brick",[[2688.6,7997.8],[2705.4,7998.7],[2706.4,7986.9],[2665.4,7982.7],[2642.3,7982.4],[2641.2,7992.9],[2658.4,7993.0],[2671.2,7995.9],[2675.7,7996.9]]],
 "Tx":["11_32",12,"brick",[[2720.9,8036.0],[2764.4,8050.0],[2769.4,8034.8],[2725.9,8020.7]]],
 "P1":["11_32",6,"historic",[[2711.8,8068.6],[2718.8,8070.9],[2724.3,8054.2],[2717.4,8051.9]]],
 "P":["11_32",5,"historic",[[2699.2,8087.2],[2696.2,8083.8],[2703.8,8077.0],[2706.8,8080.4]]],
 "Rga":["10_32",11,"historic",[[2506.7,8076.4],[2471.4,8080.5],[2469.7,8064.6],[2505.0,8060.6],[2505.9,8068.9]]],
 "Au":["9_32",20,"au",[[2445.8,7995.5],[2429.2,7998.0],[2417.1,8002.9],[2409.1,8007.4],[2401.8,8011.8],[2394.9,8016.3],[2388.1,8022.5],[2382.3,8029.1],[2378.9,8034.2],[2378.5,8039.1],[2382.9,8042.1],[2389.9,8045.2],[2433.2,8037.1],[2454.9,8033.0]]],
 "L":["10_32",9,"brick",[[2536.7,8093.0],[2536.1,8084.4],[2562.8,8078.1],[2564.5,8085.3],[2542.7,8090.8]]],
 "A":["10_32",10,"brick",[[2609.2,8155.2],[2595.5,8153.9],[2593.6,8172.4],[2589.2,8172.0],[2587.4,8189.3],[2605.5,8191.1]]],
 "I":["10_32",9,"panel",[[2644.1,8205.3],[2647.3,8194.0],[2617.3,8186.4],[2610.3,8185.2],[2607.7,8202.5],[2620.4,8205.5],[2622.3,8197.4],[2628.7,8198.9],[2628.0,8201.8]]],
 "Ñf":["10_32",10,"historic",[[2521.6,8151.0],[2495.0,8155.2],[2484.8,8155.8],[2484.3,8164.6],[2491.6,8165.6],[2489.4,8179.8],[2495.4,8180.4],[2500.3,8180.9],[2500.0,8185.0],[2508.1,8186.6],[2508.4,8179.4],[2510.6,8172.0],[2521.8,8168.9],[2526.9,8177.6],[2530.3,8175.7]]],
 "Ip":["10_33",17,"panel",[[2632.5,8209.5],[2622.5,8207.3],[2606.8,8203.8],[2604.0,8217.9],[2629.4,8224.0]]],
 "Rgb":["10_32",8,"historic",[[2516.8,8060.4],[2518.7,8071.6],[2529.4,8069.7],[2527.5,8058.5]]],
 "Centro del Japón":["10_32",11,"panel",[[2501.1,8190.7],[2493.5,8188.9],[2491.7,8201.5],[2506.1,8205.0],[2507.9,8191.1]]],
 "Ga":["11_32",19,"ga",[[2884.3,8100.8],[2903.4,8112.9],[2907.2,8107.0],[2911.1,8109.4],[2907.8,8114.6],[2914.5,8118.9],[2916.7,8115.6],[2921.6,8118.7],[2930.2,8105.3],[2931.0,8104.2],[2926.1,8101.0],[2941.5,8077.1],[2934.7,8072.8],[2919.3,8096.7],[2913.8,8105.2],[2909.9,8102.8],[2930.8,8070.5],[2911.8,8058.3],[2888.5,8094.3]]],
 "SD":["9_31",36,"sd",[[2359.7,7786.0],[2359.9,7800.0],[2360.3,7832.6],[2360.6,7857.8],[2404.5,7857.0],[2403.6,7785.2]]],
 "W":["10_32",34,"w",[[2569.2,7981.9],[2573.4,7982.0],[2575.5,7982.1],[2577.3,7982.2],[2594.3,7982.8],[2593.0,8012.1],[2592.1,8027.2],[2567.3,8025.9],[2568.5,8000.1],[2569.0,7987.3]]],
 "Mario Laserna":["10_31",33,"ml",[[2538.5,7891.6],[2598.9,7899.9],[2606.8,7901.0],[2605.6,7912.3],[2609.9,7912.9],[2609.4,7973.8],[2602.1,7972.4],[2577.5,7968.5],[2575.6,7968.2],[2573.6,7967.9],[2534.6,7961.7],[2536.8,7947.7],[2527.0,7945.9],[2530.1,7922.4],[2533.4,7897.8],[2537.4,7898.5]]],
 "T":["11_32",9,"historic",[[2708.6,8056.4],[2688.4,8049.6],[2686.6,8054.6],[2677.6,8051.6],[2673.5,8034.0],[2671.3,8024.9],[2694.3,8032.7],[2692.7,8037.4],[2698.5,8039.4],[2702.9,8040.9],[2705.6,8033.0],[2715.6,8036.4]]],
 "Tm":["11_32",6,"historic",[[2720.7,8037.2],[2729.2,8040.1],[2725.0,8052.6],[2716.4,8049.8]]],
 "Tr":["11_32",6,"historic",[[2765.0,8031.7],[2766.6,8022.3],[2776.6,8023.9],[2775.0,8033.3]]],
 "S":["10_32",7,"historic",[[2685.2,8019.0],[2668.7,8009.1],[2672.6,8002.3],[2688.5,8012.4]]],
 "Plazoleta Lleras":["10_32",0,"plaza",[[2569.6,8051.9],[2573.2,8055.3],[2576.6,8057.0],[2579.7,8057.9],[2582.5,8058.1],[2586.9,8057.6],[2592.5,8054.9],[2595.4,8052.3],[2597.8,8048.7],[2599.2,8044.6],[2599.6,8041.8],[2599.2,8037.7],[2597.8,8033.6],[2595.3,8029.9],[2592.1,8027.2],[2567.3,8025.9]]],
 "LL (Lleras)":["10_32",4,"ll",[[2551.4,7985.0],[2553.3,8001.7],[2555.4,8020.6],[2556.0,8025.2],[2559.8,8051.6],[2561.7,8069.7],[2566.8,8069.1],[2571.4,8068.6],[2569.6,8051.9],[2567.3,8025.9],[2568.5,8000.1],[2569.0,7987.3],[2564.7,7987.6],[2561.3,7987.8],[2560.8,7983.7],[2556.6,7984.3]]],
 "M1":["10_32",9,"brick",[[2545.2,8208.9],[2567.3,8211.0],[2568.3,8200.6],[2546.1,8198.6]]],
 "E":["10_32",10,"historic",[[2475.5,8188.6],[2457.1,8188.0],[2456.5,8202.2],[2474.9,8202.9]]],
 "Rgd":["10_32",21,"rgd",[[2467.8,8058.4],[2455.1,7990.1],[2488.7,7983.8],[2494.4,8032.4],[2522.0,8029.1],[2525.2,8048.6]]],
 "Ca":["10_32",5,"historic",[[2616.8,7967.1],[2623.2,7967.3],[2623.0,7974.3],[2616.6,7974.1]]],
 "Cc":["10_31",8,"historic",[[2622.4,7898.4],[2632.3,7898.3],[2632.2,7921.6],[2622.4,7921.6]]],
}

// Predios fusionados por el catastro se sustituyen como conjunto por sus bloques.
export const reemplazosUniandes={
 '9_31':[1965252035],
 '9_32':[1896655358],
 '10_31':[1976178237],
 '10_32':[1090953390,1291510399,557183588,2056872925,325320667,1073737106,829483633,
  2094967667,1280766151,744596430,105097063,1865796856,178545723,1741320551,1485248,
  1496501734,1762694469,113040614,1790878663,549883851,452785466],
 '10_33':[474469075],
 '11_32':[113301608,1855457354,354786635,1704111847,67479661,767926848,2094110167,1069248743]
}
export function sustituye(id,sector,n){
 return reemplazosUniandes[sector]?.includes(id)??false
}
const estilo={
 ml:['brick','#ca8468','#d3d0c4',3.9], sd:['cement','#817f76','#c2c1ad',3.25],
 au:['cement','#aaa8a0','#c0bcb0',3.6], w:['cement','#a0998e','#b4aca0',3.45],
 rgd:['cement','#afaaa1','#c5bfb4',3.9], c:['cement','#9f9b91','#beb8ae',3.1],
 ga:['cement','#a8a59b','#b9b8ac',3.3], panel:['cement','#a7a299','#b5b1a6',3.05],
 brick:['brick','#b58170','#9b9183',3.1], historic:['cement','#ded1af','#82564a',3.05],
 bobo:['cement','#e1dbca','#8a523f',3.32],
 campito:['cement','#d7c9ae','#a77860',2.92],
 chapel:['cement','#e0cfab','#865745',3.2]
}
const vidrio='#34464a', metal='#504e47', bloque='#b7afa1', arcilla='#a86e56'
const mezclar=(a,b,t)=>a+(b-a)*t
const area=p=>p.reduce((s,[x,z],i)=>{
 const [u,v]=p[(i+1)%p.length]
 return s+x*v-z*u
},0)
const borde=(A,B)=>{
 const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz)
 return {A,l,ux:dx/l,uz:dz/l,nx:dz/l,nz:-dx/l}
}
function poner(e,u,v=0){
 return [e.A[0]+u*e.ux+v*e.nx,e.A[1]+u*e.uz+v*e.nz]
}

// OSM 1074951215/16, 1159429438/39/40, 378736810/11 y 1322776533.
// Los niveles del W usan la rasante del andén. El recorrido exterior se une al MDT.
const calleW=[2556,7973.5], nivelCalle=(altura)=>altura(...calleW)
const alSuelo=(a,p)=>a(...p)+.14
const nivelW=(m)=>(a)=>nivelCalle(a)+m
const accesoW=[
 [calleW,alSuelo], [[2556.4,7977.4],nivelW(.25)], [[2556.7,7981.8],nivelW(.25)],
 [[2557.3,7989.8],nivelW(3.15)], [[2558.4,8000.8],nivelW(3.15)],
 [[2572.7,8000.8],nivelW(3.15)], [[2572.7,8002.3],nivelW(3.15)],
 [[2572.7,8010.6],nivelW(6.65)], [[2572.7,8012.6],nivelW(6.65)],
 [[2572.7,8020.9],nivelW(10.2)], [[2572.7,8023.0],nivelW(10.2)],
 [[2579,8023],nivelW(10.2)], [[2579,8021.0],nivelW(10.2)],
 [[2579,8012.1],nivelW(14.1)], [[2593,8012.1],nivelW(14.1)],
 [[2616.1,8011.7],nivelW(14.1)], [[2619.3,8014.5],alSuelo],
 [[2620.4,8023],alSuelo], [[2620.4,8038.1],alSuelo], [[2615,8049.8],alSuelo],
 [[2613.4,8066.7],alSuelo], [[2603.1,8066.1],alSuelo], [[2583.5,8070.7],alSuelo],
 [[2589.0,8091.5],alSuelo], [[2592.8,8105.4],alSuelo], [[2597.9,8124.5],alSuelo],
 [[2590.4,8127.3],alSuelo], [[2582,8130.2],alSuelo],
]
const tiposAcceso=[
 'tierra','atrio','gradas','terraza','entrada','vestibulo','gradas','vestibulo',
 'gradas','vestibulo','vestibulo','vestibulo','gradas','galeria','puente','encuentro',
 'gradas','tierra','tierra','tierra','tierra','tierra','tierra','tierra','tierra','tierra','tierra',
]
const anchosAcceso=[6.7,7.6,7.6,7.0,3.25,2.25,2.25,2.25,2.25,2.25,2.25,2.25,2.25,3.15,2.65,3.8,3.8,
 3.7,3.6,3.5,3.6,4.0,3.15,3.15,3.05,3.6,3.6]
const bordePrado=[
 [[2583.5,8070.7],alSuelo],[[2578.7,8071.8],alSuelo],[[2583.7,8100.8],alSuelo],
 [[2584.6,8106.8],alSuelo],[[2579,8113],alSuelo],[[2570,8117],alSuelo],
 [[2551,8122.6],alSuelo],[[2532.2,8128.7],alSuelo],
]
const sendaLleras=[
 [[2558.4,8000.8],nivelW(3.15)],[[2561.3,8025.5],nivelW(3.24)],
 [[2565.9,8050.9],nivelW(3.24)],[[2566.8,8069.1],alSuelo],
 [[2567.3,8074.0],alSuelo],[[2583.5,8070.7],alSuelo],
]
const monumentoBobo=[2577.4,8133.6]
const murosCampito=[[[2620.8,8012.0],[2626.3,8013.9],[2631.9,8020.0]],
 [[2623.1,8028.7],[2626.8,8030.7],[2632.8,8027.4]]]
function tramosAcceso(nodos,tipos,anchos){
 return nodos.slice(1).map(([b,yb],i)=>{
  const [a,ya]=nodos[i],tipo=tipos[i],e=borde(a,b),medio=anchos[i]/2
  const escalera=tipo==='gradas'
  const vuelo=tipo!=='tierra'&&tipo!=='atrio'
  const previo=tipos[i-1],siguiente=tipos[i+1]
  const unir=tipo!=='gradas'&&tipo!=='puente'
  const desde=unir&&previo&&previo!=='puente'?-.73:0
  const hasta=unir&&siguiente&&siguiente!=='puente'?e.l+.73:e.l
  return {e,a,b,ya,yb,tipo,medio,escalera,vuelo,desde,hasta}
 })
}
const rutaW=tramosAcceso(accesoW,tiposAcceso,anchosAcceso)
const senderoPrado=tramosAcceso(bordePrado,['tierra','tierra','tierra','tierra','tierra','tierra','tierra'],
 [3.8,3.4,3.4,3.3,3.1,3.1,3.1])
const terrazaLleras=tramosAcceso(sendaLleras,['terraza','terraza','gradas','tierra','tierra'],[6.9,7.2,6.2,4,4])
const tramoCampus=[...rutaW,...senderoPrado,...terrazaLleras]
const proyeccion=(e,x,z)=>{
 const u=x-e.A[0],v=z-e.A[1]
 return [u*e.ux+v*e.uz,u*e.nx+v*e.nz]
}
function cotasTramo(t,altura){
 const a=t.ya(altura,t.a),b=t.yb(altura,t.b)
 const cantidad=t.escalera?Math.max(1,Math.ceil(Math.abs(b-a)/.16)):1
 return {a,b,cantidad}
}
function yTramo(t,c,u,x,z,altura){
 if(t.tipo==='tierra'){
  if(t.ya===alSuelo)return alSuelo(altura,[x,z])
  return mezclar(alSuelo(altura,[x,z]),c.b,Math.min(1,Math.max(0,u/t.e.l)))
 }
 const v=Math.max(0,Math.min(1,u/t.e.l))
 const avance=t.escalera?Math.min(1,(Math.floor(v*c.cantidad)+1)/c.cantidad):v
 const y=mezclar(c.a,c.b,avance)
 return t.tipo==='encuentro'||t.escalera&&t.ya===alSuelo?Math.max(y,alSuelo(altura,[x,z])):y
}
export function pisoUniandes(x,z,previo,altura,radio=0){
 if(x<2530||x>2624||z<7972||z>8134)return null
 let elegido=null,orden=Infinity
 const terreno=altura(x,z)
 for(const t of tramoCampus){
  const [u,v]=proyeccion(t.e,x,z)
  if(u<t.desde||u>t.hasta||Math.abs(v)>t.medio-(t.vuelo?radio+.095:0))continue
  const y=yTramo(t,cotasTramo(t,altura),u,x,z,altura)
  const diferencia=Math.abs(y-previo)
  const prioridad=diferencia*.45+Math.abs(v)/t.medio+(u<0||u>t.e.l?1:0)
  if(y<terreno-.03||diferencia>=.43||prioridad>=orden)continue
  elegido=y-terreno
  orden=prioridad
 }
 return elegido
}
function herramientas(b,altura,T){
 const punto=([x,z],y)=>[x,y-altura(x,z),z]
 function paño(e,u,v,y,h,m,c,salida=0){
  if(v<=u||h<=0)return
  const a=poner(e,u,salida),q=poner(e,v,salida)
  b.face(m,[punto(q,y),punto(a,y),punto(a,y+h),punto(q,y+h)],c,[0,0,(v-u)/2,0,(v-u)/2,h/2,0,h/2])
 }
 function perfil(e,u,v,y,ancho,grosor,prof,m,c){
  const izq=u-ancho/2,der=u+ancho/2
  paño(e,izq,der,y,grosor,m,c,v+prof)
  const techo=[poner(e,izq,v+prof),poner(e,der,v+prof),poner(e,der,v),poner(e,izq,v)]
  if(area(techo)>0)techo.reverse()
  b.face(m,techo.map(p=>punto(p,y+grosor)),c,[0,0,ancho/2,0,ancho/2,prof/2,0,prof/2])
 }
 function prisma(e,u,v,y,w,h,d,m,c){
  const a=poner(e,u-w/2,v-d/2),q=poner(e,u+w/2,v-d/2)
  const r=poner(e,u+w/2,v+d/2),s=poner(e,u-w/2,v+d/2)
  const p=[a,q,r,s].map(p=>punto(p,y)), t=[a,q,r,s].map(p=>punto(p,y+h))
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   b.face(m,[p[i],p[j],t[j],t[i]],c)
  }
  b.face(m,t,c,[0,0,w/2,0,w/2,d/2,0,d/2])
  b.face(m,[p[3],p[2],p[1],p[0]],c)
 }
 const triangulos=p=>T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  .map(cara=>cara.map(i=>p[i]))
 // Mantener el orden de los triángulos y entregar al cargador cada 64 caras.
 // Una sola plaza inclinada llegaba a emitir más de mil caras en un turno.
 function* suelo(p,elevar,m,c,paso=Infinity){
  const pendientes=[...triangulos(p)].reverse(),limite=paso*paso
  const medio=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
  const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2
  let emitidas=0
  while(pendientes.length){
   const [a,q,r]=pendientes.pop()
   if(paso!==Infinity&&Math.max(d2(a,q),d2(a,r),d2(q,r))>limite){
    const aq=medio(a,q),ar=medio(a,r),qr=medio(q,r)
    pendientes.push([aq,qr,ar],[ar,qr,r],[aq,q,qr],[a,aq,ar])
    continue
   }
   const t=area([a,q,r])<0?[a,q,r]:[a,r,q]
   b.face(m,t.map(p=>punto(p,elevar(p))),c,t.flatMap(([x,z])=>[(x%100)/2,(z%100)/2]))
   if(++emitidas%64===0)yield
  }
 }
 function cimiento(e,techo,m,c,inicio=0,fin=e.l){
  const pasos=Math.ceil((fin-inicio)/4)
  for(let k=0;k<pasos;k++){
   const a=poner(e,mezclar(inicio,fin,k/pasos)),q=poner(e,mezclar(inicio,fin,(k+1)/pasos))
   const base=p=>[p[0],-.38,p[1]]
   b.face(m,[base(q),base(a),punto(a,techo),punto(q,techo)],c,[0,0,2,0,2,2,0,2])
  }
 }
 return {paño,perfil,prisma,suelo,altura,portico:cimiento,punto,b,triangulos}
}

function fachada(k,e,z,y,h,material,color,remate,n,piso){
 const {paño,perfil}=k
 const largo=e.l
 const pesado=piso==='refuerzo'
 const terminado=piso==='ático'
 const tipo=piso==='vitrina'?'glass':material
 if(piso==='vitrina')paño(e,0,largo,y,h,tipo,vidrio)
 if(piso!=='vitrina')paño(e,0,largo,y,h,tipo,color)
 if(!n||largo<1.6||pesado)return
 const paños=Math.max(1,Math.round(largo/z))
 const modulo=largo/paños
 for(let j=0;j<paños;j++){
  const x=(j+.5)*modulo
  if(terminado&&j%3===1)continue
  const margen=modulo*(piso==='vitrina'?.03:material==='brick'?.21:.18)
  const alto=h*(piso==='vitrina'?.91:material==='brick'?.57:.65)
  const sill=y+(h-alto)*.43
  if(piso!=='vitrina')paño(e,j*modulo+margen,(j+1)*modulo-margen,sill,alto,'glass',vidrio,.017)
  if(n===2){
   perfil(e,x,.02,sill,modulo-2*margen+.12,.08,.12,'solid',remate)
   paño(e,x-.022,x+.022,sill,alto,'solid',metal,.048)
  }
 }
 if(piso!=='vitrina')paño(e,0,largo,y+h-.13,.14,'solid',remate,.025)
}

// El frente de la plazoleta cruza dos aristas catastrales. Los cuatro
// cuerpos sobresalen de un zócalo continuo, no se reinician por piso.
function* laserna(k,techo,n){
 const e=borde([2527,7945.9],[2533.4,7897.8]),L=e.l
 const y=k.altura(...poner(e,L*.5))+.19,marco='#b2a894',tabique='#785541',pizarra='#31383b'
 k.portico(e,techo,'brick',tabique)
 k.paño(e,10,L-2,y-.47,4.78,'glass','#354344',.14)
 for(const h of [5.3,8.8,12.3]){
  k.paño(e,.95,L-.95,y+h,1.17,'glass','#384041',.17)
  if(n)for(let i=2;i<L-1;i+=2.1)k.paño(e,i,i+.07,y+h,1.17,'solid',pizarra,.19)
 }
 yield
 for(let i=0;i<4;i++){
  const u=6.32+i*11.96,w=10.34,h=y+11.3,alto=techo-h+.58
  k.prisma(e,u,1.75,h,w,alto,3.65,'cement',marco)
  k.paño(e,u-w/2+.36,u+w/2-.36,h+.74,alto-1.16,'glass','#344047',3.61)
  k.prisma(e,u,3.73,h+.02,w,.78,.84,'cement',marco)
  for(const signo of [-1,1])k.prisma(e,u+signo*(w/2-.17),3.8,h,.37,alto,.69,'cement',marco)
  k.prisma(e,u,3.78,h+alto-.38,w,.39,.87,'cement',marco)
  if(n){
   for(let du=-4.3;du<=4.4;du+=1.74)k.prisma(e,u+du,3.68,h+.78,.07,alto-1.18,.12,'solid','#707274')
   for(let a=2.58;a<alto-.42;a+=n===2?.29:.62)k.perfil(e,u,3.72,h+a,w-.79,n===2?.112:.21,.34,'solid',pizarra)
   for(let j=1;j<5;j++)k.paño(e,u-w/2,u-w/2+.37,h+j*alto/5,.025,'solid','#6a655f',4.16)
  }
  yield
 }
 // Pórtico horizontal bajo, pilastras, control de acceso y baranda.
 k.prisma(e,L/2+4.1,2.22,y+3.83,L-10,.83,4.48,'cement','#c4bbaa')
 for(const u of [9.3,22,34.6,L-1.12])k.prisma(e,u,4.14,y-.58,.55,4.49,.65,'cement',marco)
 if(!n)return
 for(let u=10;u<L-2;u+=1.2)k.prisma(e,u,.21,y,.057,3.82,.11,'solid','#7c817f')
 for(let u=11;u<29;u+=1.24){
  k.prisma(e,u,2.7,y,.37,1.17,1.2,'solid','#526060')
  k.prisma(e,u,3.33,y+.24,.21,.91,.07,'solid','#e3b943')
 }
 k.prisma(e,17.1,4.4,y+.98,14,.08,.085,'solid','#a0a5a2')
 for(let u=10;u<24.5;u+=1.74)k.prisma(e,u,4.4,y-.08,.052,1.09,.06,'solid','#a0a5a2')
 if(n===2){yield;rotulo(k,e,'UNIVERSIDAD DE LOS ANDES',.83,y+3.14,.059,.22)}
 yield
 const plaza=[[0,0],[L,0],[L,13.6],[0,13.6]].map(([a,d])=>poner(e,a,d))
 yield* k.suelo(plaza,p=>k.altura(...p)+.207,'pavers','#b77e60',4)
 for(let u=1;u<L;u+=2.48){
  const p=poner(e,u,13.21)
  k.b.rod('solid','#424544',k.punto(p,k.altura(...p)+.2),k.punto(p,k.altura(...p)+.97),.093,.063,6)
 }
 for(let i=0;i<3;i++){
  const p=poner(e,L-2.5-1.85*i,9.7),h=k.altura(...p)
  k.b.rod('solid','#999d99',k.punto(p,h+.22),k.punto(p,h+9),.068,.042,6)
  const colores=i===1?['#e4be37','#254490','#a3372c']:i?['#e9bf34','#c43332']:['#dbc03a','#272a2b']
  for(const [j,c] of colores.entries())k.prisma(e,L-2.5-1.85*i+.45,9.7,h+8.7-(j+1)*2.1/colores.length,.91,2.1/colores.length,.07,'solid',c)
 }
}

function* bloqueCampus(k,p,h,tipo,n){
 const x=p.reduce((a,v)=>a+v[0],0)/p.length,z=p.reduce((a,v)=>a+v[1],0)/p.length
 const alturas=p.map(([u,v])=>k.altura(u,v))
 const yTerreno=k.altura(x,z)
 const piso=Math.max(Math.min(...alturas)+1.1,Math.min(yTerreno,Math.max(...alturas)))
 const techo=Math.max(piso+h,Math.max(...alturas)+Math.min(h*.6,7))
 const [mat,co,remate,alturaPiso]=estilo[tipo]
 const largoMayor=Math.max(...p.map((a,i)=>borde(a,p[(i+1)%p.length]).l))
 const historia=tipo==='historic'||tipo==='chapel'||tipo==='bobo'||tipo==='campito'
 const base=Math.min(techo-2.3,piso+(tipo==='ml'?7.3:tipo==='rgd'?4.5:3.3))
 for(let i=0;i<p.length;i++){
  const e=borde(p[i],p[(i+1)%p.length]),L=e.l
  if(L<.06)continue
  if(tipo==='ml'&&e.nx<-.96&&L>20&&e.A[0]<2531){
   if(e.A[1]>7930)yield* laserna(k,techo,n)
   continue
  }
  const medio=poner(e,L*.5),frente=tipo==='ml'?e.nx<-.57:tipo==='sd'?e.nz>.55:tipo==='au'?e.nz<-.65&&medio[0]>2405&&medio[0]<2436:tipo==='rgd'?e.nz<-.53||e.nx<-.77:tipo==='w'?e.nx<-.6:true
  const rasante=k.altura(...medio)
  const acceso=(tipo==='ml'||tipo==='sd'||tipo==='au'||tipo==='rgd'||tipo==='w'||tipo==='c')&&frente&&L>8
  const altoAcc=Math.min(techo-1,Math.max(rasante+2.8,base-.35))
  const umbral=Math.min(altoAcc-1.9,rasante+.12)
  if(acceso){
   const hueco=Math.min(L-.7,tipo==='ml'?13:tipo==='sd'?13:tipo==='rgd'?15:6.5)
   const izq=(L-hueco)*.5,der=(L+hueco)*.5
   k.portico(e,altoAcc,mat,co,0,izq)
   k.portico(e,altoAcc,mat,co,der,L)
   k.paño(e,izq,der,umbral-.55,altoAcc-umbral+.55,'glass','#3f514f',-.35)
   if(n){
    for(let j=0;j<=Math.ceil(hueco/.95);j++){
     const u=mezclar(izq,der,j/Math.ceil(hueco/.95))
     k.prisma(e,u,-.28,umbral,.055,altoAcc-umbral,.12,'solid',metal)
    }
    k.prisma(e,L*.5,-.22,umbral+2.08,hueco,.075,.12,'solid',metal)
    k.prisma(e,L*.5,.25,altoAcc,hueco+.85,.23,1.28,'solid',remate)
   }
  }else if(tipo==='sd'&&L>8){
   const alturaSalón=Math.min(base,k.altura(...medio)+2.95)
   k.portico(e,alturaSalón,'glass','#50625a')
   k.paño(e,0,L,alturaSalón,base-alturaSalón,'solid','#aba99a')
   if(n)for(let u=.45;u<L;u+=1.62)k.prisma(e,u,.05,rasante-.4,.085,base-rasante+.4,.17,'solid',metal)
  }else if(tipo==='campito'){
   // La fachada sobre el desnivel enseña un basamento continuo y
   // ventanas altas. Se separan el muro de contención y el cuerpo revocado.
   const cortes=Math.ceil(L/2.7)
   for(let q=0;q<cortes;q++){
    const a=L*q/cortes,b=L*(q+1)/cortes,u=(a+b)/2
    const suelo=k.altura(...poner(e,u))
    const zocalo=Math.min(base-.08,suelo+1.24)
    k.portico(e,zocalo,'cement','#988c77',a,b)
    if(base>zocalo)k.paño(e,a,b,zocalo,base-zocalo,'cement',q%2?'#bcb09a':'#c2b69e')
    if(n&&base-zocalo>2.5&&b-a>1.4){
     k.paño(e,u-.53,u+.53,base-1.22,.64,'solid','#635747',.075)
     k.paño(e,u-.44,u+.44,base-1.14,.47,'glass','#52605a',.089)
     k.perfil(e,u,.065,base-1.35,1.14,.12,.23,'cement','#a99b83')
    }
   }
  }else k.portico(e,base,mat,co)
  let y=acceso?altoAcc:base
  let fila=0
  while(y<techo-.5){
   const hs=Math.min(alturaPiso,techo-y)
   if(tipo==='sd'){
    const lado=Math.abs(e.nx)>.7
    k.paño(e,0,L,y,hs,'solid',lado?'#576158':'#ada99f')
    if(n&&lado){
     const modulos=Math.max(2,Math.round(L/3.05))
     for(let j=0;j<modulos;j++){
      const a=(j+.07)*L/modulos,d=(j+.94)*L/modulos
      const opal=(j*3+fila*5)%11<Math.min(8,2+fila*.52)
      k.paño(e,a,d,y+.45,hs-.64,opal?'solid':'glass',opal?'#b3bfb2':'#3a4943',.018)
      if(n===2&&!opal)for(let q=.55;q<hs-.2;q+=.28)k.paño(e,a,d,y+q,.073,'solid','#8e9a89',.04)
     }
     k.prisma(e,L*.5,.1,y,L,.33,.31,'solid','#b3bea8')
    }else if(n&&L>6)for(let u=2.4;u<L-1;u+=3.32){
     if(u>L*.67||u<L*.12)continue
     const centro=k.punto(poner(e,u,.055),y+hs*.5)
     for(let q=0;q<10;q++){
      const vert=(a)=>k.punto(poner(e,u+.22*Math.cos(a),.057),y+hs*.5+.22*Math.sin(a))
      k.b.face('solid',[centro,vert(q*Math.PI/5),vert((q+1)*Math.PI/5)],'#474b44')
     }
    }
   }else if(tipo==='ml'&&y>piso+10&&L>7){
    const saliente=frente&&L>16?1.22:.17
    k.prisma(e,L*.5,saliente*.46,y+.02,L-.15,hs-.1,saliente,'solid','#d2cdc1')
    k.paño(e,L*.12,L*.88,y+.24,hs-.59,'glass','#3f4846',saliente+.035)
    if(n){
     for(let a=L*.15;a<L*.86;a+=2.55)k.prisma(e,a,saliente+.12,y+.25,.084,hs-.53,.2,'solid','#888781')
     for(let q=.35;q<hs-.24;q+=n===2?.44:.82)k.prisma(e,L*.5,saliente+.26,y+q,L*.78,.105,.44,'solid','#323936')
    }
    if(n&&fila%2===1)k.prisma(e,L*.5,saliente*.6,y,L,.29,saliente+.3,'solid','#c9c3b3')
   }else if(tipo==='rgd'&&y>piso+4&&L>5){
    k.paño(e,0,L,y,hs,'solid',co)
    const cnt=Math.max(1,Math.round(L/.91)),m=L/cnt
    if(n)for(let q=.33;q<hs-.52;q+=.81)for(let j=0;j<cnt;j++){
     const u=m*(j+.5)
     if(j%38===37)yield
     if((j+2*fila)%8===0&&frente)continue
     k.paño(e,u-m*.31,u+m*.31,y+q,.43,'solid','#454641',.027)
     if(n===2)k.perfil(e,u,.018,y+q,m*.67,.083,.13,'solid','#88847c')
    }
   }else if(tipo==='bobo'||tipo==='campito'){
    k.paño(e,0,L,y,hs,'cement',co)
    const vent=Math.max(1,Math.round(L/3.35))
    for(let j=0;j<vent;j++){
     const u=L*(j+.5)/vent,w=Math.min(tipo==='bobo'?1.02:1.27,L/vent*.72)
     const marco=tipo==='bobo'?'#8d4f3e':'#816958'
     k.paño(e,u-w*.5,u+w*.5,y+.50,Math.min(2.08,hs-.65),'solid',marco,.025)
     k.paño(e,u-w*.42,u+w*.42,y+.59,Math.min(1.90,hs-.79),'glass','#415250',.039)
     if(n&&hs>1.88){
      k.perfil(e,u,.07,y+.39,w+.20,.09,.15,'solid','#bdb4a0')
      k.paño(e,u-.033,u+.033,y+.60,Math.min(1.88,hs-.81),'solid',marco,.055)
      if(n===2)k.paño(e,u-w*.42,u+w*.42,y+1.44,.048,'solid',marco,.06)
     }
    }
   }else if(tipo==='c'&&L>8&&fila>0){
    k.paño(e,0,L,y,hs,'glass',vidrio)
    k.prisma(e,L*.5,.28,y,L,.27,.61,'solid',remate)
    if(n){
     const j=0.94
     for(let u=j/2;u<L;u+=j)k.paño(e,u-.023,u+.023,y,hs,'solid',metal,.29)
     if(n===2)for(let q=.48;q<hs-.16;q+=.28)k.perfil(e,L*.5,.35,y+q,L,.071,.15,'solid','#aca99e')
    }
   }else{
    const color=tipo==='au'&&(i===13||i===0)?'#b6754e':co
    const vitrina=(tipo==='w'&&frente&&fila>2)||(tipo==='c'&&L>9&&fila===0)||(tipo==='ml'&&frente&&fila===0)
    fachada(k,e,tipo==='c'?1.36:historia?2.55:3.15,y,hs,mat,color,remate,n,vitrina?'vitrina':tipo==='au'&&!frente&&i%4===0?'refuerzo':y+hs>=techo-.15?'ático':null)
   }
   y+=hs
   fila++
   yield
  }
  if(tipo==='ml'||tipo==='au'||tipo==='w'||tipo==='rgd')k.prisma(e,L*.5,0,techo-.1,L,.47,.39,'solid',remate)
 }
 yield* k.suelo(p,()=>techo,'solid',historia?'#9c634f':'#9a9589')
 if(tipo==='bobo')galeriaBobo(k,techo,n)
 if(historia)yield* cubiertaCampus(k,p,techo,n)
 if(historia&&p.length<=8){
  const e=borde(p[0],p[1])
  if(e.l>7&&tipo==='chapel'){
   const lado=borde(p[1],p[2])
   const d=Math.abs(lado.l*Math.sign(lado.ux*e.nx+lado.uz*e.nz))
   if(d>2&&d<18){
    const A=poner(e,0,0),B=poner(e,e.l,0),Q=poner(e,e.l,-d),R=poner(e,0,-d)
    const M=poner(e,0,-d/2),N=poner(e,e.l,-d/2)
    const cota=[A,B,Q,R,M,N].map((v,j)=>k.punto(v,techo+(j>=4?3:.08)))
    const [a,b,q,r,m,o]=cota
    k.b.face('clay',[a,m,o,b],'#ae765a')
    k.b.face('clay',[r,q,o,m],'#986248')
    k.b.face('cement',[a,r,m],co)
    k.b.face('cement',[b,o,q],co)
   }
  }
 }
 if(n&&['ml','sd','rgd','c','ga','w','au'].includes(tipo)){
  const eje=borde([x-1,z],[x+1,z])
  k.prisma(eje,1,0,techo,Math.min(4.8,largoMayor*.36),tipo==='ga'?.7:1.36,3.4,'cement','#a7a194')
  if(tipo==='sd'){
   const terraza=borde([2363,7794],[2364,7852])
   for(const u of [7,18,41,50])k.prisma(terraza,u,7,techo,8.6,.48,4.7,'solid','#6e8057')
   k.prisma(terraza,33,16,techo,12,2.54,14,'solid','#b3b6a3')
   k.prisma(terraza,33,16,techo+2.54,12,.31,14,'pavers','#b28b6c')
   for(const u of [9,47])k.prisma(terraza,u,31,techo,10,1.76,4.5,'cement','#b6b5a3')
  }
  if(tipo==='ml'){
   const cubierta=borde([2548,7913],[2595,7920])
   for(const v of [-7,-30]){
    k.prisma(cubierta,19,v,techo,23,.35,4.3,'cement','#b4b0a4')
    for(const u of [11,17,23,29])k.prisma(cubierta,u,v,techo+.35,3.7,.23,2.8,'glass','#626e6e')
   }
   k.prisma(cubierta,39,-17,techo,7.3,1.55,11,'cement','#b6b1a6')
  }
 }
}

function* escalinata(k,a,b,ancho,n,material='pavers'){
 const e=borde(a,b),y0=k.altura(...a)+.16,y1=k.altura(...b)+.16
 const peldaños=Math.max(2,Math.ceil(Math.max(Math.abs(y1-y0)/.16,e.l/1.8)))
 for(let i=0;i<peldaños;i++){
  const u=e.l*(i+.5)/peldaños
  const [x,z]=poner(e,u)
  const y=mezclar(y0,y1,(i+.5)/peldaños)
  const terreno=k.altura(x,z)
  const superior=Math.max(terreno+.11,y)
  k.prisma(e,u,0,superior-.21,e.l/peldaños+.009,.21,ancho,material,arcilla)
  if(i%24===23)yield
 }
 if(n===2){
  for(const dir of [-1,1]){
   const v=dir*(ancho/2-.19)
   const ri=A=>k.punto(poner(e,A*e.l,v),Math.max(k.altura(...poner(e,A*e.l,v))+.11,mezclar(y0,y1,A))+1.02)
   k.b.rod('solid',metal,ri(0),ri(1),.032,.032,5)
   const postes=Math.ceil(e.l/1.9)
   for(let i=0;i<=postes;i++){
    const u=(i/postes)*e.l,[x,z]=poner(e,u,v)
    k.b.rod('solid',metal,[x,.12,z],ri(i/postes),.025,.025,5)
   }
  }
 }
}

function* franja(k,p,ancho,material,color,n,juntas=false){
 for(let i=1;i<p.length;i++){
  const e=borde(p[i-1],p[i]),nodos=Math.ceil(e.l/2.25)
  for(let j=0;j<nodos;j++){
   const a=e.l*j/nodos,d=e.l*(j+1)/nodos
   const suelo=[poner(e,a,-ancho),poner(e,a,ancho),poner(e,d,ancho),poner(e,d,-ancho)]
   yield* k.suelo(suelo,([x,z])=>k.altura(x,z)+.13,material,color)
   if(juntas&&n){
    for(const v of [-ancho,ancho]){
     const base=k.altura(...poner(e,(a+d)/2,v))+.06
     k.prisma(e,(a+d)/2,v,base,d-a,.13,.2,'solid','#bdb09a')
    }
   }
   if(j%20===19)yield
  }
  yield
 }
}

function puente(k,a,b,n,altoA,altoB,techado){
 const e=borde(a,b),div=Math.ceil(e.l/3),ancho=techado?2.4:1.9
 const cota=(u)=>mezclar(altoA,altoB,u/e.l)
 for(let j=0;j<div;j++){
  const u=j*e.l/div,v=(j+1)*e.l/div
  const p0=poner(e,u,-ancho/2),p1=poner(e,v,-ancho/2)
  const p2=poner(e,v,ancho/2),p3=poner(e,u,ancho/2)
  const verts=(h)=>[p0,p3,p2,p1].map((p,i)=>k.punto(p,cota(i<2?u:v)+h))
  const arriba=verts(0),debajo=verts(-.31)
  k.b.face('solid',arriba,'#9d9990')
  k.b.face('solid',debajo.slice().reverse(),'#8e887c')
  const techo=techado?verts(2.61):null
  for(const [A,B] of [[0,3],[2,1]]){
   k.b.face('solid',[debajo[B],debajo[A],arriba[A],arriba[B]],'#a59f94')
   const bordeA=arriba[A].slice(),bordeB=arriba[B].slice()
   bordeA[1]+=1.03;bordeB[1]+=1.03
   k.b.face('glass',[arriba[B],arriba[A],bordeA,bordeB],'#627674')
   if(n)k.b.rod('solid','#5e6159',bordeA,bordeB,.034,.034,5)
   if(techado)k.b.face('glass',[bordeB,bordeA,techo[A],techo[B]],'#667878')
  }
  if(techado)k.b.face('solid',techo,'#8d918a')
 }
}

function* tramoPeatonal(k,t,n){
 const {e,tipo,medio,desde,hasta,escalera}=t
 const c=cotasTramo(t,k.altura)
 const acabado=tipo==='puente'?'cement':tipo==='gradas'&&e.A[0]>2568&&e.A[0]<2590?'cement':'pavers'
 const color=tipo==='puente'?'#b3afa2':acabado==='cement'?'#bbb5a8':'#b37c61'
 const casoLadera=tipo==='encuentro'||escalera&&t.ya===alSuelo
 const div=escalera?c.cantidad:Math.ceil((hasta-desde)/(casoLadera?.32:tipo==='tierra'?1.4:3))
 const franjas=casoLadera?Math.ceil(medio*2/.38):1
 for(let j=0;j<div;j++){
  const inicio=mezclar(desde,hasta,j/div),fin=mezclar(desde,hasta,(j+1)/div)
  const suelo=(u,v)=>{
   const p=poner(e,u,v)
   return k.punto(p,yTramo(t,c,escalera?(inicio+fin)/2:u,...p,k.altura))
  }
  const p=[suelo(inicio,medio),suelo(fin,medio),suelo(fin,-medio),suelo(inicio,-medio)]
  for(let i=0;i<franjas;i++){
   const a=mezclar(-medio,medio,i/franjas),b=mezclar(-medio,medio,(i+1)/franjas)
   k.b.face(acabado,[suelo(inicio,a),suelo(fin,a),suelo(fin,b),suelo(inicio,b)],color,
    [0,a*.5,(fin-inicio)*.8,a*.5,(fin-inicio)*.8,b*.5,0,b*.5])
  }
  const grueso=escalera?.22:tipo==='puente'?.48:.19
  const bajo=p.map(([x,y,z])=>[x,y-grueso,z])
  if(tipo!=='tierra')for(let i=0;i<4;i++){
   const otro=(i+1)%4
   k.b.face(acabado,[bajo[otro],bajo[i],p[i],p[otro]],tipo==='puente'?'#99968b':'#a88d7c')
  }
  if(escalera&&n===2)k.b.rod('solid',acabado==='cement'?'#d3cabe':'#d2a88c',[p[0][0],p[0][1]-.017,p[0][2]],
   [p[3][0],p[3][1]-.017,p[3][2]],.018,.018,4)
  if(j%8===7||j===div-1)yield
 }
 if(tipo==='puente'){
  for(const signo of [-1,1]){
   const v=signo*(medio-.045),punto=(u,h)=>k.punto(poner(e,u,v),c.a+h)
   k.prisma(e,e.l/2,v,c.a-.63,e.l,.2,.28,'cement','#a39e92')
   for(let u=0;u<e.l-.01;u+=2.08){
    const d=Math.min(e.l,u+2.08)
    k.b.face('glass',[punto(u,.16),punto(d,.16),punto(d,1.02),punto(u,1.02)],'#556669')
    k.b.face('glass',[punto(d,.16),punto(u,.16),punto(u,1.02),punto(d,1.02)],'#556669')
    if(n)k.b.rod('solid','#686760',punto(d,.06),punto(d,1.12),.034,.034,5)
    if(n===2)k.b.rod('solid','#74736b',punto(u,.18),punto(d,.18),.022,.022,5)
   }
   k.b.rod('solid','#676763',punto(0,1.10),punto(e.l,1.10),.043,.043,6)
   yield
  }
  for(const u of [3.5,e.l-3.5]){
   const y=k.altura(...poner(e,u))
   k.prisma(e,u,0,y-.23,.72,c.a-y-.20,1.85,'cement','#aaa395')
  }
 }
 if(escalera){
  for(const signo of [-1,1]){
   const v=signo*(medio-.085)
   const punto=(u,h)=>k.punto(poner(e,u,v),mezclar(c.a,c.b,u/e.l)+h)
   k.b.rod('solid','#726d62',punto(0,.98),punto(e.l,.98),.036,.036,6)
   if(n)for(let u=.20;u<e.l;u+=1.49)k.b.rod('solid','#726d62',punto(u,.09),punto(u,.98),.026,.026,5)
  }
 }
}

function* cubiertaCampus(k,p,y,n){
 const e=p.map((a,i)=>borde(a,p[(i+1)%p.length])).sort((a,b)=>b.l-a.l)[0]
 const puntos=p.map(([x,z])=>proyeccion(e,x,z))
 const u0=Math.min(...puntos.map(p=>p[0])),u1=Math.max(...puntos.map(p=>p[0]))
 const v0=Math.min(...puntos.map(p=>p[1])),v1=Math.max(...puntos.map(p=>p[1]))
 const w=v1-v0,l=u1-u0
 if(w<3||l<5||l>55)return
 const g=mezclar(v0,v1,.5)
 const la=u0+Math.min(w*.45,l*.25),lb=u1-Math.min(w*.45,l*.25)
 const yMax=Math.min(w*.29,4.1)
 const pr=(u,v)=>Math.max(0,Math.min(1,(u-u0)/(la-u0),(u1-u)/(u1-lb),
  (v-v0)/(g-v0),(v1-v)/(v1-g)))
 const elevar=([x,z])=>y+.10+yMax*pr(...proyeccion(e,x,z))
 for(const cara of k.triangulos(p)){
  yield* k.suelo(cara,elevar,'clay','#b2755d',n===2?2.6:n?4.8:8)
  yield
 }
 if(n){
  const filo=u=>k.punto(poner(e,u,g),y+.13+yMax)
  k.b.rod('clay','#ad6d54',filo(la),filo(lb),.125,.125,5)
 }
}

function galeriaBobo(k,techo,n){
 const e=borde([2530.1,8118.2],[2574.2,8109.5])
 for(let u=2.5;u<e.l-4;u+=2.7){
  const alturaLocal=k.altura(...poner(e,u,-.95))+.12
  const a=poner(e,u,-1.9),b=poner(e,u+2.7,-1.9)
  const muroA=poner(e,u,.14),muroB=poner(e,u+2.7,.14)
  const s=Math.min(techo-3.8,alturaLocal+3.1)
  const cubierta=[k.punto(b,s-.33),k.punto(a,s-.33),k.punto(muroA,s+.22),k.punto(muroB,s+.22)]
  k.b.face('glass',cubierta,'#778884')
  k.b.face('glass',cubierta.slice().reverse(),'#778884')
  if(n){
   k.b.rod('solid','#8f8c7d',cubierta[1],cubierta[2],.05,.05,5)
   k.b.rod('solid','#8f8c7d',cubierta[1],k.punto(a,alturaLocal),.046,.046,5)
  }
 }
}

function* pradoBobo(k,n){
 const [x,z]=monumentoBobo,base=k.altura(x,z)+.15
 const e=borde([x-.82,z-.57],[x+.82,z+.57])
 const circulo=(r)=>Array.from({length:n===2?28:16},(_,i)=>{
  const a=i*Math.PI*2/(n===2?28:16)
  return [x+r*Math.cos(a),z+r*Math.sin(a)]
 })
 yield* k.suelo(circulo(2.14),([a,b])=>k.altura(a,b)+.19,'pavers','#d0ac96',.81)
 const soporte=base-.27,asiento=1.04
 const tono='#675b43',bronce='#575044',oscuro='#4a493d'
 k.prisma(e,e.l*.5,0,soporte,1.59,.78,1.36,'cement','#b4a78f')
 k.prisma(e,e.l*.5,0,soporte+.74,1.67,.075,1.43,'cement','#c2b59f')
 k.prisma(e,e.l*.5,-.16,base+.50,1.03,.52,.72,'solid','#5a5245')
 const vert=([u,y,v])=>k.punto(poner(e,e.l*.5+u,v),base+y)
 const vara=(a,b,r,s,tono)=>k.b.rod('solid',tono,vert(a),vert(b),r,s,n===2?9:6)
 vara([0,asiento,-.08],[.025,1.43,-.14],.28,.28,bronce)
 vara([.025,1.40,-.14],[-.055,1.75,-.16],.32,.26,bronce)
 vara([-.055,1.69,-.16],[-.08,1.83,-.13],.15,.12,tono)
 vara([-.08,1.78,-.11],[-.12,2.13,-.12],.15,.116,tono)
 vara([-.12,1.96,-.18],[-.12,2.16,-.17],.145,.113,oscuro)
 vara([-.127,1.89,.003],[-.125,1.915,.067],.045,.024,tono)
 // Mano en el mentón y libro abierto sobre el muslo opuesto.
 vara([-.27,1.62,-.11],[-.32,1.22,.33],.109,.078,bronce)
 vara([-.32,1.25,.33],[-.164,1.77,.10],.081,.058,tono)
 vara([-.165,1.74,.096],[-.129,1.855,.043],.065,.054,bronce)
 vara([.226,1.58,-.17],[.38,1.30,.05],.107,.080,bronce)
 vara([.38,1.30,.05],[.27,1.18,.44],.078,.055,tono)
 for(const s of [-1,1]){
  const pie=s===1?.53:.47
  vara([s*.166,1.10,-.04],[s*.24,1.09,pie],.153,.11,bronce)
  vara([s*.24,1.09,pie],[s*.17,.67,pie+.045],.112,.075,tono)
  vara([s*.17,.665,pie+.045],[s*.16,.59,pie+.225],.079,.063,oscuro)
 }
 const paginas=[
  [[.19,1.17,.33],[.07,1.23,.35],[.10,1.235,.65],[.235,1.17,.63]],
  [[.19,1.17,.33],[.235,1.17,.63],[.37,1.21,.60],[.33,1.24,.32]],
 ]
 for(const p of paginas)k.b.face('solid',p.map(vert),'#766650')
 if(n){
  for(const u of [-.13,-.07,-.01,.05,.11]){
   vara([u,1.46,.107],[u-.015,1.15,.204],.027,.021,'#5f5647')
   vara([u-.015,1.15,.204],[u-.038,1.22,.339],.021,.022,'#655a47')
  }
  k.prisma(e,e.l*.5,.687,base+.11,.63,.16,.016,'solid','#746759')
 }
 yield
}

function* plazoletaCampito(k,n){
 const plazoleta=[[2618.3,8015.8],[2621.2,8012.7],[2626.2,8014.1],[2632.8,8023.2],[2631.9,8027.6],
  [2626.5,8030.4],[2622.4,8026.5],[2621.1,8021.6]]
 yield* k.suelo(plazoleta,([x,z])=>k.altura(x,z)+.09,'paving','#bcb7a9',1.5)
 for(const muro of murosCampito){
  for(let i=1;i<muro.length;i++){
   const e=borde(muro[i-1],muro[i]),pasos=Math.ceil(e.l/.92)
   for(let j=0;j<pasos;j++){
    const u=(j+.5)*e.l/pasos,y=k.altura(...poner(e,u)),h=i===1?.84:.63
    k.prisma(e,u,0,y-.36,e.l/pasos+.022,h+.36,.62,'cement',
     ['#9a9182','#a69b89','#a09786'][(i+j)%3])
    k.prisma(e,u,0,y+h,e.l/pasos+.019,.095,.70,'cement','#beb4a0')
   }
   yield
  }
 }
 // La escultura de Mario Laserna se ubica en el descanso del lado del Campito.
 const e=borde([2619.65,8009.2],[2621.65,8009.2])
 const base=k.altura(...poner(e,1))
 k.prisma(e,1,0,base-.2,1.73,.49,1.25,'cement','#ac9d85')
 k.prisma(e,1,.31,base+.29,.77,.43,.63,'solid','#5c5342')
 const pieza=(a,b,r,s,tono)=>k.b.rod('solid',tono,k.punto(poner(e,a[0],a[2]),base+a[1]),
  k.punto(poner(e,b[0],b[2]),base+b[1]),r,s,n===2?8:5)
 pieza([1,.78,.28],[1,1.39,.26],.28,.25,'#5c5549')
 pieza([1,1.39,.26],[1.02,1.67,.20],.12,.13,'#675b49')
 for(const s of [-1,1]){
  pieza([1+.20*s,1.35,.24],[1+.36*s,1.04,-.05],.083,.076,'#605646')
  pieza([1+.36*s,1.04,-.05],[1+.34*s,1.21,-.31],.073,.060,'#695e4b')
  pieza([1+.143*s,.80,.18],[1+.18*s,.70,-.27],.131,.105,'#564d41')
  pieza([1+.18*s,.70,-.27],[1+.18*s,.40,-.34],.095,.066,'#574e42')
 }
 if(n)k.b.face('solid',[[.66,1.10,-.31],[1.34,1.10,-.31],[1.34,1.43,-.26],[.66,1.43,-.26]]
  .map(([u,y,v])=>k.punto(poner(e,u,v),base+y)),'#8e7a5d')
 yield
}

function* atrioW(k,n,mats,T){
 const frente=borde([2549.6,7979],[2563.6,7979])
 const zocalo=(u,v,w,d,h)=>{
  const y=k.altura(...poner(frente,u,v))
  k.prisma(frente,u,v,y-.25,w,h+.25,d,'cement','#91867a')
  k.prisma(frente,u,v,y+h,w+.09,.14,d+.15,'cement','#c4b8a5')
  if(n===2)for(let j=0;j<5;j++){
   const z=y-.15+j*.27
   for(let i=0;i<4;i++){
    const a=u-w/2+i*w/4,b=a+w/4-.013
    k.paño(frente,a+.008,b,z,.252,'cement',['#a99b8b','#a39585','#998b7e','#8c8175'][(i*3+j)%4],v+d*.5+.012)
   }
  }
 }
 zocalo(.82,-3.08,1.46,4.08,1.32)
 zocalo(11,-3.08,1.65,4.32,1.28)
 if(n){
  if(!mats.marcaUniandes){
   const map=typeof globalThis.document?.createElementNS==='function'?
    new T.TextureLoader().load(new URL('./marcaUniandes.svg',import.meta.url).href):new T.Texture()
   map.colorSpace=T.SRGBColorSpace
   map.anisotropy=4
   mats.marcaUniandes=new T.MeshPhongMaterial({map,alphaTest:.30,vertexColors:true,specular:0x050505})
  }
  const y=k.altura(2560.6,7982.08)+.62,izq=poner(frente,11.74,-.890),der=poner(frente,10.26,-.890)
  k.b.face('marcaUniandes',[k.punto(izq,y),k.punto(der,y),k.punto(der,y+.493),k.punto(izq,y+.493)],'#ffffff')
  for(const [x,z] of [[2546,7976.4],[2564.2,7974.1],[2597.7,7978.5]]){
   const e=borde([x-1,z],[x+1,z]),y=k.altura(x,z)
   k.prisma(e,1,0,y-.08,1.64,.49,1.56,'cement','#c0b4a1')
   k.prisma(e,1,0,y+.40,1.46,.021,1.40,'solid','#726450')
  }
 }
 yield
}

function* bloqueW(k,p,n){
 const base=nivelCalle(k.altura),techo=base+33.7
 const material='cement',co='#bbb5a8',losa='#cbc4b7'
 for(let i=0;i<p.length;i++){
  const e=borde(p[i],p[(i+1)%p.length]),L=e.l
  const norte=e.nz<-.85,atrio=e.nx<-.85
  const haciaLaLadera=e.nx>.8
  const posibles=norte?[[2575.5,7982.2,2.55,10.7]]:
   atrio?[[2568.45,8000.8,3.25,3.15]]:haciaLaLadera?[[2593,8012.1,2.75,14.1]]:[]
  const huecos=posibles.map(([x,z,d,h])=>[proyeccion(e,x,z)[0],d,h])
   .filter(([u,d])=>u>-.35&&u<L+.35)
  const ancho=atrio?2.28:haciaLaLadera?3.1:2.65
  const cortes=[0,L]
  for(let u=ancho;u<L;u+=ancho)cortes.push(u)
  for(const [u,d] of huecos)cortes.push(Math.max(0,u-d/2),Math.min(L,u+d/2))
  cortes.sort((a,b)=>a-b)
  for(let j=1;j<cortes.length;j++){
   const a=cortes[j-1],b=cortes[j],u=(a+b)/2
   if(b-a<.015)continue
   const hueco=huecos.find(([x,d])=>Math.abs(x-u)<d/2)
   const cortesAltura=[base-2.3,base+.34,base+3.15,base+6.55,base+10.7,base+14.1,base+17.58,base+21.15,
    base+24.6,base+27.7,base+30.7,techo]
   if(hueco)cortesAltura.push(base+hueco[2],base+hueco[2]+2.75)
   cortesAltura.sort((a,b)=>a-b)
   for(let h=1;h<cortesAltura.length;h++){
    const y=cortesAltura[h-1],alto=cortesAltura[h]-y
    if(alto<.014||hueco&&y>=base+hueco[2]-.007&&y<base+hueco[2]+2.74)continue
    if(alto<.55||y<base+.25){k.paño(e,a,b,y,alto,material,co);continue}
    const vitrina=atrio||y<base+17.6||!haciaLaLadera||j%3!==1
    if(vitrina){
     k.paño(e,a,b,y+.23,alto-.45,'glass',atrio?'#54676b':'#475659',-.056)
     k.paño(e,a,b,y,Math.min(.24,alto),material,losa)
     k.paño(e,a,b,y+alto-.2,.2,material,losa)
     k.paño(e,a,Math.min(b,a+.13),y+.23,alto-.42,material,co)
     if(n&&b-a>.6){
      const u=(a+b)*.5
      k.paño(e,u-.029,u+.029,y+.23,alto-.43,'solid','#716e64',-.013)
      if(n===2&&y>base+23)for(let v=a+.29;v<b-.19;v+=.36)k.perfil(e,v,.037,y+.33,.052,alto-.62,.094,
       'solid','#9b968a')
     }
    }else k.paño(e,a,b,y,alto,material,co)
   }
   if(j%2===0)yield
  }
  k.prisma(e,L*.5,0,techo-.33,L,.68,.44,'solid','#c2b8a8')
  yield
 }
 yield* k.suelo(p,()=>techo,'solid','#9d998d')
 const terraza=borde([2571.8,7995],[2588.8,7995])
 k.prisma(terraza,8.5,-10,techo,12.3,1.38,14.8,material,'#b2aca0')
 if(n)for(const u of [4,7.1,10.2,13.3])k.prisma(terraza,u,-13,techo+1.37,1.55,.31,2.5,'glass','#717974')
 const entrada=borde([2568.1,7997.7],[2567.8,8003.8])
 k.prisma(entrada,entrada.l*.5,1.8,base+6.02,entrada.l,.29,4.0,material,'#c3b8a6')
 if(n)rotulo(k,entrada,'W',2.55,base+6.05,.22,3.83)
 // Muro interior de las aulas y galería sobre el vacío junto al vidrio.
 const caraAulas=borde([2583,7994],[2583,8025])
 k.prisma(caraAulas,7.5,0,base-.25,15,13.5,.37,material,'#a8a194')
 k.prisma(caraAulas,23.4,0,base-.25,8.8,13.5,.37,material,'#a8a194')
 const salida=borde([2579,8012.1],[2593.5,8012.1])
 k.prisma(salida,salida.l*.5,0,base+17.05,salida.l,.23,3.4,material,'#b4aa99')
 if(n){
  const dintel=borde([2582,8013.8],[2582,8010.4])
  k.prisma(dintel,1.7,-.06,base+16.25,3.10,.36,.13,'solid','#6f7767')
  rotulo(k,dintel,'CAMPITO',.22,base+16.33,.069,.043)
  for(const u of [3.4,7,10.6,13.7])for(const v of [-1.66,1.66]){
   k.prisma(salida,u,v,base+14.1,.16,2.95,.20,'solid','#807c70')
   if(n===2)k.prisma(salida,u,0,base+16.98,.1,.07,1.7,'solid','#e2d4b7')
  }
 }
}

// Letras metálicas dibujadas en trazos planos. El borde e corre de derecha a izquierda visto desde la calle.
function rotulo(k,e,texto,x,y,tam,salida=.044){
 const alto=6*tam,sep=.2,fin=x+anchoLetras(texto,sep)*alto,uv=[0,0,1,0,1,1,0,1]
 for(const p of trazar(texto,alto,{sep,grueso:.13,pasos:10})){
  const v=p.map(([a,h])=>k.punto(poner(e,fin-a,salida+.02),y+h)),[a,b,c]=v
  const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  k.b.face('solid',nx*e.nx+nz*e.nz<0?v.reverse():v,'#e4dfd2',uv)
 }
}

function* lleras(k,n){
 for(const t of terrazaLleras.slice(0,3)){
  const {e,medio}=t,pasos=Math.ceil(e.l/2.15),c=cotasTramo(t,k.altura)
  for(let j=0;j<pasos;j++)for(const s of [-1,1]){
   const u=(j+.5)*e.l/pasos,v=(medio+.29)*s
   if(e.A[1]<8020&&j<2)continue
   const p=poner(e,u,v),y=k.altura(...p)-.26,top=yTramo(t,c,u,...p,k.altura)
   if(top<y+.2)continue
   k.prisma(e,u,v,y,e.l/pasos+.007,top-y+.68,.57,'brick','#a77760')
   if(n)k.prisma(e,u,v,top+.68,e.l/pasos+.012,.09,.68,'cement','#b9a990')
  }
  yield
 }
}

function* sitio(k,p,tipo,n){
 const verdor=tipo==='grass'
 yield* k.suelo(p,([x,z])=>k.altura(x,z)+.12,verdor?'grass':'pavers',verdor?'#788650':'#b98064',verdor?8:4)
 if(!verdor){
  const e=borde(p[0],p[1])
  for(let i=1;i<p.length-1;i++){
   const costado=borde(p[i],p[i+1])
   if(costado.l<2)continue
   const y=Math.min(k.altura(...p[i]),k.altura(...p[i+1]))
   k.prisma(costado,costado.l*.5,-.28,y+.08,costado.l,.43,.66,'solid','#aa846a')
  }
  if(n)k.prisma(e,e.l*.6,-1.08,k.altura(...poner(e,e.l*.6,-1.08))+.03,2.4,.48,.64,'solid','#827866')
 }
 yield
}

function* cancha(k,n){
 const e=borde([2832.3,8062.5],[2898.6,7997.9])
 const ancho=48.5
 const p=[poner(e,0,0),poner(e,e.l,0),poner(e,e.l,ancho),poner(e,0,ancho)]
 yield* k.suelo(p,([x,z])=>k.altura(x,z)+.12,'grass','#728750',8)
 if(!n)return
 for(const v of [1.05,ancho-1.05])yield* franja(k,[poner(e,1.2,v),poner(e,e.l-1.2,v)],.047,'solid','#e1dfc4',n)
 for(const u of [1.2,e.l/2,e.l-1.2])yield* franja(k,[poner(e,u,1.05),poner(e,u,ancho-1.05)],.047,'solid','#e1dfc4',n)
 for(const u of [1.2,e.l-1.2]){
  const p0=poner(e,u,ancho/2-3.6),p1=poner(e,u,ancho/2+3.6)
  const y=Math.max(k.altura(...p0),k.altura(...p1))+2.38
  const arriba=k.punto(p0,y),otro=k.punto(p1,y)
  k.b.rod('solid','#e1dfcf',[p0[0],.1,p0[1]],arriba,.061,.061,5)
  k.b.rod('solid','#e1dfcf',[p1[0],.1,p1[1]],otro,.061,.061,5)
  k.b.rod('solid','#e1dfcf',arriba,otro,.061,.061,5)
 }
}

function* recorridos(k,id,n,mats,T){
 if(id==='9_31'){
  // Lindero arbolado de la calle 21, al oeste del bloque SD.
  const e=borde([2356,7855.5],[2313,7854.4])
  for(let j=0;j<10;j++){
   const x=(j+.5)*4.3,y=k.altura(...poner(e,x)),alto=2.37+(j%3)*.045
   k.prisma(e,x,0,y-.22,4.31,alto+.22,.28,'brick','#be896e')
   k.prisma(e,x-2,.12,y-.22,.38,alto+.3,.33,'brick','#c59272')
   k.prisma(e,x,0,y+alto,4.3,.09,.37,'solid','#6d6053')
   if(n){
    k.prisma(e,x,0,y+alto+.4,4.3,.048,.055,'solid',metal)
    for(let i=0;i<15;i++)k.prisma(e,x-2+i*.287,0,y+alto,.038,.59,.042,'solid',metal)
   }
   yield
  }
  yield* franja(k,[[2354.5,7857.9],[2380.0,7860.4],[2400.0,7860.1]],2.0,'pavers','#b58367',n)
 }
 if(id==='9_32'){
  yield* franja(k,[[2381,8026],[2394,8013],[2415,8002],[2441,7996]],1.45,'pavers','#b3856b',n)
 }
 if(id==='10_31'){
  yield* franja(k,[[2519.8,7907],[2515,7924],[2512,7943],[2524.4,7955.9],[2533.2,7964.6]],2.35,'pavers','#b5846b',n,true)
  yield* franja(k,[[2441,7965],[2461,7951],[2476,7937],[2492,7920]],1.05,'pavers','#af8a72',n)

 }
 if(id==='10_32'){
  // El corredor hacia Mario Laserna es un piso inferior a la ruta al Campito.
  const y=nivelW(10.7)(k.altura)
  puente(k,[2575.48,7982.1],[2575.58,7967.7],n,y,y,true)
  yield
  yield* franja(k,[[2522,7974.0],[2533,7974.9],[2544,7975.7],[2552,7976.2]],1.29,'pavers','#b58367',n,true)
  for(const t of tramoCampus)yield* tramoPeatonal(k,t,n)
  yield* atrioW(k,n,mats,T)
  yield* plazoletaCampito(k,n)
  yield* pradoBobo(k,n)
  yield* escalinata(k,[2670.2,8106.1],[2690.9,8094],2.7,n,'paving')
 }
 if(id==='11_32'){
  yield* cancha(k,n)
  yield* escalinata(k,[2690.9,8094],[2707.4,8083.8],2.7,n,'paving')
  yield* escalinata(k,[2736.3,8091.1],[2742.8,8082.5],2.1,n,'paving')
  yield* franja(k,[[2751,8091],[2757.9,8096.9],[2762.9,8098.4],[2770.1,8097.5]],1.15,'paving','#a29685',n,true)
  yield* franja(k,[[2782,8079],[2789.1,8076.6],[2796.8,8080.6],[2806.6,8089.9],
   [2812.2,8091.9],[2819,8090],[2831.3,8081.2]],1.05,'paving','#ac9f8a',n)
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!reemplazosUniandes[t.id])return
 const k=herramientas(b,altura,T)
 for(const [id,h,tipo,huella] of Object.values(campus)){
  if(id!==t.id)continue
  const p=area(huella)>0?huella:huella.slice().reverse()
  if(tipo==='ll')yield* lleras(k,n)
  else if(tipo==='w')yield* bloqueW(k,p,n)
  else if(h===0)yield* sitio(k,p,tipo,n)
  else yield* bloqueCampus(k,p,h,tipo,n)
  if(n===2&&tipo==='sd'){
   const e=borde([2404.48,7857.09],[2360.59,7857.84])
   const y=k.altura(2382,7857)+3.3
   k.prisma(e,20.5,.16,y-.11,13.1,.78,.25,'solid','#4b554e')
   rotulo(k,e,'JULIO MARIO SANTO DOMINGO',14.35,y,.086,.3)
  }
  yield
 }
 yield* recorridos(k,t.id,n,mats,T)
}

// El cerramiento conserva la acera pública de la calle 21.
export function murosInstitucionales(id,rect){
 if(id==='9_31')rect(2334.5,7854.95,43,.31,Math.atan2(1.1,43))
 if(id==='10_32'){
  rect(...monumentoBobo,1.67,1.43,Math.atan2(.57,.82))
  rect(2620.65,8009.2,1.76,1.27)
  for(const muro of murosCampito)for(let i=1;i<muro.length;i++){
   const e=borde(muro[i-1],muro[i])
   rect(...poner(e,e.l*.5),e.l,.62,Math.atan2(e.uz,e.ux))
  }
  rect(2550.42,7982.08,1.46,4.08)
  rect(2560.6,7982.08,1.65,4.32)
  for(const [x,z] of [[2546,7976.4],[2564.2,7974.1],[2597.7,7978.5]])rect(x,z,1.65,1.56)
 }
}
export function huellasUniandes(id,sector){
 const lista=reemplazosUniandes[sector]
 if(sector!=='10_32'||!lista.includes(id))return
 // El catastro fusiona la portería, sus escaleras y los cuerpos del W.
 // Registrar las huellas dibujadas deja libres los corredores entre bloques.
 return id===lista[0]?Object.values(campus).filter(([celda,h,tipo])=>celda===sector&&h>0&&tipo!=='ll').map(r=>r[3]):[]
}
export function arboladoOnce(id,d){
 if(id==='10_32'){
  d[3]=d[3].filter(([x,z])=>!tramoCampus.some(t=>{
   const [u,v]=proyeccion(t.e,x,z)
   return u>t.desde-.31&&u<t.hasta+.31&&Math.abs(v)<t.medio+.30
  }))
 }
 if(id!=='9_31')return
 for(let i=0;i<8;i++){
  const x=2315+i*5.45,z=7851.7-i%3
  if(!d[3].some(([a,b])=>(x-a)**2+(z-b)**2<10))d[3].push([x,z,10+i%4,3])
 }
}
