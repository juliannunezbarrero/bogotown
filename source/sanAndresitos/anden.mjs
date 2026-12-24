// Mercancía, puestos, motos, carros y gente de los San Andresitos (dist/sanAndresitosAnden.js). Idempotente.
//   node source/sanAndresitos/anden.mjs
// Busca el sitio con la calzada, las huellas, los árboles y los paraderos de las celdas: nada pisa la calzada ni una
// esquina, y entre la pared y el puesto siempre queda paso. La mercancía de la puerta corresponde al rubro del local.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fichaDe,localesDe,ruido} from '../../dist/sanAndresitosDatos.js'
import {celdasAndresitos,ladosDe} from '../../dist/sanAndresitos.js'
const {hypot,min,max,atan2,PI,round,floor}=Math,raiz=new URL('../../dist/',import.meta.url)
// En la 38 las celdas son livianas y el tope del 20 % se llena antes: menos motos, que pesan 450 triángulos cada una.
const TOPE={pared:15,calle:7,motos:8,autos:3},celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const lee=c=>{for(const s of ['urbana/','','centro/']){const u=new URL('ciudad/'+s+c+'.bin',raiz);if(existsSync(u))return JSON.parse(gunzipSync(readFileSync(u)))}}
const datos={},vias=[],huellas=[],estorbos=[]
for(const c of new Set(celdasAndresitos.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}))){
 const d=lee(c);if(!d)continue;datos[c]=d
 for(const v of d[0]){v[3]=v[3].map(p=>p.map(q=>q/10));vias.push([v[0]/100,v[2],v[3]])}
 for(const p of d[1]){p[3]=p[3].map(q=>q.map(e=>e/10));huellas.push(p[3])}
 for(const a of d[3])estorbos.push([a[0]/10,a[1]/10,.7]);for(const e of d[5]??[])estorbos.push([e[1]/10,e[2]/10,e[0]===3?4:1.6])
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Distancia al borde de cada calzada cercana: [la propia, la de otra calle].
const calzada=(x,z)=>{const o={};for(const [w,n,l] of vias)for(let k=1;k<l.length;k++){if(min(Math.abs(l[k][0]-x),Math.abs(l[k-1][0]-x))>160)continue;const d=seg(x,z,l[k-1],l[k])-w;if(d<(o[n]??40))o[n]=d}const l=Object.values(o).sort((a,b)=>a-b);return [l[0]??40,l[1]??40]}
const libre=(x,z)=>!huellas.some(r=>Math.abs(r[0][0]-x)<110&&dentro(r,x,z))
const puestos=[],motos=[],autos=[],gente=[],ocupado=[],cuenta={},R=n=>round(n*100)/100
const cabe=(x,z,r)=>!ocupado.some(o=>hypot(o[0]-x,o[1]-z)<o[2]+r)&&!estorbos.some(o=>hypot(o[0]-x,o[1]-z)<o[2]+r)
const suma=(c,t)=>{const k=cuenta[c]??={pared:0,calle:0,motos:0,autos:0};if(k[t]>=(t==='motos'&&c[0]==='-'?4:TOPE[t]))return false;k[t]++;return true}
const deRubro={moda:['ropa','maniquies','ropa'],zapatos:['zapatos'],celulares:['colgados','tablero'],vitrina:['maniquies','tablero','colgados'],cajas:['cajas','cajas']}
const deCalle=['tinto','fruta','empanada','jugo','fruta','tinto','empanada']
const VENDEN=['mujer07','hombre20','mujer14','hombre17','mujer04','hombre05','mujer11','hombre07'],COMPRAN=['oficina06','mujer05','oficinaf04','hombre03','mujer09'],CARGAN=['obrero01','hombre17','hombre20','hombre05']
// Estos muros no tienen locales corrientes: sus puertas van en el modelo.
const CIEGOS=new Set(['principe','azules','amarillas','verdes','fundadores']),frentes=[],todo=[Object.values(datos).flatMap(d=>d[0]),Object.values(datos).flatMap(d=>d[1])],tabla={},angostos={}
for(const c of celdasAndresitos)for(const p of datos[c][1]){
 const f=fichaDe(p[0],c,p[1]);if(!f)continue
 const lados=ladosDe(p,f,todo,null);tabla[p[0]]=lados.filter(l=>l.calle).map(l=>l.i)
 // Andén angosto: ahí los toldos se recogen para no volar sobre la calzada.
 for(const l of lados)if(l.calle){const w=min(...[0,.2,.4,.6,.8,1].map(t=>calzada(l.x+l.u*l.L*t,l.z+l.v*l.L*t)[0]));if(w<2.2)angostos[p[0]+'_'+l.i]=max(0,R(w))}
 for(const l of lados)if(l.calle&&l.L>2.4)frentes.push({c,p,l,f,q:ruido(p[0]%9973,l.i+11)})
}
// Repartidos por toda la zona y no amontonados en la primera cuadra de la lista.
frentes.sort((a,b)=>a.q-b.q)
const en=(l,s,o)=>[l.x+l.u*s+l.v*o,l.z+l.v*s-l.u*o]
// Ancho del andén frente a la pared, medido hasta la calzada; y que la calle de al lado quede lejos (esquina y cebra).
const andenEn=(l,s)=>{const [d,otra]=calzada(...en(l,s,0));return otra>d+5.5&&d<12?d:0}
for(const {p,l,q,f} of frentes)if(!CIEGOS.has(f.k))for(const [j,k] of localesDe(p[0],l).entries()){
 if(!deRubro[k.rubro]||ruido(p[0]%997+j,l.i)>.4)continue
 const [x,z]=en(l,k.s,.12),W=andenEn(l,k.s),t=deRubro[k.rubro][(j+floor(q*9))%deRubro[k.rubro].length];if(W<2.6||!libre(...en(l,k.s,.7))||!cabe(x,z,.75))continue
 const c=celdaDe(x,z);if(!celdasAndresitos.includes(c)||!suma(c,'pared'))continue
 puestos.push([R(x),R(z),R(l.u),R(l.v),1,floor(ruido(x,z)*9e4),t]);ocupado.push([x,z,.8])
}
for(const {p,l,q} of frentes)for(let s=3;s<l.L-2;s+=6.5){
 // La vía no siempre va paralela a la fachada: el puesto se alinea con el sardinel de ese punto.
 const W=andenEn(l,s);if(W<3.4)continue
 const turno=ruido(s+p[0]%991,l.i+3),c0=en(l,s,W-.5),d=calzada(...c0)[0];if(d<.4||d>.9)continue
 const c=celdaDe(...c0);if(!celdasAndresitos.includes(c))continue
 if(turno<.34){
  if(!cabe(...en(l,s,W-.9),1.1)||!libre(...c0)||!suma(c,'calle'))continue
  const [x,z]=c0,k=puestos.length;puestos.push([R(x),R(z),R(l.u),R(l.v),-1,floor(ruido(x,z)*9e4),deCalle[cuenta[c].calle%7]]);ocupado.push([...en(l,s,W-.9),1.2])
  const [X,Z]=en(l,s+1.15,W-.85),[A,B]=en(l,s-.3,W-2);gente.push({x:R(X),z:R(Z),a:R(atan2(-l.v,l.u)),modelo:VENDEN[k%8],gesto:['atiende','arma','atiende'][k%3]});if(k%3)gente.push({x:R(A),z:R(B),a:R(atan2(l.v,-l.u)),modelo:COMPRAN[k%5],gesto:'lleva'})
 }else if(turno<.72){
  const n=2+floor(turno*50)%3,g=atan2(l.nx,-l.nz)
  for(let i=0;i<n;i++){const [x,z]=en(l,s+i*.95-1,W-1.35);if(calzada(x,z)[0]<1.05||!libre(x,z)||!cabe(x,z,.4)||W<3.9||!suma(c,'motos'))continue;motos.push([R(x),R(z),R(g+(ruido(x,z)-.5)*.3+.35)]);ocupado.push([x,z,.5])}
 }else if(turno<.86&&W>=4.3){
  const [x,z]=en(l,s,W-1.25);if(calzada(x,z)[0]<1.1||![-2.4,0,2.4].every(k=>libre(...en(l,s+k,W-1.25))&&cabe(...en(l,s+k,W-1.25),1)&&calzada(...en(l,s+k,W-1.25))[0]>1.02)||!suma(c,'autos'))continue
  autos.push([R(x),R(z),R(atan2(l.u,-l.v)+(turno<.8?0:PI))]);for(const k of [-2.4,0,2.4])ocupado.push([...en(l,s+k,W-1.25),1.1])
 }
}
// Peatones y zorras: van y vienen por la mitad libre del andén.
let turno=0
for(const {p,l,q} of frentes){
 if(l.L<9||q>.75)continue
 const W=min(andenEn(l,1.5),andenEn(l,l.L-1.5));if(W<2.4)continue
 for(const o of [W*.45,W*.55,W*.38,W*.62]){
  const pts=Array.from({length:round(l.L-2)},(_,i)=>en(l,1+i,o));if(!pts.every(a=>libre(...a)&&calzada(...a)[0]>.6&&cabe(...a,.3)))continue
  const i=turno++,zorra=i%4===0,[a,b]=[pts[0],pts.at(-1)],r=i%2?[...a,...b]:[...b,...a];gente.push({x:R(r[0]),z:R(r[1]),a:0,modelo:zorra?CARGAN[i%4]:i%2?COMPRAN[i%5]:VENDEN[i%8],ruta:r.map(R),zorra});break
 }
}
// Parqueadero de Providencia sobre la Calle 9: dos filas, baranda hacia el andén y la entrada con su espacio.
const A=[-1728.4,8608.7],u=[.961,.276],P=(s,d)=>[R(A[0]+u[0]*s-u[1]*d),R(A[1]+u[1]*s+u[0]*d)],giro=atan2(u[1],u[0]),fila=(s0,s1,d,a)=>{const l=[];for(let s=s0;s<=s1;s+=2.75)l.push([...P(s,d),R(a),ruido(s,d)<.7]);return l}
const rejas=[[...P(1,.6),...P(17,.6)],[...P(17,.6),...P(33,.6)],[...P(43,.6),...P(55,.6)]]
const estacionados=[{id:'providencia',peatonal:P(28,20),sitios:[...fila(3,31,3.6,giro),...fila(3,52,15.6,giro+PI)]},{id:'anden',sitios:autos}]
writeFileSync(new URL('sanAndresitosAnden.js',raiz),`// Lo escribe source/sanAndresitos/anden.mjs: frentes a la calle de cada predio, mercancía y puestos [x,z,u,v,lado,semilla,puesto], motos [x,z,rumbo], barandas,
// carros quietos [x,z,rumbo,ocupado] y la gente que mueve vendedores.js.
export const frentes=${JSON.stringify(tabla)}
// Metros de andén donde hay menos de 2,2.
export const angostos=${JSON.stringify(angostos)}
${Object.entries({puestos,motos,rejas,estacionados,genteAndresitos:gente}).map(([k,l])=>`export const ${k}=[\n${l.map(e=>' '+JSON.stringify(e)).join(',\n')}\n]`).join('\n')}
`)
console.log({puestos:puestos.length,motos:motos.length,autos:autos.length,gente:gente.length,rutas:turno},cuenta)
