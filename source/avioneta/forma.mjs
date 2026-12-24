// Formas de la avioneta compartidas por la malla y la pintura. Metros, nariz a
// -z, +x a la derecha y el suelo en y=0 bajo las ruedas principales.
export const {sin,cos,abs,min,max,hypot,sqrt,PI,floor,atan2,sign}=Math
export const mezcla=(a,b,t)=>a+(b-a)*t
export const paso=(a,b,x)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
export const EJE=1.16 // altura del eje de la hélice
export const RUEDAS={principal:{x:1.27,z:.15,r:.20,w:.135},nariz:{z:-1.72,r:.175,w:.12}}

// Fuselaje: [z, panza, lomo, semiancho, altura del ancho máximo, exponente abajo, exponente arriba].
const S=[
 [-2.690,.985,1.335,.178,1.16,2,2],[-2.684,.900,1.385,.270,1.15,2.1,2.1],[-2.665,.820,1.432,.345,1.14,2.25,2.2],[-2.620,.758,1.472,.398,1.13,2.4,2.35],
 [-2.540,.712,1.522,.436,1.12,2.6,2.5],[-2.400,.678,1.560,.464,1.12,2.8,2.6],[-2.150,.650,1.597,.488,1.12,3,2.7],[-1.800,.625,1.624,.512,1.12,3.2,2.8],
 [-1.420,.605,1.642,.535,1.12,3.4,2.9],[-1.230,.595,1.650,.546,1.12,3.5,3],[-1.200,.594,1.672,.548,1.12,3.5,3.05],[-1.080,.588,1.786,.553,1.12,3.6,3.2],
 [-.940,.580,1.915,.558,1.13,3.6,3.5],[-.820,.575,2.018,.561,1.13,3.7,3.8],[-.730,.570,2.080,.563,1.14,3.7,4],[-.620,.566,2.118,.565,1.14,3.7,4.1],
 [-.450,.562,2.135,.566,1.14,3.8,4.2],[.300,.556,2.138,.566,1.14,3.8,4.2],[.850,.560,2.132,.556,1.14,3.7,4],[1.000,.568,2.112,.548,1.14,3.6,3.8],
 [1.200,.590,2.030,.533,1.14,3.4,3.4],[1.450,.630,1.900,.508,1.15,3.1,3],[1.700,.678,1.788,.478,1.16,2.9,2.8],[1.850,.708,1.744,.458,1.17,2.8,2.7],
 [2.200,.778,1.706,.410,1.20,2.7,2.6],[2.800,.898,1.665,.324,1.26,2.5,2.45],[3.400,1.016,1.632,.238,1.31,2.35,2.3],[4.000,1.128,1.602,.156,1.36,2.2,2.2],
 [4.400,1.196,1.572,.100,1.39,2.1,2.1],[4.560,1.222,1.550,.070,1.40,2,2]
]
export const Z0=S[0][0],Z1=S.at(-1)[0]
// Interpolación monótona entre secciones, para que el lomo no ondule.
export function seccion(z){
 let i=1
 while(i<S.length-1&&S[i][0]<z)i++
 const a=S[i-1],b=S[i],h=b[0]-a[0],t=min(1,max(0,(z-a[0])/h))
 const m=(j,k)=>{
  if(j<=0||j>=S.length-1)return 0
  const p=(S[j][k]-S[j-1][k])/(S[j][0]-S[j-1][0]),q=(S[j+1][k]-S[j][k])/(S[j+1][0]-S[j][0])
  return p*q<=0?0:2*p*q/(p+q)
 }
 return a.map((v,k)=>k?mezcla(v,b[k],t*t*(3-2*t))+h*t*(1-t)*((1-t)*m(i-1,k)-t*m(i,k)):z)
}
export const lomo=z=>seccion(z)[2]
export const panza=z=>seccion(z)[1]
// Semiancho del casco a una altura dada: 0 por encima del lomo.
export function costado(z,y){
 const [,a,b,w,m,nb,nt]=seccion(z),q=y<m?(m-y)/(m-a):(y-m)/(b-m),n=y<m?nb:nt
 return q>=1?0:w*(1-q**n)**(1/n)
}
// Medio anillo de arriba hacia abajo, repartido por longitud de arco.
export function medioAnillo(z,M){
 const [,a,b,w,m,nb,nt]=seccion(z),p=[],N=360,s=[0]
 for(let i=0;i<=N;i++){
  const t=PI/2-PI*i/N,c=max(0,cos(t)),e=sin(t),n=e>=0?nt:nb
  p.push([w*c**(2/n),m+(e>=0?(b-m)*e**(2/n):-(m-a)*(-e)**(2/n))])
  if(i)s.push(s[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 }
 const r=[];let k=0
 for(let j=0;j<=M;j++){
  const q=s[N]*j/M
  while(k<N-1&&s[k+1]<q)k++
  const f=min(1,(q-s[k])/max(1e-9,s[k+1]-s[k]))
  r.push([mezcla(p[k][0],p[k+1][0],f),mezcla(p[k][1],p[k+1][1],f)])
 }
 r[0][0]=r[M][0]=0
 r.largo=s[N];return r
}

// Contornos de las ventanas en proyección lateral (z,y), con esquinas redondas.
export const VENTANAS={
 puerta:{p:[[-.825,1.475],[-.480,1.965],[.150,1.972],[.150,1.455]],r:.06},
 trasera:{p:[[.262,1.462],[.262,1.970],[.725,1.955],[.955,1.560],[.900,1.500]],r:.06},
 parabrisas:{p:[[-1.30,1.664],[-1.185,1.664],[-.945,1.500],[-.640,2.018],[-.680,2.060],[-.70,2.4],[-1.30,2.4]],r:.035},
 luneta:{p:[[1.04,2.4],[1.04,2.055],[1.145,1.930],[1.40,1.735],[1.56,1.715],[1.66,1.76],[1.70,2.4]],r:.04}
}
export const PUERTA={p:[[-.915,1.42],[-.500,2.015],[.205,2.022],[.205,.725],[-.62,.700],[-.905,.93]],r:.07}
export const MALETERO={p:[[1.12,1.52],[1.62,1.50],[1.60,1.02],[1.10,.96]],r:.05}
// Redondear un polígono con arcos (cuadráticas) y muestrearlo parejo.
export function redondear({p,r},sep=.03){
 const sal=[],n=p.length
 for(let i=0;i<n;i++){
  const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n]
  const da=hypot(a[0]-b[0],a[1]-b[1]),dc=hypot(c[0]-b[0],c[1]-b[1]),k=min(r*1.3,da*.48,dc*.48)
  const A=[mezcla(b[0],a[0],k/da),mezcla(b[1],a[1],k/da)],C=[mezcla(b[0],c[0],k/dc),mezcla(b[1],c[1],k/dc)]
  for(let j=0;j<=4;j++){const t=j/4,u=1-t;sal.push([u*u*A[0]+2*u*t*b[0]+t*t*C[0],u*u*A[1]+2*u*t*b[1]+t*t*C[1]])}
  const d=p[(i+2)%n],dd=hypot(d[0]-c[0],d[1]-c[1]),k2=min(r*1.3,dc*.48,dd*.48),B=[mezcla(c[0],b[0],k2/dc),mezcla(c[1],b[1],k2/dc)]
  const q=floor(hypot(B[0]-C[0],B[1]-C[1])/sep)
  for(let j=1;j<=q;j++)sal.push([mezcla(C[0],B[0],j/(q+1)),mezcla(C[1],B[1],j/(q+1))])
 }
 return sal
}
// Distancia con signo a un polígono cerrado: negativa por dentro.
export function distancia(pol,x,y){
 let d=1e9,dentro=false
 for(let i=0,j=pol.length-1;i<pol.length;j=i++){
  const [ax,ay]=pol[j],[bx,by]=pol[i],ex=bx-ax,ey=by-ay,l=ex*ex+ey*ey||1e-12
  const t=min(1,max(0,((x-ax)*ex+(y-ay)*ey)/l))
  d=min(d,hypot(x-ax-t*ex,y-ay-t*ey))
  if(ay>y!==by>y&&x<(bx-ax)*(y-ay)/(by-ay)+ax)dentro=!dentro
 }
 return dentro?-d:d
}

// Perfil NACA 24xx (o simétrico): altura superior e inferior en fracción de cuerda.
export function naca(x,grueso,combado=true){
 const h=5*grueso*(.2969*sqrt(max(0,x))-.126*x-.3516*x*x+.2843*x**3-.1036*x**4)
 const c=combado?(x<.4?.02/.16*(.8*x-x*x):.02/.36*(.2+.8*x-x*x)):0
 return [c+h,c-h]
}
// Ala: borde de ataque, cuerda, altura y grosor a cada envergadura.
export const SEMI=5.5,BISAGRA=.748
export function estacion(s){
 const f=max(0,(s-2.6)/2.9),r=s>5.16?sqrt(max(0,1-((s-5.16)/.345)**2)):1
 const c0=1.63-.50*f,c=c0*(.42+.58*r),le=-.74+.17*f+c0*.30*(1-r)
 return {s,le,c,y:2.115+s*.03-.045*(1-r),g:.12*(1-.10*f)*(.30+.70*r)}
}
export const puntoAla=(s,x,arriba)=>{const e=estacion(s);return [s,e.y+naca(x,e.g)[arriba?0:1]*e.c,e.le+x*e.c]}
export const FLAP=[.60,2.718],ALERON=[2.722,5.06]
// Empenaje: eje de giro recto para mover los dos elevadores en una pieza.
export const COLA={y:1.462,bisagra:4.36,semi:1.70,
 le:s=>3.66+.26*(s/1.7)+(s>1.52?.34*(1-sqrt(max(0,1-((s-1.52)/.185)**2))):0),
 te:s=>s<.24?mezcla(4.56,4.77,(s-.12)/.12):4.77-.05*(s/1.7)-(s>1.52?.12*(1-sqrt(max(0,1-((s-1.52)/.185)**2))):0),
 g:s=>.105*(s>1.52?.35+.65*sqrt(max(0,1-((s-1.52)/.185)**2)):1)}
export const DERIVA={y0:1.50,y1:2.74,
 bisagra:y=>4.50+(y-1.24)*.2055,
 le:y=>{const k=y>2.60?.30*(1-sqrt(max(0,1-((y-2.60)/.145)**2))):0;return 3.72+(y-1.72)*.80+k},
 te:y=>4.50+(y-1.24)*.2055+mezcla(.36,.295,(y-1.24)/1.5)-(y>2.60?.13*(1-sqrt(max(0,1-((y-2.60)/.145)**2))):0),
 g:y=>.105*(y>2.60?.35+.65*sqrt(max(0,1-((y-2.60)/.145)**2)):1)}

// Matrícula en trazos rectos con esquinas cortadas, como la rotulan los talleres.
const LETRAS={
 H:[[[0,0],[0,1]],[[1,0],[1,1]],[[0,.5],[1,.5]]],K:[[[0,0],[0,1]],[[1,1],[0,.42]],[[.32,.60],[1,0]]],'-':[[[.15,.5],[.85,.5]]],
 5:[[[1,1],[0,1],[0,.56],[.78,.56],[1,.40],[1,.18],[.80,0],[0,0]]],1:[[[.2,.80],[.55,1],[.55,0]]],
 8:[[[.2,0],[0,.16],[0,.38],[.2,.53],[0,.68],[0,.86],[.2,1],[.8,1],[1,.86],[1,.68],[.8,.53],[1,.38],[1,.16],[.8,0],[.2,0]],[[.2,.53],[.8,.53]]],
 0:[[[.2,0],[0,.18],[0,.82],[.2,1],[.8,1],[1,.82],[1,.18],[.8,0],[.2,0]]],G:[[[1,.80],[.8,1],[.2,1],[0,.82],[0,.18],[.2,0],[.8,0],[1,.18],[1,.48],[.55,.48]]]
}
export const MATRICULA='HK-5180-G'
const ANCHO=.58,ENTRE=.33,TRAZO=.165
export const largoMatricula=MATRICULA.length*ANCHO+(MATRICULA.length-1)*ENTRE+TRAZO
const segmentos=[...MATRICULA].flatMap((c,i)=>LETRAS[c].flatMap(l=>l.slice(1).map((b,k)=>[l[k],b].map(([x,y])=>[TRAZO/2+i*(ANCHO+ENTRE)+x*ANCHO,TRAZO/2+y*(1-TRAZO)]))))
// Distancia al trazo en alturas de letra: x de 0 a largoMatricula, y de 0 a 1.
export function letrero(x,y){
 if(x<-.1||y<-.1||y>1.1||x>largoMatricula+.1)return 1
 let d=1
 for(const [[ax,ay],[bx,by]] of segmentos){
  const ex=bx-ax,ey=by-ay,t=min(1,max(0,((x-ax)*ex+(y-ay)*ey)/(ex*ex+ey*ey)))
  d=min(d,hypot(x-ax-t*ex,y-ay-t*ey))
 }
 return d-TRAZO/2
}
export const TINTAS={blanco:[221,222,218],rojo:[168,18,28],oro:[232,164,14],tinta:[26,31,38]}
