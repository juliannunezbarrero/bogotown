// Guaymaral, al occidente de la Autopista Norte y al norte de la Calle 201: potreros y cultivos, vías rurales sin andén con su
// berma, trochas de tierra, vallados y cercas vivas. El aeropuerto va aparte, en guaymaral.js.
// Los datos salen de source/guaymaralZona/campo.py.
import {campo,humedal,picaderos} from './guaymaralZonaCampo.js'
import {repartir,triangulos,superficie,esquina,base} from './ladoAire.js'
import {vallado} from './boyacaNorte.js'
import {crear,dibujarConjunto} from './colegiosNorte.js'
import {campus,cementerios} from './guaymaralZonaDatos.js'
import {piezas} from './guaymaralZonaPiezas.js'
import {altura,cargarPagina} from './relieve.js'
const {hypot,min,max,abs,ceil,floor,round,sin,cos}=Math
// Colegios, universidades y cementerios: los arma colegiosNorte.js con los datos de aquí.
const lotes=Object.assign(crear(campus,2999230001,'guaymaralCampus'),{propias:piezas})
const jardines=crear(cementerios,2999235001,'guaymaralJardines')
export const {parqueaderos}=lotes,sitios=campus,edificios=[...lotes.edificios,...jardines.edificios],sustituye=id=>lotes.sustituye(id)||jardines.sustituye(id)
// Pisos de los cultivos: [material, color, metros por repetición, clave, tierra suelta].
const pisos=[
 ['old',0x76604f,5.3,'zonaArada',1],['grass',0x567c52,7,'zonaOscuro'],['grass',0xa9a765,7,'zonaSeco'],['grass',0xd0ab6c,7,'zonaOcre'],['old',0xeee2cb,4.7,'zonaRecebo',1]
]
const SUELTA=-32768 // la misma corrida de ciudad.js: le dice a suelos.js que es tierra y no concreto
// Ejes rurales de la celda en metros: [semiancho, de tierra, [x,z,...]].
const ejes=new Map(Object.entries(campo).map(([id,o])=>{const [X,Z]=esquina(id);return [id,(o.e??[]).map(([w,t,...r])=>[w/100,t,r.map((v,i)=>v/10+(i%2?Z:X))])]}))
function distancia(r,x,z){
 let d=1e9
 for(let k=2;k<r.length;k+=2){const a=r[k-2],b=r[k-1],u=r[k]-a,v=r[k+1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));d=min(d,hypot(x-a-t*u,z-b-t*v))}
 return d
}
const deTierra=(id,x,z)=>ejes.get(id)?.some(([,t,r])=>t&&distancia(r,x,z)<1.2)

// --- Humedal Guaymaral: un solo espejo a lo largo de sus brazos -----------------------------------------
// El agua va plana en la laguna y baja hacia ella por los brazos. Cada orilla se busca en el relieve: la lámina entra bajo el
// pasto hasta donde el suelo ya la tapa, así que el borde es el del terreno y no el de una cinta.
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
// Filas cada 6 m con su normal.
const brazos=humedal.map(e=>{
 const q=[];for(let i=1;i<e.length;i++){const [a,b]=[e[i-1],e[i]],m=ceil(hypot(b[0]-a[0],b[1]-a[1])/6);for(let k=i>1?1:0;k<=m;k++)q.push([0,1,2].map(c=>a[c]+(b[c]-a[c])*k/m))}
 const n=q.map((_,i)=>{const a=q[max(0,i-2)],b=q[min(q.length-1,i+2)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
 return q.map(([x,z,w],i)=>({x,z,w:w*(.78+.5*(.5+.27*sin(x*.11+1.9*sin(z*.05))+.23*sin(z*.17-1.3*sin(x*.06)))),n:n[i]}))
})
const mojadas=new Set(brazos.flat().flatMap(q=>[-22,0,22].flatMap(s=>[celdaDe(q.x+q.n[0]*s,q.z+q.n[1]*s)])))
let cargando,listo
export async function prepararCelda(id){
 if(lotes.celdasColegios.has(id))await lotes.prepararCelda(id)
 if(!mojadas.has(id)||listo)return
 cargando??=Promise.all([...new Set(brazos.flat().flatMap(q=>[-30,30].flatMap(s=>[-30,30].map(t=>round((q.x+s)/768)+','+round((q.z+t+115)/768)))))].map(p=>{const [u,v]=p.split(',');return cargarPagina(u*768,v*768-115)}))
 try{await cargando;nivelar()}catch{cargando=null}
}
export function nivelar(){
 const fondo=q=>max(...[-.7,-.35,0,.35,.7].map(t=>altura(q.x+q.n[0]*q.w*t,q.z+q.n[1]*q.w*t)))+.14
 const laguna=brazos[0].map(fondo).sort((a,b)=>a-b),nivel=laguna[floor(laguna.length*.5)]
 for(const [b,e] of brazos.entries()){
  // Los brazos bajan hacia la laguna: nunca por debajo de su lecho, sin subir aguas abajo y sin saltos de más de 4 %. El
  // primero viene desde la laguna; los demás, desde arriba, y terminan al nivel donde le llegan. El quinto es el Canal de Torca,
  // que va aparte y baja de la Autopista hacia el norte.
  const fin=b===4?-99:b===3?min(...brazos[0].slice(24,40).map(q=>q.y)):b?brazos[0].at(-1).y:nivel,y=e.map(fondo).map(v=>b===3?fin:max(v,fin));if(!b)y.reverse()
  for(let i=y.length-2;i>=0;i--)y[i]=max(y[i],y[i+1])
  for(let i=1;i<y.length;i++)y[i]=max(y[i],y[i-1]-.24)
  if(!b)y.reverse()
  e.forEach((q,i)=>{
   q.y=y[i];q.o=[-1,1].map(s=>{
    // Orilla seca: donde el suelo ya pasa del agua. Si no hay barranco cerca, la lámina se hunde al final de su ancho.
    const T=t=>altura(q.x+q.n[0]*s*t,q.z+q.n[1]*s*t);let d=q.w*.8;while(d<q.w+9&&T(d)<q.y+.12)d+=.75
    const seco=T(d)>=q.y+.12;if(!seco)d=q.w+1.2*azar(q.x,q.z,s+3)
    return {s,d:d+(seco?.8:0)}
   })
  })
  // La orilla no salta de una fila a otra: se promedia con sus vecinas y se vuelve a mirar si ahí el suelo la tapa.
  for(let r=0;r<4;r++)for(const j of [0,1]){const d=e.map((_,i)=>(e[max(0,i-1)].o[j].d+2*e[i].o[j].d+e[min(e.length-1,i+1)].o[j].d)/4);e.forEach((q,i)=>q.o[j].d=d[i])}
  for(const q of e)for(const o of q.o){const h=altura(q.x+q.n[0]*o.s*o.d,q.z+q.n[1]*o.s*o.d);o.seco=h>=q.y+.05;o.y=o.seco?q.y:h-.25}
 }
 listo=true
}
export const espejo=()=>listo?brazos:null
const LECHO=0x2c3a30,FANGO=0x5b6a42,JUNCO=[0x5f7d3c,0x7d8a47,0x8a8c4c]
function* agua(b,id,n,mats){
 if(!listo||!mojadas.has(id))return
 const P=(q,s,d,y)=>{const x=q.x+q.n[0]*s*d,z=q.z+q.n[1]*s*d;return [x,y-altura(x,z),z]},paso=n===2?1:n?4:6
 for(const e of brazos)for(let i=paso,k=0;i-paso<e.length-1;i+=paso){
  const A=e[i-paso],B=e[min(i,e.length-1)];if(celdaDe((A.x+B.x)/2,(A.z+B.z)/2)!==id)continue
  for(const j of [0,1]){
   const s=j?1:-1,a=A.o[j],c=B.o[j],tira=(m,co,y,uv)=>{for(const [p,r] of [[0,.8],[.8,1]]){const Y=(q,o,t)=>(t===1?o.y:q.y)+y,q=[P(A,s,a.d*p,Y(A,a,p)),P(A,s,a.d*r,Y(A,a,r)),P(B,s,c.d*r,Y(B,c,r)),P(B,s,c.d*p,Y(B,c,p))];if(s<0)q.reverse();b.face(m,q,co,uv?q.flatMap(p=>[p[0],p[2]]):undefined)}}
   tira('solid',LECHO,-.05)
   if(mats?.estanque)tira('estanque',0xffffff,0,true)
   if(!n||n===1&&e===brazos[4])continue
   // Orilla de barro y pasto mojado, de ancho desigual, desde dentro del agua hasta el prado.
   const f=(q,o)=>[P(q,s,o.d-1.4-1.6*azar(q.x,q.z,j),q.y-.25),P(q,s,o.d+1.2+2.4*azar(q.z,q.x,j),altura(q.x+q.n[0]*s*(o.d+1.2+2.4*azar(q.z,q.x,j)),q.z+q.n[1]*s*(o.d+1.2+2.4*azar(q.z,q.x,j)))+.13)]
   const [u,v]=[f(A,a),f(B,c)],q=[u[0],u[1],v[1],v[0]];if(s<0)q.reverse();b.face('grass',q,FANGO,q.flatMap(p=>[p[0]/6.3,p[2]/6.3]))
   // Juncos y totoras en manchones.
   const t=n===2?e===brazos[4]?3:7:0;for(let h=0;h<t;h++){
    const g=(h+azar(A.x,A.z,h+j*9))/t,d=(a.d+(c.d-a.d)*g)-1.6+2.6*azar(A.z,A.x,h+j*9),x=A.x+(B.x-A.x)*g+A.n[0]*s*d,z=A.z+(B.z-A.z)*g+A.n[1]*s*d
    if(sin(x*.11+2*sin(z*.07))+.5*sin(z*.19)<-.35)continue
    const co=JUNCO[floor(azar(x,z)*3)],H=1.2+1.1*azar(x,z,1),hojas=e===brazos[4]?3:5
    for(let r=0;r<hojas;r++){const w=azar(x,z,2)*6.3+r*2.4,l=.25+.3*azar(x,z,3+r),G=.035;b.face('solid',[[x-sin(w)*G,-.1,z+cos(w)*G],[x+sin(w)*G,-.1,z-cos(w)*G],[x+cos(w)*l,H*(.75+.25*azar(x,z,9+r)),z+sin(w)*l]],co)}
   }
  }
  if(++k%4===0)yield
 }
}

// El suelo de base es pasto en toda la zona, también debajo de bosques y canchas: donde el relieve asoma entre sus caras no se
// ve concreto. Al oriente llega hasta el eje de la calzada occidental de la Autopista y al sur hasta la Calle 201.
const enZona=(x,z)=>x<-3856+(z+9728)*.3205&&z<(x<-6085?-9735:x<-5638?-9735-(x+6085)*.44:-9937-(x+5638)*.4706)
export const pradoBase=id=>campo[id]?enZona:null

// Un solo tono de pasto en toda la zona. Va por cuadro y no por celda, para que el cambio con los potreros vecinos caiga debajo de la
// Autopista, la Calle 201, la Calle 235 o la Carrera 120, y no en línea recta por la mitad de un potrero.
const PRADO=['grass',0x99d49d,7,'zonaPasto'],enPrado=(x,z)=>enZona(x,z)&&x>-8646+(z+9715)*.2172&&z>(x<-6363?-13160-(x+7226)*.161:-13299-(x+6363)*.615)
const preparados=new WeakMap()
export function pisoCentro(i,j,T){
 const id=i+'_'+j,o=campo[id]??(suyas.has(id)?{}:null);if(!o)return null
 let clase,paso,lado
 const [X,Z]=esquina(id)
 return {
  // Cada cuadro cubierto del todo cambia el material del piso; en la orilla del cultivo se tiende el recorte exacto.
  *preparar(n,b){
   paso=n===2?4:n?8:16;lado=256/paso;clase=new Int8Array(lado*lado).fill(-1)
   const piezas=new Map(),area=new Float32Array(lado*lado*pisos.length);let k=0
   for(const [c,...anillos] of o.p??[])for(const t of triangulos(T,anillos.map(r=>r.map((v,q)=>v/10+(q%2?Z:X))))){
    repartir(t,paso,X,Z,lado,(r,a,e)=>{const s=abs(superficie(r)),q=a*lado+e;if(s<.01)return;area[q*pisos.length+c]+=s;let l=piezas.get(q);if(!l)piezas.set(q,l=[]);l.push(c,r)})
    if(++k%12===0)yield
   }
   // A media distancia y lejos basta el cuadro que más pesa.
   for(let q=0;q<clase.length;q++)for(let c=0;c<pisos.length;c++)if(area[q*pisos.length+c]>paso*paso*(n===2?.997:.5)){clase[q]=c;piezas.delete(q)}
   if(n===2)preparados.set(b,piezas)
  },
  suelo(x,z,monte){if(!clase)return null;const c=clase[((x-X)/paso|0)*lado+((z-Z)/paso|0)];return c>=0?pisos[c]:monte&&enPrado(x,z)?PRADO:null},
  bordes:b=>b,omitir:()=>false,calzada:(nombre,x,z)=>!!deTierra(id,x,z)
 }
}

export function arboladoOnce(id,d){
 if(d.guaymaralZona)return
 d.guaymaralZona=true;const previos=new Set(d[3]),tono=d[0].tonoPasto;lotes.arboladoOnce(id,d);d[0].tonoPasto=tono
 // Los cementerios conservan sus vías y sus árboles; sólo cambian las capillas.
 if(jardines.celdasColegios.has(id)){
  const quita=new Set(cementerios.flatMap(c=>c.quita));d[1]=d[1].filter(p=>!quita.has(p[0]))
  for(const e of jardines.edificios){const n=e.p.length;if(celdaDe(e.p.reduce((s,p)=>s+p[0],0)/n,e.p.reduce((s,p)=>s+p[1],0)/n)===id)d[1].push([e.id,e.q,5,e.p.map(p=>[...p]),[]])}
 }
 const o=campo[id];if(!o)return
 const [X,Z]=esquina(id),rurales=ejes.get(id)
 // Uno de cada ocho se ve también a media distancia y de lejos.
 const a=o.a??[];for(let k=0;k<a.length;k+=4)d[3].push(k/4%8?[a[k]/10+X,a[k+1]/10+Z,a[k+2],a[k+3],undefined,'campo']:[a[k]/10+X,a[k+1]/10+Z,a[k+2],a[k+3]])
 // Donde va un invernadero no quedan las casas genéricas que el Catastro ponía debajo.
 for(const q of naves)d[1]=d[1].filter(p=>!dentroDe(q.r,p[3].reduce((v,c)=>v+c[0],0)/p[3].length,p[3].reduce((v,c)=>v+c[1],0)/p[3].length))
 if(id===celdaDe(...isla))for(const z of d[2])if(z[0]===2&&dentroDe(ISLA,z[1].reduce((v,p)=>v+p[0],0)/z[1].length,z[1].reduce((v,p)=>v+p[1],0)/z[1].length))z[2]='mapa'
 // El agua del mapa que ya cubre el espejo de aquí: queda para el mapa, pero no se dibuja dos veces.
 if(mojadas.has(id))for(const z of d[2])if((z[0]===3&&z[1].some.bind(z[1])||(z[0]===9||z[0]===10)&&z[1].every.bind(z[1])||(()=>false))(([x,q])=>brazos.some(e=>e.some(p=>hypot(p.x-x,p.z-q)<p.w+14))))z[2]='humedal'
 // Celdas al tope a media distancia: los árboles que se agregan sólo se ven de cerca.
 if(o.m)for(const p of d[3])if(!previos.has(p)&&!p[5])p[5]='campo'
 if(!rurales.length)return
 for(const v of d[0]){const q=v[3][v[3].length>>1];if(v[2]!=='Vía de servicio'&&deTierra(id,q[0],q[1]))v[0]=min(v[0],280)}
 // Las vías rurales no llevan andén ni sardinel. Se quedan los de la 201 y la Autopista.
 const otras=d[0].filter(v=>/^(Calle 201|Avenida Carrera 45|Conector)$/.test(v[2])).map(v=>[v[0]/100,v[3].flat()])
 if(d[4]){
  const [i]=id.split('_').map(Number),u=d[4][0]?.[0]&&abs(d[4][0][0][0]-i*256)>1500?.1:1
  const fuera=(a,b)=>{const x=(a[0]+b[0])/2*u,z=(a[1]+b[1])/2*u;return rurales.some(([,,r])=>distancia(r,x,z)<6.5)&&!otras.some(([w,r])=>distancia(r,x,z)<w+1.6)}
  d[4]=d[4].flatMap(r=>{const partes=[[]];for(let q=0;q<r.length;q++){partes.at(-1).push(r[q]);if(q+1<r.length&&fuera(r[q],r[q+1]))partes.push([])}return partes.filter(t=>t.length>1)})
 }
}

// Franja a lo largo de un eje, entre d y D metros a su izquierda, con la cota de cada orilla.
function franja(b,r,d,D,y,Y,c,largo){
 const n=r.length/2,L=[]
 for(let i=0;i<n;i++){
  const a=max(0,i-1),e=min(n-1,i+1);let u=r[2*e]-r[2*a],v=r[2*e+1]-r[2*a+1];const l=hypot(u,v)||1;u/=l;v/=l
  L.push([r[2*i]-v*d,r[2*i+1]+u*d,r[2*i]-v*D,r[2*i+1]+u*D])
 }
 for(let i=1;i<n;i++){
  const A=L[i-1],B=L[i],m=ceil(hypot(r[2*i]-r[2*i-2],r[2*i+1]-r[2*i-1])/largo)||1
  const P=(t,k,h)=>[A[k]+(B[k]-A[k])*t,h,A[k+1]+(B[k+1]-A[k+1])*t]
  for(let k=0;k<m;k++){const s=k/m,e=(k+1)/m,q=[P(s,2,Y),P(e,2,Y),P(e,0,y),P(s,0,y)];b.face('old',q,c,q.flatMap(p=>[p[0]/4.7,p[2]/4.7+SUELTA]))}
 }
}
// Invernadero de plástico: naves en fila a lo largo del lado mayor, con cubierta de dos caídas y costados más opacos.
const naves=Object.entries(campo).flatMap(([id,o])=>{const [X,Z]=esquina(id);return (o.i??[]).map(r=>({id,r:[0,2,4,6].map(k=>[r[k]/10+X,r[k+1]/10+Z])}))})
function invernadero(b,r,n){
 const L=(p,q)=>hypot(p[0]-q[0],p[1]-q[1]);if(L(r[0],r[1])<L(r[1],r[2]))r=[r[1],r[2],r[3],r[0]]
 if((r[1][0]-r[0][0])*(r[2][1]-r[1][1])-(r[1][1]-r[0][1])*(r[2][0]-r[1][0])<0)r=[r[1],r[0],r[3],r[2]]
 const [A,B,C,D]=r,l=L(A,B),m=max(1,round(l/(n===2?8:n?24:40))),y0=altura((A[0]+C[0])/2,(A[1]+C[1])/2),P=(p,q,t,y)=>{const x=p[0]+(q[0]-p[0])*t,z=p[1]+(q[1]-p[1])*t;return [x,y+y0-altura(x,z),z]},T=[0xd9dee0,0xcdd4d7,0xe3e6e6]
 const cara=(c,...p)=>b.face('solid',p,c)
 for(let i=0;i<m;i++){
  const s=i/m,e=(i+1)/m,k=(s+e)/2,c=T[(i*5+round(abs(A[0])))%3]
  cara(c,P(D,C,s,2.9),P(D,C,k,4.7),P(A,B,k,4.7),P(A,B,s,2.9));cara(tenue(c),P(D,C,k,4.7),P(D,C,e,2.9),P(A,B,e,2.9),P(A,B,k,4.7))
  if(n===2){cara(0xaeb8b6,P(A,B,s,-.4),P(A,B,s,2.9),P(A,B,k,4.7),P(A,B,e,2.9));cara(0xaeb8b6,P(A,B,s,-.4),P(A,B,e,2.9),P(A,B,e,-.4));cara(0xaeb8b6,P(D,C,e,-.4),P(D,C,e,2.9),P(D,C,k,4.7),P(D,C,s,2.9));cara(0xaeb8b6,P(D,C,e,-.4),P(D,C,s,2.9),P(D,C,s,-.4))}
 }
 for(const [p,q] of [[D,A],[B,C]])cara(0xb9c1c0,P(p,q,0,-.4),P(p,q,0,2.9),P(p,q,1,2.9),P(p,q,1,-.4))
}
const tenue=c=>(c&0xfefefe)-((c>>3)&0x1f1f1f)
// Picadero: baranda de madera de dos travesaños alrededor de la arena, sólo de cerca.
function* picadero(b,r){
 for(let k=0;k<r.length;k++){
  const [x,z]=r[k],[X,Z]=r[(k+1)%r.length],l=hypot(X-x,Z-z),m=ceil(l/6),u=(X-x)/l,v=(Z-z)/l,q=(t,y)=>[x+u*t,y,z+v*t]
  const tabla=(a,c,y,h)=>{const p=[q(a,y),q(c,y),q(c,y+h),q(a,y+h)];b.face('solid',p,0xefece3);b.face('solid',p.slice().reverse(),0xefece3)}
  for(let i=0;i<m;i++){const a=l*i/m,c=l*(i+1)/m;for(const y of [.6,1.15])tabla(a,c,y,.11);b.rod('solid',0xe9e6dc,q(a,-.2),q(a,1.35),.06,.06,4)}
  yield
 }
}
const TIERRA=0xe6d3b4,BERMA=0xc4ab88
export function* dibujar(b,t,n,d,cota,T,mats){
 yield* dibujarConjunto(lotes,b,t,n,d,cota,T,mats)
 if(jardines.celdasColegios.has(t.id)){yield* dibujarConjunto(jardines,b,t,n,d,cota,T,mats);if(n===2)yield* lapidas(b,t.id,d)}
 const o=campo[t.id];if(!o)return
 const [X,Z]=esquina(t.id),largo=n===2?5:n?12:30
 const piezas=preparados.get(b);let k=0
 if(piezas){
  for(const l of piezas.values()){
   for(let q=0;q<l.length;q+=2){
    const [m,c,rep,,suelta]=pisos[l[q]],p=superficie(l[q+1])>0?l[q+1].slice().reverse():l[q+1],y=base+.03
    for(let e=2;e<p.length;e++){const f=[p[0],p[e-1],p[e]];b.face(m,f.map(([x,z])=>[x,y,z]),c,f.flatMap(([x,z])=>[x/rep,z/rep+(suelta?SUELTA:0)]))}
   }
   if(++k%40===0)yield
  }
  preparados.delete(b)
 }
 yield
 for(const [w,tierra,r] of ejes.get(t.id)){
  if(tierra)franja(b,r,-w,w,.185,.185,TIERRA,largo)
  if(n===2)for(const s of [-1,1])s>0?franja(b,r,w-.05,w+1,.186,.095,BERMA,o.d?14:largo):franja(b,r,-w-1,-w+.05,.095,.186,BERMA,o.d?14:largo)
  if(++k%6===0)yield
 }
 yield
 if(n&&t.id===celdaDe(...isla)){monticulo(b,n);yield}
 for(const q of naves)if(q.id===t.id){invernadero(b,q.r,n);yield}
 if(n===2)for(const r of picaderos)if(celdaDe((r[0][0]+r[2][0])/2,(r[0][1]+r[2][1])/2)===t.id)yield* picadero(b,r)
 yield* agua(b,t.id,n,mats)
 if(n===2)for(const v of o.v??[])vallado(b,v.map((q,i)=>q/10+(i%2?Z:X)),t.id)
}
// Choque de los campus, las capillas y los invernaderos.
export function murosInstitucionales(id,poner){
 lotes.murosInstitucionales(id,poner)
 for(const q of naves)if(q.id===id)for(let k=0;k<4;k++){const [a,c]=[q.r[k],q.r[(k+1)%4]];poner((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(a[0]-c[0],a[1]-c[1]),.3,Math.atan2(c[1]-a[1],c[0]-a[0]))}
}
// Lápidas a ras del prado junto a las vías internas, en hileras, sin ningún nombre.
const dentroDe=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Isla del lago de Jardines del Recuerdo, junto a la capilla: montículo de pasto con orilla de barro que entra al agua.
// Contorno: OpenStreetMap (ODbL), el mismo hueco que deja el espejo. Su lámina de bosque quedaba a ras, como una tabla.
const ISLA=[[-4417.4,-11220.2],[-4411.8,-11221.4],[-4407,-11220.7],[-4400.8,-11215.5],[-4400.6,-11210.4],[-4408,-11208.4],[-4413.3,-11209.7],[-4418.3,-11217.3]],isla=ISLA.reduce((s,p)=>[s[0]+p[0]/8,s[1]+p[1]/8],[0,0])
function monticulo(b,n){
 const [X,Z]=isla,anillo=(f,y)=>ISLA.map(([x,z],i)=>{const k=f+(f<1?.1*azar(i,f*9):0);return [X+(x-X)*k,y,Z+(z-Z)*k]}),capas=[[anillo(1.16,-.05),anillo(1,.34),FANGO],[anillo(1,.34),anillo(.62,.62),0x8fc07f]],cara=(p,c)=>{const u=[1,2].map(i=>[p[i][0]-p[0][0],p[i][2]-p[0][2]]);if(u[0][1]*u[1][0]-u[0][0]*u[1][1]<0)p=p.slice().reverse();b.face('grass',p,c,p.flatMap(q=>[q[0]/6.3,q[2]/6.3]))}
 for(const [A,B,c] of capas)for(let i=0;i<8;i++){const j=(i+1)%8;cara([A[i],A[j],B[j],B[i]],c)}
 const T=anillo(.62,.62);for(let i=0;i<8;i++)cara([T[i],T[(i+1)%8],[X,.74,Z]],0x99cc88)
 if(n===2)for(let i=0;i<8;i++)for(let k=0;k<4;k++){const g=(k+.5)/4,p=ISLA[i],q=ISLA[(i+1)%8],x=X+(p[0]+(q[0]-p[0])*g-X)*1.05,z=Z+(p[1]+(q[1]-p[1])*g-Z)*1.05;if(azar(x,z)<.4)continue;for(let r=0;r<4;r++){const w=azar(x,z,2)*6.3+r*1.6,H=.9+.7*azar(x,z,r);b.face('solid',[[x-sin(w)*.03,.1,z+cos(w)*.03],[x+sin(w)*.03,.1,z-cos(w)*.03],[x+cos(w)*.3,H,z+sin(w)*.3]],JUNCO[(i+k)%3])}}
}
function* lapidas(b,id,d){
 const [X,Z]=esquina(id),internas=(d?.[0]??[]).filter(v=>v[2]==='Vía de servicio').map(v=>[v[0]/100,v[3].flat()]);let total=0
 for(const c of cementerios){
  const u=cos(c.f),v=sin(c.f),[P,Q]=c.paso,[l,w]=c.placa,casas=c.edificios.map(e=>e.p)
  // Por manchones de ocho por tres, para que se lean las hileras sin llenar el prado. Retícula fija al mundo: las hileras siguen de una celda a la otra.
  const E=[[0,0],[256,0],[0,256],[256,256]].map(([a,e])=>[(X+a)*u+(Z+e)*v,(Z+e)*u-(X+a)*v]),lim=k=>[floor(min(...E.map(q=>q[k]))),ceil(max(...E.map(q=>q[k])))],[a0,a1]=lim(0),[e0,e1]=lim(1)
  for(let e=ceil(e0/P);e*P<e1&&total<620;e++){
   for(let a=ceil(a0/Q);a*Q<a1&&total<620;a++){
    const s=a*Q,t=e*P,x=s*u-t*v,z=s*v+t*u;if(x<X||x>=X+256||z<Z||z>=Z+256||azar(floor(a/8),floor(e/3),7)<(c.id==='judio'?.7:.6)||azar(a,e)<.12)continue
    const lejos=min(99,...internas.map(([W,r])=>distancia(r,x,z)-W));if(lejos<3.4||c.id!=='judio'&&lejos>10.5||!dentroDe(c.lindero,x,z)||casas.some(r=>dentroDe(r,x,z))||(d?.[3]??[]).some(q=>abs(q[0]-x)<1.2&&abs(q[1]-z)<1.2))continue
    const p=(g,h)=>[x+u*l*g-v*w*h,.2,z+v*l*g+u*w*h];b.face('solid',[p(-1,1),p(1,1),p(1,-1),p(-1,-1)],[0xd5d3ca,0xc6c4bb,0xe0ded6][floor(azar(e,a)*3)]);total++
   }
   if(e%6===0)yield
  }
 }
}
export const celdasZona=[...new Set([...Object.keys(campo),...lotes.celdasColegios,...jardines.celdasColegios])],suyas=new Set(celdasZona)
