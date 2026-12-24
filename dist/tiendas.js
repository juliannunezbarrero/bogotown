import {cristalesParque} from './parque.js'
import {altura} from './relieve.js'

// Solo al acercarse, cada comercio dibuja su rótulo en el atlas del sector.
// La celda se libera al alejarse junto con el resto de las fachadas.
const blanco=0xf5f5f1,gris=0x323536,rojo=0xbe242d,azul=0x133e87,verde=0x127146,amarillo=0xf8c533
// Inscripción, fondo, tinta, remate inferior y, si cambia, texto del censo.
const marcas=[
 ['OXXO',rojo,blanco,amarillo],
 ['D1',0xde2532,blanco,0x168b5f],
 ['ara',0xeb7621,blanco,0xffcb24],
 ['Carulla',0x649736,blanco,0x9dbe44],
 ['Carulla Express',0x5b883c,blanco,0xc0c743],
 ['éxito',0xf9db0d,0x191a18,0xec2735],
 ['éxito express',0xf9db0d,0x191a18,0xe82933],
 ['OLÍMPICA',0x1d418b,blanco,rojo],
 ['Dollarcity',0x196239,0xfdd832,0xfdd832],
 ['JUMBO',0x579f36,blanco,0xc9da41],
 ['SURTIMAX',0x203e85,amarillo,0xe33c38],
 ['MINISO',0xef3942,blanco,blanco],
 ['Bancolombia',0xf6f5ef,0x272523,0xf3c30c],
 ['DAVIVIENDA',blanco,0xb32231,rojo],
 ['Banco de Bogotá',0x15377a,blanco,amarillo],
 ['BBVA',0x082b66,blanco,0x0a73bc],
 ['AV Villas',0xc71d3d,blanco,0x1e3e8a],
 ['Banco Caja Social',0x004a8d,blanco,0xee801c],
 ['Banco de Occidente',0x094681,blanco,0x57a6d8],
 ['Itaú',0xed731c,blanco,0xf69f14],
 ['GNB Sudameris',0x76a831,blanco,0xd3d9ca],
 ['Banco Popular',0x007644,blanco,0x8fb845],
 ['Banco Pichincha',0xf7d125,0x152d54,0x173965],
 ['Scotiabank',0xdb202b,blanco,rojo],
 ['Colpatria',0xbc162b,blanco,0x253b64],
 ['Santander',0xe12324,blanco,blanco],
 ['Banco Agrario',0x15714a,blanco,amarillo],
 ['Banco Falabella',0x69a52a,blanco,0xafc439],
 ['DAVIbank',0xe32331,blanco,0x1a3864],
 ['citi',0x084c87,blanco,rojo,'citibank'],
 ['Banco W',0xe24a26,blanco,0x6ca938],
 ['Bancamía',0x722d7f,blanco,0xe7bc31],
 ['Cruz Verde',0x136137,blanco,0xe7a930],
 ['FARMATODO',0x184295,blanco,0x133d91],
 ['FARMACENTER',0x115b99,blanco,0xd72838],
 ['la rebaja',0x127c45,blanco,0xe1db39],
 ['Colsubsidio',0xf5ce1c,0x25356a,0x293b78],
 ['Droguería Alemana',blanco,verde,rojo],
 ['COLOMBIA FARMA',0x075692,blanco,rojo],
 ['Drogas La Economía',0xe2bb29,0x193675,rojo],
 ['Locatel',verde,blanco,0xa7ba25],
 ['CAFAM',blanco,0x264e93,0x36a5ca],
 ['Farmasánitas',0x2e8dab,blanco,0x004b83],
 ['Audifarma',blanco,azul,0x41a4b1],
 ['Mundo Farma',blanco,0x145580,0x278e65],
 ['Total Farma',blanco,0x2c6991,0x76a849],
 ['Copidrogas',0x16569c,blanco,rojo],
 ['Claro',0xd62e28,blanco,0xc3312d],
 ['movistar',0x158bd1,blanco,0x75c438],
 ['tigo',0x12326b,blanco,0x2e96c2],
 ['Mac Center',0x27282b,blanco,0x151619],
 ['Paga Todo',0x205499,blanco,amarillo],
 ['DHL',amarillo,rojo,rojo],
 ['Servientrega',0x00854c,blanco,0x7fbb52],
 ['Pintuco',0xf8c835,0x143880,rojo],
 ['H&M',blanco,0xc62031,blanco],
 ['Puppis',0x00a8aa,blanco,0xe35950],
 ['tango',0x22232a,blanco,0x111318,'tango discos y libros'],
 ['Decathlon',0x1250b8,blanco,0x142d83],
 ['gef',0x303235,blanco,0x55585a],
 ['Spring',blanco,azul,0x5c83af],
 ['Carulla SmartMarket',0x528946,blanco,0x93b143],
 ['Surtifruver',verde,blanco,amarillo]
]
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const filas=new Map(marcas.map(([s,,,,clave],i)=>[clave||normal(s),i]))
for(const [k,v] of Object.entries({
 'banco av villas':16,'banco de colombia':12,'bancolombia castellana':12,'banco sudameris':20,
 'scotiabank colpatria':23,'banco colpatria':24,'carulla smartmarket':61,
 'jumbo santa ana':9,'surti max':10,'la economia':39,'mundofarma':44,'farmacia alemana':37
}))filas.set(k,v)
const css=n=>'#'+n.toString(16).padStart(6,'0')
function componer({g,j,r,w,h},i){
 g.save()
 g.translate(j*w,r*h)
 g.scale(w/256,h/64)
 const rect=(color,x,y,w,h)=>{g.fillStyle=css(color);g.fillRect(x,y,w,h)}
 const texto=(s,x,y,n,w,tinta,fuente='bold')=>{
  g.fillStyle=css(tinta);g.font=fuente+' '+n+'px Arial'
  g.textAlign='center';g.textBaseline='middle'
  g.fillText(s,x,y,w)
 }
 {
  const [s,f,k,t]=marcas[i]
  g.save()
  rect(f,0,0,256,64)
  const cruz=(x,color)=>{rect(color,x-18,25,36,12);rect(color,x-6,13,12,36)}
  if(i===0){
   rect(amarillo,0,0,256,64);rect(blanco,32,5,192,54);rect(f,36,8,184,48)
   rect(f,0,14,256,36);texto(s,128,34,48,164,k,'900')
  }else if(i===1){
   texto('D',111,33,52,68,k,'italic 900');texto('1',148,33,51,40,amarillo,'italic 900')
  }else if(i===12){
   for(let j=0;j<3;j++)rect([amarillo,azul,rojo][j],12+j*4,18+j*10,30-j*6,7)
   texto(s,148,34,30,194,k)
  }else if(i===13){
   rect(rojo,14,29,23,17);rect(0xd26039,24,31,8,15)
   g.beginPath();g.moveTo(9,31);g.lineTo(26,15);g.lineTo(42,31);g.fillStyle=css(rojo);g.fill()
   texto(s,146,33,30,194,k)
  }else if(i===19){
   rect(0x173876,97,5,62,54);texto(s,128,36,27,57,amarillo)
  }else if(i===32){
   texto('DROGUERÍA',35,36,10,58,k);texto(s,133,32,27,128,k,'900')
   rect(blanco,207,0,43,64);cruz(228,f)
  }else if(i===33){
   texto(s,101,34,28,181,k,'900');texto('24 horas',220,27,12,57,0xfe664b)
   texto('súper tienda',220,45,8,56,k)
  }else if(i===57){
   texto(s,128,23,42,144,k,'900');texto('DISCOS Y LIBROS',128,51,12,172,k,'normal')
  }else if(i>=34&&i<=46){
   cruz(29,i===36?k:t);texto(s,150,34,28,191,k)
  }else{
   texto(s,128,34,s.length<=6?43:32,224,k,[2,3,4,5,6,52,55].includes(i)?'italic 900':'bold')
  }
  g.restore()
 }
 g.restore()
}

// Frentes medidos. La abscisa aumenta hacia la izquierda al mirar desde la
// calle. La profundidad siempre se mide desde la arista del predio hacia fuera.
function fachada(local,x,z,a,cota=altura(x,z)){
 return frente(local,x,z,a,cota)
}

export function frente(local,x=local.x,z=local.z,a=local.a,cota=null){
 const {b}=local,u=Math.cos(a),v=Math.sin(a)
 // El sector suma la altura del MDT a cada vértice. Mantener esa
 // rasante en el umbral y compensarla gradualmente hasta el dintel
 // evita que una misma placa se incline a lo largo de la fachada.
 const p=(s,y,d)=>{
  const X=x+u*s+v*d,Z=z+v*s-u*d
  if(cota!==null&&y>.57)y+=Math.min(1,(y-.57)/1.491)*(cota-altura(X,Z))
  return [X,y,Z]
 }
 const panel=(s,y,d,w,h)=>[p(s-w/2,y-h/2,d),p(s-w/2,y+h/2,d),p(s+w/2,y+h/2,d),p(s+w/2,y-h/2,d)]
 const lamina=(s,y,d,w,h,c,m='solid',uv)=>b.face(m,panel(s,y,d,w,h),c,uv)
 const vidrio=(s,y,d,w,h,c=0x8299a4)=>{
  cristalesParque()
  lamina(s,y,d,w,h,c,'vitrina93')
 }
 const caja=(s,y,d,w,h,f,c,m='solid')=>{
  if(cota===null||w<1&&f<1||m!=='solid')return b.box(m,c,...p(s,y,d),w,h,f,a)
  pieza(s,y,d+f*.5,w,h,f,c,3)
  b.face(m,panel(s,y,d-f*.5,w,h).reverse(),c)
 }
 const vara=(A,B,R,c,m='solid',e=R,n=6)=>b.rod(m,c,p(...A),p(...B),R,e,n)
 // Las coordenadas del recorte se expresan en píxeles de una celda del atlas.
 function aviso(s,y,d,W,H,l=0,e=320,t=0,f=56){
  const {j,r,w,h,filas}=local
  const U=(j+(l+1)/w)/3,X=(j+(e-1)/w)/3,V=1-(r+(t+1)/h)/filas,Y=1-(r+(f-1)/h)/filas
  lamina(s,y,d,W,H,0xffffff,'rotulos',[X,Y,X,V,U,V,U,Y])
 }
 // Cara frontal y cantos vistos. En los parales y objetos apoyados se
 // omiten las tapas a ras de otros sólidos y el dorso contra el muro.
 function pieza(s,y,d,w,h,f,c,tapas=0){
  const [A,B,C,D]=panel(s,y,d,w,h),[E,F,G,H]=panel(s,y,d-f,w,h)
  b.face('solid',[A,B,C,D],c)
  b.face('solid',[E,F,B,A],c);b.face('solid',[D,C,G,H],c)
  if(tapas&1)b.face('solid',[B,F,G,C],c)
  if(tapas&2)b.face('solid',[E,A,D,H],c)
 }
 const piso=(s,y,d,w,f,c,m='solid',rev=false)=>{
  const q=[p(s-w/2,y,d-f/2),p(s+w/2,y,d-f/2),p(s+w/2,y,d+f/2),p(s-w/2,y,d+f/2)]
  if(rev)q.reverse()
  b.face(m,q,c,m==='solid'?undefined:q.flatMap(([x,,z])=>[x/4.15,z/4.15]))
 }
 // Transición de luz en el piso y el fondo de un vano, con el último
 // plano detrás de los montantes. Se conserva el vidrio de la escena.
 function vano(s,w,y,h,d,fondo,base=.103){
  const l=h-y
  lamina(s,y+.5*l,base,w,l,[fondo,0x292624,0x292624,fondo])
  piso(s,y,(d+base)/2,w,d-base,[0x514a42,0x514a42,0xaaa090,0xaaa090])
  piso(s,h,(d+base)/2,w,d-base,[0x60554a,0x60554a,0xc7bba1,0xc7bba1],'solid',true)
  for(const k of [-1,1])pieza(s+k*(w*.5-.034),y+.5*l,d,.068,l,d-base+.022,0x4f4a42)
 }
 function vitrina(s,w,y,h,d,n,c){
  vidrio(s,(y+h)/2,d,w,h-y)
  for(let j=0;j<=n;j++)pieza(s+w*(j/n-.5),(y+h)*.5,d+.043,.048,h-y,.077,c)
  for(const t of [y+.042,h-.028])pieza(s,t,d+.049,w+.056,.064,.092,c,1)
 }
 function entrada(s,y,d,w,h,c,acento,doble=true,base=.184){
  const H=h-y
  pieza(s,y-.046,d+.316,w+.189,.118,d+.335,0x9d9385,1)
  lamina(s,(y+h)/2,base,w,H,[0x393632,0x262829,0x262829,0x393632])
  vidrio(s,(y+h)/2,d,w,H)
  for(const k of [-1,1]){
   pieza(s+k*(w/2+.037),(y+h)/2,d+.141,.086,H,.271,c)
   if(doble||k===1){
    const X=s+(doble?.089*k:w/2-.145)
    caja(X,y+1.024,d+.102,.034,.539,.047,0xb9b7ae,'steel')
    for(const q of [-1,1])lamina(X,y+1.024+.229*q,d+.028,.065,.044,c)
   }
  }
  if(doble)pieza(s,(y+h)/2,d+.033,.031,H,.043,c)
  pieza(s,h-.048,d+.075,w,.098,.152,c,2)
  pieza(s,y+.041,d+.033,w,.071,.066,c,1)
  lamina(s,y+1.018,d+.046,w-.048,.041,acento)
  lamina(s,y+1.092,d+.046,w-.048,.013,acento)
  piso(s,y+.006,d+.143,w-.139,.24,0x474641)
  lamina(s,h-.176,base+.06,w*.74,.032,0xffe8bf,'warm')
 }
 // Penumbra corta de objetos apoyados en la plazoleta. Se conserva la
 // misma baldosa y la misma proyección de UV que debajo del objeto.
 function contacto(s,d,a,e,y=.295,c=0x4e493c){
  const q=t=>p(s+a*Math.cos(t*Math.PI/5),Math.max(.2902,y-.007),d+e*Math.sin(t*Math.PI/5))
  const o=p(s,y,d)
  for(let j=0;j<10;j++){
   const f=[o,q(j),q(j+1)]
   b.face('paving',f,[c,0xb7b0a3,0xb7b0a3],f.flatMap(([x,,z])=>[x/4.15,z/4.15]))
  }
 }
 const hojas=(s,y,d,w,h,c)=>lamina(s,y,d,w,h,c,'ash',[1,.24,1,1,0,1,0,.24])
 function jardin(s,y,d,w,h,c,alto=.446){
  piso(s,y+.005,d+.083,w-.024,.196,[0x534c40,0x534c40,0xb7b0a3,0xb7b0a3],'paving')
  pieza(s,y+h*.5,d,w,h,.53,c,1)
  caja(s,y+h,d-.251,w+.012,.053,.549,0x454339)
  const n=Math.ceil(w/.375)
  for(let i=0;i<n;i++){
   const a=s+w*((i+.5)/n-.5),H=alto+.073*Math.sin(8*i+s)
   hojas(a,y+h+H*.346,d-.013+.046*Math.cos(i),Math.min(.709,w),H*1.21,i%2?0x759e5c:0x6c9051)
  }
 }
 return {b,p,lamina,vidrio,caja,vara,aviso,pieza,piso,vano,vitrina,entrada,hojas,jardin,contacto}
}

// Cada rótulo dispone de 320×56 px. Los recortes de los márgenes sirven
// también para las caras de los productos dentro de su propia tienda.
function arte(local,pintar){
 const {g,j,r,w,h}=local
 g.save();g.translate(j*w,r*h)
 g.beginPath();g.rect(0,0,w,h);g.clip()
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineCap='round'
 const tinta=c=>typeof c==='number'?css(c):c
 const rect=(c,x,y,w,h)=>{g.fillStyle=tinta(c);g.fillRect(x,y,w,h)}
 const texto=(c,s,x,y,h,w,f='900',tipo='Arial')=>{
  g.font=f+' '+h+'px '+tipo;g.fillStyle=tinta(c);g.fillText(s,x,y,w)
 }
 const circulo=(c,x,y,r)=>{g.fillStyle=tinta(c);g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()}
 const trazo=(c,w,...v)=>{
  g.lineWidth=w;g.strokeStyle=tinta(c);g.beginPath();g.moveTo(v[0],v[1])
  for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1])
  g.stroke()
 }
 const estantes=(x,paleta,n=3)=>{
  const w=320-x,l=54/n
  rect(0x524c43,x,0,w,56)
  for(let j=0;j<n;j++){
   const y=54-l*j
   for(let k=x+2;k<315;k+=7){
    const i=(k-x-2)/7,c=paleta[(i+j*3+Math.floor(i/3))%paleta.length],h=l*(.704+.133*Math.cos(k*11+j))
    rect(c,k,y-h,5,h);rect(0xf2e9cf,k+.4,y-h*.59,4.2,2)
    if(k%3===1)rect(0xada797,k+1,y-h-2,3,2)
   }
   rect(0xe0d3b7,x,y-1,w,2)
  }
 }
 pintar({g,rect,texto,circulo,trazo,estantes})
 g.restore()
}

// Entre el borde del andén y las puertas hay zonas de cesión que la
// acera automática no alcanza a cubrir. Limitar la longitud de las losas
// mantiene la rasante y los encuentros con los alcorques de estos frentes.
function plazoleta(b,x0,x1,z0,z1,altura=.289){
 const nx=Math.ceil((x1-x0)/2.64),nz=Math.ceil((z1-z0)/2.64)
 const dx=(x1-x0)/nx,dz=(z1-z0)/nz
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const X=x0+i*dx,Z=z0+j*dz,Y=altura
  b.face('paving',[[X,Y,Z+dz],[X+dx,Y,Z+dz],[X+dx,Y,Z],[X,Y,Z]],
   (i+j*3)%8===1?0xbdb5a5:0xb7b0a3,[X/4.15,(Z+dz)/4.15,(X+dx)/4.15,(Z+dz)/4.15,(X+dx)/4.15,Z/4.15,X/4.15,Z/4.15])
  if(i===0)b.face('solid',[[X,.065,Z],[X,.065,Z+dz],[X,Y,Z+dz],[X,Y,Z]],0x91877b)
  if(i===nx-1)b.face('solid',[[X+dx,.065,Z+dz],[X+dx,.065,Z],[X+dx,Y,Z],[X+dx,Y,Z+dz]],0x91877b)
  if(j===0)b.face('solid',[[X,.064,Z],[X,Y,Z],[X+dx,Y,Z],[X+dx,.064,Z]],0x91877b)
  if(j===nz-1)b.face('solid',[[X,.064,Z+dz],[X+dx,.064,Z+dz],[X+dx,Y,Z+dz],[X,Y,Z+dz]],0x91877b)
 }
}

function oxxo90(local){
 const {lamina,vidrio,caja,piso,pieza,entrada,aviso,vano,vitrina,jardin}=fachada(local,54.65,301.6,0)
 const rojo=0xb6252d,marco=0x292929
 arte(local,({g,rect,texto,circulo,trazo,estantes})=>{
  // La reserva del extremo derecho corresponde a las neveras, no al letrero.
  rect(rojo,0,0,320,56)
  for(const y of [0,50])rect(0xffcf27,0,y,162,6)
  for(const x of [33,129]){
   circulo(blanco,x,28,24);circulo(rojo,x,28,21)
   circulo(blanco,x,28,15.5);circulo(rojo,x,28,9.4)
  }
  rect(rojo,50,7,62,42)
  for(const y of [4,49])rect(blanco,33,y,96,3)
  for(let k of [-1,1]){
   const a=81+k*15
   trazo(blanco,6.3,a-11,15,a+11,41)
   trazo(blanco,6.3,a+11,15,a-11,41)
  }
  rect(0x462d29,165,0,43,56)
  trazo(0xf8e8c8,3,177,18,181,41,192,41,196,18,177,18)
  trazo(0xefe6d3,2,184,14,183,10,185,7);trazo(0xefe6d3,2,190,14,189,10,191,7)
  rect(0xcf5342,180,24,13,9)
  estantes(210,[0xf3c84d,0x6c954a,0xc47439,0xc43932,0xb3d1ce,0x4d7897])
 })
 plazoleta(local.b,48.84,87.58,296.67,301.715)
 vano(0,11.19,.362,2.694,.921,0x815849)
 entrada(3.956,.368,.721,1.872,2.658,marco,amarillo)
 vitrina(-1.309,8.431,.434,2.663,.881,7,marco)
 vitrina(5.232,.525,.45,2.673,.89,1,marco)
 pieza(-1.319,.305,.929,8.539,.227,.927,0x524b45,1)
 pieza(5.286,.305,.929,.541,.227,.927,0x524b45,1)
 pieza(0,3.044,1.147,11.19,.786,1.17,rojo,3)
 pieza(3.911,3.041,1.203,2.662,.764,.109,0x922128,3)
 aviso(3.911,3.04,1.216,2.612,.716,0,162)
 lamina(3.936,2.664,1.164,2.782,.024,0xffc754,'warm')
 for(let k=0;k<5;k++){
  const s=-4.675+k*1.719
  aviso(s,1.507,.185,1.68,1.629,210,320)
  for(let t=0;t<4;t++)pieza(s,.698+t*.543,.348,1.697,.044,.17,0xc2b6a0,1)
  pieza(s-.837,1.533,.348,.048,1.821,.164,0xe1dcd1)
  lamina(s,2.415,.477,1.451,.039,0xfff8e8,'warm')
 }
 pieza(1.201,.881,.712,2.893,.98,.343,0x8e5434,1)
 pieza(1.201,1.396,.757,2.967,.092,.433,0xe3d3bd,3)
 caja(1.925,1.595,.565,.374,.308,.201,0x302e2e)
 lamina(1.925,1.619,.673,.303,.183,0x51666f)
 pieza(2.674,1.949,.962,.402,.573,.052,marco,3)
 aviso(2.674,1.949,.971,.379,.541,165,208)
 // Bajo el toldo se mantiene el paso entre las mesas y la puerta.
 caja(-1.611,2.679,1.939,7.862,.135,2.41,0x9a252c)
 caja(-1.611,2.49,3.127,7.866,.297,.09,0xb93139)
 lamina(-1.611,2.373,3.178,7.857,.022,0xe19c74)
 for(let s of [-5.433,-1.665,2.199])pieza(s,1.437,2.974,.072,2.33,.08,marco)
 for(let j=0;j<4;j++){
  const s=-4.574+j*1.968
  jardin(s,.289,3.162,1.934,.508,0xa13135,.411)
  if(j===0||j===3)aviso(s,.563,3.173,.968,.281,0,162)
  vidrio(s,1.282,3.052,1.923,.948)
  caja(s,1.077,1.9,.764,.053,.684,0xb07d5c)
  pieza(s,.696,1.942,.076,.754,.087,marco)
  piso(s,.306,1.901,.382,.312,marco)
  for(const k of [-1,1]){
   const m=s+k*.592
   caja(m,.752,1.911,.367,.054,.367,rojo)
   caja(m+k*.156,.94,1.911,.043,.39,.361,rojo)
   pieza(m,.512,1.952,.071,.443,.072,marco)
  }
  lamina(s,2.553,2.297,.673,.033,0xffe6ad,'warm')
 }
 caja(-1.614,1.763,3.053,7.866,.038,.034,marco)
 piso(-1.642,.293,1.985,7.891,2.396,[0x544c48,0x544c48,0x8e847a,0x8e847a],'paving')
}


function banco90(local){
 const lima=0x79a634,carbon=0x2e3233,gris=0xc7c6bd
 arte(local,({rect,texto,circulo,trazo})=>{
  rect(lima,0,0,320,56)
  circulo(blanco,30,28,21);circulo(lima,30,28,19)
  for(let k of [-1,1])for(let j=0;j<3;j++){
   const r=15-j*2
   trazo(blanco,1.85,30,34-j*5,30+k*r,24-j*4)
  }
  trazo(blanco,3,30,16,30,42)
  texto(blanco,'BANCO',90,17,13,66)
  texto(blanco,'GNB Sudameris',163,36,26,214,'bold')
  rect(0xe6e1d9,276,0,44,56)
  for(let k=0;k<6;k++)rect(k%2?0x879793:0x525b61,282,9+k*5,30-k%3*5,1.5)
  rect(lima,282,43,29,6)
 })
 // Banda verde que gira en la esquina. Huecos independientes en la
 // fachada oscura de la calle y puerta de doble hoja sobre la carrera.
 const {lamina,pieza,caja,aviso,vano,vitrina}=fachada(local,74.001,301,.01515)
 const sede=fachada(local,80.59,304.459,1.574,altura(74.001,301))
 plazoleta(local.b,80.57,87.58,301.715,307.835)
 pieza(.592,3.237,1.18,14.417,.784,1.194,lima,3)
 lamina(.592,2.864,1.194,14.417,.035,carbon)
 aviso(.192,3.239,1.201,4.022,.692,0,272)
 pieza(.594,1.579,.256,14.414,2.644,.34,carbon)
 for(let m of [-4.36,0,4.36]){
  vano(m,2.274,.697,2.483,1.018,0x9c856d,.264)
  vitrina(m,2.095,.717,2.444,.955,2,0x797d7c)
  pieza(m,.482,1.096,2.396,.44,1.012,carbon,1)
  pieza(m,2.648,1.096,2.396,.421,.847,carbon,2)
  pieza(m,1.047,.675,1.912,.682,.314,0x936d52)
  pieza(m,1.406,.709,1.984,.063,.332,0xc5b99b,1)
  caja(m+.304,1.627,.497,.508,.319,.058,0x252627)
  lamina(m,2.316,.69,1.17,.034,0xf2ddba,'warm')
  lamina(m,1.356,.972,2.061,.078,0xc2c8c1)
  for(const k of [-1,1])pieza(m+k*1.067,1.568,1.097,.19,1.806,.839,carbon)
 }
 for(const [m,w] of [[-6.049,1.109],[-2.18,2.048],[2.18,2.048],[6.638,2.311]])pieza(m,1.577,1.097,w,2.653,.981,carbon)
 pieza(.594,8.673,.967,14.414,10.215,1.093,0xd8d8d3,1)
 pieza(.594,13.793,1.013,14.47,.127,1.162,carbon,1)
 for(const [a,e,y] of [[-4.822,3.651,4.595],[-6.384,6.568,7.972]]){
  const w=e-a,n=Math.ceil(w/1.96)
  pieza((a+e)*.5,y+.846,1.016,w+.074,1.714,.068,0x494c4a)
  for(let j=0;j<n;j++){
   const s=a+(j+.5)*w/n
   lamina(s,y+.84,1.027,w/n-.046,1.612,0x7e909b,'glass')
   pieza(s-w/n*.5,y+.84,1.071,.037,1.636,.078,0x9f9f98)
  }
  pieza((a+e)*.5,y+.013,1.117,w+.099,.069,.132,0x818384,1)
 }
 // Mostrador, sillas y lector de turnos detrás de la vitrina lateral.
 sede.vano(0,6.719,.372,2.87,1.069,0x988974)
 sede.pieza(0,3.243,1.218,6.843,.776,1.226,lima,3)
 sede.aviso(.053,3.237,1.23,4.112,.742,0,272)
 sede.pieza(0,.307,1.123,6.851,.142,1.13,carbon,1)
 sede.entrada(.519,.383,.821,1.824,2.764,gris,lima)
 sede.vitrina(-1.925,2.719,.39,2.814,1.067,2,gris)
 sede.vitrina(2.419,1.683,.39,2.814,1.067,2,gris)
 sede.pieza(-1.847,.934,.562,2.471,1.119,.323,0x9a704d,1)
 sede.pieza(-1.847,1.513,.616,2.494,.051,.42,0xd8cabc,3)
 for(let i=-1;i<=1;i++)sede.lamina(-1.763+i*.837,2.586,.489,.46,.026,0xffdfbd,'warm')
 for(const s of [1.988,2.725]){
  sede.caja(s,.831,.625,.551,.108,.435,0x46664e)
  sede.caja(s,1.135,.437,.551,.544,.088,0x537154)
  sede.pieza(s,.563,.683,.117,.433,.139,gris)
 }
 for(let s of [-3.239,-.545,1.57,3.237])sede.pieza(s,1.533,1.14,.16,2.659,1.063,0x585d5f)
 sede.lamina(-1.864,1.253,1.128,2.594,.068,0xb7bcb6)
 sede.aviso(2.892,1.59,1.101,.292,.394,276,320)
}


function farmacia93(local){
 const {b,p,lamina,piso,vidrio,vara,pieza,entrada,aviso,vano,vitrina,jardin,hojas}=fachada(local,371.8,-114.75,-Math.PI/2)
 const azul=0x16448f,gris=0x7c8584,marco=0xd4d6d3
 arte(local,({rect,texto,estantes})=>{
  rect(azul,0,0,266,56)
  texto(blanco,'FARMATODO',102,30,29,191)
  texto(0xff7652,'24 horas',233,24,13,55)
  texto(blanco,'súper tienda',233,38,8,56,'bold')
  estantes(267,[0xd6dfeb,0xcac4ad,0x519293,0xecc99e,0xdfefee,0x98b8c2,0xb8cda6])
 })
 plazoleta(b,364.635,371.882,-124.209,-105.386)
 vano(0,18.688,.361,3.553,1.101,0xaeb9b3)
 pieza(0,.311,1.132,18.727,.147,1.143,gris,1)
 pieza(0,4.039,1.226,18.704,1.09,1.239,0x14316a,3)
 pieza(5.592,4.044,1.293,7.526,1.067,.127,azul,3)
 aviso(5.592,4.044,1.307,7.438,1.011,0,264)
 for(let j=0;j<6;j++)pieza(-3.8,3.604+.174*j,1.348,11.134,.111,.182,azul,2)
 // Acceso ligeramente metido bajo el rótulo. Las letras pequeñas y la
 // gráfica de los anaqueles se conservan en la misma franja de textura.
 entrada(8.041,.39,.69,1.963,2.886,marco,azul)
 vitrina(8.061,2.283,2.876,3.491,.813,1,marco)
 pieza(9.237,1.881,1.163,.181,3.257,.996,marco)
 pieza(6.827,1.881,1.164,.14,3.257,.97,marco)
 pieza(8.052,2.911,1.049,2.316,.107,.565,gris,2)
 piso(8.069,.293,1.875,2.118,1.077,0x9b9385,'paving')
 for(const s of [7.867,8.212])lamina(s,1.884,.751,.064,.07,0xd8deea)
 vitrina(-1.277,16.006,.406,3.51,1.077,10,0xc3c9c7)
 for(let j=0;j<10;j++){
  const s=-8.468+j*1.599
  aviso(s,1.885,.261,1.512,1.755,267,320)
  for(let t=0;t<=3;t++)pieza(s,1.018+t*.574,.422,1.55,.036,.18,0xd4d8cf,1)
  lamina(s,3.228,.418,1.102,.041,0xffefcf,'warm')
  pieza(s,.991,.815,1.58,1.21,.278,j%4===3?0x708585:0x9ca8a7)
  pieza(s,1.626,.849,1.608,.066,.321,0xe6ddc4,3)
 }
 // Discos esmerilados sobre cristal. Entre los motivos se ven los
 // reflejos del parque, las lámparas y los muebles en un segundo plano.
 for(let i=0;i<34;i++){
  const s=-9.074+i*.464,y=1.997+.553*(i%3),r=[.052,.084,.119,.061,.078][i%5]
  const punto=k=>p(s+r*Math.cos(k*Math.PI/4),y+r*Math.sin(k*Math.PI/4),1.087)
  for(let j=1;j<7;j++)b.face('solid',[punto(0),punto(j+1),punto(j)],i%3?0xdde0db:0xd3dedd)
 }
 for(let i=0;i<5;i++){
  const s=-7.683+i*3.189
  jardin(s,.29,1.861,3.157,.68,0x707578,.598)
 }
 // Troncos por debajo del follaje y de las celosías, con ramificación
 // asimétrica. La copa queda entre la jardinera y el alero.
 for(const s of [-7.72,-3.263,1.059]){
  const y=3.126+.112*Math.cos(s)
  vara([s,.874,1.603],[s+.063,y,1.588],.081,0x594336,'solid',.04)
  for(let k=0;k<5;k++){
   const d=1.626+.174*Math.sin(s+k*3.6),a=s+.786*Math.cos(s+k*2.43),h=y-.129*k
   vara([s+.036,1.924+k*.117,1.623],[a,h,d],.036,0x624b35,'solid',.013,4)
   hojas(a,h+.311,d,1.24,.914+.288*Math.cos(k+s),k%2?0x7a9d65:0x527e48)
  }
 }
}


function tango(local){
 const {b,p,lamina,caja,vara,piso,pieza,entrada,aviso,vano,vitrina}=fachada(local,73.93,346.48,Math.PI*.5)
 const antracita=0x22232a
 arte(local,({rect,texto,circulo,trazo})=>{
  rect(antracita,0,0,320,56)
  texto(blanco,'tango',102,19,38,149,'900')
  texto(0xefeade,'DISCOS Y LIBROS',102,45,10,116,'bold')
  // Carátulas originales para los cajones y el expositor de vinilos.
  const tonos=[0xdab37d,0x609588,0xc04e3c,0x466189,0xc2aebe,0x8a5743,0x88985f]
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const x=205+i*23,y=3+j*27
   rect(tonos[(i*3+j+4)%7],x,y,22,22)
   if((i+j)%3===0){
    circulo(0x201f24,x+12,y+11,8.5);circulo(0xa9a18f,x+12,y+11,3)
    circulo(0x272525,x+12,y+11,1)
   }else if(i%2){
    for(let k=0;k<4;k++)trazo(tonos[(j+i+k)%7],2,x+3+k*4,y+17,x+6+k*4,y+6)
   }else{
    circulo(0xe5c789,x+11,y+10,6)
    rect(0xd6694c,x+4,y+13,15,5)
   }
   rect(blanco,x+3,y+2,8+i,1)
  }
 })
 // La librería está en el fondo de una plazoleta, casi cuatro metros
 // detrás de la droguería. La sombra se intensifica junto a los muros.
 plazoleta(b,73.85,78.285,342.927,350.173)
 const grad=[0x655d51,0x655d51,0xb2a793,0xb2a793]
 piso(0,.294,2.628,6.854,3.558,grad,'paving')
 vano(0,6.97,.365,2.618,1.056,0x886143)
 pieza(0,.322,1.067,6.971,.114,1.089,antracita,1)
 pieza(0,3.333,1.235,7.021,1.539,1.239,antracita,3)
 aviso(0,3.334,1.251,6.539,1.462,0,204)
 entrada(.071,.38,.745,1.638,2.537,antracita,0xc6baa3)
 for(const k of [-1,1]){
  const s=.033+k*2.176
  vitrina(s,2.449,.528,2.554,1.044,2,antracita)
  pieza(s,.447,1.079,2.475,.16,1.028,antracita,1)
  pieza(s,.764,.744,2.357,.631,.528,0x825735,1)
  for(let j=0;j<3;j++){
   const d=.684-j*.165,y=1.114+j*.431
   pieza(s,y,d+.044,2.291,.054,d-.081,0xc0986b,3)
   aviso(s,y+.212,d,2.154,.371,204,320,(k+j)%2?1:28,(k+j)%2?27:55)
   for(let t of [-1,1])pieza(s+1.119*t,y+.211,d+.015,.035,.427,d-.112,0x60432d)
  }
  lamina(s,2.481,.677,1.766,.032,0xffdfae,'warm')
  lamina(s,1.337,1.059,2.416,.021,0xa09581)
  for(let j=0;j<16;j++){
   const a=s-.964+j*.126,H=.175+.034*Math.sin(j*16+s)
   lamina(a,.631+H/2,.755,.102,H,[0xdfba86,0x9a3e33,0x478480,0xd6c69f,0x804a35][j%5])
  }
 }
 // Bicicleteros de tubo con las dos bases ancladas a la baldosa.
 for(const s of [-4.37,-3.61,-2.85,-2.09]){
  for(const k of [-1,1]){
   const d=5.515+k*.388
   vara([s,.296,d],[s,1.023,d],.029,0x9c9d96,'steel')
   vara([s,1.023,d],[s,1.112,d-k*.084],.029,0x9c9d96,'steel')
   caja(s,.315,d,.139,.04,.16,0x71736f,'steel')
  }
  vara([s,1.11,5.197],[s,1.11,5.833],.029,0x9c9d96,'steel')
 }
}

function cruz15(local){
 const {b,lamina,vidrio,caja,piso,pieza,entrada,aviso,vano,vitrina}=fachada(local,78.3,353.465,Math.PI*.5)
 const verde=0x116b3f,marco=0xe3e0d7
 arte(local,({rect,texto,estantes})=>{
  rect(verde,0,0,267,56)
  texto(blanco,'DROGUERÍA',35,30,12,59,'bold')
  texto(blanco,'Cruz Verde',140,30,30,143)
  rect(blanco,218,1,43,54);rect(verde,222,22,35,12);rect(verde,233,10,13,36)
  estantes(267,[0xf3e8cc,0xce8658,0x498275,0xb4d1c1,0x81a1ae,0xd9add3])
 })
 plazoleta(b,78.252,87.426,337.792,356.792)
 plazoleta(b,79.323,87.374,356.792,372.331)
 vano(0,6.586,.354,2.668,.982,0x98a099)
 pieza(0,2.988,1.172,6.595,.829,1.201,verde,3)
 aviso(0,2.987,1.191,6.316,.771,0,266)
 pieza(0,2.542,1.574,6.738,.135,1.598,marco,3)
 pieza(0,.323,1.061,6.616,.135,1.072,marco,1)
 piso(0,2.466,.815,6.603,1.459,[0x8b897e,0x8b897e,0xd0ccbb,0xd0ccbb],'solid',true)
 entrada(.678,.391,.754,1.705,2.463,marco,0xe4b741)
 for(const [s,w,n] of [[-1.76,2.939,2],[2.438,1.514,1]]){
  vitrina(s,w,.431,2.467,.979,n,marco)
  lamina(s,1.381,.993,w,.051,0xe4b741)
  for(let i=0;i<n;i++){
   const a=s+w*((i+.5)/n-.5)
   aviso(a,1.559,.258,w/n-.073,1.406,267,320)
   for(let j=0;j<4;j++)pieza(a,.875+.456*j,.458,w/n-.051,.031,.208,0xe9e9d8,1)
   lamina(a,2.391,.487,1.06,.033,0xfff4dc,'warm')
  }
  pieza(s,.787,.764,w-.082,.756,.281,0xc3c7be)
  pieza(s,1.187,.811,w-.028,.067,.352,0xe5dbb9,3)
 }
 for(const s of [-3.217,3.219])pieza(s,1.443,1.11,.143,2.312,1.126,marco)
 // Testero verde y vestíbulo de la finca vecina.
 caja(10.718,9.63,-3.94,15.478,12.44,11.46,0x788775)
 caja(10.718,15.97,-3.94,15.51,.27,11.51,0x4b504b)
 for(let j=0;j<4;j++)for(const s of [6.615,10.856,15.11]){
  const y=4.92+j*2.98
  pieza(s,y,1.827,3.176,1.662,.119,0x465048)
  lamina(s,y,1.842,3.066,1.553,0x5a635f,'glass')
  pieza(s,y,1.913,.069,1.596,.095,0xa19f94)
  pieza(s,y-.822,1.997,3.21,.093,.227,0x4b5349,3)
 }
 for(let j=0;j<3;j++)pieza(7.016,.329+j*.146,3.36-j*.327,6.486,.166,2.16-j*.322,0xa19985,1)
 pieza(7.672,1.979,1.488,8.54,2.837,.979,0x938f83)
 for(const s of [4.51,6.801]){
  vidrio(s,1.739,1.671,1.71,2.25)
  for(let j=-4;j<=4;j++)pieza(s+j*.189,1.739,1.738,.035,2.24,.056,0x605e55)
 }
 pieza(9.524,2.027,1.585,3.317,2.775,.108,0x342f27)
 vidrio(9.524,2.049,1.782,3.213,2.641)
 for(const s of [7.93,8.641,10.401,11.108])pieza(s,2.076,1.826,.071,2.668,.253,0x564b3d)
 for(const k of [-1,1])caja(9.52+k*.104,1.715,1.874,.041,.64,.055,0x958d79,'steel')
 lamina(9.528,3.246,1.818,1.776,.035,0xffd3a5,'warm')
}


function davivienda15(local){
 const {b,lamina,vidrio,caja,vara,piso,pieza,entrada,aviso,vano,vitrina}=fachada(local,111.26,-269.65,-Math.PI/2)
 const piedra=0xe0dfd6,metal=0x969894,rojo=0xb92332
 arte(local,({g,rect,texto})=>{
  const casa=(x,y)=>{
   g.fillStyle=css(rojo);g.beginPath()
   g.moveTo(x+1,y+14);g.lineTo(x+5,y+11);g.lineTo(x+5,y+3);g.lineTo(x+9,y+3);g.lineTo(x+9,y+8)
   g.lineTo(x+16,y);g.lineTo(x+31,y+14);g.lineTo(x+28,y+14);g.lineTo(x+28,y+34)
   g.lineTo(x+4,y+34);g.lineTo(x+4,y+14);g.closePath();g.fill()
   rect(0xe26437,x+12,y+16,10,18)
   rect(0xe59458,x+19,y+19,3,11)
  }
  rect(blanco,0,0,320,56);casa(6,10)
  texto(rojo,'DAVIVIENDA',155,30,36,222,'bold')
  casa(285,10)
 })
 // El pórtico de la oficina y los cinco peldaños vecinos comparten
 // andén. El zócalo llega hasta él en todo el ancho de la fachada.
 plazoleta(b,103.766,111.356,-276.075,-257.161)
 vano(0,11.906,.437,3.237,1.089,0x9d876b)
 pieza(0,.339,2.076,12.094,.196,2.1,0xbe9270,1)
 piso(0,.443,1.553,11.938,.935,[0x846e5a,0x846e5a,0xc1a584,0xc1a584],'paving')
 for(let i=-7;i<=7;i++)piso(.774*i,.447,1.562,.014,.937,0x736052)
 entrada(1.479,.448,.765,1.855,2.833,metal,rojo)
 vitrina(1.479,2.048,2.847,3.139,.868,1,metal)
 // Mostradores, pantallas de atención y sillas tapizadas por detrás
 // de la franja esmerilada. El cristal queda delante de toda la sala.
 for(const [s,w,n] of [[-2.726,6.254,5],[4.226,3.223,3]]){
  vitrina(s,w,.488,3.132,1.07,n,metal)
  for(let k=0;k<3;k++)lamina(s,1.307+k*.062,1.083,w-.065,k===1?.023:.034,0xc6ccc9)
  lamina(s,2.931,.704,w-.243,.034,0xffe6bb,'warm')
 }
 for(let i=0;i<3;i++){
  const s=-4.737+i*1.946
  pieza(s,.954,.587,1.803,1.036,.331,0xa1825d)
  pieza(s,1.478,.644,1.891,.063,.418,0xd9d2bf,3)
  caja(s+.127,1.573,.433,.064,.139,.044,gris)
  caja(s+.127,1.743,.432,.426,.243,.078,gris)
  lamina(s+.127,1.745,.48,.391,.186,0x627483)
  pieza(s+.883,1.938,.645,.057,.856,.319,0xe5e1d8)
  lamina(s,2.563,.249,1.258,.089,rojo)
 }
 for(let s of [3.038,3.78,4.522]){
  pieza(s,.661,.753,.075,.427,.151,gris)
  caja(s,.892,.693,.576,.108,.489,rojo)
  caja(s,1.181,.488,.579,.509,.09,rojo)
 }
 pieza(5.364,1.349,.553,.666,1.766,.412,0x544941)
 aviso(5.364,1.894,.571,.393,.41,280,320)
 lamina(5.364,1.437,.585,.462,.278,0x748592)
 for(const s of [-5.89,2.529,5.895])pieza(s,1.803,1.152,.147,2.761,1.107,piedra)
 pieza(0,3.652,1.212,11.996,.962,1.23,blanco,3)
 aviso(0,3.666,1.225,8.235,.891,0,273)
 lamina(0,3.194,1.232,11.983,.045,rojo)
 for(let j of [-1,1])pieza(4.38*j,3.658,1.217,.017,.932,.032,0xc2bdb5)
 // Muro cortina superior, modulado en seis ejes y siete bandas.
 caja(0,11.58,.294,12.64,14.96,.66,piedra)
 pieza(-.726,10.686,.668,9.852,11.223,.073,0x424b56)
 for(let j=0;j<7;j++){
  const y=5.95+1.584*j
  for(let k=0;k<6;k++)lamina(-4.87+1.621*k,y,.699,1.567,1.517,0x526a80,'glass')
  pieza(-.774,y-.799,.784,9.944,.044,.119,0xa0998c,1)
 }
 for(let k=0;k<=6;k++)pieza(-5.681+1.621*k,10.709,.769,.049,11.129,.111,0xb2aa9c)
 caja(-5.69,11.72,.627,1.24,15.31,.87,0xe3e2d9)
 pieza(0,4.386,1.457,12.104,.52,1.448,0xcecdc8,3)
 // El volumen de la derecha tiene el acceso más alto. La escalera se
 // apoya en un descanso y las puertas se retraen bajo un voladizo oscuro.
 pieza(-9.08,11.365,.154,5.766,11.528,.514,0xd3d0c5,3)
 for(const y of [7.38,10.61,13.84]){
  lamina(-9.1,y,.189,4.96,1.43,0x59636c,'glass')
  for(const s of [-9.887,-8.229])pieza(s,y,.229,.029,1.463,.089,0x94928c)
  pieza(-9.093,y-.76,.271,5.012,.082,.156,0xb2aa96,1)
 }
 vano(-9.086,5.597,.969,5.611,.488,0x64503e,-.704)
 pieza(-9.08,5.415,.566,5.708,.536,1.176,gris,3)
 pieza(-9.08,.642,.502,5.652,.704,1.105,0x736053,1)
 for(const s of [-11.738,-6.38])pieza(s,2.949,.573,.346,5.349,1.271,piedra)
 // Vestíbulo común. Una segunda carpintería encierra la doble altura.
 pieza(-10.555,1.447,-.089,1.674,.907,.509,0x845932)
 pieza(-10.555,1.931,-.034,1.773,.091,.635,0xdbcaa7,3)
 for(let j=0;j<4;j++)lamina(-10.566,1.253+j*.151,-.076,1.477,.022,0xc89055)
 vitrina(-10.431,2.291,1.015,3.375,.442,2,gris)
 entrada(-7.97,.996,.257,2.099,3.362,gris,0x9f8968,true,-.537)
 vitrina(-9.098,4.988,3.384,5.147,.442,4,gris)
 lamina(-9.076,4.916,-.298,3.713,.045,0xffe2aa,'warm')
 for(let j=0;j<5;j++){
  const y=.356+j*.139,d=2.046-j*.315
  pieza(-7.939,y,d,2.526,.158,d-.477,0x986e54,1)
  lamina(-7.939,y+.053,d+.006,2.5,.021,0xd1b091)
  if(j%2===0)vara([-9.103,y+.055,d-.068],[-9.103,y+.919,d-.068],.029,0x918778,'steel')
 }
 vara([-9.103,1.275,2.001],[-9.103,1.941,.489],.037,0x978a74,'steel')
}

// En la calle 94 el límite del andén está muy cerca de la vitrina.
// La barra y los asientos quedan dentro y solo sobresale el alero.
function andresExpres(local){
 const {b,p,lamina,pieza,caja,piso,vano,vitrina,aviso,entrada,hojas}=fachada(local,257.836,-222.6,0)
 const laca=0xae2022,burdeos=0x781d1c,ocre=0xc48e49,crema=0xffedce
 arte(local,({g,rect,texto,trazo,circulo,estantes})=>{
  rect(laca,0,0,201,56)
  texto(crema,'Andrés',78,21,42,143,'italic 900','Georgia,serif')
  texto(crema,'E X P R E S S',78,46,13,113)
  trazo(ocre,1.8,7,43,22,43);trazo(ocre,1.8,133,43,149,43)
  g.beginPath();g.moveTo(178,47)
  g.bezierCurveTo(173,39,155,24,159,15)
  g.bezierCurveTo(162,6,174,6,178,16)
  g.bezierCurveTo(185,3,197,8,197,18)
  g.bezierCurveTo(197,28,183,39,178,47)
  g.fillStyle=css(crema);g.fill()
  trazo(laca,2.5,157,24,169,24,172,20,176,30,180,15,183,25,197,25)
  rect(0x3b3128,202,0,63,56)
  texto(crema,'MENÚ',233,8,8,49)
  for(let i=0;i<5;i++){
   const y=i*8+16
   circulo(i%2?ocre:laca,209,y,2.6)
   rect(crema,214,y-1,24+5*Math.cos(i*8),1.5)
   rect(ocre,214,y+1.2,33,1.1)
   rect(crema,251,y-.5,8,1.4)
  }
  estantes(266,[0xc1783e,0xe2c18b,0x718055,0x9e442a,0x514f37],2)
 })
 vano(0,7.832,.371,2.647,.437,0x533a29,.041)
 pieza(0,.322,.445,7.836,.155,.458,burdeos,1)
 pieza(0,2.97,.614,7.847,.709,.629,laca,3)
 pieza(0,3.309,.685,7.862,.083,.697,burdeos,3)
 aviso(.443,2.987,.64,2.586,.651,0,156)
 for(const s of [-1.291,2.175])aviso(s,2.989,.639,.498,.55,156,200)
 for(const s of [-3.803,-.881,.791,3.809])pieza(s,1.493,.467,.201,2.261,.499,burdeos)
 entrada(-.042,.389,.287,1.239,2.49,burdeos,ocre,false)
 // Menús con moldura de madera, enfriadores y pasaplatos.
 pieza(2.306,.868,.454,2.838,.998,.472,laca,1)
 pieza(2.306,1.349,.557,2.913,.072,.574,ocre,3)
 for(let i=0;i<11;i++)lamina(1.082+.246*i,.821,.462,.026,.802,burdeos)
 aviso(2.306,.881,.471,.557,.574,156,201)
 for(const s of [1.704,2.94]){
  pieza(s,1.962,.146,1.054,.925,.129,ocre)
  aviso(s,1.962,.157,.993,.864,202,264)
 }
 caja(1.417,1.428,.304,.376,.066,.219,gris)
 pieza(1.417,1.556,.332,.323,.202,.096,gris)
 lamina(1.417,1.556,.344,.268,.149,0x6e8682)
 vitrina(-2.335,2.717,.552,2.539,.423,2,burdeos)
 pieza(-2.335,.461,.454,2.733,.164,.471,laca,1)
 aviso(-2.335,1.783,.129,2.514,.857,266,320)
 for(const s of [-2.993,-1.712]){
  pieza(s,.818,.277,.126,.93,.177,gris)
  pieza(s,1.172,.407,.789,.075,.343,ocre,3)
  for(const k of [-1,1]){
   pieza(s+.409*k,.778,.381,.366,.072,.231,laca,1)
   pieza(s+.506*k,1.013,.229,.273,.437,.068,laca,1)
  }
 }
 // Alero acanalado, bombillos, guirnaldas y tres faroles de corazón.
 const q=(s,d)=>p(s,2.76-.251*d,d)
 b.face('solid',[q(-3.913,1.08),q(-3.913,.512),q(3.913,.512),q(3.913,1.08)],burdeos)
 pieza(0,2.437,1.078,7.826,.137,1.095,laca,3)
 piso(0,2.369,.818,7.72,.523,0x673922,'solid',true)
 for(let j=0;j<24;j++){
  const s=-3.734+j*.325
  lamina(s,2.429,1.089,.063,.063,0xffc065,'warm')
  if(j%4===1)hojas(s,2.446,1.116,.503,.283,0x6d8238)
 }
 for(const s of [-3.047,-1.678,3.532]){
  lamina(s,2.246,.386,.024,.242,gris)
  aviso(s,2.031,.391,.224,.241,156,201)
 }
}

// La juguetería ocupa el primer piso entre los balcones de ladrillo.
// Cada vitrina tiene dos filas posteriores y cajas sobre islas de color.
function pepe93(local){
 const {b,lamina,pieza,piso,vano,vitrina,entrada,aviso,jardin}=fachada(local,219.55,-124.8,0)
 const verde=0x108053,azul=0x196bb2,sol=0xebb528,fondo=0xf0f0e9
 const paleta=[0xe4874e,0x408a8d,0xd9b749,0xb54f44,0x549ec1,0xce688e,0x7b9547]
 arte(local,({rect,texto,circulo,trazo})=>{
  rect(fondo,0,0,224,56)
  texto(verde,'Pepe',52,30,42,94,'900','"Arial Rounded MT Bold",Arial')
  texto(azul,'Ganga',160,30,42,117,'900','"Arial Rounded MT Bold",Arial')
  rect(0x464746,224,0,96,56)
  for(let j=0;j<3;j++)for(let k=0;k<6;k++){
   const x=226+k*15,y=17+18*j
   rect(paleta[(k+4*j)%7],x,y-14,14,14)
   rect(0xffeed1,x+2,y-12,10,9)
   if((j+k)%2)circulo(paleta[(j+k*3)%7],x+7,y-7,3)
   else trazo(paleta[(k+j)%7],2,x+3,y-5,x+8,y-10,x+11,y-6)
   rect(fondo,x+1,y-2,6,1)
  }
 })
 plazoleta(b,212.687,226.374,-132.894,-124.74)
 vano(0,12.379,.353,2.56,1.171,0xac916f)
 pieza(0,.305,1.196,12.41,.138,1.219,0x656761,1)
 pieza(0,2.896,1.233,12.412,.761,1.259,fondo,3)
 pieza(0,3.326,1.392,12.486,.094,1.396,0x777974,3)
 pieza(0,2.877,1.286,4.603,.843,.092,fondo,3)
 aviso(0,2.875,1.299,4.423,.832,0,224)
 for(const k of [-1,1]){
  const c=k===1?verde:azul,s=k*3.759
  lamina(k*4.242,2.586,1.246,3.852,.061,c)
  pieza(k*6.094,1.425,1.223,.199,2.261,1.26,fondo)
  pieza(k*1.261,1.459,1.263,.186,2.172,1.273,sol)
  vitrina(s,4.638,.39,2.481,1.139,3,0xb9baba)
  lamina(s,2.38,.589,4.469,.046,0xfff3d8,'warm')
  lamina(s,1.259,1.156,4.584,.031,c)
  for(let i=0;i<2;i++){
   const a=s+(i-.5)*2.284
   aviso(a,1.611,.296,2.226,1.276,224,320)
   for(let j=0;j<=3;j++)pieza(a,.986+j*.422,.431,2.238,.038,.238,0xe1d9c4,1)
  }
  for(let i=0;i<4;i++){
   const a=s+(i-1.5)*1.049,y=.671+.146*((i+1)%3)
   pieza(a,(y+.371)*.5,.929,.936,y-.371,.474,(i+k)%2?c:sol,1)
   for(let j=0;j<3;j++){
    const t=a+(j-1)*.296,H=.231+.089*((j+i+k+1)%3)
    pieza(t,y+H*.5,.835,.277,H,.244,paleta[(2*i+3*j+k+1)%7],1)
    lamina(t,y+H*.5,.842,.042,H,0xffe7b3)
    lamina(t,y+H*.724,.843,.265,.039,0xffe7b3)
   }
  }
  jardin(k*5.242,.289,1.931,1.449,.456,0x825333,.621)
 }
 pieza(0,2.437,1.267,2.696,.168,.873,sol,3)
 entrada(0,.36,.739,2.141,2.442,0x8d9188,verde)
 piso(0,.296,1.689,2.367,1.202,[0x695d4d,0x695d4d,0xb68d69,0xb68d69])
 for(let j=-6;j<=6;j++)piso(j*.184,.299,1.694,.012,1.198,0x674933)
}

function casa93(local){
 // La huella hace una L. El testero de listones queda 3.5 m más cerca
 // de la calle que la puerta. El saludo se lee al llegar desde el parque.
 const {b,lamina,pieza,piso,vano,vitrina,aviso,entrada,jardin,vara}=fachada(local,285.85,-151.45,-3.13479)
 const gris=0x65635f,claro=0xe5dac4,roble=0xb58353,miel=0xefdbc0,metal=0x474846
 arte(local,({rect,texto,circulo})=>{
  rect(gris,0,0,174,56)
  texto(blanco,'Casaideas',87,30,35,166,'bold')
  rect(0x98938a,174,0,76,56)
  texto(0xffeed2,'¡Hola!',212,29,26,69,'italic bold')
  rect(0x936e4c,250,0,70,56)
  const colores=[0xb2c8b4,0xe1d7c3,0xf5e6c9,0xb3624d,0x859690]
  for(let j=0;j<3;j++){
   const y=17+j*18
   for(let i=0;i<5;i++){
    const x=252+i*13,c=colores[(i+2*j)%5]
    if((i+j)%2){
     circulo(c,x+6,y-5,5)
     rect(c,x+4,y-13,4,9)
    }else for(let k=0;k<3;k++)rect(k===1?colores[(i+1)%5]:c,x,y-3-k*3.6,12,2.8)
   }
   rect(0xd1b690,250,y,70,1.7)
  }
 })
 plazoleta(b,278.513,293.195,-151.518,-145.229)
 plazoleta(b,273.182,278.512,-148.025,-145.229)
 const ala=fachada(local,275.844,-148,-Math.PI,altura(285.85,-151.45))
 ala.pieza(0,2.657,.555,5.319,4.841,.575,0x69452c)
 for(let k=0;k<29;k++){
  const s=(k-14)*.182
  ala.pieza(s,2.723,.697,.117,4.696,.156,[roble,0xb89166,0x95633d,0xaa774c][k%4],1)
 }
 ala.pieza(0,5.117,.721,5.362,.092,.765,0x766252,3)
 ala.jardin(-.026,.291,1.247,4.852,.537,0x99958b,.805)
 const lado=fachada(local,278.49,-149.485,Math.PI/2,altura(285.85,-151.45))
 lado.pieza(0,2.669,.144,4.193,4.946,.188,0x98938a,1)
 lado.aviso(.664,2.626,.158,1.783,1.121,174,250)
 for(const k of [-1,1])lado.lamina(k*1.716,2.717,.162,.036,4.692,0x716b60)
 // Acceso alto, con planos independientes para el dintel, las jambas
 // de concreto y la carpintería. La luz se concentra al pie de cada paño.
 vano(0,14.39,.578,3.261,1.273,0xad8661)
 pieza(0,4.146,1.384,14.542,1.936,1.416,gris,3)
 pieza(0,5.159,1.472,14.598,.119,1.49,0x8d897e,3)
 pieza(3.146,4.102,1.456,5.357,1.259,.104,gris,3)
 aviso(3.146,4.116,1.47,5.289,1.219,0,173)
 for(let j=1;j<10;j++)lamina(-.649*j,4.155,1.391,.026,1.889,0x4d4b49)
 for(const s of [-6.61,6.479]){
  pieza(s,2.672,1.421,1.263,4.858,1.433,0xbeb5a5)
  for(const k of [-1,1]){
   const a=s+k*.316
   lamina(a,2.653,1.429,.603,4.814,[0xd9c8a7,0x979289,0x979289,0xd9c8a7])
   lamina(a,.979,1.437,.125,.046,0xffdfa8,'warm')
  }
 }
 pieza(0,.427,1.311,14.313,.338,1.341,0x8f8371,1)
 for(let j=0;j<2;j++){
  const y=.353+j*.139,d=2.968-j*.445
  pieza(3.158,y,d,4.483,.154,d-.475,0xbab19e,1)
  lamina(3.158,y+.044,d+.009,4.412,.024,claro)
 }
 entrada(3.153,.584,.816,2.942,2.928,metal,miel)
 vitrina(3.153,3.167,2.927,3.177,.952,1,metal)
 for(const s of [1.053,5.255]){
  vitrina(s,.843,.588,3.174,1.236,1,metal)
  jardin(s+(s>2?.818:-.818),.289,2.934,1.215,.576,0x7e7a70,.723)
 }
 vitrina(-2.689,6.536,.59,3.174,1.227,4,metal)
 for(let i=0;i<3;i++){
  const s=-4.845+i*2.149
  aviso(s,1.843,.265,2.048,1.621,250,320)
  for(let j=0;j<4;j++)pieza(s,1.055+j*.531,.462,2.087,.042,.251,roble,1)
  pieza(s,.855,1.014,1.591,.552,.551,roble,1)
  pieza(s,1.149,1.068,1.716,.051,.679,claro,3)
  for(let k=0;k<4;k++){
   const a=s-.48+.306*k,H=.133+.065*((i+k)%4)
   vara([a,1.174,.822],[a,1.174+H,.822],.111,[0xb76c4d,miel,0x88a3a0,0xb6b29c][(i+k)%4],'solid',.082,8)
   vara([a,1.174+H,.822],[a,1.23+H,.822],.084,miel,'solid',.037,8)
  }
  const h=2.664+.147*(i%2)
  vara([s,3.2,.915],[s,h,.915],.009,metal,'solid',.009,4)
  vara([s,h,.915],[s,h-.159,.915],.077,roble,'solid',.23,10)
  lamina(s,h-.171,.933,.283,.047,0xffedc4,'warm')
 }
}

function pet90(local){
 const {b,p,lamina,pieza,caja,vara,vano,vitrina,entrada,aviso,contacto}=fachada(local,80.535,322.48,1.57388)
 const crema=0xffefcc,teal=0x17696b,sol=0xe5af32,antracita=0x29292b,madera=0xba8455
 arte(local,({rect,texto,circulo,trazo,estantes})=>{
  rect(teal,0,0,248,56)
  texto(crema,'Pet Gourmet',143,23,34,176,'bold','Georgia,serif')
  texto(crema,'®',236,16,10,9)
  texto(0xeed393,'B A K E R Y   &   B O U T I Q U E',145,45,10,167,'bold')
  // El gorro y el hueso se reaprovechan en la tapa del triciclo.
  for(const x of [15,36])circulo(crema,x,17,8.5)
  circulo(crema,26,13,10.8)
  rect(crema,13,15,25,16)
  trazo(teal,1.8,15,27,36,27)
  rect(sol,11,38,29,9)
  for(const x of [11,40])for(const y of [38,47])circulo(sol,x,y,5)
  estantes(248,[0xc39061,0xd8935d,0xe6c48e,0x8aa79f,0x548d8a,0xf3d2a0],3)
 })
 plazoleta(b,80.452,87.412,319.314,325.678)
 vano(0,6.151,.389,2.561,.981,0xb07a4c)
 pieza(0,.327,1.029,6.177,.144,1.041,teal,1)
 pieza(0,2.835,1.127,6.168,.691,1.183,teal,3)
 pieza(0,3.224,1.229,6.254,.087,1.26,antracita,3)
 aviso(-.158,2.854,1.138,3.598,.644,0,246)
 lamina(0,2.519,1.139,6.134,.034,sol)
 entrada(-1.831,.403,.624,1.453,2.457,teal,sol)
 for(const s of [-2.783,-.967,2.93])pieza(s,1.411,1.026,s<-2?.584:.211,2.254,1.042,teal)
 vitrina(.985,3.722,.449,2.481,.976,3,teal)
 for(const s of [.091,1.891]){
  aviso(s,1.785,.205,1.755,1.228,248,320)
  for(let j=0;j<4;j++)pieza(s,1.186+j*.403,.338,1.78,.031,.179,crema,1)
  lamina(s,2.429,.635,1.26,.031,0xffdda8,'warm')
 }
 // Vitrina de galletas con dos bandejas escalonadas y zócalo ranurado.
 pieza(.978,.759,.868,3.59,.748,.654,madera,1)
 for(let i=0;i<19;i++)lamina(-.711+.186*i,.746,.878,.022,.691,0x986035)
 for(let j=0;j<2;j++){
  const d=.872-j*.186,y=1.135+.218*j
  pieza(.971,y,d,3.576,.042,.249,crema,3)
  for(let k=0;k<12;k++){
   const x=-.603+k*.283,H=.073+.024*((k+j)%3)
   pieza(x,y+.021+H/2,d-.044,.181,H,.13,[0xdcab6c,0xb37841,0xeec281][(k+j)%3],1)
  }
 }
 // Las ruedas del triciclo y los muros comparten material. Cada radio
 // requiere una sola tira plana y la carga descansa sobre el eje doble.
 function rueda(s,d,r){
  const y=.29+r,n=20
  const q=(k,R,w)=>p(s+R*Math.cos(k*Math.PI*2/n),y+R*Math.sin(k*Math.PI*2/n),d+w)
  for(let j=0;j<n;j++){
   const a=q(j,r,.021),b1=q(j+1,r,.021)
   b.face('solid',[a,q(j,r-.044,.021),q(j+1,r-.044,.021),b1],antracita)
   b.face('solid',[a,b1,q(j+1,r,-.021),q(j,r,-.021)],antracita)
   b.face('solid',[q(j,r,-.021),q(j+1,r,-.021),q(j+1,r-.044,-.021),q(j,r-.044,-.021)],antracita)
   if(j%2===0)b.face('solid',[q(j-.055,r-.041,0),q(j-.64,.022,0),q(j+.64,.022,0),q(j+.055,r-.041,0)],0x86867f)
  }
  vara([s,y,d-.043],[s,y,d+.043],.044,0x9d9d96)
  contacto(s,d,.292,.091,.299,0x373229)
 }
 contacto(1.836,1.906,.873,.642,.294,0x71695c)
 rueda(.282,1.91,.326)
 for(const d of [1.559,2.261])rueda(1.994,d,.294)
 const tubo=(s,y,S,Y,r=.022,c=teal,d=1.91)=>vara([s,y,d],[S,Y,d],r,c)
 tubo(.282,.616,.686,1.085);tubo(.282,.616,.868,.634)
 tubo(.641,1.209,.868,.634);tubo(.868,.634,1.352,.958)
 tubo(.728,.946,1.342,1.013);tubo(1.292,.628,1.39,1.347,.024,antracita)
 tubo(1.284,.613,1.987,.586,.048)
 vara([1.99,.588,1.514],[1.99,.588,2.307],.028,antracita)
 vara([1.383,1.34,1.629],[1.383,1.34,2.191],.023,antracita)
 caja(.615,1.221,1.91,.291,.065,.174,0x4e3623)
 // Biela, transmisión y puños. La corona y el piñón comparten el
 // mismo plano y la cadena queda por delante de la horquilla.
 for(const k of [-1,1]){
  const a=.868-.109*k,y=.634-.093*k,d=1.91+.131*k
  tubo(.868,.634,a,y,.018,0x908978,d)
  caja(a,y,d,.097,.033,.104,antracita)
  tubo(.282,.616+.038*k,.868,.634+.091*k,.009,0x564731,1.974)
  vara([1.373,1.341,1.91+.188*k],[1.371,1.34,1.91+.29*k],.021,0x2b2a28)
 }
 vara([.868,.634,1.769],[.868,.634,2.05],.023,antracita)
 for(let j=0;j<12;j++){
  const q=(a,r)=>p(.868+r*Math.cos(a*Math.PI/6),.634+r*Math.sin(a*Math.PI/6),1.974)
  b.face('solid',[q(j,.097),q(j,.066),q(j+1,.066),q(j+1,.097)],0x8b8a84)
 }
 caja(1.993,.971,1.91,.968,.674,.582,sol)
 caja(1.993,1.328,1.91,.98,.062,.617,teal)
 aviso(1.994,1.117,2.207,.887,.214,0,246)
 lamina(1.99,.985,2.211,.887,.025,teal)
}

// Vivero de la carrera 13. Tres hojas corredizas de malla, las dos
// exteriores abiertas, y jardinería dentro de los límites del antejardín.
function mata93(local){
 const {b,p,lamina,caja,pieza,piso,vara,vano,aviso,hojas,contacto}=fachada(local,371.8,-84.874,-Math.PI*.5)
 const acero=0x626966,blanco=0xd7dbd1,verde=0x4e7a42,barro=0xb06943
 arte(local,({g,rect,texto})=>{
  rect(0x283834,0,0,320,56)
  g.shadowBlur=5;g.shadowColor='#ef7f87'
  texto(0xffbcba,'Café',56,31,43,94,'italic bold','Georgia,serif')
  g.shadowColor='#73dc8d'
  texto(0xacf4b2,'La Mata',209,31,41,193,'italic bold','Georgia,serif')
 })
 plazoleta(b,364.635,371.882,-105.386,-80.218)
 vano(0,8.909,.366,3.124,1.271,0x635d4c)
 pieza(0,.332,1.338,8.944,.102,1.346,acero,1)
 pieza(0,3.159,1.414,8.984,.213,1.432,0xaaa89c,3)
 piso(0,3.033,.71,8.884,1.359,0x595954,'solid',true)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*2.898
  pieza(x,1.657,1.327,.091,2.813,1.349,acero)
  if(j!==3)lamina(x+1.444,2.927,.561,1.697,.043,0xffedc2,'warm')
 }
 aviso(0,2.602,.545,2.467,.536)
 // Perfiles de las puertas plegadas y tramos de malla metálica.
 for(const [x,d] of [[-3.778,1.371],[1.934,1.371],[3.722,1.246]]){
  const w=1.007
  for(const k of [-1,1])pieza(x+k*w*.5,1.683,d,.046,2.65,.062,acero)
  for(const h of [.402,1.31,2.984])pieza(x,h,d+.008,w,.054,.074,acero)
  for(let j=0;j<8;j++)lamina(x-.421+j*.121,1.683,d-.038,.012,2.562,0xaaa89b)
  for(let j=0;j<17;j++)lamina(x,.531+j*.147,d-.041,w,.011,0xaaa89b)
 }
 // Macetas con hoja frontal y lateral. El recorte de follaje también
 // se ve en escorzo desde las dos esquinas de la manzana.
 function matera(s,y,d,r,h,c){
  vara([s,y,d],[s,y+r*1.31,d],r*.727,c,'solid',r,7)
  vara([s,y+r*1.217,d],[s,y+r*1.42,d],r*1.063,c,'solid',r*1.063,7)
  const Y=y+1.16*r
  hojas(s,Y+.37*h,d+.044,h*1.102,h,verde)
  const q=(j,t)=>p(s-.18*j*h,Y+t*h,d+.469*j*h)
  b.face('ash',[q(-1,-.096),q(-1,.917),q(1,.917),q(1,-.096)],0x82934d,[1,.235,1,1,0,1,0,.235])
 }
 for(let k of [-1,1]){
  for(let j=0;j<3;j++){
   const h=.538+j*.556,s=2.857*k
   pieza(s,h,.898,2.677,.046,.699,blanco,3)
   for(let i=0;i<5;i++){
    const x=s-.995+i*.496
    matera(x,h+.024,.552,.111+.038*(i%2),.336+.093*Math.cos(i*15+j),[barro,0xa6a175,blanco][(i+2*j)%3])
   }
  }
  for(const x of [1.604,4.119])pieza(x*k,1.172,.911,.032,1.639,.042,blanco)
  for(let j=0;j<3;j++){
   const s=(1.628+j*1.266)*k,y=2.452+.192*Math.sin(j*5+k)
   lamina(s,y+.314,1.123,.015,.711,acero)
   matera(s,y-.161,1.119,.152,.484,barro)
   hojas(s,y-.088,1.266,.574,.669,0x598d51)
  }
 }
 // Barra de preparación con tazas, molino y repisas del fondo.
 for(const y of [1.53,1.947]){
  pieza(0,y,.368,2.332,.044,.246,0xaa825b,1)
  for(let j=-3;j<=3;j++){
   const x=j*.303,H=.165+.034*((j+3)%3)
   pieza(x,y+H*.5,.292,.197,H,.13,j%2===0?0xa58958:0x594638,1)
   lamina(x,y+.081,.301,.142,.054,0xdfc298)
  }
 }
 for(let j=0;j<3;j++){
  const x=-.193+.144*j
  vara([x,1.302,.48],[x,1.399,.48],.039,blanco,'solid',.051,6)
 }
 vara([-.97,1.541,.464],[-.97,1.661,.464],.041,0x6b5541,'solid',.072)
 // Barra interior de terrazo. El paso central queda libre.
 pieza(-.401,.815,.565,1.539,.884,.408,0x888878,1)
 pieza(-.401,1.27,.718,1.658,.063,.608,0xd4ccb8,3)
 caja(-.756,1.444,.389,.488,.309,.354,0x565656)
 lamina(-.762,1.502,.581,.446,.041,blanco)
 piso(.252,.293,1.84,1.492,1.009,[0x65594d,0x65594d,0xb8ad9c,0xb8ad9c],'paving')
 // Mesas y sillas de alambre blanco.
 for(const s of [-2.197,2.137]){
  const d=2.18
  contacto(s,d,1.09,.622,.295,0x625b4b)
  vara([s,.293,d],[s,1.043,d],.042,blanco)
  caja(s,1.06,d,.622,.042,.599,blanco)
  matera(s,1.081,d,.068,.19,barro)
  for(const k of [-1,1]){
   const a=s+k*.591
   for(const q of [-1,1]){
    const z=d+q*.181
    vara([a-k*.22,.294,z],[a-k*.113,.742,z],.018,blanco,'solid',.018,4)
    vara([a+k*.181,.293,z],[a+k*.225,1.153,z],.018,blanco,'solid',.018,4)
   }
   caja(a,.731,d,.372,.048,.391,blanco)
   for(const h of [.937,1.029,1.141])caja(a+k*.209,h,d,.029,.032,.391,blanco)
  }
 }
 for(const k of [-1,1]){
  const s=3.654*k
  contacto(s,2.157,.669,.583)
  matera(s,.29,2.236,.312,1.17,barro)
  matera(s+.419*k,.29,1.858,.223,.667,blanco)
  const x=s-.368*k,d=1.672
  vara([x,.29,d],[x,.761,d],.193,0x99968a,'solid',.246)
  vara([x,.749,d],[x,2.083,d],.122,verde,'solid',.077)
  for(let j of [-1,1]){
   const y=1.153+.133*j
   vara([x,y,d],[x+j*.222,y+.078,d],.057,verde)
   vara([x+j*.222,y+.046,d],[x+j*.222,y+.412,d],.055,verde)
  }
 }
}

// La grafía en el inventario de esta sede de la 15 omite una u.
function alemana92(local){
 const {b,lamina,pieza,piso,vano,vitrina,aviso,entrada}=fachada(local,107.947,68.42,-1.53837)
 const rojo=0xb91e2a,azul=0x23628b,aluminio=0xb9bcbb
 arte(local,({g,rect,texto,trazo,estantes})=>{
  rect(rojo,0,0,251,56)
  // Escudo con corona, mortero y mano del mortero.
  trazo(blanco,2,14,17,47,17,47,34,41,42,30,49,20,43,14,34,14,17)
  trazo(0xf8c65d,2.8,17,12,15,5,25,10,30,4,35,10,46,5,43,12,17,12)
  g.fillStyle=css(blanco);g.beginPath();g.arc(30,27,10,0,Math.PI);g.fill()
  rect(blanco,24,37,12,3);trazo(blanco,3,31,31,40,21)
  texto(blanco,'Droguería Alemana',148,23,26,186,'bold','Georgia,serif')
  texto(blanco,'SIEMPRE PENSANDO EN TU SALUD',148,44,8.7,169)
  estantes(252,[0xbfcecb,0xd9ceb6,0x8d94c4,0xf1ead4,0x75b3b5,0x80adcd,0xe29383])
 })
 plazoleta(b,102.089,108.42,54.346,91.296)
 vano(0,5.793,.363,2.598,.91,0x829196)
 pieza(0,.307,.972,5.838,.142,1.074,aluminio,1)
 pieza(0,2.877,1.208,5.863,.776,1.242,rojo,3)
 aviso(0,2.883,1.221,5.129,.733,0,250)
 pieza(0,3.286,1.249,5.904,.058,1.267,0x4c4642,3)
 for(const s of [-2.797,-.592,2.797])pieza(s,1.44,1.034,.213,2.295,1.054,0xe6e2db)
 entrada(-1.703,.369,.532,1.821,2.465,aluminio,rojo)
 piso(-1.697,.296,1.11,1.826,.512,[0x695d53,0x695d53,0xb7b0a3,0xb7b0a3],'paving')
 vitrina(1.127,3.104,.417,2.491,.933,2,aluminio)
 aviso(1.127,1.576,.197,2.981,1.442,252,320)
 for(let i=0;i<4;i++)pieza(1.127,.874+i*.471,.329,3.018,.044,.153,blanco,1)
 pieza(1.127,.784,.712,3.012,.804,.272,0x829eac)
 pieza(1.127,1.212,.749,3.041,.066,.296,0xe2e5da,3)
 for(let j=0;j<7;j++){
  const x=-.149+j*.416,y=1.281+.033*(j%3)
  pieza(x,y,.661,.238,(y-1.241)*2,.189,[0xc8a18f,0x5990a7,0xacafac][j%3],1)
 }
 lamina(1.127,1.433,.957,3.053,.081,azul)
 lamina(1.127,.653,.957,3.053,.044,rojo)
 lamina(1.127,2.384,.456,2.552,.029,0xffeacf,'warm')
 lamina(2.214,1.919,.968,.116,.473,azul)
 lamina(2.214,1.919,.971,.473,.116,azul)
}

// Se conserva la referencia de la tienda de la carrera 13 del inventario.
function colsub93(local){
 const {b,lamina,pieza,vano,vitrina,aviso,entrada,caja}=fachada(local,371.481,-5.623,-1.563803)
 const fondo=0x203879,sol=0xf0bd21,gris=0x666c70
 arte(local,({rect,estantes,texto,trazo})=>{
  rect(sol,0,0,225,56)
  // Franjas del símbolo y recorte de las góndolas en un único atlas.
  for(let i=0;i<3;i++){
   const x=6+i*6
   trazo(fondo,3.4,x,39-i*4,x,22-i*4,x+13,14-i*4)
   trazo(fondo,3.4,49-i*6,17+i*4,49-i*6,34+i*4,36-i*6,42+i*4)
  }
  texto(fondo,'Colsubsidio',136,30,33,158,'bold')
  estantes(226,[0xcaa56e,0x9e563e,0x759f76,0xd1be9e,0x86a6bc,0xe6d6ab,0x42736c,0xcd8345],4)
 })
 plazoleta(b,365.613,371.657,-10.116,-1.141)
 vano(0,8.814,.356,2.554,1.072,0x8b907a)
 pieza(0,.303,1.129,8.879,.145,1.146,fondo,1)
 pieza(0,2.857,1.274,8.866,.684,1.294,fondo,3)
 pieza(-1.705,2.863,1.298,5.437,.654,.052,sol,3)
 aviso(-1.637,2.862,1.312,4.373,.629,0,224)
 for(const s of [-4.329,-1.901,4.329])pieza(s,1.419,1.153,.176,2.268,1.184,gris)
 entrada(-3.113,.375,.693,2.023,2.527,0xa7afa7,sol)
 vitrina(1.177,5.965,.396,2.526,1.062,4,gris)
 for(const s of [-.277,2.639]){
  aviso(s,1.483,.236,2.845,1.681,226,320)
  for(let j=0;j<=4;j++)pieza(s,.674+.407*j,.383,2.871,.026,.179,0xd1c9b6,1)
  lamina(s,2.414,.557,2.592,.027,0xfff8d4,'warm')
 }
 for(let j=0;j<4;j++){
  const s=-1.053+1.481*j
  pieza(s,.729,.882,1.427,.709,.399,j>1?0xb18958:0xa9aba2,1)
  pieza(s,1.086,.922,1.462,.046,.46,0xe8dcbf,3)
  if(j>1){
   for(let t=-2;t<=2;t++){
    const y=1.171+.021*((t+2)%2)
    caja(s+t*.247,y,.712,.187,2*(y-1.103),.213,[0xe3c468,0xbc7654,0x8ca587][(t+j)%3])
   }
  }else{
   caja(s,1.256,.664,.055,.307,.111,gris)
   pieza(s,1.371,.747,.44,.271,.081,gris,3)
   lamina(s,1.373,.756,.363,.211,0x303f45)
  }
 }
 lamina(1.177,1.663,1.079,5.968,.054,sol)
 lamina(1.177,1.607,1.079,5.968,.031,fondo)
}

// La entrada está en un retranqueo de casi cuatro metros. El comedor
// queda a la vista tanto desde la carrera como al pasar por el costado.
function cuzco93(local){
 const {b,lamina,pieza,piso,caja,vitrina,aviso,vara,jardin,hojas,contacto}=fachada(local,343.949,-174.836,1.59120)
 const marco=0x282829,laca=0x9f2f26,madera=0x764528,miel=0xc28b52,gris=0x8a877d
 arte(local,({rect,texto,circulo,trazo,estantes})=>{
  rect(marco,0,0,237,56)
  rect(laca,6,5,45,46)
  trazo(0xfce5c6,2.6,41,17,19,17,19,38,37,38,37,24,26,24,26,31,31,31)
  circulo(0xfce5c6,42,10,2.1)
  texto(blanco,'C U Z C O',141,22,34,156,'bold','Georgia,serif')
  texto(0xecd3b5,'C O C I N A   P E R U A N A',141,46,9,158,'bold')
  estantes(238,[0x977a4a,0x8c5c38,0x795532,0x566242,0xb89f75,0x384939])
 })
 plazoleta(b,343.901,347.934,-177.311,-172.438)
 plazoleta(b,347.934,353.704,-177.301,-172.373)
 pieza(0,.312,4.129,4.793,.151,4.166,gris,1)
 piso(0,.393,2.041,4.659,4.077,[0x503522,0x503522,0x906845,0x906845])
 pieza(0,3.009,4.239,4.837,.629,4.295,marco,3)
 aviso(-.163,3.009,4.252,3.688,.608,0,236)
 pieza(0,3.334,4.378,4.909,.096,4.419,0x4e4942,3)
 for(const x of [-2.297,-.362,2.293])pieza(x,1.537,4.156,.151,2.382,.281,marco)
 lamina(0,1.561,.125,4.729,2.353,[0x724d32,0x362a25,0x362a25,0x724d32])
 const lado=fachada(local,345.946,-177.151,0,altura(343.949,-174.836))
 lado.vitrina(.052,3.863,.397,2.676,.032,3,marco)
 // Los lados abiertos y la mesa exterior conservan 1.72 m de paso.
 vitrina(.972,2.492,.397,2.677,4.017,2,marco)
 lamina(.967,1.352,4.033,2.461,.025,miel)
 piso(-1.346,.402,3.658,1.531,.716,0x3c342c)
 pieza(-1.341,.327,4.446,1.741,.119,.354,0xb8a588,1)
 pieza(-1.457,.799,1.091,.838,.806,.516,marco,1)
 pieza(-1.457,1.221,1.107,.906,.061,.539,madera,3)
 aviso(.789,1.817,.192,2.821,1.211,238,320)
 for(let j=0;j<=3;j++)pieza(.809,1.226+j*.392,.432,2.912,.034,.286,miel,1)
 pieza(.803,.797,.841,2.935,.808,.656,madera,1)
 pieza(.801,1.223,.912,2.983,.068,.728,miel,3)
 // El plafón de listones curvos se abre en abanico sobre el comedor.
 for(let j=0;j<13;j++){
  const x=(j-6)*.345,t=2.031+.553*Math.sin(j*.69)
  vara([1.966,1.512,1.148],[x*.492+1,2.414,t],.063,madera,'solid',.035,4)
  vara([x*.492+1,2.414,t],[x,2.689,3.917],.036,miel,'solid',.04,4)
  if(j%2===0)lamina(x,2.625,3.731,.158,.037,0xffcd86,'warm')
 }
 function mesa(x,d,y){
  caja(x,y+.361,d,.106,.729,.104,marco)
  caja(x,y+.735,d,.744,.058,.708,madera)
  caja(x,y+.773,d,.372,.021,.221,0xe6d5b4)
  for(let k of [-1,1]){
   const s=x+.598*k
   for(let i of [-1,1])caja(s,y+.212,d+i*.166,.32,.429,.044,marco)
   caja(s,y+.448,d,.437,.059,.428,madera)
   caja(s+.208*k,y+.688,d,.059,.498,.431,madera)
   for(let j=0;j<3;j++)lamina(s+.208*k,y+.574+.107*j,d+.219,.061,.044,miel)
  }
 }
 mesa(.746,2.133,.394);mesa(.818,3.411,.394)
 mesa(.918,5.037,.294);contacto(.918,5.032,1.089,.739)
 jardin(.942,.289,6.071,2.556,.526,gris,.714)
 jardin(-2.064,.289,5.194,.574,.627,gris,.914)
 for(const s of [.155,1.866]){
  vara([s,.736,5.788],[s+.038,1.854,5.752],.038,0x4d3926,'solid',.024)
  hojas(s+.049,1.816,5.751,.887,1.064,0x729847)
 }
}

export function tiendas(local,escaparate){
 const {l,t,x,z,nombre}=local
 const cerca=(X,Z)=>Math.abs(x-X)<.06&&Math.abs(z-Z)<.06
 if(cerca(258.1,-222.6)&&nombre==='andres carne de res expres'){andresExpres(local);return true}
 if(cerca(219.9,-124.8)&&nombre==='pepe ganga'){pepe93(local);return true}
 if(cerca(282.3,-151.5)&&nombre==='casa ideas'){casa93(local);return true}
 if(cerca(80.5,321.2)&&nombre==='pet gourmet'){pet90(local);return true}
 if(cerca(371.8,-84)&&nombre==='la mata'){mata93(local);return true}
 if(cerca(108,68.1)&&nombre==='drogeria alemana'){alemana92(local);return true}
 if(cerca(371.5,-5.6)&&nombre==='mini mercado colsubsidio'){colsub93(local);return true}
 if(cerca(344,-175.9)&&nombre==='cuzco'){cuzco93(local);return true}
 if(t===1)return false
 let i=filas.get(nombre)
 if(i===undefined){
  if(/\bolimpica\b/.test(nombre))i=7
  else if(t===2){
   i=nombre.includes('cruz verde')?32:nombre.includes('farmacenter')?34:nombre.includes('la rebaja')?35:
    nombre.includes('colsubsidio')?36:nombre.includes('cafam')?41:nombre.includes('farmasanitas')?42:
    nombre.includes('audifarma')?43:nombre.includes('copidrogas')?46:undefined
  }
 }
 if(i===undefined||i>=12&&i<32&&t!==3)return false
 const [,f,,acento]=marcas[i],banco=t===3,farmacia=t===2
 if(i===0&&cerca(66.1,303.3)){oxxo90(local);return true}
 if(i===20&&cerca(80.6,304.4)){banco90(local);return true}
 if(i===33&&cerca(371.8,-119.7)){farmacia93(local);return true}
 if(i===32&&cerca(78.3,353.3)){cruz15(local);return true}
 if(i===57&&cerca(78.2,335.6)){tango(local);return true}
 if(i===13&&cerca(112.2,-259.2)){davivienda15(local);return true}
 // Calle 90. La droguería del registro y el OXXO ocupan el mismo local.
 if(i===36&&cerca(58.1,301.6))return true
 componer(local,i)
 const {lamina,pieza,aviso,piso}=frente(local)
 const w=l-.1,r=w*.5,h=2.6,alto=Math.min(.77,w*.26)
 const anchoPuerta=Math.min(1.84,w*.59),centro=w>4.15?w*.134:0
 const marco=farmacia?0xdedbd2:banco?0xaaa9a3:0x39393b
 const rubro=banco?3:farmacia?2:i<12||i===56||i>60?8:i<51?14:i===54?10:i===55||i===59?5:i===57?11:i===58?12:i===60?6:0
 const cristal=escaparate(local,rubro,lamina)
 const a0=centro-anchoPuerta*.5,a1=centro+anchoPuerta*.5
 // La vitrina y la puerta comparten el interior y la sonda del sector.
 // La franja transversal se corta en las jambas del vestíbulo.
 lamina(0,1.404,.225,w,2.404,marco)
 pieza(0,.319,.446,w,.202,.475,marco,1)
 for(const k of [-1,1]){
  const e=k<0?-r+.117:a1+.043,f=k<0?a0-.043:r-.117
  const s=(e+f)*.5,luz=f-e
  if(luz>.104){
   cristal(e,f,.411,h,.438)
   const n=Math.ceil(luz/1.434)
   for(let j=1;j<n;j++)pieza(e+j*luz/n,1.507,.491,.045,2.189,.083,marco)
   lamina(s,1.294,.456,luz,.07,banco?0xbfcacc:acento)
   if(banco)for(let j=1;j<=3;j++)lamina(s,1.294-j*.071,.457,luz,.026,0xd5dbd7)
   if(luz>.522)lamina(s,h-.077,.453,luz*.786,.018,0xffefd4,'warm')
  }
  pieza(k*(r-.068),1.406,.539,.136,2.398,.558,marco)
  pieza(centro+k*(anchoPuerta/2+.024),1.467,.527,.094,2.273,.307,marco)
  pieza(centro+k*.088,1.363,.383,.034,.505,.097,0xc6c5bf,1)
 }
 cristal(a0,a1,.384,2.579,.29,true)
 pieza(centro,1.453,.327,.041,2.155,.056,gris)
 lamina(centro,1.28,.336,anchoPuerta,.045,acento)
 pieza(centro,.33,.713,anchoPuerta+.15,.117,.746,0xa59e95,1)
 piso(centro,.394,.489,anchoPuerta-.11,.31,0x49453f)
 pieza(0,h+alto/2,.823,w,alto,.846,f,3)
 lamina(0,h-.014,.837,w,.045,acento)
 const ancho=i<3?Math.min(2.98,w*.91):Math.min(w-.13,banco?6.9:5.25)
 aviso(0,h+alto/2,.855,ancho,alto-.036,1,319,1,55)
 return true
}
