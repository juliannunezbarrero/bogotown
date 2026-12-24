import {apoyo,cristalesParque,hojarasca} from './parque.js'

// La casilla del rótulo lleva el emblema, la marca y una pequeña gráfica de vitrina.
// Se comparte tanto el atlas del sector como los materiales de los edificios.
const cadenas=[
 [/^tostao/,'TOSTAO’',0x272421,0xffa021,0xe8790b,'pan',1,'CAFÉ & PAN'],
 [/^subway$/,'SUBWAY',0x006735,0xffffff,0xffc626,'flecha',0],
 [/^juan valdez/,'Juan Valdez',0x8d1e28,0xfff3db,0xba252f,'monte',1,'C A F É'],
 [/^(el )?corral$/,'EL CORRAL',0x211e1b,0xffb42b,0xe36a14,'burger',0,'HAMBURGUESAS'],
 [/^corral gourmet$/,'Corral Gourmet',0x241d19,0xeab363,0xa97446,'CG',4],
 [/^dunkin/,'DUNKIN’',0x242123,0xff8616,0xf15b15,'donut',0],
 [/^starbucks/,'STARBUCKS',0x282524,0xffffff,0x00754a,'estrella',1,'C O F F E E'],
 [/^bogota beer company|^bbc( |$)/,'BOGOTÁ BEER COMPANY',0x261e18,0xffefcf,0x855027,'BBC',3],
 [/^crepes.*waffles/,'Crepes & Waffles',0x211f1e,0xfff8e7,0xb58e50,'C&W',4],
 [/^wok$/,'W O K',0x272521,0xf0e7d9,0xb13a21,'wok',4],
 [/^domino/,'Domino’s',0x075d8a,0xffffff,0xe21c3f,'domino',0],
 [/^pizza hut$/,'Pizza Hut',0x1f1c19,0xffffff,0xcc1730,'techo',0],
 [/^papa john/,'PAPA JOHNS',0xf3eada,0xc32728,0x126943,'PJ',0],
 [/^(cafe )?oma$/,'OMA',0x9d1d27,0xfff8e9,0xc03236,'taza',1,'C A F É'],
 [/^cafe quindio/,'Café Quindío',0x393229,0xffdd90,0x99623a,'monte',1],
 [/^azahar cafe/,'A Z A H A R',0xefe6d1,0x22221f,0x627363,'flor',1,'CAFÉ'],
 [/^la biferia/,'LA BIFERÍA',0xcebea4,0x352721,0x66412c,'LB',4],
 [/^julia$/,'julia',0x24211e,0xede0ba,0xba3034,'J',4,'PIZZERÍA'],
 [/^pastaio$/,'PASTAIO',0x322c26,0xffead0,0xb77548,'P',4],
 [/^al agua patos/,'al agua patos',0xe8dfc8,0x273740,0xe4ab44,'ap',2],
 [/^abasto$/,'abasto',0x403931,0xfdf3df,0x798154,'a',4],
 [/^la bonga del sinu/,'LA BONGA DEL SINÚ',0x4d2e23,0xf2c981,0x995537,'BS',4],
 [/^pan pa *ya/,'Pan Pa’ Ya!',0xb71424,0xfffaea,0xe8ad4d,'pan',2],
 [/^mc *donald/,'McDonald’s',0x373634,0xffffff,0xfdc526,'arcos',0],
 [/^burger king/,'BURGER KING',0xf4dfb8,0xb52a13,0xe87313,'burger',0],
 [/^kfc$/,'KFC',0xf8f2e9,0x232221,0xc71026,'K',0],
 [/^philippe/,'Philippe',0x3a3029,0xefe1c1,0xac8557,'P',2,'PASTELERÍA'],
 [/^teriyaki$/,'TERIYAKI',0x282120,0xffffff,0xbd2e20,'wok',4],
 [/^(restaurante )?bagatelle$/,'Bagatelle',0x362e27,0xe5cda8,0x846042,'B',2],
 [/^hornitos$/,'Hornitos',0x6b4228,0xffeed0,0xc0622d,'pan',2],
 [/^myriam camhi/,'Myriam Camhi',0x392523,0xeabda6,0x91584a,'MC',2,'PASTELERÍA'],
 [/^home burgers/,'HOME BURGERS',0x202021,0xffffff,0xce8d30,'burger',0],
 [/^calimio|^cali mio/,'Cali Mío',0xc02921,0xffdf7e,0xe79424,'CM',0],
 [/^kokoriko/,'KOKORIKO',0xc12122,0xffda36,0xf6a81b,'K',0],
 [/^q *bano/,'Qbano',0x297832,0xfff4dc,0xedac19,'Q',0,'SÁNDWICH'],
 [/^(restaurante )?muy( |$)/,'MUY',0xe3432a,0xfff9ee,0x75362c,'M',0],
 [/^archi ?e ?s$/,'Archie’s',0x383630,0xe6d8b8,0x996342,'A',4],
 [/^freshii/,'freshii',0x34372d,0xc8ed71,0x729936,'f',0],
 [/^masa$/,'MASA',0xede5d3,0x272421,0x976542,'pan',2],
 [/^colo coffee/,'COLO',0x242524,0xf5f2e7,0xaf7451,'taza',1,'COFFEE'],
 [/^san alberto/,'San Alberto',0x312a21,0xe5ba70,0x795f37,'SA',1],
 [/^libertario/,'LIBERTARIO',0xeadfc7,0x292522,0x6f4333,'taza',1],
 [/^mimo *s/,'Mimo’s',0xffcf19,0xe22938,0xce1b35,'cono',5],
 [/^popsy/,'Popsy',0x923678,0xffffff,0x43abad,'cono',5]
]
const css=n=>'#'+n.toString(16).padStart(6,'0')
function pintar(g,marca,txt){
 const [,titulo,fondo,tinta,acento,icono,clase,sub]=marca
 const base=css(fondo),letra=css(tinta),color=css(acento),pan=clase===2,serif=clase>=2&&clase!==5||icono==='monte'
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function disco(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function linea(c,w,...v){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(v[0],v[1])
  for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1])
  g.stroke()
 }
 function texto(c,t,x,y,tam,max,font='900',familia='Arial'){
  g.font=font+' '+tam+'px '+familia;g.fillStyle=c;g.fillText(t,x,y,max)
 }
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 rect(0,0,320,56,base)
 if(icono==='pan'&&clase===1)for(let i=0;i<267;i+=5)rect(i,0,1,56,'#ffffff12')
 const familia=serif?'Georgia':'Arial',tipo=pan?'italic bold':serif?'bold':'900'
 const y=sub?21:29,tam=sub?31:titulo.length>=14?29:37
 if(icono==='flecha'){
  texto(color,'SUB',115,29,40,88);texto(letra,'WAY',207,29,40,99)
  linea(color,4,76,36,68,36,73,31);linea(letra,4,249,17,259,17,254,22)
 }else{
  g.shadowColor='#00000094';g.shadowBlur=2;g.shadowOffsetY=1.65
  texto(letra,titulo,161,y,tam,199,tipo,familia)
  g.shadowBlur=g.shadowOffsetY=0
  if(icono==='donut')texto('#f34491','’',161+Math.min(97,g.measureText(titulo).width*.47),y,37,14)
 }
 if(sub)texto(letra,sub,161,43,11,175,'bold')
 if(clase===3){linea(letra,1,60,8,259,8);linea(letra,1,60,47,259,47)}
 const blanco='#fff5da',oscuro='#31241e'
 disco(28,28,23,color)
 if(icono==='domino'){
  g.save();g.translate(28,28);g.rotate(.64)
  rect(-12,-23,24,46,'white');rect(-10,-21,20,20,color);rect(-10,1,20,20,base)
  for(const [x,y] of [[0,-11],[-5,6],[5,16]])disco(x,y,3.6,'white')
  g.restore()
 }else if(icono==='arcos'){
  disco(28,28,23,'#ba1c21');g.strokeStyle=color;g.lineWidth=4.3;g.beginPath()
  for(const x of [12,28]){g.moveTo(x,41);g.bezierCurveTo(x,5,x+16,5,x+16,40)}
  g.stroke()
 }else if(icono==='estrella'){
  disco(28,28,21,blanco);disco(28,28,19,color)
  texto(blanco,'★',28,24,26,25)
  for(const y of [34,38])linea(blanco,1.6,16,y,21,y-2,28,y,35,y-2,40,y)
 }else if(icono==='taza'){
  disco(39,26,6,blanco);disco(39,26,3,color);rect(15,21,21,14,blanco);rect(12,37,29,2,blanco)
  for(let i=20;i<36;i+=6)linea(blanco,1.5,i,18,i+1,15,i,12)
 }else if(icono==='wok'){
  linea(blanco,2,23,31,42,12);linea(blanco,2,27,31,46,17)
  g.fillStyle=blanco;g.beginPath();g.arc(28,26,16,0,Math.PI);g.fill()
 }else if(icono==='monte'){
  disco(19,18,5,blanco);linea(blanco,2.6,9,35,22,23,27,28,34,17,47,35)
  for(let i=0;i<3;i++)linea(blanco,1.5,16+5*i,39,34,28+i*4,39,32+i*3)
 }else if(icono==='burger'){
  disco(28,26,15,blanco);rect(12,25,32,8,color);rect(10,27,36,4,oscuro)
  for(let i=0;i<4;i++)disco(20+5*i,i%2?17:21,1.3,color)
 }else if(icono==='pan'){
  g.fillStyle=blanco;g.beginPath();g.ellipse(28,28,18,10,-.47,0,Math.PI*2);g.fill()
  for(let i=0;i<3;i++)linea(color,2.4,17+7*i,24-i*3,23+7*i,29-i*3)
 }else if(icono==='flecha'){
  linea(base,5,11,28,43,28,33,18);linea(base,5,43,28,33,38)
 }else if(icono==='techo'){
  linea(blanco,6,10,34,19,27,24,20,35,18,38,24,46,25)
 }else if(icono==='donut'){
  disco(28,28,17,blanco);disco(28,26,15,'#ed2080');disco(28,28,7,base)
  for(let i=0;i<10;i++)disco(28+11*Math.sin(i*.63),26+11*Math.cos(i*.63),1.4,blanco)
 }else if(icono==='cono'){
  for(let i=0;i<20;i++)rect(17+i*.55,24+i,22-i*1.1,1,blanco)
  disco(28,20,10,'#ffc0ce')
 }else if(icono==='flor'){
  for(let i=0;i<6;i++)disco(28+9*Math.sin(i*1.047),28+9*Math.cos(i*1.047),6,blanco)
  disco(28,28,5,color)
 }else texto(blanco,icono,28,29,22,38,'bold','Georgia')
 // Carta en la vitrina, con una ilustración distinta según lo que sirve el local.
 rect(268,0,52,56,'#201e1b');rect(271,3,46,50,'#f6e8cd')
 rect(272,4,44,8,color)
 texto(blanco,clase===3&&/bodega/i.test(txt)?'LA BODEGA':titulo,294,8,6,39)
 g.drawImage(g.canvas,...[g.getTransform().e,g.getTransform().f,56,56],279,11,30,30)
 for(let i=0;i<3;i++)rect(278,42+i*3,30-i*3,1,'#594635')
}

export function cafes(local){
 const {b,x,z,a,l,t,txt,nombre}=local
 if(t>1)return false
 // Estos accesos pertenecen al conjunto del parque. Evitar la vitrina
 // automática en el fondo de los comedores de ambos predios.
 if((x===508.3&&z===-128.8&&nombre==='pesquera jaramillo')||
    (x===523.2&&z===-128.7&&nombre==='gato negro'))return true
 const marca=cadenas.find(m=>m[0].test(nombre))
 if(!marca)return false
 const {g,w,h,j,r,filas}=local
 g.save();g.translate(w*j,h*r);g.beginPath();g.rect(0,0,w,h);g.clip();pintar(g,marca,txt);g.restore()
 const [,titulo,fondo,,acento,icono,clase]=marca
 const u=Math.cos(a),v=Math.sin(a)
 // La s crece hacia la derecha de quien mira la vitrina desde la calle.
 const P=(s,y,d)=>[x-s*u+v*d,y,z-s*v-u*d]
 const caja=(c,s,y,d,W,H,D,m='solid')=>b.box(m,c,...P(s,y,d),W,H,D,a)
 const frente=(c,s,y,d,W,H,m='solid',uv)=>b.face(m,[P(s-W/2,y-H/2,d),P(s+W/2,y-H/2,d),P(s+W/2,y+H/2,d),P(s-W/2,y+H/2,d)],c,uv)
 function signo(s,y,d,W,H,L=2,R=265){
  const u0=(j+L/w)/3,u1=(j+R/w)/3,v0=1-(r+.96)/filas,v1=1-(r+.04)/filas
  frente(0xffffff,s,y,d,W,H,'rotulos',[u0,v0,u1,v0,u1,v1,u0,v1])
 }
 const vidrio=(s,y,d,W,H)=>frente(0x7a8993,s,y,d,W,H,'glass')
 const metal=0x272625
 const tirador=(s,y,d)=>caja(0xb6aba0,s,y,d,.031,.52,.065,'steel')
 const sede=x===213.1&&z===-219?'azahar':x===411.8&&z===-238.6?'wok':x===429.1&&z===-238.2?'crepes':null
 if(sede)return terraza({sede,P,a,caja,frente,signo,vidrio,tirador,b,g,j,r,w,h})
 const W=l-.06,L=W/2,madera=clase===2||clase===3||clase===4,pan=clase===2
 const lado=Math.round(Math.abs(x+z))%2?1:-1
 const montante=madera?0x50362b:metal,pilar=icono==='donut'||titulo==='KFC'?acento:montante
 const puerta=Math.min(1.13,W*.45),s=lado*(L-.115-puerta/2),resto=W-.23-puerta
 const rotulo=Math.min(3.42,W-.13),ancho=rotulo*.197
 caja(fondo,0,2.81,.22,W,.74,.42)
 signo(0,2.81,.437,rotulo,ancho)
 caja(acento,0,2.455,.435,W,.046,.06)
 if(icono==='pan'&&!pan)for(let i=.065;i*2<W-rotulo;i+=.12)
  for(const k of [-1,1])frente(0x4a3e34,k*(L-i),2.82,.435,.028,.65)
 vidrio(0,1.376,.18,W-.12,2.17)
 for(const m of [-1,1])caja(pilar,m*(L-.065),1.37,.177,.13,2.22,.348)
 caja(montante,s-lado*puerta/2,1.37,.206,.066,2.22,.146)
 caja(montante,0,2.261,.206,W,.051,.11)
 caja(montante,0,.327,.213,W,.073,.12)
 tirador(s-lado*(puerta/2-.121),1.25,.30)
 const S=-lado*puerta/2
 const cada=Math.ceil(resto/1.33)
 for(let i=1;i<cada;i++)caja(montante,S+resto*(i/cada-.5),1.34,.215,.042,2.1,.082)
 if(madera||clase===1){
  caja(montante,S,.51,.218,resto,.32,.16)
  for(let i=0;i<3;i++)frente(0x886546,S,.39+i*.102,.304,resto,.015)
  caja(0x785336,S,.659,.304,resto,.034,.207)
  const lona=clase===1?acento:clase===4?0x312925:fondo
  b.face('solid',[P(-L,2.376,.93),P(L,2.376,.93),P(L,2.451,.34),P(-L,2.451,.34)],lona)
  caja(lona,0,2.318,.93,W,.133,.048)
  if(pan)for(let i=0;i<W-.08;i+=.24)frente(0xe3d4b5,i-L+.047,2.318,.96,.071,.131)
 }else{
  caja(fondo,S,.5,.218,resto,.31,.16)
  frente(acento,S,.655,.31,resto,.05)
  if(titulo==='KFC')for(let i=.1;i<resto;i+=.26)frente(acento,S-resto/2+i,.49,.307,.11,.27)
 }
 const post=S-lado*resto*(.5-.5/cada)
 signo(post,1.39,.268,.412,.49,270,318)
 frente(0xc9bc9b,s,1.089,.22,puerta-.13,.018)
 if(!madera&&W>3.2)signo(S+lado*(resto/2-.38),1.53,.26,.34,.34,2,54)
 return true
}

// Tres frentes con medidas particulares del vano y su terraza. Referencias
// de observación de calle: Meridiano (junio de 2023), Wok y Crepes (febrero de 2025).
function terraza({sede,P,a,caja,frente,signo,vidrio,tirador,b,g,j,r,w,h}){
 const az=sede==='azahar',wok=sede==='wok',crepes=sede==='crepes'
 const negro=0x262529,piedra=0xb1aba0,madera=0x734832
 const hierro=(s,y,d,W,H,D)=>caja(negro,s,y,d,W,H,D)
 const pie=(s,y,d,W,H,D,c=negro)=>apoyo(b,...P(s,y,d),W,H,D,c,a)
 const vara=(A,B,r=.022,c=0x968e84)=>b.rod('steel',c,P(...A),P(...B),r,r,6)
 const tabla=(s,y,d,W,H,D)=>caja(madera,s,y,d,W,H,D)
 const mesaMetal=az?0xb4aca1:wok?0x363436:0x48423c
 const silla=az?0xcfa15c:wok?0x855037:0xbf905b
 const vitrina=(s,y,d,W,H)=>frente(0x8ba1aa,s,y,d,W,H,'vitrina93')
 const hueco=(x,z)=>{
  // La arborización se genera en la celda vecina. Reservar aquí el alcorque
  // en el andén pavimentado, con dos mitades de rejilla y tierra al centro.
  const centro=(X,Y,Z,W,D,C,m='solid')=>b.face(m,[[X-W/2,Y,Z+D/2],[X+W/2,Y,Z+D/2],[X+W/2,Y,Z-D/2],[X-W/2,Y,Z-D/2]],C)
  centro(x,.311,z,1.01,1.053,0x8d8375)
  centro(x,.315,z,.934,.98,0x5e5044,'old')
  hojarasca(b,x,z,.324,.431,14)
  for(let k of [-1,1]){
   centro(x+k*.329,.318,z,.269,.912,0x343631)
   for(let i=-4;i<=4;i++)centro(x+k*.329,.321,z+i*.093,.232,.031,0x5d625f)
  }
 }
 function seto(s,e,d,alto,oscuro=false){
  const n=Math.ceil((e-s)/1.16),a=(e-s)/n
  for(let i=0;i<n;i++){
   const x=s+(i+.5)*a
   pie(x,.506,d,a-.026,.49,.54,oscuro?0x363336:0xada79c)
   caja(oscuro?0x232125:0x898782,x,.731,d,a-.011,.068,.56)
   const top=alto+.042*Math.sin(5*i), y=top-.144
   caja(i%2?0x324326:0x37492a,x,(.72+y)*.5,d,a-.012,y-.72,.481)
   // Grupos de ramas inclinadas que tapan el canto de la jardinera,
   // con una copa irregular y hojas más oscuras en la base.
   for(let m=0;m<7;m++){
    const u=x+(m-3)*a/7,v=d+.17*Math.sin(m*4.4+i)
    const h=top+.065*Math.sin(9*m+2*i+.15*s)
    const q=i*.8+m*2.31,l=Math.cos(q)*.279,t=Math.sin(q)*.279
    const verts=[P(u-l,.731,v-t),P(u+l,.731,v+t),P(u+l,h,v+t+.135),P(u-l,h+.069,v-t+.135)]
    b.face('ash',verts,[0x445637,0x394739,0x9cb76d,0xb6c795],[0,.26,1,.26,1,1,0,1])
    if(m%2===0){
     const bajo=.647+.068*Math.sin(q*1.6),alto=h-.061
     frente(m%3?0x90a867:0x829955,u+.052*Math.cos(q),(alto+bajo)/2,d+.323+.021*Math.sin(q),.547+.148*Math.cos(q),alto-bajo,'ash',[0,.94,1,.94,1,.32,0,.32])
    }
   }
  }
 }
 function mesa(s,y,d){
  const c=az?0xb78357:wok?0x714431:0x61392c
  caja(c,s,y+.75,d,.79,.057,.68)
  pie(s,y+.371,d,.068,.743,.076,mesaMetal)
  caja(mesaMetal,s,y+.028,d,.402,.037,.367)
  for(const k of [-1,1]){
   const x=s+k*.583
   caja(silla,x,y+.43,d,.38,.05,.4)
   caja(silla,x+.172*k,y+.732,d,.046,.264,.409)
   for(const n of [-1,1]){
    const p=d+n*.173
    vara([x+k*.17,y+.84,p],[x+k*.153,y,p],.014,mesaMetal)
    vara([x-k*.14,y+.424,p],[x-k*.161,y,p],.014,mesaMetal)
   }
  }
  // El servicio cambia por terraza. Se reutiliza el lote de metal.
  caja(0xddd1b1,s,y+.837,d-.207,.128,.115,.066)
  caja(0xf0e5d8,s,y+.891,d-.207,.092,.067,.021)
  if(wok){
   for(let k of [-1,1]){
    caja(k>0?0x74352a:0x282321,s+.086*k,y+.86,d+.168,.078,.147,.077)
    caja(0x302620,s+.086*k,y+.956,d+.168,.05,.045,.049)
   }
  }else{
   const vaso=(u,v,r,f,c)=>b.rod('solid',c,P(u,y+.785,v),P(u,y+.785+f,v),r*.77,r,8)
   vaso(s+.215,d,.061,.103,az?0xf6ecd9:0x795c43)
   caja(0x493129,s+.215,y+.886,d,.076,.007,.076)
   if(az)caja(0xe4d4be,s+.278,y+.849,d,.051,.056,.024)
  }
 }
 // El plano posterior cierra el frente catastral. Las divisiones, repisas,
 // lámparas y la carta se ubican en el espacio hasta el vidrio real.
 function barra(a,e,y,t,cristal){
  const l=e-a,s=(e+a)/2,base=.125
  const madera=wok?0x634839:az?0x9a7156:0x5a3927
  const fondo=az?0x655242:wok?0x2d3330:0x372823
  frente(fondo,s,(y+t)/2,base,l,t-y)
  const N=Math.round(l/2.26)
  for(let i=0;i<N;i++){
   const u=a+(i+.5)*l/N,ancho=l/N-.058
   pie(u,y+.494,base+.105,ancho,.941,.202,madera)
   caja(0xb69d7b,u,y+.973,base+.147,ancho+.043,.049,.282)
   if(!i||i===N-1){
    frente(0x242424,u,y+1.71,base+.039,ancho-.356,.868)
    for(let k=0;k<6;k++){
     const W=ancho*(.32+.231*Math.sin(k*5+1.47))
     frente(0xdacda5,u-ancho*.329+W*.5,y+1.943-.095*k,base+.057,W,.021)
    }
   }else{
    for(let k=0;k<2;k++){
     caja(madera,u,y+1.26+.418*k,base+.071,ancho,.055,.148)
     for(let j=-3;j<=3;j++){
      const H=.144+.06*Math.sin(j*3.85+k)
      frente(j%2?0xd6c8ac:0x996d43,u+j*.177,y+1.288+.418*k+H*.5,base+.104,.129,H)
     }
    }
   }
   caja(0xffcf90,u,y+2.2,base+.066,ancho*.784,.036,.09,'warm')
  }
  vitrina(s,(y+t)/2,cristal,l,t-y)
 }
 if(az){
  // Azahar está a la derecha del vestíbulo común, bajo la pérgola.
  cristalesParque()
  hueco(209.8,-224.6)
  const fondo=0x524336
  // Recepción del edificio y puerta izquierda a la terraza.
  frente(fondo,-7.535,1.954,.15,4.416,3.336)
  for(let i=0;i<14;i++)frente(i%4===0?0x86644d:0x725742,-9.604+.313*i,1.91,.192,.253,3.29)
  for(let i=0;i<4;i++)pie(-9.689+i*1.433,2.055,.72,.051,3.014,.077)
  caja(0x8d7662,-6.49,1.027,.517,2.141,.898,.346)
  caja(0xd8d0ba,-6.49,1.487,.517,2.241,.088,.393)
  caja(0xf4d19b,-6.49,1.46,.692,2.033,.045,.018,'warm')
  vitrina(-7.523,2.055,.687,4.409,3.009)
  tirador(-7.938,1.61,.819)
  frente(fondo,-.069,2.011,.161,1.427,3.17)
  vitrina(-.069,2.011,.72,1.427,3.17)
  barra(.638,4.155,.584,3.56,.728)
  caja(0xd3cec1,-3.05,1.98,.52,4.55,3.1,.33)
  g.save();g.translate(j*w,r*h)
  g.fillStyle='#d3cec1';g.fillRect(59,0,259,56)
  g.fillStyle='#52392b';g.font='bold 25px Arial';g.textAlign='center'
  g.fillText('MERIDIANO',188,29,239)
  g.fillStyle='#a2784f';g.fillRect(0,0,56,56);g.fillStyle='#33201a';g.font='bold 16px Georgia'
  g.fillText('AZA',28,21);g.fillText('HAR',28,38);g.font='7px Georgia';g.fillText('CAFÉ',28,49)
  g.restore()
  caja(0xcec8b9,-3.05,1.975,.701,3.778,.675,.06)
  signo(-3.05,1.975,.737,3.744,.647,61,316)
  caja(0x603d29,-3.05,1.844,.748,2.045,.026,.028)
  for(let k of [-1,1]){
   frente(0xb6ae9c,-3.05+1.397*k,1.983,.698,.026,3.06)
   frente(0xb6ae9c,-3.05,1.983+.495*k,.697,4.53,.024)
  }
  for(let i=0;i<3;i++)caja(0x6d594b,-6.855,.35+i*.117,2.15-i*.201,2.916,.155,1.48)
  seto(-5.25,-.89,2.64,1.027)
  caja(piedra,1.814,.422,1.83,5.69,.305,3.36)
  for(const s of [-.91,1.701,4.493]){
   pie(s,2.053,3.41,.094,3.13,.109);hierro(s,3.625,1.857,.112,.14,3.23)
  }
  hierro(1.796,3.647,3.45,5.647,.149,.172)
  for(let i=0;i<32;i++)tabla(-.849+i*.1735,3.601,1.961,.105,.088,3.06)
  for(let i=0;i<5;i++){
   pie(-.67+1.09*i,3.259,1.33,.022,.72,.022)
   caja(0xffd19b,-.67+1.09*i,2.901,1.33,.11,.122,.117,'warm')
  }
  for(let i=0;i<3;i++)pie(i*1.51+.623,2.02,.753,.049,3.07,.073)
  tirador(.514,1.45,.819);tabla(.442,2.237,2.25,.541,1.087,.131)
  signo(.442,2.35,2.326,.526,.75,2,54)
  mesa(1.765,.59,1.61);mesa(3.603,.59,1.63);seto(2.905,4.365,3.319,1.098,true)
  // Muro cortina sobre ambos accesos y ventanillas proyectantes.
  caja(0x3d4143,-2.718,3.838,.315,14.41,.312,.647)
  for(let i=0;i<12;i++){
   const s=-9.184+i*1.18
   vidrio(s,8.163,.574,1.175,8.57)
   pie(s-.59,8.163,.594,.029,8.57,.038)
   if(i%2===0)for(let k=0;k<2;k++){
    const y=5.455+k*3.14
    b.face('glass',[P(s-.41,y,.836),P(s+.41,y,.836),P(s+.41,y+.802,.63),P(s-.41,y+.802,.63)],0x495765)
    hierro(s,y,.833,.829,.047,.05)
   }
  }
  for(let i=0;i<8;i++)hierro(-2.698,4.194+i*1.046,.594,14.184,.035,.043)
  return true
 }
 const A=wok?-4.03:-4.085,B=wok?8.559:5.184,ancho=B-A,centro=(A+B)*.5
 const Y=wok?.352:1.186,techo=wok?3.455:4.163,alto=wok?2.588:3.78,D=wok?2.885:1.825
 const tela=wok?0xd7ccae:0xbab2a4,cenefa=wok?.292:.509
 const muro=wok?0xd2a784:0xbf8e6f
 cristalesParque()
 caja(0x825843,centro,Y/2+.11,D*.5,ancho,Y-.18,D)
 const cristal=wok?.798:.724
 const ingreso=A+1.638
 frente(0x39342c,A+.819,(Y+techo)*.5,.145,1.638,techo-Y)
 vitrina(A+.819,(Y+techo)*.5,cristal,1.638,techo-Y)
 barra(ingreso,B,Y,techo,cristal)
 const n=wok?7:5
 for(let k=0;k<=n;k++)pie(ingreso+k*(B-ingreso)/n,(Y+techo)*.5,cristal+.042,.062,techo-Y,.096)
 hierro(A+.024,(Y+techo)*.5,cristal+.042,.068,techo-Y,.12)
 for(let i=0;i<(wok?5:3);i++){
  const s=B-1.127-i*(wok?2.065:1.86)
  mesa(s,Y,wok?1.916:1.316)
  const d=wok?1.546:1.204,f=techo-(techo-alto)*(d-.397)/(D-.397)
  hierro(s,f-.254,d,.019,.52,.018)
  b.rod('warm',0xffc685,P(s,f-.609,d),P(s,f-.483,d),.104,.055,8)
 }
 // Lona tensada en planos inclinados, valance y riel galvanizado.
 const lona=[P(A,alto,D),P(B,alto,D),P(B,techo,.397),P(A,techo,.397)]
 b.face('solid',lona,tela);b.face('solid',lona.slice().reverse(),0x827a6b)
 caja(tela,centro,alto-cenefa*.5,D,ancho,cenefa,.053)
 caja(0x9e9b91,centro,alto,D,ancho+.076,.059,.099,'steel')
 hierro(centro,techo,.395,ancho+.071,.124,.256)
 for(let k=0;k<6;k++){
  const s=A+k*ancho/5
  vara([s,alto-.01,D],[s,techo-.016,.397],.015,0xa49b83)
 }
 for(const s of [A+.09,B-.09])hierro(s,Y+(alto-Y)/2,D-.314,.066,alto-Y,.068)
 // Los rótulos de estas dos sedes van a la altura de la puerta.
 hierro(A+.814,Y+1.672,cristal+.081,1.455,.342,.047)
 signo(A+.814,Y+1.672,cristal+.11,1.431,.318,57,264)
 tirador(A+1.423,Y+.966,cristal+.094)
 if(wok){
  hueco(407.46,-235.24)
  seto(A+1.718,B,3.018,1.365)
  caja(0x7e5037,-6.154,1.709,.38,4.28,3.104,.58)
  vidrio(-6.1,1.54,.69,2.903,2.427)
  frente(0xc3b7a3,-6.1,2.909,.69,2.902,.38)
  frente(0x43382b,-6.1,2.945,.711,2.796,.056)
  seto(A-.923,A+.09,1.036,1.42,true)
 }else{
  hueco(435.2,-234.76)
  const E=A+1.847
  for(let i=0;i<5;i++){
   const d=D+1.506-i*.305,y=.335+i*.182
   caja(0x635b55,E,y,d,1.91,.19,.33)
   frente(0x9f9289,E,y+.076,d+.171,1.884,.022)
   if(i%2===0)for(const k of [-1,1]){
    const p=E+k*.875
    const cima=1.124+.969*(D+1.534-d)/1.618
    vara([p,y+.059,d],[p,cima,d],.026)
    caja(0x888886,p,y+.109,d,.083,.033,.094,'steel')
   }
  }
  for(const k of [-1,1]){
   const p=E+k*.875
   vara([p,1.124,D+1.534],[p,2.093,D-.084],.035)
   vara([p,2.093,D-.084],[p,2.093,D-.29],.034)
   vara([p,2.093,D-.29],[p,Y-.01,D-.29],.024)
  }
  hierro(E-1.03,1.426,D+.588,.167,2.366,1.756)
  seto(A+3.26,B-.35,D+1.022,1.551,true)
  seto(A-1.512,A+.33,D+.366,1.471)
  seto(B-.86,B,D-.352,2.034)
  vidrio(-5.831,2.279,.487,2.793,3.336)
  for(let i=0;i<4;i++)caja(muro,-5.772,.364+i*.158,2.891-i*.381,2.892,.212,.461)
  hierro(6.195,1.276,.373,1.782,2.309,.341)
  for(let i=0;i<13;i++)frente(0x56534c,5.407+i*.13,1.205,.572,.022,1.969)
 }
 // Tres pisos de ladrillo, con distinta modulación de vanos a cada lado.
 const intervalo=wok?4.174:2.087,primero=wok?-5.856:-3.142
 const panel=wok?16.95:10.421,base=wok?.582:.54,fr=wok?.087:.287
 const S=wok?.425:.815
 for(let i=0;i<3;i++){
  const y=techo+1.622+i*3.053
  frente(muro,S,y,base,panel,3.07,'brick',[0,0,panel/3,0,panel/3,1,0,1])
  for(let k=0;k<4;k++){
   const s=primero+k*intervalo,W=wok?2.28:1.474
   // Marcos con retorno, cortinas parciales y paños que reflejan la calle.
   const z=base+fr+.154,hueco=W*.5
   frente(0x393631,s,y,base+.018,W+.072,2.136)
   for(let q of [-1,1]){
    apoyo(b,...P(s+q*hueco,y,z*.5+base*.5),.059,2.115,z-base+.084,negro,a,'solid',false)
    frente(0x202528,s,y+1.032*q,z+.028,W,.05)
   }
   const H=.19+1.506*((i*5+k*3+(wok?1:0))%7)/7
   frente(k%2?0x8c847a:0x766e63,s,y+1-H*.5,base+.041,W-.025,H)
   for(let n=.046;n<H;n+=.107)frente(0x595448,s,y+1-n,base+.052,W-.035,.019)
   vitrina(s,y,z,W,2.029)
   caja(muro,s,y-1.11,z-.016,W+.248,.149,.331)
   if(wok)hierro(s,y-.652,z+.109,W,.032,.027)
   else hierro(s,y+.847,z+.064,W+.044,.094,.192)
  }
  if(crepes){
   caja(0x474341,-5.799,y,.413,2.867,3.058,.631)
   vidrio(-5.799,y,.767,1.738,1.681)
  }
 }
 return true
}


