// Planta El Salitre (zona 14106) y patio férreo de la Av. Cra 68 con Chevron y Holcim (zona 30332).
//   node source/predios/tecnico.mjs            (idempotente)
//   node source/predios/tecnico.mjs --revisar salida.json   (además, líneas para superponer en la aérea)
// Escribe dist/predioTecnicoDatos.js (lo que dibuja dist/predioTecnico.js, repartido por celda) y
// pone en las celdas pasto (1), bosque (2), agua (3) y árboles. Lo puesto queda anotado en
// datos/aplicado_tecnico.json para retirarlo al repetir.
// Fuentes: OpenStreetMap (ODbL) para tanques, rieles y vías internas, en datos/osm_{ptar,ferreo}.json
// (bajarTecnico.mjs). Lo que OSM no tiene va trazado a ojo sobre Esri World Imagery (2026), abajo,
// en píxeles del recorte georreferenciado para poder comprobarlo.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {RAIZ,aJuego,leerCelda,escribirCelda,sustituir,caja,celdaDe,recortarLinea,azar} from '../parques/comun.mjs'
const D=RAIZ+'source/predios/datos/'
const osm=new Map(['ptar','ferreo'].flatMap(n=>JSON.parse(readFileSync(D+'osm_'+n+'.json','utf8'))).map(e=>[e.id,{...e,g:e.g.map(p=>aJuego(...p))}]))
const g=id=>osm.get(id).g
// Recortes de 1400 px: centro del juego y medio lado en metros.
const vista=(cx,cz,m)=>(...pts)=>pts.map(([u,v])=>{
 const E=(u-700)*m/700,N=(700-v)*m/700
 return [cx+.889*E-.4579*N,cz-.4579*E-.889*N]
})
const i1=vista(-10060,-2270,200),i2=vista(-9730,-2260,210),i3=vista(-9500,-2330,150),i4=vista(-10190,-2090,110)
const a1=vista(-3820,6260,220),a2=vista(-3520,6330,220),a3=vista(-3230,6560,220)
const c1=vista(-3890,6140,110),c2=vista(-3690,6235,110),c3=vista(-3500,6310,110),c4=vista(-3310,6380,110),c5=vista(-3130,6440,110)
const centro=r=>{const q=r.slice(0,-1);return [0,1].map(k=>q.reduce((s,p)=>s+p[k],0)/q.length)}
const radio=r=>{const c=centro(r);return r.reduce((s,p)=>s+Math.hypot(p[0]-c[0],p[1]-c[1]),0)/r.length}
const dm=v=>Math.round(v*10)
const datos={},en=id=>datos[id]??={}
const poner=(id,k,v)=>(en(id)[k]??=[]).push(v)
// Recorte de un polígono contra la caja de una celda (Sutherland-Hodgman).
function recortar(r,id){
 const [X,Z]=caja(id)
 for(const [k,lim,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]]){
  const o=[]
  for(let i=0;i<r.length;i++){
   const a=r[i],b=r[(i+1)%r.length],A=(a[k]-lim)*s,B=(b[k]-lim)*s
   if(A>=0)o.push(a)
   if(A>=0!==B>=0){const t=A/(A-B);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
  }
  r=o;if(r.length<3)return null
 }
 return r
}
function celdasDe(r){
 const s=[],m=(f,k)=>f(...r.map(p=>p[k]))
 for(let i=Math.round(m(Math.min,0)/256);i<=Math.round(m(Math.max,0)/256);i++)
  for(let j=Math.floor((m(Math.min,1)+243)/256);j<=Math.floor((m(Math.max,1)+243)/256);j++)s.push(i+'_'+j)
 return s
}
const piezas=r=>celdasDe(r).map(id=>[id,recortar(r,id)]).filter(p=>p[1]).map(([id,q])=>[id,q.map(p=>p.map(dm))])
const suelo=(tipo,r)=>{for(const [id,q] of piezas(r))poner(id,'suelos',[tipo,q])}
const linea=(k,extra,l)=>{for(const id of celdasDe(l))for(const t of recortarLinea(l,id))poner(id,k,[...extra,t])}
const cilindro=(k,x,z,...resto)=>poner(celdaDe(x,z),k,[dm(x),dm(z),...resto])

// ---------- Planta El Salitre ----------
// Espejos circulares: radio, sentido del puente y tono del agua (0 oscura, 1 verdosa).
const grandes=[958538620,958538621,958538622,958538623,958538624,958538625,958538626,958538627,958538628,958538629,958538630,958538631]
const medianos=[114771578,114771592,114771589,114771584,114771598,114771601,114771593,114771594,958538632,958538633,958538634,958538635,958538636,958538637]
const verdes=new Set([114771578,114771589,114771584])
const nucleos=[...i1([1018,425],[1076,1040]),...i2([418,142],[823,417],[992,520],[500,748],[897,1005])]
grandes.forEach((id,i)=>{const [x,z]=centro(g(id));cilindro('tanques',x,z,dm(radio(g(id))),2,dm([.4,2.2,1.2,1.9][i%4]),0)})
// El puente de los medianos es de medio diámetro y sale del núcleo de distribución del grupo.
for(const id of medianos){
 const [x,z]=centro(g(id)),[u,v]=nucleos.reduce((a,b)=>Math.hypot(a[0]-x,a[1]-z)<Math.hypot(b[0]-x,b[1]-z)?a:b)
 cilindro('tanques',x,z,dm(radio(g(id))),1,Math.round(100*Math.atan2(v-z,u-x))/10,verdes.has(id)?1:0)
}
for(const [x,z] of nucleos)cilindro('nucleos',x,z,62)
// Tanques bajos con tapa gris.
for(const id of [114771576,114771608,114771604,114771606,114771614])cilindro('tapados',...centro(g(id)),dm(radio(g(id))))
cilindro('tapados',...centro(g(114771590)),dm(radio(g(114771590))))
const digestores=[958538638,958538639,958538640,958538641,958538642,958538643,958538644,958538645]
for(const id of digestores)cilindro('digestores',...centro(g(id)),dm(radio(g(id))))
// Torre de escaleras entre cada grupo de cuatro, con pasarela a cada uno.
for(const s of [digestores.slice(0,4),digestores.slice(4)]){
 const c=s.map(id=>centro(g(id))),m=[0,1].map(k=>c.reduce((t,p)=>t+p[k],0)/4)
 cilindro('torres',...m,c.map(p=>p.map(dm)))
}
for(const id of [1593184016,1593184017])cilindro('domos',...centro(g(id)),dm(radio(g(id))))
for(const e of osm.values())if(e.tags?.man_made==='storage_tank'&&radio(e.g)<2&&e.g[0][0]<-9000)cilindro('silos',...centro(e.g),16,45,0)
for(const p of i3([1145,590],[1205,625],[1230,585]))cilindro('silos',...p,33,60,0)
// Lechos rectangulares y sus cubiertas.
// Cada trozo lleva el lecho completo para que las dos mitades de una costura queden a la misma cota.
const entero=id=>g(id).slice(0,-1).map(p=>p.map(dm))
const lechos=[...Array(12)].map((_,i)=>958538648+i)
lechos.forEach((id,i)=>{for(const [c,q] of piezas(g(id).slice(0,-1)))poner(c,'lechos',[i%3===1?1:0,q,entero(id)])})
for(const [c,q] of piezas(g(1593184018).slice(0,-1)))poner(c,'lechos',[2,q,entero(1593184018)])
for(const id of [958538660,958538661,958538662])suelo('cubierta',g(id).slice(0,-1))
// Edificio de llegada: nave azul, cubierta oscura y lechos techados. Su huella de Catastro queda sólo para chocar.
const obra=(estilo,r)=>poner(celdaDe(...centro([...r,r[0]])),'obras',[estilo,r.map(p=>p.map(dm))])
obra('llegada',i3([905,330],[965,320],[1130,412],[1055,550],[840,445]))
obra('oscura',i3([840,445],[1062,562],[990,685],[765,562]))
obra('rejillas',i3([733,503],[985,682],[1065,738],[975,880],[628,676]))
const redondo=i3([783,1075])[0];cilindro('anillos',...redondo,205,95,60)
cilindro('anillos',...centro(g(1593184019)),118,72,45)
// Vías internas de OSM que no son ya vías de la celda.
const internas=[114771582,114771587,114771595,114771597,114771609,114771612,808954050,808954051,808954052,808954053,808954054,958538665,1018910219,1018910220,1021858730,1021902686,1021902687,1021902688,1021902689,1021902690,1021918236,1046742846,1046742847,1055867687,1593184031]
for(const id of internas)linea('vias',[id===808954053||id===114771612||id===958538665?33:27],g(id))
suelo('asfalto',i1([640,560],[760,535],[940,690],[960,740],[745,1115],[690,1180],[590,1160],[420,1080],[420,980],[560,770],[640,640]))
suelo('recebo',i4([850,785],[1140,945],[1225,1010],[1390,1105],[1225,1385],[940,1275],[645,1095]))
suelo('losa',i4([310,890],[360,920],[490,930],[400,1130],[325,1010],[265,960]))
suelo('asfalto',i3([600,755],[700,500],[1040,720],[1180,560],[1290,590],[1120,850],[990,960],[905,965],[640,800]))
// Junto al portón de source/predios/cerramientos/ptar.json: el carril del juego es más ancho que el real.
// Tierra pelada al sur de la subestación y junto a los lechos.
const general=(...p)=>vista(-9850,-2250,392)(...p.map(([u,v])=>[u-50,v-50]))
suelo('recebo',general([10,905],[130,895],[300,965],[470,885],[510,1000],[470,1090],[400,1200],[290,1130],[120,1000]))
suelo('recebo',general([575,865],[650,850],[690,930],[560,1090],[510,1000]))
suelo('recebo',general([700,1190],[950,1390],[1080,1190],[1110,1200],[960,1430],[700,1220],[520,1150],[530,1120]))
poner(celdaDe(-10222.3,-2029),'porteria',[-102223,-20290])

// ---------- Patio férreo y corredor ----------
const norte=[...c1([60,0],[110,90],[170,190],[250,280],[350,380],[470,500],[600,600],[750,730],[880,850],[1000,960],[1110,1070]),
 ...c2([480,190],[640,340],[780,480],[900,620],[1030,760],[1150,870]),
 ...c3([480,130],[620,270],[760,410],[880,530],[1010,650],[1140,780],[1260,900]),
 ...c4([620,190],[760,330],[880,460],[1000,600],[1110,740]),
 ...c5([370,0],[480,110],[620,250],[760,390],[900,520],[1040,650],[1160,780])]
// Línea paralela a 'd' metros a la derecha del avance (hacia el sur en este corredor).
function paralela(l,d){
 return l.map((p,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])
  return [p[0]-(b[1]-a[1])/L*d,p[1]+(b[0]-a[0])/L*d]})
}
const sur=[...c2([640,770],[800,900],[960,1040],[1090,1190],[1220,1310]),...c3([450,470],[560,580],[680,690],[800,790],[930,900],[1060,1030],[1200,1170]),
 ...c4([640,430],[790,510],[900,600],[1000,690],[1110,740])]
const oriental=c1([985,0],[962,150],[965,400],[990,600],[1030,800],[1100,1000],[1200,1150],[1300,1270],[1400,1365])
const patio=[...osm.values()].filter(e=>e.tags?.railway==='rail'&&e.g.some(p=>p[0]>-3975&&p[0]<-3640&&p[1]>6100&&p[1]<6560)).map(e=>e.g)
const rieles=[norte,paralela(norte,4.2),paralela(norte.slice(5,24),8.6),sur,paralela(sur,-4.4),paralela(sur.slice(2,-3),-9),oriental,...patio]
for(const l of rieles)linea('rieles',[],l)
// El lindero del taller sin el bosque que tiene al oriente.
const taller=[...g(881770215).slice(1,17),[-3814.2,6567.1],[-3722.9,6289.9],[-3716.9,6281.1],[-3707.6,6274],[-3692.7,6271.3],[-3645,6288]]
suelo('recebo',taller)
suelo('recebo',g(458791071).slice(0,-1))
suelo('asfalto',g(881770228).slice(0,-1))
suelo('asfalto',[...g(383523082).slice(2,14),[-3098,6627]])
// Balasto oscuro entre los dos haces y franja de tierra ocre junto a la avenida, al suroriente.
const banda=(a,b)=>[...a,...b.slice().reverse()]
suelo('balasto',banda(c3([640,560],[860,680],[1130,960],[1400,1200]).concat(c4([560,170],[820,430])),c3([560,640],[760,800],[960,960],[1160,1180],[1330,1330]).concat(c4([480,360],[640,420],[820,500]))))
suelo('recebo',c2([600,650],[720,660],[900,800],[1100,1000],[1290,1210],[1400,1330],[1400,1400],[1180,1330],[980,1160],[760,900]))
suelo('recebo',c3([210,0],[340,150],[460,300],[640,440],[760,560],[880,690],[820,740],[680,620],[520,470],[380,330],[200,150]))
suelo('ocre',banda(paralela(norte.slice(26),-9),paralela(norte.slice(26),10)))
// Holcim: silos, tolva con banda y pila de arena.
for(const p of a2([330,690],[348,684],[340,706],[322,712]))cilindro('silos',...p,24,150,1)
poner(celdaDe(...a2([400,600])[0]),'banda',[...a2([345,690],[385,590])].map(p=>p.map(dm)))
poner(celdaDe(...a2([525,700])[0]),'pila',[...a2([525,700])[0].map(dm),110,55])

// Celda sin piezas propias, pero con tanques y naves de Chevron que se redibujan desde Catastro.
en('-13_26')

// ---------- Celdas: pasto, bosque, agua y árboles ----------
const planta=[[-10231,-2032],[-10249,-2034],[-10263,-2078],[-10247,-2134],[-10251,-2160],[-10257,-2200],[-10242,-2352],[-10233,-2451],[-10221,-2466],[-10210,-2471],[-9984,-2533.5],[-9960,-2537],[-9903,-2524],[-9677.5,-2463],[-9593,-2437],[-9521.7,-2444],[-9427.4,-2455],[-9349,-2444],[-9385,-2322],[-9421,-2199],[-9440,-2110],[-9551.4,-1945],[-9845.4,-1972.5],[-9858.4,-1906],[-9909.8,-1924],[-9965.4,-1939.5],[-10100.7,-1965],[-10216,-1980],[-10227,-1998],[-10230.5,-2013]]
const laguna=i3([500,840],[560,900],[600,1000],[640,1200],[610,1330],[560,1460],[430,1500],[330,1430],[310,1270],[330,1120],[400,960])
const avenida=paralela(norte,-10.5)
const corredor=[...avenida,[-3054,6426],...[[-3262.8,6359],[-3313,6364.5],[-3345,6371],[-3382.3,6365],[-3487,6341.5],[-3515,6334.8],[-3642,6297],[-3634.3,6276.7],[-3699.3,6256.3],[-3687.1,6219.5],[-3849.4,6168.9],[-3875.3,6160.7],[-3909,6139.6],[-3960,6127],[-4000,6114],[-4034,6097]]]
const estanque=c4([478,697],[545,770],[312,990],[243,915])
suelo('agua',laguna);suelo('agua',estanque)
const zonas=[[1,planta],[1,corredor],[3,laguna],[3,estanque],
 [2,i2([1010,60],[1130,60],[1290,280],[1370,370],[1330,410],[1230,380],[1100,250])],
 [2,i3([490,60],[700,110],[1080,215],[1040,260],[860,310],[700,290],[480,200])]]
const arboles=[
 ...i2([1040,90],[1090,120],[1060,170],[1120,200],[1170,210],[1160,270],[1220,280],[1230,340],[1290,330],[1330,390],[1010,110],[735,75],[770,85],[1255,435]),
 ...i3([520,110],[590,130],[660,150],[740,170],[820,195],[900,220],[980,240],[560,190],[640,220],[720,250],[800,270],[330,140],[360,150],[860,1170],[720,1230],[950,1140],[760,1290],[690,1200],[800,1330]),
 ...i4([350,430],[400,480],[430,430],[360,520],[270,700],[560,280],[470,360],[540,330],[620,440],[560,530],[455,700],[395,840],[260,1060],[300,1090],[455,930],[590,60],[680,90],[640,30],[610,170]),
 ...i1([500,40],[610,20],[690,60],[600,90]),
 ...c3([650,820],[700,850],[740,890],[690,890],[800,920],[850,1020],[1010,1080],[590,685],[720,555],[430,520],[1015,735]),
 ...c4([350,370],[400,390],[360,430],[430,530],[300,555],[245,650],[570,490],[620,520],[660,490],[700,530],[770,565],[740,590],[620,575],[290,165],[415,80],[225,340]),
 ...c5([470,960],[560,1030],[500,1110],[640,1170],[780,1100],[860,1140],[950,1010])]
// Copas al borde de la avenida que muestra la aérea entre la malla y la calzada.
const nuevo={},anotar=id=>nuevo[id]??={zonas:[],arboles:[]}
for(const [t,r] of zonas)for(const [id,q] of piezas(r))anotar(id).zonas.push([t,q])
arboles.forEach(([x,z],i)=>{const r=azar(i*7919+17);anotar(celdaDe(x,z)).arboles.push([dm(x),dm(z),Math.round(6+r()*4),Math.floor(r()*3)])})
const registro=D+'aplicado_tecnico.json',anterior=existsSync(registro)?JSON.parse(readFileSync(registro,'utf8')):{}
const resumen={}
for(const id of new Set([...Object.keys(anterior),...Object.keys(nuevo)])){
 const d=leerCelda(id)
 if(!d){delete nuevo[id];console.log('sin celda',id);continue}
 sustituir(d,anterior[id],nuevo[id]??{zonas:[],arboles:[]})
 resumen[id]={zonas:nuevo[id]?.zonas.length,arboles:nuevo[id]?.arboles.length,cambio:escribirCelda(id,d)}
}
writeFileSync(registro,JSON.stringify(nuevo))
for(const id of Object.keys(datos))if(!leerCelda(id)){console.log('sin celda, se omite lo dibujado',id);delete datos[id]}
writeFileSync(RAIZ+'dist/predioTecnicoDatos.js','// Generado por source/predios/tecnico.mjs. No editar a mano. Decímetros en ejes del juego.\n// Tanques, vías internas y rieles: © colaboradores de OpenStreetMap, ODbL.\nexport const datos={\n'+
 Object.entries(datos).map(([id,d])=>JSON.stringify(id)+':'+JSON.stringify(d)).join(',\n')+'\n}\n')
console.table(resumen)
console.log('celdas dibujadas:',Object.keys(datos).join(' '))
const k=process.argv.indexOf('--revisar')
if(k>0){
 const o=[...rieles.map(r=>['#0ff',r]),...zonas.map(([t,r])=>[['','#9f9','#084','#39f'][t],[...r,r[0]]]),...arboles.map(([x,z])=>['#0f0',[[x-2,z],[x+2,z],[x,z+2],[x-2,z]]])]
 for(const d of Object.values(datos)){
  const m=r=>r.map(p=>p.map(v=>v/10))
  for(const [t,r] of d.suelos??[])o.push(['#fa0',[...m(r),m(r)[0]],t])
  for(const [,r] of d.obras??[])o.push(['#f0f',[...m(r),m(r)[0]]])
  for(const n of ['tanques','nucleos','tapados','digestores','domos','silos','anillos'])for(const [x,z,r] of d[n]??[])o.push(['#ff0',Array.from({length:25},(_,i)=>[(x+r*Math.cos(i*Math.PI/12))/10,(z+r*Math.sin(i*Math.PI/12))/10])])
 }
 writeFileSync(process.argv[k+1],JSON.stringify(o))
}
if(process.argv.includes('--linderos'))for(const [n,r] of Object.entries({avenida,taller,holcim:g(458791071),lime:g(881770228),chevron:g(383523082)}))console.log(n,JSON.stringify(r.map(p=>p.map(v=>Math.round(v*10)/10))))
