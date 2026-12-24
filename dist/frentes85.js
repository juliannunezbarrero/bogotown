// Calle 85, de la 11 a la 15. Coordenadas de las esquinas en metros del
// atlas. El frente se recorre con el predio a la derecha de la arista.
const ONCE=1594732976,POSTERIOR=1061508718,AMADEUS=811960218,AC=1546875844
const CABRERA=589442402,COUNTRY=-851529
export function completar85(d,id){
 if(id==='0_4'&&!d[1].some(a=>a[0]===COUNTRY)){
  // El supermercado falta en el catastro del juego. Reservar el paso
  // de ambos senderos y la entrada de vehículos al occidente del local.
  d[1].push([COUNTRY,3,3,[],[]])
 }
 if(id==='2_4'){
  const once=d[1].find(a=>a[0]===ONCE)
  if(once&&d[1].some(a=>a[0]===POSTERIOR)){
   // La obra reemplazó dos cuerpos bajos de la manzana. Una única
   // huella para la física, el cálculo de pendiente y la torre.
   d[1]=d[1].filter(a=>a[0]!==POSTERIOR)
   once[1]=14
  }
 }
 // Usar el mismo marco del zócalo en el registro físico, incluyendo
 // los dos predios de 1_4. abrir() convierte decímetros a metros.
 for(const lote of d[1]){
  const modelo=modelos.get(lote[0])
  if(!modelo)continue
  const [,x,z,u,v,w,l]=modelo
  lote[3]=[[0,0],[w,0],[w,l],[0,l]].map(([a,h])=>[10*(x+u*a-v*h),10*(z+v*a+u*h)])
  lote[4]=lote[0]===COUNTRY?[]:lote[0]===ONCE?[2,3]:[0,1]
 }
}

// Atlas de rótulos y pintura de la fachada. Los nombres se trazan con
// tipografía del sistema y los motivos vegetales se dibujan desde cero.
const carteles=[
 ['AMADEUS','#ebeff8','#213442'],['86once','#f2f1ee','#29333c'],
 ['D1','#fff','#e62728'],['AC','#fff','#303439'],['HOTELS   BY   MARRIOTT','#fff','#303439'],
 ['ASTORIA    ROOFTOP','#f6e3bd','#252328'],['smart fit','#ffbd14','#161717'],
 ['carulla','#fff','#468728'],['FreshMarket','#c1d849','#22291e'],
 ['CENTRO   EMPRESARIAL   85','#ebeff1','#333d41'],['CABRERA   85','#ddd8c8','#2d3131'],
 ['AC HOTEL   BOGOTÁ   ZONA T','#e9f2f6','#43403f'],['P    PARQUEADERO','#fff','#19483c'],
 ['PASEO   LA   CABRERA','#f5f4e9','#1a2022']
]
function atlas(T,mats){
 if(mats.rotulos85)return
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=2048
 const g=canvas.getContext('2d')
 carteles.forEach(([texto,tinta,fondo],i)=>{
  const y=i*96
  g.fillStyle=fondo
  if(i===7){
   g.beginPath();g.ellipse(512,y+48,509,46,0,0,Math.PI*2);g.fill()
   g.strokeStyle='#bdd765';g.lineWidth=2;g.stroke()
  }else g.fillRect(0,y,1024,96)
  g.save();g.translate(512,y+49)
  g.fillStyle=tinta;g.textAlign='center';g.textBaseline='middle'
  g.font=(i===3?'300 82px Georgia':i===7?'italic 800 69px Georgia':i===1?'bold 80px Georgia':
   (i===6||i===2?'900 ':i===0?'600 ':'400 ')+'72px Arial')
  g.scale((i===7?705:864)/Math.max(1,g.measureText(texto).width),1)
  g.fillText(texto,0,0)
  g.restore()
  if(i===2){g.fillStyle='#188152';g.fillRect(0,y+86,1024,10)}
  if(i===6){g.fillStyle='#f4f1e9';g.fillRect(50,y+76,508,3)}
 })
 g.save();g.translate(0,1350);g.scale(1,.90)
 g.fillStyle='#136459';g.fillRect(0,0,1024,768)
 const ovalo=(x,y,w,h,a,c)=>{
  g.beginPath();g.ellipse(x,y,w,h,a,0,2*Math.PI);g.fillStyle=c;g.fill()
 }
 const paleta=['#89ab2b','#9cc944','#518b41','#2c868d','#227597','#62b4b7']
 for(let i=0;i<54;i++){
  const x=(i*239)%1060,y=i*91%816,a=i*2.34
  ovalo(x,y,124,37,a,paleta[i%6])
  g.save();g.translate(x,y);g.rotate(a)
  g.fillStyle='#165842';g.fillRect(-122,-2,225,4)
  for(let j=0;j<8;j++){
   g.save();g.translate(-80+j*22,0);g.rotate(j%2?.73:-.73)
   g.fillRect(0,0,45,2);g.restore()
  }
  g.restore()
 }
 for(let i=0;i<11;i++){
  const x=62+(i*289)%970,y=65+(i*277)%650
  if(i%2){
   for(let j=0;j<9;j++){
    const a=j*Math.PI*2/9
    ovalo(x+59*Math.cos(a),y+59*Math.sin(a),62,25,a,j%2?'#e96185':'#ee9f94')
   }
   ovalo(x,y,33,33,0,'#f4b13a')
  }else{
   ovalo(x,y,89,89,0,'#f49625');ovalo(x,y,77,77,0,'#fbe091')
   for(let j=0;j<10;j++){
    g.beginPath();g.moveTo(x,y);g.arc(x,y,71,j*.628+.03,j*.628+.593)
    g.fillStyle=j%2?'#ef8025':'#ed5832';g.fill()
   }
  }
 }
 g.restore()
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulos85=new T.MeshPhongMaterial({map,alphaTest:.43,specular:0x121416,emissive:0x0b0c0c})
}
const negro=0x212930,metal=0x49535b,claro=0xc5c9c5,marfil=0xe8e5dc,azul=0x263d50
export function volumen(b,nivel,x,z,u,v,w,l){
 const cerca=nivel===2
 const p=(s,y,d)=>[x+s*u+d*v,y,z+s*v-d*u]
 const cara=(pts,c,m='solid',uv)=>b.face(m,pts,c,uv)
 function placa(a,e,y,h,d,c,m='solid',uv){
  cara([p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,m,uv)
 }
 function caja(a,e,y,h,d,f,c,m='solid'){
  const A=p(a,y,d),B=p(a,h,d),C=p(e,h,d),D=p(e,y,d)
  const E=p(a,y,f),F=p(a,h,f),G=p(e,h,f),H=p(e,y,f)
  cara([A,B,C,D],c,m);cara([H,G,F,E],c,m)
  cara([B,F,G,C],c,m);cara([E,A,D,H],c,m)
  cara([E,F,B,A],c,m);cara([D,C,G,H],c,m)
 }
 function aviso(k,s,y,an,al,d,espejo=false){
  const a=k===-1?1354:k*96+2,e=k===-1?2036:k*96+94
  placa(s-an/2,s+an/2,y,y+al,d,0xffffff,'rotulos85',
   espejo?[.003,1-e/2048,.003,1-a/2048,.997,1-a/2048,.997,1-e/2048]:
   [.997,1-e/2048,.997,1-a/2048,.003,1-a/2048,.003,1-e/2048])
 }
 function vidrio(a,e,y,h,d,n,tinte=false){
  const m=(e-a)/n
  if(!cerca){placa(a,e,y,h,d,tinte?0x3155bc:0x678196,'glass');return}
  for(let j=0;j<n;j++){
   const s=a+j*m,c=(Math.floor(j*9+y*21)%7)
   placa(s,s+m,y,h,d,(tinte?0x224da8:0x52717c)+0x040301*c,'glass')
   placa(s,s+.058,y,h,d+.019,metal)
  }
 }
 function acceso(s,w,y,d){
  const a=s-w*.5,e=s+w*.5
  placa(a,e,.18,y,d,negro)
  vidrio(a+.12,e-.12,.26,y-.13,d+.014,4)
  for(const i of [-1,1])caja(s+i*.19-.024,s+i*.19+.024,.9,1.93,d+.147,d+.027,claro,'steel')
  caja(a-.04,e+.04,.2,.25,d+.25,d,metal)
  caja(a-.44,e+.44,y,y+.14,d+1.6,d,negro)
  placa(a-.44,e+.44,y+.06,y+.127,d+1.61,claro)
 }
 function jardin(s,w,d){
  caja(s-w/2,s+w/2,.18,.69,d+.47,d-.45,0x89867d)
  caja(s-w/2+.06,s+w/2-.06,.69,1.01,d+.38,d-.35,0x345533)
  if(cerca)for(let i=0;i<w*3;i++){
   const a=s-w/2+i/3
   placa(a,a+.62,.89,1.33+.12*Math.sin(i*4),d+.394,i%2?0xa1ab6a:0x84ab55,'ash')
  }
 }
 return {p,cara,caja,placa,vidrio,acceso,jardin,aviso,cerca,w,l}
}
// Proyección idéntica a volumen(), con distancias desde la arista.
export function rectangulosFrente(rectangulo,r,i){
 const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
 const w=Math.hypot(X-x,Z-z),u=(X-x)/w,v=(Z-z)/w
 return {w,caja(a,e,d,h){
  const s=(a+e)*.5,t=(d+h)*.5
  rectangulo(x+s*u+t*v,z+s*v-t*u,e-a,h-d,Math.atan2(v,u))
 }}
}
export function esquinas(b,nivel,x,z,u,v,w,l){
 const frente=volumen(b,nivel,x,z,u,v,w,l)
 const lado=(s,d,a,c,m,h)=>{
  const [x,,z]=frente.p(s,0,d)
  return volumen(b,nivel,x,z,a,c,m,h)
 }
 return [frente,lado(w,0,-v,u,l,w),lado(w,-l,-u,-v,w,l),lado(0,-l,v,-u,l,w)]
}

// Torre de catorce niveles. El local comercial ocupa la altura de los
// dos primeros. Los parasoles se interrumpen al cambiar la altura libre.
function* once(caras){
 const [f,,,este]=caras
 f.caja(0,18,-.61,54.98,0,-62,azul)
 f.caja(.24,17.76,54.98,55.18,-.24,-61.76,metal)
 f.caja(4,15,55.18,57.1,-16,-40,0x575e60)
 for(const {placa,caja,vidrio,cerca,w} of caras){
  yield
  const n=Math.round(w/1.52)
  vidrio(.05,w-.05,.37,7.87,.1,n)
  caja(-.35,w+.35,7.89,8.23,.75,-.19,negro)
  let y=8.23
  for(let j=0;j<12;j++){
   if(j%2===0)yield
   const alto=j===0?4.1:j===11?6.6:3.6
   const d=j===11?.08:.28
   vidrio(0,w,y,y+alto-.54,d,n,true)
   placa(0,w,y+alto-.54,y+alto,d,0x293e4d)
   if(cerca){
    placa(0,w,y+alto-.56,y+alto-.51,d+.03,0x93a2aa)
    placa(0,w,y+alto-.16,y+alto-.09,d+.04,0x142530)
    if(j===11)placa(0,w,y+3.15,y+3.24,d+.04,metal)
   }
   y+=alto
  }
  yield
  for(let j=0;j<=n;j+=cerca?1:4){
   const s=j*w/n
   caja(s-.032,s+.032,8.21,y,j%4===0?.58:.39,.25,j%4===0?0x8c9fa7:0x475967,'steel')
  }
  caja(-.37,w+.37,y,y+.37,.63,-.37,negro)
  if(cerca)for(let j=0;j<n;j+=4){
   const s=.37+j*(w-.74)/n
   caja(s-.22,s+.22,.21,7.91,.58,.14,0x775345)
   placa(s-.17,s+.17,.26,7.83,.595,0x9a7a60)
  }
 }
 f.aviso(1,9,5.56,7.46,1.88,.64)
 f.aviso(2,9,3.52,2.31,1.47,.67)
 f.acceso(9,5.7,3.28,.32)
 este.aviso(1,17,5.23,9,1.8,.63)
 este.acceso(17,7.2,4.14,.37)
 for(const s of [5,9,27,32,37,48,53])este.jardin(s,3.7,1.38)
}
function* amadeus(caras){
 const [f,lateral]=caras
 f.caja(0,21,-.67,35.8,-.03,-94,negro)
 f.caja(.38,20.55,35.79,36.67,-.61,-93.6,metal)
 for(const {w,cerca,vidrio,caja,placa} of caras){
  yield
  const n=Math.round(w/1.72)
  vidrio(0,w,.32,5.44,.033,n)
  caja(-.24,w+.24,5.42,5.95,.41,-.15,0xadb6be,'steel')
  for(let j=0;j<9;j++){
   if(j%2===0)yield
   const y=5.95+3.31*j
   vidrio(0,w,y,y+2.52,.056,n)
   placa(0,w,y+2.52,y+3.31,.08,0x283740)
   caja(-.21,w+.21,y+2.62,y+2.97,.262,-.09,0x92a2a9,'steel')
   if(cerca){
    placa(0,w,y+2.97,y+3.035,.28,marfil)
    placa(0,w,y+1.83,y+1.888,.083,0x627682)
   }
  }
  if(cerca)for(let i=0;i<=n;i+=3)caja(i*w/n-.048,i*w/n+.048,.31,35.74,.294,-.02,metal)
  caja(-.21,w+.21,35.72,36.13,.31,-.14,negro)
 }
 yield
 // El paseo corre bajo el primer módulo del frente largo hacia la 11.
 for(const s of [30,63]){
  lateral.caja(s-3,s+3,.29,36.9,.48,.02,0x3c4248)
  if(f.cerca)for(let j=0;j<26;j++)lateral.placa(s-2.98,s+2.98,.61+j*1.37,.645+j*1.37,.49,negro)
  lateral.vidrio(s-.68,s+.68,1,36.88,.5,2)
 }
 lateral.aviso(0,14.7,32.71,18,2.61,.45)
 f.aviso(0,10.5,32.71,16.95,2.61,.445)
 f.acceso(10.5,6.4,3.32,.31)
 f.aviso(9,10.5,4.26,13.8,.97,.35)
 lateral.acceso(15,7.5,3.54,.34)
 lateral.caja(4,26,4.21,4.93,3.34,.28,negro)
 lateral.aviso(13,15,4.23,13.45,.68,3.36)
 yield
 if(f.cerca){
  for(let j=0;j<36;j++)lateral.caja(4+j*.617,4.19+j*.617,4.07,4.23,3.31,.22,metal)
  for(const s of [4.25,9.5,20.5,25.75])lateral.caja(s-.116,s+.116,.21,4.21,3.03,2.78,negro)
  for(const s of [2,34,40,46,52,58,68,74,80,86])lateral.jardin(s,3.7,1.22)
 }
}
// Las bandas de lámina varían de densidad por altura. Simular la sombra
// de los orificios dentro de la textura mantiene el dibujo en la distancia.
function chapaAC(T,mats){
 if(mats.chapaAC)return
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=512
 const g=canvas.getContext('2d')
 for(let k=0;k<4;k++){
  g.fillStyle=['#edecea','#e0e3e5','#f1f2f1','#e5e8e9'][k]
  g.fillRect(128*k,0,128,512)
  g.fillStyle='#9ca1a4';g.fillRect(128*k,0,1.4,512)
 }
 g.fillStyle='#384858'
 for(let j=0;j<56;j++)for(let i=0;i<56;i++){
  const x=(i+.25+.5*(j%2))*512/56,y=(j+.5)*512/56
  const r=1.42+2.84*Math.sin(Math.PI*(j+.5)/56)**2+.14*Math.cos(i*.75)
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()
 }
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 mats.chapaAC=new T.MeshPhongMaterial({map,vertexColors:true,specular:0x363636,shininess:18})
}
// Brazos de metal pulido junto al jardín. Secciones ovales que se estrechan
// en las muñecas y se abren en las palmas. Las yemas apuntan al voladizo.
function* manosAC(f){
 const metal=0xb0a69a
 for(const [s,lado,d] of [[2.45,1,.89],[10.6,-1,.76],[13.23,1,.76],[23.7,-1,1.06]]){
  const anillos=(tramos,n)=>{
   const borde=([u,y,z,r,R],i)=>{
    const t=2*Math.PI*i/n
    return f.p(s+lado*u+r*Math.cos(t),y,d+z+R*Math.sin(t))
   }
   for(let j=1;j<tramos.length;j++)for(let k=0;k<n;k++){
    const a=tramos[j-1],b=tramos[j]
    f.cara([borde(a,k),borde(a,k+1),borde(b,k+1),borde(b,k)].reverse(),metal,'steel')
   }
  }
  anillos([[0,.19,0,.5,.41],[.02,.73,.01,.42,.36],[.11,1.76,.1,.31,.29],
   [.22,2.2,.13,.28,.25],[.42,2.55,.16,.43,.24],[.77,2.96,.18,.57,.19],
   [.91,3.13,.17,.48,.15]],10)
  for(let i=-1;i<3;i++){
   const a=.78+.24*i,y=3.83-.09*(i-.32)**2
   anillos([[a,2.91,.17,.132,.155],[a+.17,3.21,.21,.119,.136],
    [a+.48,3.44,.19,.107,.113],[a+.82,y-.06,.09,.092,.091],[a+.87,y,.06,.01,.01]],6)
  }
  anillos([[.25,2.31,.15,.134,.14],[.08,2.54,.34,.176,.16],[-.03,2.94,.38,.12,.118],
   [.045,3.14,.32,.089,.09],[.08,3.18,.29,.01,.01]],6)
  yield
 }
}
function* hotel(caras){
 const [f,,,este]=caras
 const madera=0x74503c,aluminio=0xcacecc
 f.caja(0,34.8,-.61,9.82,-.09,-18.02,0x373a3b)
 f.caja(.16,28,9.8,45.33,-.14,-20.6,0x33383e)
 f.caja(2.41,25.4,45.31,47.3,-1.91,-16,0x51585b)
 for(const [i,{vidrio,placa,caja,cerca,w,p,cara}] of caras.entries()){
  const ancho=i%2?20.46:27.84
  const a=[.16,.14,6.8,-2.5][i],d=[-.14,-6.8,2.5,-.16][i]
  const modulos=i%2?6:8,paso=ancho/modulos
  const vanos=Math.round(w/1.72)
  vidrio(0,w,.3,4.02,.02,vanos)
  vidrio(0,w,5.11,8.28,.03,vanos)
  for(const [y,h,vuelo] of [[3.95,5.13,.83],[8.24,9.92,.98]]){
   caja(-vuelo,w+vuelo,y,h,vuelo,-.07,madera)
   placa(0,w,y,y+.06,vuelo+.02,negro)
   if(cerca){
    const piezas=Math.ceil(w/1.55)
    for(let k=0;k<piezas;k++)for(let r=0;r<4;r++){
     const t=(h-y-.06)/4,Y=y+.06+t*r
     placa(k?w*k/piezas:-vuelo,k+1===piezas?w+vuelo:w*(k+1)/piezas-.008,Y,Y+t-.012,vuelo+.016,
      [0x83583f,0x916349,0x754b36,0x936449,0x88583c][(k*13+r*7+k*r)%5])
    }
    for(let s=1.2;s<w;s+=2.8)caja(s-.12,s+.12,y-.026,y,.64,.39,0xffe5b5)
   }
  }
  yield
  if(cerca){
   placa(0,w,5.16,6.13,.62,0x657a88,'glass')
   caja(0,w,6.13,6.185,.67,.57,metal)
   for(let k=0;k<=vanos;k++){
    const s=w*k/vanos
    placa(s-.033,s+.033,.29,4.01,.10,metal)
    placa(s-.026,s+.026,5.13,6.15,.65,metal)
   }
  }
  // Paños continuos en las cuatro caras. El pliegue es horizontal, con
  // ventanas retiradas en las seis ranuras entre grupos de habitaciones.
  const cortes=new Set([1,2,4,6,7,10])
  for(let j=0;j<11;j++){
   if(j%2===0)yield
   const y=9.88+j*3.22,h=cortes.has(j+1)?2.90:3.22
   if(cortes.has(j+1))vidrio(a,a+ancho,y+h-.04,y+3.22,d+.04,modulos*2)
   const r=cerca?4:1
   for(let k=0;k<r;k++){
    const v=k/r,V=(k+1)/r
    const punto=(s,t)=>{
     const vuelo=.14+.21*Math.sin(Math.PI*t)
     return p(s+(s===a?-vuelo:vuelo),y+t*h,d+vuelo)
    }
    cara([punto(a,v),punto(a,V),punto(a+ancho,V),punto(a+ancho,v)],0xdbe0e4,
     'chapaAC',[0,v,0,V,modulos,V,modulos,v])
   }
   if(cortes.has(j+1))placa(a,a+ancho,y+h,y+h+.045,d+.16,0x73797b)
  }
  caja(a-.22,a+ancho+.22,45.25,45.51,d+.29,d-.18,aluminio)
  caja(a,a+ancho,45.97,46.04,d+.09,d-.05,metal)
  for(let k=0;k<=modulos;k++)placa(a+k*paso,a+k*paso+.055,45.51,46,d+.06,metal)
 }
 f.vidrio(2.42,25.39,45.74,47.29,-1.88,14)
 f.aviso(5,14.25,46.1,10.15,.9,-1.71)
 for(const [lado,s] of [[f,.04],[este,14.23]]){
  lado.caja(s,s+3.85,45.38,49.27,.18,-.17,metal)
  lado.aviso(3,s+1.92,46.39,3.81,2.85,.20)
  lado.aviso(4,s+1.92,45.42,3.81,.98,.20)
 }
 f.aviso(11,8.4,8.54,15.7,1.08,1.03)
 f.acceso(6.45,4.04,3.54,.17)
 if(!f.cerca)return
 yield
 for(const s of [1.35,12,25.5,31.6]){
  f.caja(s-.55,s+.55,.21,3.97,.56,-.11,0x91897e)
  f.caja(s-.47,s+.47,5.11,8.25,.52,-.11,0x9a9183)
 }
 for(let k=0;k<25;k++)f.caja(27+k*.24,27.107+k*.24,.28,3.93,.44,.09,k%2?madera:0x997453)
 for(const s of [4.4,9.3,16,22,28]){
  f.caja(s-.44,s+.44,5.16,5.58,.76,.35,0x272e31)
  for(let k=0;k<4;k++)f.placa(s-.33+k*.14,s+.19+k*.14,5.53,6.04+.33*Math.sin(k),.64,0x89a274,'ash')
 }
 for(const s of [15.6,19.3,23])f.jardin(s,3.65,1.62)
 // Tótem de acceso visto de frente y desde la llegada por el occidente.
 f.caja(12.8,14.1,.19,4.42,2.02,1.71,metal)
 f.aviso(3,13.45,3.22,1.28,1.18,2.04)
 f.aviso(4,13.45,2.92,1.28,.31,2.04)
 yield* manosAC(f)
}

function* cabrera(caras){
 const [f]=caras
 f.caja(0,29,-.65,24.4,-.04,-18.8,0x393737)
 f.caja(2,26,24.38,25.04,-1.6,-17.2,metal)
 for(const {w,vidrio,placa,caja,cerca} of caras){
  yield
  const n=Math.round(w/3.2)
  vidrio(0,w,.4,3.4,.08,2*n)
  caja(-.32,w+.32,3.4,3.95,.71,-.21,negro)
  vidrio(0,w,3.95,9.26,.17,2*n)
  caja(-.14,w+.14,9.26,10.08,.58,-.01,metal)
  for(let j=0;j<4;j++){
   const y=10.08+j*3.53
   vidrio(0,w,y,y+2.94,.055,2*n)
   caja(0,w,y+2.94,y+3.53,.24,-.01,0x78726c)
  }
  for(let j=0;j<=n;j++){
   const s=w*j/n
   caja(s-.094,s+.094,3.97,24.27,.47,.05,0x292b2b)
   if(cerca)placa(s-.066,s+.066,10.15,24.17,.48,0xa78c64)
  }
  caja(-.27,w+.27,24.22,24.55,.64,-.05,0x303434)
 }
 // Celosías horizontales y tres rombos de metal oscuro suspendidos
 // sobre los locales. Conservar el acceso del D1 en su módulo original.
 for(const y of [4.05,9.25,12.95,16.48,20.01,23.54]){
  f.caja(0,29,y-.21,y+.74,.65,.41,0x474f51)
  for(let j=0;j<6;j++){
   const a=y-.18+j*.157
   f.placa(0,29,a,a+.086,.679,0xb6bdbe,'steel')
  }
 }
 const m=14.5
 for(const y of [7.59,14.29,20.99]){
  const rombo=(r,d,c)=>f.cara([f.p(m-r,y,d),f.p(m,y+r,d),f.p(m+r,y,d),f.p(m,y-r,d)],c)
  rombo(3.48,.72,0x879090);rombo(3.29,.75,0x141718)
  if(f.cerca)for(let j=-10;j<=10;j++){
   const h=3.25-Math.abs(.29*j)
   f.placa(m+.29*j,m+.29*j+.044,y-h,y+h,.77,0x393d3f)
  }
 }
 // El disco del gimnasio sobresale de la malla que forma el rombo.
 for(let i=0;i<40;i++){
  const t=i*Math.PI/20,q=t+Math.PI/20
  const P=(a,r,d)=>f.p(m+r*Math.cos(a),14.29+r*Math.sin(a),d)
  f.cara([P(q,2.29,.87),P(t,2.29,.87),f.p(m,14.29,.87)],0x161717)
  f.cara([P(t,2.29,.885),P(q,2.29,.885),P(q,2.43,.885),P(t,2.43,.885)],0xf5ac19)
 }
 f.aviso(6,m,13.46,4.17,1.64,.90)
 f.aviso(6,12,2.67,4.41,.84,.43)
 f.acceso(12,3.92,2.61,.21)
 f.acceso(21,4.3,3.18,.21)
}

function* country(caras){
 const [f,l]=caras,verde=0x386632
 f.caja(0,62.65,-.7,7.29,-.04,-28.02,0x363e38)
 f.caja(4,58,7.25,7.89,-3,-25,0x636a5e)
 f.caja(51.9,62.7,5.33,15.65,.11,-10.71,0x29352b)
 for(const {w,caja,vidrio,placa,cerca} of caras){
  yield
  const n=Math.round(w/4.4)
  vidrio(0,w,.52,4.04,.08,3*n)
  caja(-.1,w+.1,.24,.55,.24,-.04,metal)
  caja(-.42,w+.42,3.91,4.42,1.45,-.11,verde)
  placa(-.42,w+.42,4.05,4.19,1.461,0xb3ca43)
  vidrio(0,w,4.42,6.48,.06,2*n)
  caja(-.14,w+.14,6.48,7.43,.44,-.1,verde)
  for(let j=0;j<=n;j++){
   const s=w*j/n
   caja(s-.118,s+.118,.31,3.92,.34,.08,0x57564e)
   if(cerca)placa(s-.08,s+.08,1.08,1.31,.36,0xb7cc4e)
  }
  if(cerca)for(let j=0;j<4;j++)placa(0,w,6.55+j*.21,6.61+j*.21,.45,0x628239)
 }
 // El mural envuelve el faro de esquina. La banda verde continúa
 // sobre la galería acristalada que da a la plaza.
 for(const lado of [f,l]){
  const a=lado===f?51.9:0,e=lado===f?62.7:10.71,s=(a+e)/2
  lado.aviso(-1,s,4.44,e-a,11.21,.49,lado===l)
  lado.caja(a-.05,e+.05,15.64,15.93,.55,-.1,negro)
  lado.aviso(7,s,9.55,10.08,4.65,.57)
  lado.aviso(8,s,8.37,8.71,1.23,.59)
 }
 f.aviso(7,26.3,4.48,9.4,3.32,.56)
 f.acceso(36.1,7.16,3.36,.23);l.acceso(8.5,5.8,3.35,.19)
 f.caja(30,43,3.45,3.86,3.51,.04,0x313630)
 f.aviso(12,6.52,2.52,8.87,1.05,.64)
 if(f.cerca){
  for(const s of [30.21,42.68])f.caja(s-.15,s+.15,.16,3.46,3.34,3.09,metal)
  for(const s of [14,20,26,46,52,58])f.jardin(s,3.8,1.36)
  for(let j=0;j<16;j++)f.caja(31+j*.72,31.045+j*.72,3.32,3.45,3.43,.13,0x909984)
  for(let s=12;s<=28;s+=2)f.caja(s-.035,s+.035,.2,1.12,2.27,2.19,metal)
  for(const h of [.57,1.1])f.caja(12,28,h,h+.058,2.29,2.2,metal,'steel')
 }
 for(let i=0;i<32;i++){
  const a=i*1.956,e=a+1.956
  f.cara([f.p(a,.194,0),f.p(e,.194,0),f.p(e,.194,6.73),f.p(a,.194,6.73)],0xdea38f,'pavers',[a/3,0,e/3,0,e/3,2.24,a/3,2.24])
 }
}

// El cuerpo se emite también en los niveles lejanos. La subdivisión de
// los ventanales y los elementos a pie de calle se reservan al nivel 2.
const modelos=new Map([
 [ONCE,[once,576,835.3,-.99879,-.0491,18,62]],
 [AMADEUS,[amadeus,550.5,866.62,.9925,.1222,21,94]],
 [AC,[hotel,374.8,830.8,-.99891,-.0466,34.8,18.1]],
 [CABRERA,[cabrera,174.3,854.7,.999946,-.01031,29,18.8]],
 [COUNTRY,[country,30.1,855.9,.99927,-.03831,62.65,28.02]]
])
// Las vistas estáticas consumen la misma secuencia de caras de una vez.
// La carga incremental entrega el iterador al planificador de ciudad.
export function emitirModelo(pasos,diferir){
 if(diferir)return pasos
 while(!pasos.next().done){}
 return true
}
export function frente85(T,mats,b,id,nivel,diferir=false){
 const modelo=modelos.get(id)
 if(!modelo)return false
 atlas(T,mats)
 if(id===AC)chapaAC(T,mats)
 const [dibujar,...datos]=modelo
 return emitirModelo(dibujar(esquinas(b,nivel,...datos)),diferir)
}
