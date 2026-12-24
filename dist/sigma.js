// Torre Sigma. La entrada da a la carrera 19 (arista occidental).

export function sigma({T,mats,portal,b,id,i,L,p,pieza,cara,bajo,alto,paso,desde,hasta,altura,nivel}){
 if(id!==1104197653)return false
 const plata=0xabb2bb,negro=0x252630,gris=0x53545e
 const acceso=i===4,base=altura(4),centro=L*.5
 const q=(s,y,d)=>{const [x,z]=p(s,d);return [x,y,z]}
 const plano=(a,w,y,h,d,c,uv)=>cara([q(a,y,d),q(a,y+h,d),q(a+w,y+h,d),q(a+w,y,d)],c,uv)
 const raya=(a,y,t,Y,w,d,c)=>{
  const l=Math.hypot(t-a,Y-y),x=w*(Y-y)/(2*l),v=w*(a-t)/(2*l)
  cara([q(a+x,y+v,d),q(a-x,y-v,d),q(t-x,Y-v,d),q(t+x,Y+v,d)],c)
 }
 const vidrio=(a,w,y,h,d,n,claro=true)=>{
  const u=claro?2561:1,Y=-16-(y-bajo)/paso,H=Y-h/paso
  plano(a,w,y,h,d,plata,[u,Y,u,H,u+n,H,u+n,Y])
 }
 // Los planos sin antepecho continuo giran por las dos esquinas laterales.
 const corte=acceso?L*.61:i===1?L*.43:0
 if(corte){
  vidrio(0,corte,base,alto-base,.14,Math.round(corte/1.45))
  pieza(corte,.15,.32,.18,base,alto-base,negro)
 }
 const a=i===3?.34*L:corte,e=i===2?.66*L:L
 if(nivel)for(let k=4;k<hasta;k++){
  const y=altura(k)
  plano(a,e-a,y,1.29,.164,0x454954)
  plano(a,e-a,y+1.29,.05,.17,0x272d37)
 }
 pieza(centro,.09,L+.04,.28,alto-.99,2.17,0xc9cccb)
 pieza(centro,.06,L+.09,.4,alto+1.18,.18,0x565f68)
 if(nivel&&L>6){
  // A distancia dos lamas subpíxel se leen como una del mismo ancho total.
  const salto=nivel===2?1:2
  for(let j=0;j<L;j+=.54*salto)plano(j,Math.min(.093*salto,L-j),alto-.97,2.15,.264,0x818995)
 }
 if(desde)return true
 const y=bajo+4.65
 if(!acceso||nivel<2)plano(0,L,bajo,4.72,.042,negro)
 else plano(0,L,4.13,.76,.042,negro)
 pieza(centro,.14,L,.31,y,1.31,gris)
 plano(0,L,y+1.3,base-y-1.29,.174,0xa0a2a6)
 if(!nivel)return true
 if(!acceso){
  for(let k=1;k<4;k++)plano(0,L,y+1.31+(base-y-1.31)*k/4,.061,.226,0x858990)
  for(let k=1,n=Math.round(L/1.48);k<n;k++)plano(L*k/n,.064,y+1.31,base-y-1.31,.23,0x85878a)
  const n=Math.max(2,Math.round(L/1.68))
  vidrio(.38,L-.76,bajo+.37,3.94,.132,n)
  pieza(centro,.12,L,.31,bajo,.36,negro)
  if(nivel===2)for(let k=0;k<n;k++){
   // Montantes anclados en el zócalo y la viga, abiertos detrás del vidrio.
   const a=.349+(L-.76)*k/n,e=a+.062
   plano(a,.062,bajo,4.64,.198,negro)
   for(const [s,d,t] of [[a,.12,.198],[e,.198,.12]])
    cara([q(s,bajo,d),q(s,bajo+4.64,d),q(s,bajo+4.64,t),q(s,bajo,t)],negro)
  }
  return true
 }
 // Marquesina profunda con apoyos oscuros y ramificaciones de aluminio.
 const luz=4.52
 pieza(centro,1.21,L+.17,2.69,luz,.34,0xd5d3cc)
 pieza(centro,1.296,L+.14,2.64,luz+.34,1.29,0x51525c)
 pieza(centro,1.33,L+.2,2.73,luz+.28,.11,plata)
 // Al mirar desde la 19, el eje de la fachada crece a la izquierda.
 const uv=[1,0,1,1,0,1,0,0]
 if(b){
  texturas(T,mats)
  b.face('muralSigma',[q(0,luz+1.634,2.63),q(0,base,2.63),q(L,base,2.63),q(L,luz+1.634,2.63)],0xffffff,uv)
 }
 for(let s of [0,L]){
  const lateral=[q(s,luz+1.63,.2),q(s,base,.2),q(s,base,2.63),q(s,luz+1.63,2.63)]
  cara(s?lateral.reverse():lateral,0x94989f)
 }
 for(const x of [2.28,9.84,16.83,24.55]){
  pieza(x,1.71,1.76,1.61,bajo,luz-bajo,0x252428)
  for(const [s,t,S,U] of [[-.27,0,.14,2.53],[.14,2.53,-.66,4.36],[.14,2.53,.84,3.53],[-.04,1.44,.83,.57]]){
   raya(x+s,bajo+t,x+S,bajo+U,.108,2.55,0xe0ded8)
  }
 }
 const puerta=6.06
 if(nivel<2)vidrio(.12,L-.24,bajo+.22,3.96,.176,20)
 else{
  const a=puerta-2.26,e=puerta+2.26
  for(const [s,t] of [[0,a],[e,L]]){
   plano(s,t-s,bajo,4.522,.042,negro)
   vidrio(s,t-s,bajo+.137,4.043,.176,Math.round((t-s)/1.44))
   plano(s,t-s,.226,.084,.192,0x363a3f)
  }
 }
 pieza(puerta,.24,5.31,.26,3.16,1.04,0x26252b)
 if(nivel<2)return true
 if(b)b.face('avisoSigma',[q(puerta-1.87,3.211,.39),q(puerta-1.87,4.14,.39),q(puerta+1.87,4.14,.39),q(puerta+1.87,3.211,.39)],0xffffff,uv)
 // Detrás de las hojas hay 3,8 m de vestíbulo con recepción de madera
 // y piedra. El paramento posterior nunca cruza el vidrio de entrada.
 const izq=puerta-2.28,der=puerta+2.28
 const {pared,losa}=portal(izq,der,.254,3.018,.236,3.58,0x62625e,0x403937,0x827e70)
 pared(izq+.11,der-.11,.44,2.57,-3.54,0x7f6f60)
 for(let j=0;j<18;j++)pared(izq+.126+j*.091,izq+.17+j*.091,.45,2.55,-3.521,0x392e26)
 for(let j=0;j<3;j++){
  const d=-.18-j*1.21
  losa(izq+.28,der-.28,d-.117,d,3.252,0xffdfab,.88)
 }
 pieza(puerta+.27,-2.32,2.69,.61,.268,.979,0x574638)
 pieza(puerta+.27,-2.31,2.78,.713,1.25,.083,0xb9b4a9)
 pared(puerta-.93,puerta+1.46,.419,.716,-1.998,0x968975)
 pared(puerta-.93,puerta+1.46,.393,.035,-1.982,0xffdc94)
 pieza(puerta-.42,-2.26,.518,.079,1.332,.348,0x191b20)
 for(let j of [-1,1]){
  const x=puerta+j*.23
  pieza(x,.363,.053,.068,1.03,1.057,0xcbd1d3)
  for(const y of [1.098,1.979])pieza(x,.3,.064,.092,y,.051,negro)
 }
 pieza(puerta,.388,4.62,.417,.231,.032,0x90959a)
 for(let j=-2;j<=2;j++)pieza(puerta+1.12*j,.27,.066,.14,.257,2.93,plata)
 for(let j=-2;j<2;j++){
  const s=puerta+j*1.12+.05
  for(const y of [1.113,1.235])plano(s,1.02,y,.031,.25,0xa7afb1)
 }
 for(let j=0;j<12;j++){
  const s=.84+j*(L-1.68)/11
  losa(s-.141,s+.141,1.386,1.574,4.499,0xffe3ac,.74)
 }
 // Lajas negras, hiladas de ladrillo y materas bajas de la entrada.
 // El despiece de las juntas se aplica sobre cada losa sin prismas ocultos.
 for(const [d,f,c] of [[3.07,6.06,0x414346],[7.36,2.49,0xad7965]]){
  pieza(centro,d,L,f,.103,.121,c)
  for(let j=1;j<18;j++)losa(L*j/18,L*j/18+.012,d+f/2,d-f/2,.229,0x676661)
  for(let j=.57;j<f;j+=.57)losa(0,L,d-f/2+j,d-f/2+j-.012,.233,0x676460)
 }
 losa(puerta-1.46,puerta+1.46,2.08,.604,.236,0x292a2c)
 for(let j=0;j<9;j++)losa(puerta-1.39,puerta+1.39,.75+j*.137,.731+j*.137,.242,0x464746)
 for(let k=0;k<9;k++){
  const s=10.2+1.99*k
  pieza(s,4.99,1.92,1.02,.225,.6,0x413833)
  losa(s-.905,s+.905,5.455,4.525,.837,0x262422)
  plano(s-.925,1.85,.226,.061,5.508,0x292324)
  plano(s-.947,1.894,.763,.035,5.507,0x806a50)
  if(b)for(let j=0;j<24;j++){
   const t=j*2.4,d=4.98+.34*Math.sin(t),x=s+.57*Math.cos(t)
   const h=1.29+.42*Math.cos(j*3.13+k)+(k%3===0?.48:0),z=.63*Math.sin(t),w=.67*Math.cos(t)
   b.face('ash',[q(x-w,.479,d-z),q(x+w,.479,d+z),q(x+w,.733+h,d+z),q(x-w,.733+h,d-z)],k%3===1?0xcbbc77:0x97ae60)
  }
 }
 return true
}

// Interpretación del paño gris con paisaje, arquitectura y aves.
// El mapa se dibuja una vez en el cliente, sin peticiones externas.
function texturas(T,mats){
 if(mats.muralSigma)return
 const crear=(nombre,w,h,fn)=>{
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');fn(g)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[nombre]=new T.MeshPhongMaterial({map,specular:0x080808,side:T.DoubleSide})
 }
 crear('avisoSigma',384,96,g=>{
  g.fillStyle='#303035';g.fillRect(0,0,384,96)
  g.fillStyle='#ebe4d9';g.font='bold 54px Arial';g.textAlign='left';g.fillText('Sigma',67,65)
  g.font='44px Arial';g.fillText('Co',249,64)
  g.fillStyle='#babbbf';g.fillRect(237,25,2.5,41)
 })
 crear('muralSigma',1024,320,g=>{
  const grad=g.createLinearGradient(0,0,0,320)
  grad.addColorStop(0,'#81878f');grad.addColorStop(.65,'#a6a6a6');grad.addColorStop(1,'#858790')
  g.fillStyle=grad;g.fillRect(0,0,1024,320)
  let seed=93
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Perfiles de los cerros, fugas de la plaza y del centro histórico.
  for(let k=0;k<4;k++){
   g.fillStyle=['#747782','#646873','#62656b','#595e68'][k]
   g.globalAlpha=.23+k*.033
   g.beginPath();g.moveTo(0,320)
   for(let x=0;x<=1024;x+=4){
    const y=159+32*k+18*Math.sin(x*.016+k*.7)+36*Math.sin(x*.005-k*.15)
    g.lineTo(x,y+7*Math.cos(x*.046)+8*rnd())
   }
   g.lineTo(1024,320);g.closePath();g.fill()
  }
  for(let k=0;k<184;k++){
   g.fillStyle=rnd()>.4?'#515764':'#a7a8ac'
   const x=1024*rnd(),y=212+89*rnd()+20*Math.cos(x*.021)
   g.fillRect(x,y,5+17*rnd(),11+55*rnd())
  }
  g.fillStyle='#454850'
  for(let i=0;i<820;i++){
   const x=rnd()*1024,y=167+46*Math.sin(x/90)+rnd()*177
   g.globalAlpha=.06+rnd()*.11;g.beginPath();g.arc(x,y,3+rnd()*14,0,Math.PI*2);g.fill()
  }
  g.globalAlpha=.84
  g.fillRect(363,229,414,4);g.fillRect(340,291,453,8)
  for(let i=0;i<32;i++){
   const x=366+i*12.9
   g.fillRect(x,233,3,58);g.fillRect(x+5,249,5,13);g.fillRect(x+5,273,5,14)
  }
  for(let x of [520,598]){
   g.fillRect(x,174,28,65)
   g.beginPath();g.moveTo(x-5,174);g.lineTo(x+14,134);g.lineTo(x+33,174);g.fill()
  }
  g.fillStyle='#c3c5c5'
  for(const x of [520,598]){
   for(let k=0;k<3;k++)g.fillRect(x+4,179+17*k,20,3)
   for(let j=0;j<3;j++)g.fillRect(x+4+j*8,188,4,13)
  }
  g.fillStyle='#464954'
  for(let [x,y,s,a] of [[269,142,.91,.06],[679,100,1.04,-.16],[458,80,.53,.24]]){
   g.save();g.translate(x,y);g.rotate(a);g.scale(s,s)
   g.beginPath();g.moveTo(-84,-42);g.quadraticCurveTo(-47,-42,-10,-7)
   g.quadraticCurveTo(35,-48,89,-49);g.quadraticCurveTo(41,-32,6,7)
   g.lineTo(17,32);g.lineTo(-13,30);g.lineTo(-15,9);g.closePath();g.fill()
   g.fillRect(-8,-12,12,16)
   for(const signo of [-1,1]){
    g.beginPath()
    for(let j=0;j<12;j++){
     const x=13+j*5.35,y=-1.6-j*3
     g.moveTo(signo*x,y-5);g.lineTo(signo*(x+8),y);g.lineTo(signo*(x+4),y-11)
    }
    g.fill()
   }
   g.restore()
  }
  g.globalAlpha=.12;g.fillStyle='#fafcfc'
  for(let i=0;i<50000;i++)g.fillRect(rnd()*1024,rnd()*320,1.7,1.7)
  g.globalAlpha=.8;g.fillStyle='#6f747b'
  for(let i=0;i<=20;i++)g.fillRect(51.2*i,0,1.35,320)
  for(let j=0;j<=4;j++)g.fillRect(0,j*80,1024,1.35)
 })
}
