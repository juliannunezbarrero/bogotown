// Montearroyo, arriba de la Séptima por la Calle 140: portería, torres de ladrillo en la ladera, casas grandes de arriba, muros de
// contención, canchas y bosque. Las fichas salen de source/montearroyo/datos.py.
// Sólo exteriores por tipo de edificio. Las piezas comunes son de barriosLadera.js; aquí van la portería y las canchas.
import * as datos from './montearroyoDatos.js'
import {barrio} from './barriosLadera.js'
const {cos,sin,PI,round,abs}=Math,b=barrio(datos),{porteria,pergola,canchas}=datos,LAD='ladrilloFoto'
const celdaDe=(x,z)=>round(x/256)+'_'+round((z+115)/256),CP=celdaDe(porteria[0],porteria[1]),CG=celdaDe(pergola[0],pergola[1])
export const {celdas:celdasMontearroyo,sustituye}=b
export function arboladoOnce(id,d){
 b.arboladoOnce(id,d)
 // Sin matas del mapa dentro de una cancha.
 for(const [x,z,t,w,l] of canchas[id]??[]){const fuera=([X,Z])=>abs((X-x)*cos(t)+(Z-z)*sin(t))>w/2+1.8||abs((Z-z)*cos(t)-(X-x)*sin(t))>l/2+1.8;for(let i=d[3].length-1;i>=0;i--)if(!fuera(d[3][i]))d[3].splice(i,1)}
}
// Punto (s a lo largo de la cumbrera, o a lo ancho) de una pieza girada.
const en=(x,z,t)=>(s,o)=>[x+cos(t)*s-sin(t)*o,z+sin(t)*s+cos(t)*o]
const apoyos=()=>{const w=porteria[5]+3.05,L=porteria[3]/2-.35;return [-L,-w,w,L]}
// Bóveda de madera a través de la vía, sobre pilares de ladrillo, y cabina de ladrillo y vidrio del lado de la Séptima (feb 2025).
function boveda(l,n,altura,T){
 const [x,z,t,largo,ancho]=porteria,q=en(x,z,t),base=altura(x,z),rgb=c=>new T.Color(c),L=largo/2+.5,W=ancho/2,ALTO=5,F=1.35,N=n===2?8:4
 const P=(s,y,o)=>{const [X,Z]=q(s,o);return [X,base+y-altura(X,Z),Z]},arco=(k,r=0)=>{const a=PI*k/N;return [ALTO+(F-r)*sin(a),-(W-r)*cos(a)]},m=n?'solid':'urbano',uv=n?[0,0,0,1,1,1,1,0]:[0,-2,0,-2,0,-2,0,-2],teja=rgb('#6f6258'),madera=rgb('#7a5236')
 for(let k=0;k<N;k++){const [y,o]=arco(k),[Y,O]=arco(k+1);l.face(m,[P(L,y,o),P(-L,y,o),P(-L,Y,O),P(L,Y,O)],teja.clone().multiplyScalar(.86+.05*(k%3)),uv);if(n===2){const [c,d]=arco(k,.16),[C,D]=arco(k+1,.16);l.face(m,[P(-L,c,d),P(L,c,d),P(L,C,D),P(-L,C,D)],madera,uv);for(const [s,g] of [[L,1],[-L,-1]]){const r=[P(s,c,d),P(s,y,o),P(s,Y,O),P(s,C,D)];l.face(m,g>0?r:r.reverse(),madera,uv)}}}
 if(n<2)return
 // Cercha de cada testero, vigas de borde y pilares.
 for(const s of [L-.1,-L+.1,0]){l.rod('solid',madera,P(s,ALTO+.04,-W),P(s,ALTO+.04,W),.09,.09,4);for(let k=1;k<N;k++){const [y,o]=arco(k,.1);l.rod('solid',madera,P(s,ALTO+.04,-W+2*W*k/N),P(s,y,o),.05,.05,4)}}
 for(const o of [-W+.12,W-.12])l.rod('solid',madera,P(-L,ALTO-.02,o),P(L,ALTO-.02,o),.13,.13,4)
 const lad=rgb('#b3664a');for(const s of apoyos())for(const o of [-W+.4,W-.4]){const [X,Z]=q(s,o),y0=-.4,y1=base+ALTO-.1-altura(X,Z);l.box(LAD,lad,X,(y0+y1)/2,Z,.52,y1-y0,.52,t)}
 // Cabina entre los dos primeros pilares.
 const [a,c]=apoyos(),e=a+.55,f=c-.55,g=W-.9,vid=rgb('#5d6f74'),lado=(s,o,S,O)=>{const A=(y,Y,m,c,u)=>l.face(m,[P(s,y,o),P(s,Y,o),P(S,Y,O),P(S,y,O)],c,u);A(-1,1,LAD,lad,[0,0,0,.6,.9,.6,.9,0]);A(1,2.35,'glass',vid,[2,-1024,2,-1023,1,-1023,1,-1024]);A(2.35,2.7,'solid',rgb('#d9d5ca'),[0,0,0,1,1,1,1,0])}
 lado(f,g,e,g);lado(e,-g,f,-g);lado(f,-g,f,g);lado(e,g,e,-g);l.face('solid',[P(e,2.7,-g),P(e,2.7,g),P(f,2.7,g),P(f,2.7,-g)],rgb('#8f8578'),[0,0,0,1,1,1,1,0])
}
// Pérgola de cuatro pilares de ladrillo con losa.
function sombra(l,n,altura,T){
 const [x,z,t]=pergola,q=en(x,z,t),h=2.75,c=s=>new T.Color(s),base=altura(x,z);const P=(s,y,o)=>{const [X,Z]=q(s,o);return [X,base+y-altura(X,Z),Z]},m=n?'solid':'urbano',uv=n?[0,0,0,1,1,1,1,0]:[0,-2,0,-2,0,-2,0,-2],r=[[-3.3,-1.45],[3.3,-1.45],[3.3,1.45],[-3.3,1.45]]
 for(let k=0;k<4;k++){const [a,e]=r[k],[A,E]=r[(k+1)%4];l.face(m,[P(a,h-.15,e),P(a,h+.12,e),P(A,h+.12,E),P(A,h-.15,E)],c('#6b655e'),uv)}
 l.face(m,[...r].reverse().map(([a,e])=>P(a,h+.12,e)),c('#77716a'),uv);l.face(m,r.map(([a,e])=>P(a,h-.15,e)),c('#57524c'),uv);if(n<2)return
 for(const s of [-2.7,2.7])for(const o of [-1,1]){const [X,Z]=q(s,o),y=base-altura(X,Z)+h-.15;l.box(LAD,c('#b3664a'),X,(y-.4)/2,Z,.42,y+.4,.42,t)}
}
// Cancha de tenis: piso sobre el terreno, líneas y malla de fondo; `borde`, si lo de afuera de las líneas va de otro color.
export function cancha(l,n,[x,z,t,w,d,piso='#b9683f',borde],T){
 const q=en(x,z,t),P=(s,o,y)=>{const [X,Z]=q(s,o);return [X,y,Z]},c=s=>new T.Color(s),uv=[0,0,0,1,1,1,1,0],m=n?'solid':'urbano',u=n?uv:[0,-2,0,-2,0,-2,0,-2],I=n?3:1,K=n?6:2
 const paño=(a,b,e,f,y,col)=>l.face(m,[P(a,f,y),P(b,f,y),P(b,e,y),P(a,e,y)],col,u)
 for(let i=0;i<I;i++)for(let k=0;k<K;k++)paño(-w/2+w*i/I,-w/2+w*(i+1)/I,-d/2+d*k/K,-d/2+d*(k+1)/K,.17,c(borde??piso))
 const A=4.115,B=10.8;if(borde)for(let k=0;k<K;k++)paño(-A,A,-B+2*B*k/K,-B+2*B*(k+1)/K,n?.185:.25,c(piso))
 if(n<2)return
 const bl=c('#f2efe6'),raya=(a,b,e,f)=>{const N=Math.ceil(Math.max(b-a,f-e)/4);for(let i=0;i<N;i++)b-a>f-e?paño(a+(b-a)*i/N,a+(b-a)*(i+1)/N,e,f,.2,bl):paño(a,b,e+(f-e)*i/N,e+(f-e)*(i+1)/N,.2,bl)}
 for(const s of [-A,A])raya(s-.04,s+.04,-B,B);for(const o of [-B,B])raya(-A,A,o-.04,o+.04);for(const o of [-6.4,6.4])raya(-A,A,o-.04,o+.04)
 const gris=c('#4b5450');for(const s of [-5,5])l.rod('solid',gris,P(s,0,.1),P(s,0,1.1),.05,.05,4);l.face('solid',[P(-5,0,.25),P(-5,0,1),P(5,0,1),P(5,0,.25)],c('#2c3330'),uv);l.face('solid',[P(5,0,.25),P(5,0,1),P(-5,0,1),P(-5,0,.25)],c('#2c3330'),uv)
 for(const s of [-w/2-.3,w/2+.3])for(let k=0;k<=6;k++){const o=-d/2+d*k/6;l.rod('solid',gris,P(s,o,0),P(s,o,3),.035,.035,3);if(k<6)for(const y of [1.5,3])l.rod('solid',gris,P(s,o,y),P(s,o+d/6,y),.025,.025,3)}
}
export function murosInstitucionales(id,rect){
 b.murosInstitucionales(id,rect)
 if(id===CP){const [x,z,t,,ancho]=porteria,q=en(x,z,t),a=apoyos();for(const s of a)for(const o of [-1,1])rect(...q(s,o*(ancho/2-.4)),.52,.52,t);rect(...q((a[0]+a[1])/2,0),a[1]-a[0]-1.1,ancho-1.8,t)}
 if(id===CG){const q=en(...pergola);for(const s of [-2.7,2.7])for(const o of [-1,1])rect(...q(s,o),.42,.42,pergola[2])}
}
export function* dibujar(l,t,n,d,altura,T,mats){
 yield* b.dibujar(l,t,n,d,altura,T,mats)
 if(t.id===CP)boveda(l,n,altura,T)
 if(t.id===CG)sombra(l,n,altura,T)
 for(const c of canchas[t.id]??[])cancha(l,n,c,T)
}
