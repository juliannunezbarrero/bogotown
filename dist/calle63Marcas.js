// Avisos de la Calle 63 que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle, feb a nov de
// 2025). Mismo formato de chapineroTreceMarcas.js, a cuyo registro se suman: cintas [ancho, color, puntos] en una caja de alto 1.
import {palabra,centrar} from './zonaTMarcas.js'
import {marcas,deFicha} from './chapineroTreceMarcas.js'
const {cos,sin,PI}=Math,BLANCO='#f4f3ee',NEGRO='#1b1c1e'
const arco=(x,y,rx,ry,a,b,n=6)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// Menos puntos en las curvas; las esquinas de cada letra se quedan.
const ralo=l=>l.map(([g,c,p])=>{const q=[];p.forEach((v,i)=>{const a=q.at(-1),e=p[i+1];if(a&&e){const x=v[0]-a[0],y=v[1]-a[1],X=e[0]-v[0],Y=e[1]-v[1],L=Math.hypot(x,y)*Math.hypot(X,Y);if(!q.salto&&L<.06&&(x*X+y*Y)/L>.7){q.salto=1;return}}q.salto=0;q.push(v)});return [g,c,[...q]]})
export const letras=(...a)=>ralo(palabra(...a)),mover=(l,x,y=0,e=1)=>l.map(([g,c,p])=>[g*e,c,p.map(([a,b])=>[a*e+x,b*e+y])])
const inclinar=(l,k)=>l.map(([g,c,p])=>[g,c,p.map(([a,b])=>[a+b*k,b])])
const lados=l=>[Math.min(...l.flatMap(([,,p])=>p.map(q=>q[0]))),Math.max(...l.flatMap(([,,p])=>p.map(q=>q[0])))]
// Minúsculas de palo seco: ojo de 0,68, ascendentes hasta 1. [avance, ...líneas].
const O=(x=.3)=>arco(x,.34,.3,.34,0,360,8),i=[[.0,.68],[0,0]]
const M={
 a:[.6,O(),[[.6,.68],[.6,0]]],b:[.6,O(),[[0,1],[0,0]]],c:[.5,arco(.32,.34,.32,.34,50,310)],d:[.6,O(),[[.6,1],[.6,0]]],
 e:[.6,[[.02,.36],[.6,.36],...arco(.3,.34,.3,.34,10,315)]],f:[.36,[[.4,1],[.2,.94],[.14,.78],[.14,0]],[[0,.64],[.36,.64]]],h:[.54,[[0,1],[0,0]],[[0,.4],[.14,.64],[.4,.64],[.54,.44],[.54,0]]],
 i:[0,i,[[0,.9],[0,1.02]]],l:[0,[[0,1],[0,0]]],m:[.9,i,[[0,.45],[.12,.66],[.33,.66],[.45,.46],[.45,0]],[[.45,.46],[.57,.66],[.78,.66],[.9,.46],[.9,0]]],
 n:[.54,i,[[0,.42],[.14,.66],[.4,.66],[.54,.46],[.54,0]]],o:[.6,O()],p:[.6,O(),[[0,.68],[0,-.32]]],
 r:[.32,i,[[0,.4],[.12,.62],[.34,.66]]],s:[.46,[[.44,.6],[.22,.68],[.03,.54],[.1,.38],[.38,.3],[.46,.14],[.24,0],[0,.08]]],
 t:[.36,[[.14,.92],[.14,.14],[.22,.02],[.38,.02]],[[0,.66],[.36,.66]]],u:[.54,[[0,.68],[0,.22],[.14,.02],[.4,.02],[.54,.22]],[[.54,.68],[.54,0]]],
 w:[.8,[[0,.68],[.2,0],[.4,.6],[.6,0],[.8,.68]]],y:[.54,[[0,.68],[.28,.04]],[[.56,.68],[.16,-.32]]],z:[.46,[[0,.68],[.46,.68],[0,0],[.46,0]]]
}
M.k=[.5,[[0,1],[0,0]],[[.48,.68],[0,.26]],[[.16,.4],[.5,0]]];M.g=[.6,O(),[[.6,.68],[.6,-.1],[.42,-.32],[.08,-.26]]]
M.ñ=[M.n[0],...M.n.slice(1),[[.06,.86],[.2,.94],[.34,.86],[.48,.94]]]
export function bajas(texto,{g=.18,aire=.2,color,paso=g}){
 const r=[];let x=0
 for(const c of texto){
  if(c===' '){x+=.4;continue}
  if(M[c]){const [av,...l]=M[c];for(const p of l)r.push([g,color,p.map(([a,b])=>[x+a,b])]);x+=av+aire+paso*.45}
  else{const l=palabra(c,{g,color}),[a,b]=lados(l);r.push(...ralo(mover(l,x-a)));x+=b-a+aire+paso*.45}
 }
 return centrar(r,x-aire)
}
const cruz=(a,b,g,c)=>[[g,c,[a,b]]]
Object.assign(marcas,{
 dollarcity:bajas('Dollarcity',{g:.27,aire:.3,color:'#f2b424'}),
 colsubsidio63:[[.2,'#f3b62a',[[-2.3,1.02],[-2.85,.5],[-2.3,-.02]]],...mover(bajas('Colsubsidio',{g:.17,aire:.2,color:BLANCO}),.75,.12,.72)],
 smartfit63:(()=>{const a=bajas('smart',{g:.2,aire:.2,color:BLANCO}),b=bajas('fit',{g:.26,aire:.22,color:'#f08a24'});return [...mover(a,-.95),...mover(b,1.95)]})(),
 // Casino: la estrella de contorno dorado, la tabla negra con el nombre y «Casino» en rojo.
 broadway:[...[0,1,2,3,4].map(k=>{const p=(r,t)=>[r*sin(t*PI/180),1.05+r*cos(t*PI/180)];return [.13,'#f0b83a',[p(1.25,k*72),p(.5,k*72+36),p(1.25,k*72+72)]]}),
  [1.05,'#2a2527',[[-2.75,.98],[2.75,.98]]],...mover(letras('BROADWAY',{g:.2,aire:.2,color:'#f0c9b8'}),0,.6,.76),...inclinar(mover(bajas('Casino',{g:.17,aire:.16,color:'#d8322c'}),.35,-.5,.82),.15)],
 lfb:letras('LFB',{g:.27,aire:.34,ancho:1.35,color:'#e9eaea',remates:.17}),
 futbolera:letras('LA FUTBOLERA',{g:.2,aire:.24,color:'#e9eaea',remates:.09}),
 arizona:letras('ARIZONA BEEF',{g:.24,aire:.2,color:'#c42a2c'}),
 sabor:(()=>{const a=(c,g)=>[...mover(inclinar(bajas('Compañia',{g,aire:.17,color:c,paso:.2}),.12),-.1,.95,.95),...mover(inclinar(bajas('del Sabor',{g,aire:.17,color:c,paso:.2}),.12),.1,-.1,.95)];return [...a('#f0b52c',.36),...a('#c4262c',.2)]})(),
 ktm:[[1.5,'#ee7a22',[[-1.9,.5],[1.9,.5]]],...inclinar(letras('KTM',{g:.24,aire:.2,ancho:1.2,color:NEGRO}),.2)],
 santandereano:inclinar(bajas('El Santandereano',{g:.17,aire:.1,color:'#e2262b'}),.22),
 servimatic:letras('SERVIMATIC',{g:.19,aire:.2,color:BLANCO}),
 cajas:letras('CAJAS AUTOMATICAS',{g:.2,aire:.2,color:BLANCO}),
 // Texaco: estrella blanca sobre disco rojo.
 estrella:[[.62,'#d6232e',arco(0,.5,.3,.3,0,360,10)],...[0,1,2,3,4].map(k=>{const p=t=>[.43*sin(t*PI/180),.5+.43*cos(t*PI/180)];return [.12,BLANCO,[p(k*72),p(k*72+144)]]})],
 edwcar:[[.14,'#3aa54a',[[-2.95,.62],[-2.65,.2],[-2.15,1.02]]],...mover(bajas('edwcar',{g:.17,aire:.16,color:'#4a5054'}),.35)],
 furia:letras('FURIA MOTOS',{g:.22,aire:.18,color:BLANCO}),
 bogotainn:letras('BOGOTA INN',{g:.16,aire:.2,color:BLANCO}),
 parqueadero:letras('PARQUEADERO',{g:.22,aire:.2,color:NEGRO}),
 antonelly:inclinar(bajas('Antonelly',{g:.13,aire:.1,color:BLANCO}),.3),
 claro:bajas('Claro',{g:.15,aire:.2,color:BLANCO}),
 estatal:letras('ESTATAL',{g:.18,aire:.22,color:BLANCO}),
 chorizera:bajas('la chorizera',{g:.2,aire:.16,color:NEGRO}),
 comestibles:letras('COMESTIBLES JR',{g:.18,aire:.2,color:'#ecd9a0'})
})
Object.assign(deFicha,{Dollarcity:'dollarcity','Arizona Beef':'arizona','Compañía del Sabor':'sabor',KTM:'ktm','El Santandereano':'santandereano',Edwcar:'edwcar','Furia Motos':'furia','Bogotá Inn':'bogotainn',Antonelly:'antonelly',Claro:'claro',Estatal:'estatal','Comestibles JR':'comestibles'})
// Los trazos de letra los usa también avenidaBoyacaMarcas.js.
export {marcas,arco}
