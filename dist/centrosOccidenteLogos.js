// Logos de los centros comerciales del occidente, en vector: trazos y contornos propios, medidos sobre las
// vistas de calle de cada aviso. Ninguna imagen ni fuente de terceros.
// logo: {w,h,p:[pieza]} en unidades con la y hacia abajo. pieza: [color, contornos] si es relleno (el
// segundo contorno y los siguientes son huecos) o [color, líneas, grueso] si es trazo.
const {cos,sin,PI,hypot,max,min,abs}=Math
const g=PI/180
const arco=(x,y,rx,ry,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*g;return [x+rx*cos(t),y+ry*sin(t)]})
const curva=(a,b,c,d,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n,s=1-t;return [0,1].map(k=>s*s*s*a[k]+3*s*s*t*b[k]+3*s*t*t*c[k]+t*t*t*d[k])})
const caja=(x,y,w,h,r=0)=>r?[...arco(x+w-r,y+r,r,r,-90,0,4),...arco(x+w-r,y+h-r,r,r,0,90,4),...arco(x+r,y+h-r,r,r,90,180,4),...arco(x+r,y+r,r,r,180,270,4)]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
// Esqueletos de mayúsculas en un cuadro de 1 × 1. Cada aviso pone su ancho, su grueso y su inclinación.
const S={
 A:[[[0,1],[.5,0],[1,1]],[[.22,.68],[.78,.68]]],
 B:[[[0,0],[0,1]],[[0,0],...arco(.68,.24,.28,.24,-90,90,7),[0,.48]],[[0,.48],...arco(.7,.74,.3,.26,-90,90,7),[0,1]]],
 C:[arco(.56,.5,.56,.5,-42,-318,16)],
 D:[[[0,0],...arco(.46,.5,.54,.5,-90,90,12),[0,1],[0,0]]],
 E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.9,.5]]],
 H:[[[0,0],[0,1]],[[1,0],[1,1]],[[0,.5],[1,.5]]],
 I:[[[.5,0],[.5,1]]],
 J:[[[.9,0],...arco(.5,.62,.4,.38,0,165,9)]],
 K:[[[0,0],[0,1]],[[.95,0],[.06,.56]],[[.34,.4],[1,1]]],
 L:[[[0,0],[0,1],[1,1]]],
 M:[[[0,1],[0,0],[.5,.72],[1,0],[1,1]]],
 N:[[[0,1],[0,0],[1,1],[1,0]]],
 O:[arco(.5,.5,.5,.5,0,360,22)],
 P:[[[0,1],[0,0],...arco(.68,.29,.32,.29,-90,90,8),[0,.58]]],
 R:[[[0,1],[0,0],...arco(.68,.28,.32,.28,-90,90,8),[0,.56]],[[.5,.56],[1,1]]],
 S:[[...arco(.5,.255,.46,.255,-25,-270,9),...arco(.5,.745,.48,.255,-90,155,9)]],
 T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],
 U:[[[0,0],...arco(.5,.6,.5,.4,180,0,10),[1,0]]],
 X:[[[0,0],[1,1]],[[1,0],[0,1]]],
 Y:[[[0,0],[.5,.52],[1,0]],[[.5,.52],[.5,1]]],
 Z:[[[0,0],[1,0],[0,1],[1,1]]]
}
// letras: [letra, ancho] con cap de 100; devuelve líneas y el largo total.
function palabra(letras,x,y,h,grueso,aire,incl=0){
 const r=[]
 for(const [c,w] of letras){
  if(c!==' ')for(const l of S[c])r.push(Object.assign(l.map(([u,v])=>{const Y=grueso/2+v*(h-grueso);return [x+grueso/2+u*(w-grueso)+incl*(h-Y),y+Y]}),{banda:[y,y+h]}))
  x+=w+aire
 }
 return r
}
const ancho=(letras,aire)=>letras.reduce((s,[,w])=>s+w+aire,-aire)
const L=(t,w,especial={})=>[...t].map(c=>[c,especial[c]??w])

// ---- Plaza Central: vela de cinco gajos y nombre en mayúsculas anchas ----
const pc=[...L('PLAZA',92,{L:82,A:104}),[' ',26],...L('CENTRAL',90,{A:104,L:80,T:88})]
const wpc=ancho(pc,14),cx=wpc/2
// base izquierda, base derecha y punta: el lado izquierdo es casi recto y el derecho cae en curva.
const gajo=(a,b,x,y)=>[...curva([cx+a,-22],[cx+a+(x-a)*.3,-22+(y+22)*.36],[cx+a+(x-a)*.66,-22+(y+22)*.72],[cx+x,y],5),...curva([cx+x,y],[cx+x+(b-x)*.56,y*.72],[cx+b,y*.42],[cx+b,-22],8)]
export const plazaCentral={w:wpc,h:100,p:[
 ['#8e2f2c',[gajo(-140,-108,-92,-112)]],['#c9843c',[gajo(-100,-62,-54,-182)]],['#5fa93c',[gajo(-54,-14,-20,-248)]],
 ['#2f9a5a',[gajo(-6,34,4,-292)]],['#2c6fb4',[gajo(42,92,12,-306)]],
 ['#e9eae8',palabra(pc,0,0,100,27,14),27]
]}

// ---- Multiplaza: eme doble en morado y fucsia entre las dos mitades del nombre ----
const m1=L('MULTI',66,{M:88,I:12,L:52,T:62}),m2=L('PLAZA',66,{L:54,A:72,Z:62}),am=40
const wm1=ancho(m1,am),xm=wm1+44,wm2=xm+116+52
const eme=(x,y,s,c1,c2)=>{const q=l=>l.map(([a,b])=>[x+a,y+b*s]);return [[c1,[q([[0,0],[58,46],[58,86],[32,64],[32,92],[0,92]])]],[c2,[q([[58,46],[116,0],[116,92],[84,92],[84,64],[58,86]])]]]}
export const multiplaza={w:wm2+ancho(m2,am),h:100,p:[
 ['#eef0f0',palabra(m1,0,0,100,12,am),12],
 ...eme(xm,-46,1,'#4b2494','#c266cf'),...eme(xm,146,-1,'#c266cf','#4b2494'),
 ['#eef0f0',palabra(m2,wm2,0,100,12,am),12]
]}
export const multiplazaOscuro={...multiplaza,p:multiplaza.p.map(([c,...r])=>[c==='#eef0f0'?'#3a3a3e':c,...r])}

// ---- Falabella: letra cursiva alta y delgada ----
const bucle=x=>[[x,96],...curva([x,96],[x+34,70],[x+40,-62],[x+20,-62],6),...curva([x+20,-62],[x+2,-60],[x+4,60],[x+10,88],6),...curva([x+10,88],[x+16,104],[x+26,100],[x+34,84],3)]
const redonda=x=>[...arco(x+16,72,15,27,-20,-330,10),[x+31,50],[x+31,86],...curva([x+31,86],[x+33,102],[x+42,100],[x+48,86],3)]
export const falabella={w:392,h:100,p:[['#6f7a2e',[
 [...curva([52,-50],[40,-74],[24,-60],[24,-20],6),[18,120],...curva([18,120],[14,146],[4,150],[0,140],3)],[[4,34],[48,30]],
 redonda(46),bucle(92),redonda(128),
 [...curva([176,96],[206,70],[214,-62],[194,-62],6),...curva([194,-62],[180,-60],[178,40],[182,92],6),...arco(194,74,14,24,120,-110,8)],
 [[224,74],...curva([224,74],[254,72],[252,44],[238,46],4),...curva([238,46],[220,50],[222,102],[242,100],5),[258,84]],
 bucle(258),bucle(296),redonda(334)
],8]]}
export const falabellaGris={...falabella,p:falabella.p.map(([c,...r])=>['#8d9094',...r])}

// ---- H&M: pincelada roja inclinada ----
const hm=l=>Object.assign(l.map(([x,y])=>[x+(100-y)*.28,y]),{banda:[-2,102]})
export const hym={w:190,h:100,p:[['#c4202c',[[[4,2],[4,100]],[[48,-4],[48,100]],[[-4,54],[58,44]]].map(hm),13],
 ['#c4202c',[[[102,104],[102,2],[128,70],[156,-2],[156,104]]].map(hm),13],
 ['#c4202c',[[...curva([88,100],[66,80],[62,62],[74,60],5),...curva([74,60],[86,62],[58,82],[62,94],5),...curva([62,94],[68,108],[84,92],[90,78],4)]].map(hm),6]]}

// ---- Jumbo: disco verde con borde claro y el punto del elefante ----
const jb=L('JUMBO',28,{M:36,J:22})
export const jumbo={w:240,h:240,p:[['#d4dad0',[arco(120,120,120,120,0,360,32)]],['#d4dad0',[arco(196,24,22,22,0,360,16)]],['#4fae3c',[arco(120,120,109,109,0,360,32)]],['#4fae3c',[arco(196,24,14,14,0,360,14)]],
 ['#f2f5ee',palabra(jb,120-ancho(jb,8)*.62,84,58,8,8).map(l=>l.map(([x,y])=>[(x-120)*1.12+138,y])),9]]}

// ---- Cine Colombia: dos ces dobles enlazadas y el nombre ----
const cc=L('CINE',56,{I:14}),cc2=L('COLOMBIA',58,{I:14,M:70,O:62}),wc=ancho(cc,12)+40+ancho(cc2,12)
const ces=[126,300].flatMap(x=>[86,56].map(r=>[...arco(wc/2-213+x,-120,r*1.18,r,-38,-322,20)]))
export const cineColombia={w:wc,h:62,p:[['#2c3a86',ces,20],['#5a2f45',[...palabra(cc,0,0,62,13,12),...palabra(cc2,ancho(cc,12)+40,0,62,13,12)],13]]}

// ---- Bodytech: mayúsculas pesadas inclinadas ----
const bt=L('BODYTECH',88,{T:80,E:78,Y:90})
export const bodytech={w:ancho(bt,10)+18,h:100,p:[['#e8e9e7',palabra(bt,0,0,100,29,10,.18),29]]}

// ---- Decathlon: caja azul con el nombre inclinado ----
const dk=L('DECATHLON',62,{T:58,L:50,E:54,A:68})
const wd=ancho(dk,6)+18
export const decathlon={w:wd+80,h:170,p:[['#1f6fc0',[caja(0,0,wd+80,170)]],['#f4f6f7',palabra(dk,36,35,100,21,6,.18),21]]}

// ---- El Edén: hoja de tres pinceladas y nombre ----
const hoja=(a,b,c,d)=>[...curva(a,b,c,d,8)]
const minus={n:x=>[[[x,100],[x,34]],[[x,58],...arco(x+22,56,22,20,180,360,8),[x+44,100]]],e:x=>[[[x+2,68],[x+44,68],...arco(x+23,67,22,31,0,-300,14)]],d:x=>[[[x+44,0],[x+44,100]],arco(x+22,67,22,31,0,360,16)]}
const palabraEden=[[[118,8],[74,8],[74,92],[118,92]],[[74,49],[112,49]],[[138,0],[138,100]],[[228,8],[184,8],[184,92],[228,92]],[[184,49],[222,49]],...minus.d(244),...minus.e(306),...minus.n(368)]
const eden=(tinta)=>({w:420,h:100,p:[
 ['#8fae2c',[[...hoja([14,46],[24,-4],[48,-40],[84,-62]),...hoja([84,-62],[58,-28],[42,6],[36,48])]]],
 ['#d8c23a',[[...hoja([4,70],[10,30],[30,10],[58,-2]),...hoja([58,-2],[38,20],[28,44],[28,74])]]],
 ['#c23a32',[[...hoja([2,60],[-8,120],[40,128],[62,84]),...hoja([62,84],[40,100],[22,98],[24,58])]]],
 [tinta,palabraEden,16],['#8fae2c',[[[326,24],[340,6]]],10],
 [tinta,[[[186,124],[408,124]]],7]
]})
export const elEden=eden('#eeeeea'),elEdenGris=eden('#85898b')

// ---- Alkosto HiperAhorro: dos franjas, naranja y azul, sobre placa blanca ----
const ak=L('ALKOSTO',48,{L:38,T:44,O:52}),wa=ancho(ak,5)
const hi=palabra(L('HIPERAHORRO',30,{I:9}),30,124,44,9,4.4)
export const alkosto={w:wa+70,h:196,p:[['#f1f1ee',[caja(0,0,wa+70,196,22)]],['#e2592c',[caja(12,12,wa+46,92,8)]],['#22408c',[caja(12,110,wa+46,74,10)]],
 ['#22408c',palabra(ak,33,24,72,17,5,.05),21],['#f6f6f4',palabra(ak,33,24,72,17,5,.05),14],['#f6f6f4',hi,9]]}

// ---- Viziona cines: uve en placa azul, letras anchas y «cines» debajo ----
const vz=L('IZIONA',66,{I:24,O:84,N:80,A:92}),wv=ancho(vz,9)
const cines=[[...arco(20,20,16,16,-45,-315,10)],[[50,2],[50,38]],[[68,38],[68,4]],[[68,14],...arco(80,16,12,12,180,360,7),[92,38]],[[112,20],[138,20],...arco(125,20,14,17,0,-300,12)],[...arco(166,11,12,9,-20,-270,7),...arco(166,29,13,9,-90,155,7)]]
export const viziona={w:wv+190,h:190,p:[['#34383d',[caja(0,0,wv+190,190)]],['#2f4bb8',[caja(36,38,86,86,14)]],['#f3f4f2',[[[50,56],[72,56],[84,88],[96,56],[112,56],[90,108],[74,108]]]],
 ['#f3f4f2',palabra(vz,134,48,66,23,9,.06),23],['#e4e5e2',cines.map(l=>l.map(([x,y])=>[wv-70+x,128+y])),6]]}

// ---- Jamar ----
const jam=[[[26,24],[26,84],...arco(12,84,14,16,0,130,6)],[...arco(66,62,22,28,0,360,16)],[[88,34],[88,90]],
 [[108,90],[108,50],...arco(124,50,16,16,180,360,7),[140,90]],[[140,50],...arco(156,50,16,16,180,360,7),[172,90]],[...arco(212,62,22,28,0,360,16)],[[234,34],[234,90]],[[254,90],[254,54],...arco(272,54,18,20,180,300,6)]]
export const jamar={w:290,h:120,p:[['#f2f1ee',jam,17],['#f2f1ee',[[[14,114],[276,114]]],9]]}

// ---- IKEA: letras amarillas de remates gruesos ----
const ik=[
 [[0,0],[52,0],[52,18],[44,18],[44,82],[52,82],[52,100],[0,100],[0,82],[8,82],[8,18],[0,18]],
 [[62,0],[112,0],[112,18],[105,18],[105,40],[126,18],[118,18],[118,0],[164,0],[164,18],[152,18],[128,42],[156,82],[166,82],[166,100],[116,100],[116,82],[120,82],[105,60],[105,82],[112,82],[112,100],[62,100],[62,82],[70,82],[70,18],[62,18]],
 [[176,0],[262,0],[262,34],[244,34],[244,20],[218,20],[218,40],[238,40],[238,59],[218,59],[218,80],[246,80],[246,64],[264,64],[264,100],[176,100],[176,82],[184,82],[184,18],[176,18]]]
export const ikea={w:372,h:100,p:[...ik.map(c=>['#f2c230',[c]]),['#f2c230',[[[300,0],[344,0],[366,82],[372,82],[372,100],[322,100],[322,82],[329,82],[327,72],[307,72],[305,82],[311,82],[311,100],[270,100],[270,82],[276,82]],[[317,28],[324,55],[311,55]]]]]}

// ---- Homecenter y Constructor: casa de cuatro colores ----
const hc=L('HOMECENTER',58,{M:70,O:66,E:48,T:54,C:60}),wh=ancho(hc,4)
const casa=(x,y,s)=>{const q=l=>[l.map(([a,b])=>[x+a*s,y+b*s])];return [['#232326',q([[0,62],[36,26],[60,26],[60,8],[78,8],[78,26],[124,26],[160,62],[160,150],[0,150]])],['#e9bf55',q([[16,64],[44,36],[74,64]])],['#2a4fc0',q([[54,36],[118,36],[144,64],[84,64]])],['#c9232c',q([[12,76],[74,76],[74,138],[12,138]])],['#f1f1ee',q([[86,76],[148,76],[148,138],[86,138]])]]}
const sc=L('SODIMAC',30,{I:9,M:36}),cor=[[...arco(14,16,12,14,-45,-315,10)],[...arco(46,16,13,14,0,360,14)],[[70,30],[70,4]],[[70,14],...arco(80,14,10,10,180,290,5)],[...arco(106,16,13,14,0,360,14)],[[132,30],[132,3]],[[132,14],...arco(143,14,11,11,180,360,7),[154,30]],[...arco(178,16,12,14,0,360,14)],[[190,2],[190,31]]]
const sodimac=(x,y)=>[['#c9232c',palabra(sc,x,y,32,9,3),9],['#24388f',cor.map(l=>l.map(([a,b])=>[x+ancho(sc,3)+18+a,y+b])),8]]
export const homecenter={w:wh+230,h:170,p:[['#eceeec',[caja(0,0,wh+230,170)]],...casa(14,10,1),['#2741a6',palabra(hc,192,22,76,22,4),22],...sodimac(wh-226,116)]}
const co=L('CONSTRUCTOR',56,{O:64,N:62,C:60,T:54}),wo=ancho(co,4)
export const constructor={w:wo,h:120,p:[['#4b443a',palabra(co,0,0,78,23,4),23],...casa(wo-478,86,.24),...sodimac(wo-432,90)]}

// ---- Éxito: minúsculas gruesas sobre amarillo, con el punto rojo de la equis ----
const ex=[[[14,64],[66,64],...arco(40,64,26,30,0,-300,14)],[[86,36],[128,92]],[[128,36],[86,92]],[[154,36],[154,92]],[[184,14],[184,78],...arco(200,78,16,14,180,90,4)],[[170,38],[206,38]],[...arco(242,64,26,28,0,360,18)]]
export const exito={w:340,h:190,p:[['#f2b81f',[caja(0,0,340,190)]],['#2c2a28',ex.map(l=>l.map(([x,y])=>[x+36,y+32])),15],['#2c2a28',[[[72,44],[92,26]]],11],['#c9302c',[arco(190,152,11,11,0,360,14)]]]}

// ---- Mallplaza: espiral de arcos y nombre en minúsculas ----
const mp=[[[8,92],[8,44]],[[8,60],...arco(22,58,14,14,180,360,7),[36,92]],[[36,60],...arco(50,58,14,14,180,360,7),[64,92]],[...arco(98,68,20,24,0,360,16)],[[118,44],[118,92]],[[140,8],[140,92]],[[158,8],[158,92]],[[178,44],[178,122]],[...arco(198,68,20,24,0,360,16)],[[238,8],[238,92]],[...arco(276,68,20,24,0,360,16)],[[296,44],[296,92]],[[314,46],[346,46],[314,90],[348,90]],[...arco(384,68,20,24,0,360,16)],[[404,44],[404,92]]]
const espiral=[[...arco(186,-130,46,46,0,360,22)],[...arco(186,-130,92,92,58,300,20)],[...arco(210,-130,116,116,-46,46,12)]]
export const mallplaza={w:412,h:100,p:[['#d9465c',espiral,26],['#5b5e62',mp,13]]}
export const mallplazaClaro={...mallplaza,p:mallplaza.p.map(([,...r])=>['#f3f1ee',...r])}

// ---- Ktronix ----
const kt=L('KTRONIX',60,{I:18,X:62,O:66})
export const ktronix={w:ancho(kt,8)+64,h:150,p:[['#20386f',[caja(0,0,ancho(kt,8)+64,150)]],['#f1f3f5',palabra(kt,32,38,74,16,8),16]]}

// ---- Tintal Plaza: rombo con dos eles entrelazadas ----
const rombo=(r,c=100)=>[[c,c-r],[c+r,c],[c,c+r],[c-r,c]]
export const tintal={w:200,h:200,p:[['#24477f',[caja(26,26,148,148)]],['#dcc777',[rombo(100)]],['#7a7446',[[[50,98],[96,52],[120,76],[98,98]],[[150,102],[104,148],[80,124],[102,102]]],9]]}
export const tintalConcreto={...tintal,p:[['#93958f',[caja(4,4,192,192)]],...tintal.p.slice(1)]}

// ---------- Dibujo ----------
const area=p=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)
// Corta un polígono por y >= lim (signo 1) o y <= lim (signo -1).
function cortar(p,lim,sg){
 const r=[]
 p.forEach((a,i)=>{const b=p[(i+1)%p.length],u=(a[1]-lim)*sg,v=(b[1]-lim)*sg;if(u>=0)r.push(a);if(u*v<0){const t=u/(u-v);r.push([a[0]+(b[0]-a[0])*t,lim])}})
 return r
}
// Línea a polígonos. Con banda, los remates y las esquinas agudas se cortan a la altura de la letra.
function grueso(l,w){
 const banda=l.banda,q=l.filter((a,i)=>!i||hypot(a[0]-l[i-1][0],a[1]-l[i-1][1])>.05),n=q.length
 const cerrada=n>3&&hypot(q[0][0]-q[n-1][0],q[0][1]-q[n-1][1])<.5,p=cerrada?q.slice(0,-1):q.slice(),m=p.length,r=[]
 const dir=(a,b)=>{const d=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d]}
 if(banda&&!cerrada)for(const [i,j] of [[0,1],[m-1,m-2]]){
  const d=dir(p[j],p[i]),v=abs(d[1])>.3,borde=min(abs(p[i][1]-banda[0]),abs(p[i][1]-banda[1]))<w/2+.5
  if(v&&!borde)continue
  const e=v?w*1.6:w/2;p[i]=[p[i][0]+d[0]*e,p[i][1]+d[1]*e]
 }
 for(let i=0;i<m;i++){
  const a=i||cerrada?dir(p[(i-1+m)%m],p[i]):null,b=i<m-1||cerrada?dir(p[i],p[(i+1)%m]):null,u=a??b,v=b??a
  const x=-(u[1]+v[1]),y=u[0]+v[0],k=w/2/max(banda?.06:.42,(x*x+y*y)/2)
  r.push([[p[i][0]+x*k,p[i][1]+y*k],[p[i][0]-x*k,p[i][1]-y*k]])
 }
 const c=[]
 for(let i=1;i<m+(cerrada?1:0);i++){
  const [a,b]=r[i-1],[d,e]=r[i%m];let f=[a,d,e,b]
  if(banda)f=cortar(cortar(f,banda[0],1),banda[1],-1)
  for(let j=2;j<f.length;j++)c.push([f[0],f[j-1],f[j]])
 }
 return c
}
const listos=new Map()
// Triángulos [color, capa, puntos] del logo, una sola vez por nivel: lejos se dibuja con la mitad de los puntos.
export function triangulos(logo,T,fino=true){
 let m=listos.get(logo);if(!m)listos.set(logo,m=[])
 if(m[+fino])return m[+fino]
 const r=[],menos=l=>fino||l.length<7?l:Object.assign(l.filter((_,i)=>i%3===0||i===l.length-1),{banda:l.banda})
 logo.p.forEach(([c,ls,w],i)=>{
  if(w){for(const l of ls)for(const t of grueso(menos(l),w))if(abs(area(t))>.05)r.push([c,i,t]);return}
  const V=ls.map(l=>{const q=menos(l).map(([x,y])=>new T.Vector2(x,y));if(q.length>3&&q[0].distanceTo(q.at(-1))<.01)q.pop();return q}),todos=V.flat()
  for(const t of T.ShapeUtils.triangulateShape(V[0],V.slice(1)))r.push([c,i,t.map(k=>[todos[k].x,todos[k].y])])
 })
 for(const q of r)if(area(q[2])<0)q[2].reverse()
 return m[+fino]=r
}
