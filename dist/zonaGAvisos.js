// Avisos de la Zona G en trazo vectorial propio, mirando la foto: sin fuentes ni imágenes de terceros.
// Un signo es [ancho, ...trazos]; alto 1, renglón en 0. Las curvas van en tramos cortos.
const {cos,sin,hypot,abs,max,min,PI}=Math
const arco=(x,y,r,R,a,b,n=7)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+R*sin(t)]})
const signos={
 A:[.72,[[0,0],[.36,1],[.72,0]],[[.14,.34],[.58,.34]]],
 B:[.6,[[.05,0],[.05,1],[.3,1],...arco(.3,.76,.24,.24,80,-90,6),[.05,.52]],[[.3,.52],...arco(.3,.26,.28,.26,80,-90,6),[.05,0]]],
 C:[.68,arco(.37,.5,.33,.5,48,312,12)],D:[.68,[[.05,0],[.05,1],[.26,1],...arco(.26,.5,.38,.5,80,-80,9),[.26,0],[.05,0]]],
 E:[.54,[[.52,0],[.05,0],[.05,1],[.52,1]],[[.05,.52],[.44,.52]]],
 G:[.72,[...arco(.37,.5,.33,.5,48,335,12),[.68,.45],[.42,.45]]],H:[.66,[[.05,0],[.05,1]],[[.61,0],[.61,1]],[[.05,.52],[.61,.52]]],
 I:[.12,[[.06,0],[.06,1]]],K:[.64,[[.05,0],[.05,1]],[[.6,1],[.05,.45]],[[.24,.62],[.64,0]]],L:[.52,[[.05,1],[.05,0],[.5,0]]],
 M:[.84,[[.05,0],[.05,1],[.42,.3],[.79,1],[.79,0]]],N:[.68,[[.05,0],[.05,1],[.63,0],[.63,1]]],O:[.76,arco(.38,.5,.33,.5,0,360,16)],
 R:[.64,[[.05,0],[.05,1],[.32,1],...arco(.32,.75,.25,.25,80,-90,6),[.05,.5]],[[.3,.5],[.62,0]]],
 S:[.58,[...arco(.29,.74,.23,.26,35,250,8),...arco(.29,.26,.25,.26,85,-145,8)]],T:[.62,[[0,1],[.62,1]],[[.31,1],[.31,0]]],
 U:[.66,[[.05,1],[.05,.32],...arco(.33,.32,.28,.32,190,350,7),[.61,.32],[.61,1]]],V:[.7,[[0,1],[.35,0],[.7,1]]],Y:[.68,[[0,1],[.34,.46],[.68,1]],[[.34,.46],[.34,0]]],
 'Ñ':[.68,[[.05,0],[.05,1],[.63,0],[.63,1]],[[.16,1.17],[.28,1.25],[.42,1.17],[.54,1.25]]],
 'Á':[.72,[[0,0],[.36,1],[.72,0]],[[.14,.34],[.58,.34]],[[.34,1.12],[.46,1.32]]],
 a:[.54,arco(.26,.31,.22,.31,20,340,11),[[.49,.62],[.49,0]]],b:[.54,[[.05,1],[.05,0]],arco(.28,.31,.22,.31,160,-160,11)],
 c:[.48,arco(.27,.31,.23,.31,50,310,9)],e:[.52,[[.05,.33],[.48,.33],...arco(.26,.31,.22,.31,8,312,10)]],
 'é':[.52,[[.05,.33],[.48,.33],...arco(.26,.31,.22,.31,8,312,10)],[[.24,.74],[.36,.92]]],
 f:[.34,[[.36,.94],[.24,1],[.16,.88],[.14,0]],[[.02,.6],[.32,.6]]],g:[.54,arco(.26,.31,.22,.31,20,340,11),[[.49,.62],[.49,-.14],...arco(.27,-.12,.22,.2,-15,-150,5)]],
 i:[.12,[[.06,0],[.06,.62]],[[.06,.82],[.06,.94]]],l:[.12,[[.06,0],[.06,1]]],
 m:[.82,[[.05,0],[.05,.62]],[[.05,.42],...arco(.23,.42,.17,.2,165,15,5),[.41,0]],[[.41,.42],...arco(.59,.42,.17,.2,165,15,5),[.77,0]]],
 n:[.5,[[.05,0],[.05,.62]],[[.05,.4],...arco(.25,.4,.2,.22,165,15,5),[.45,0]]],o:[.54,arco(.27,.31,.22,.31,0,360,13)],
 r:[.34,[[.05,0],[.05,.62]],[[.05,.38],[.16,.57],[.34,.6]]],u:[.52,[[.05,.62],[.05,.24],...arco(.25,.24,.2,.24,195,345,6),[.47,.24]],[[.47,.62],[.47,0]]],
 '·':[.2,[[.1,.24],[.1,.38]]],' ':[.3]
}
// q(x,y): plano del aviso en metros, x hacia la derecha de quien lee. cara() orienta y dibuja.
function cinta(cara,q,puntos,peso,contraste,color){
 const r=puntos.filter((p,i)=>!i||hypot(p[0]-puntos[i-1][0],p[1]-puntos[i-1][1])>1e-5),n=r.length-1
 if(n<1)return
 const cerrada=hypot(r[0][0]-r[n][0],r[0][1]-r[n][1])<1e-4
 const dir=i=>{const [a,b]=r[i],[c,d]=r[i+1],l=hypot(c-a,d-b);return [(c-a)/l,(d-b)/l]}
 const borde=r.map((p,i)=>{
  const A=dir(i?i-1:cerrada?n-1:0),B=dir(i<n?i:cerrada?0:n-1),k=max(.5,1+A[0]*B[0]+A[1]*B[1])
  const g=peso/2*(contraste+(1-contraste)*abs(A[1]+B[1])/max(.01,hypot(A[0]+B[0],A[1]+B[1])))
  const u=-(A[1]+B[1])*g/k,v=(A[0]+B[0])*g/k
  return [q(p[0]+u,p[1]+v),q(p[0]-u,p[1]-v)]
 })
 for(let i=0;i<n;i++)cara([borde[i][1],borde[i+1][1],borde[i+1][0],borde[i][0]],color)
}
// estilo: peso del trazo sobre el alto, contraste entre astas y travesaños, remate, inclinación y separación.
export function escribir(cara,q,texto,ancho,color,{peso=.14,contraste=1,remate=0,inclina=0,aire=.13,alto=0,vertical=false}={}){
 const s=[...texto].map(l=>signos[l]);if(s.some(v=>!v))throw Error('Falta un signo en «'+texto+'»')
 if(vertical){
  const h=ancho,paso=h*1.45;s.forEach((v,i)=>{for(const t of v.slice(1))cinta(cara,q,t.map(([x,y])=>[(x-v[0]/2)*h,(y-i*1.45)*h]),peso*h,contraste,color)});return paso*s.length
 }
 const total=s.reduce((a,v)=>a+v[0]+aire,-aire),k=ancho/total,h=alto||k;let x=-ancho/2
 for(const v of s){
  for(const t of v.slice(1)){
   const p=t.map(([a,b])=>[x+a*k+inclina*b*h,b*h]);cinta(cara,q,p,peso*h,contraste,color)
   if(remate)for(const e of [t[0],t.at(-1)])if(e[1]===0||e[1]===1){
    const X=x+e[0]*k,y=e[1]*h+(e[1]?-1:1)*.035*h
    cinta(cara,q,[[X-remate*h,y],[X+remate*h,y]],.07*h,1,color)
   }
  }
  x+=(v[0]+aire)*k
 }
 return h
}
const disco=(cara,q,x,y,r,c,a=0,b=360,n=16)=>{for(let i=0;i<n;i+=2){const t=j=>{const g=(a+(b-a)*j/n)*PI/180;return q(x+r*cos(g),y+r*sin(g))};cara([q(x,y),t(i),t(i+1),t(i+2)],c)}}
const placa=(cara,q,x,y,w,h,c)=>cara([q(x-w/2,y),q(x+w/2,y),q(x+w/2,y+h),q(x-w/2,y+h)],c)
// Cada aviso: [ancho y alto de su placa de fondo, dibujo]. q ya trae el plano; la capa sube 1 cm por orden.
export const avisos={
 cabrera:(c,q)=>escribir(c,q(1),'LA CABRERA',5.2,'#efece4',{peso:.17,contraste:.35,remate:.12,aire:.17}),
 horno:(c,q)=>escribir(c,q(1),'HORNO DE LEÑA',3.6,'#c8242b',{peso:.25,aire:.16}),
 ghotel:(c,q)=>{disco(c,q(1),.32,.4,.4,'#e9e7e1');disco(c,q(2),0,.4,.42,'#1b1a1b');escribir(c,(x,y)=>q(3)(x,y+.27),'G',.3,'#d2343a',{peso:.13,contraste:.5,remate:.06});escribir(c,(x,y)=>q(3)(x,y+.12),'HOTEL',.38,'#e9e7e1',{peso:.18})},
 bardo:(c,q)=>escribir(c,q(1),'EL BARDO',3.9,'#cfd0cd',{peso:.2,contraste:.8,aire:.42,alto:.62}),
 bicono:(c,q)=>escribir(c,q(1),'BICONO',.27,'#3a3632',{peso:.15,vertical:true}),
 nahuatl:(c,q)=>escribir(c,q(1),'NAHUATL',2.7,'#a86a3c',{peso:.2,contraste:.55,remate:.09,aire:.12,alto:.52}),
 forno:(c,q)=>{ // Boca del horno: arco blanco con el fuego naranja y rojo.
  const o=(x,y)=>q(1)(x-1.45,y);disco(c,o,0,.42,.52,'#f0eee6',0,180);placa(c,o,0,0,1.04,.42,'#f0eee6')
  const f=(x,y)=>q(2)(x-1.38,y);disco(c,f,0,.4,.42,'#d8432b',0,120);disco(c,f,0,.4,.42,'#ee9a2e',120,180);placa(c,f,.04,.02,.76,.38,'#e2602b')
  escribir(c,(x,y)=>q(3)(x+.42,y+.2),'il forno',2.6,'#f4f2ec',{peso:.17,inclina:.2,aire:.09})},
 butcher:(c,q)=>{disco(c,q(1),0,0,.68,'#d9d6cf');disco(c,q(2),0,0,.62,'#211f20');placa(c,q(3),0,-.17,1.16,.34,'#d9d6cf');escribir(c,(x,y)=>q(4)(x,y-.1),'EL BUTCHER',1.04,'#a72b2c',{peso:.2,alto:.2})
  for(const s of [-1,1])cinta(c,q(3),[[s*.2,.24],[-s*.16,.5]],.05,1,'#d9d6cf');cinta(c,q(3),[[-.24,-.32],[.24,-.32]],.05,1,'#a72b2c')},
 mercagan:(c,q)=>{ // La mesa santandereana de un solo trazo, y el nombre debajo.
  cinta(c,(x,y)=>q(1)(x,y+.34),[[-.72,.02],[-.42,.05],[-.24,.3],[-.17,.56],[-.12,.44],[-.03,.44],[.03,.58],[.09,.42],[.2,.34],[.3,.14],[.72,.05]],.05,1,'#2a2625')
  escribir(c,q(1),'mercagan',1.3,'#2a2625',{peso:.12,inclina:.18,aire:.06})},
 monte:(c,q)=>cinta(c,q(1),[[-.62,.1],[-.36,.13],[-.21,.33],[-.15,.55],[-.1,.45],[-.02,.45],[.03,.57],[.08,.43],[.18,.36],[.27,.2],[.62,.13]],.045,1,'#cbb89f'),
 teriyaki:(c,q)=>escribir(c,q(1),'TERIYAKI',2.5,'#b8322f',{peso:.2,contraste:.8,remate:.07,alto:.46,aire:.12}),
 olivia:(c,q)=>escribir(c,q(1),'OLIVIA',2,'#2262b4',{peso:.24,aire:.12}),
 arabe:(c,q)=>escribir(c,q(1),'EL ÁRABE',3.5,'#6b4c39',{peso:.15,contraste:.3,remate:.11,aire:.13}),
 alalma:(c,q)=>{disco(c,q(1),-1.62,.3,.26,'#e8e5dd');for(let i=0;i<3;i++)cinta(c,q(2),[[-1.76,.2+i*.1],[-1.48,.2+i*.1]],.03,1,'#2d2b2c');escribir(c,q(1),'al·alma',2.6,'#e8e5dd',{peso:.1,aire:.22});escribir(c,(x,y)=>q(1)(x+.84,y-.38),'café',.8,'#e8e5dd',{peso:.11,aire:.14})},
 tornamesa:(c,q)=>escribir(c,q(1),'TORNAMESA',2.3,'#c02a28',{peso:.24,aire:.12}),
 braun:(c,q)=>escribir(c,q(1),'braun',2.1,'#efeee9',{peso:.15,aire:.1}),
 murano:(c,q)=>escribir(c,q(1),'Murano',2.5,'#d9d5cc',{peso:.15,contraste:.7,aire:.12}),
 comuna:(c,q)=>escribir(c,q(1),'LACOMUNA',3.1,'#4d4d4d',{peso:.12,aire:.4,alto:.42})
}
