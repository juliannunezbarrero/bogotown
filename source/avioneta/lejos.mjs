// Versión liviana para verla a más de 70 m, y la silueta que proyecta sombra.
import * as F from './forma.mjs'
import {Malla,tono,tubo,circulo,caja,resta,suma,cruz,punto,unir,lagrima,N} from './malla.mjs'
import * as P from './pintura.mjs'
import {mirar,hueco} from './exterior.mjs'
import {BL} from './cabina.mjs'
const {mezcla,estacion,naca,COLA,DERIVA,RUEDAS,medioAnillo,sin,cos,PI,costado,hypot}=F
const B=[1,1,1],blanco=P.uvPlano('blanco'),OSC=tono(0x20282e)
function casco(zs,M,uv=true){
 const m=new Malla(B).rejilla(zs.map(z=>medioAnillo(z,M).map(([x,y])=>[x,y,z])),{uv:(i,j)=>[zs[i],j/M]}),t=new Malla(B).mas(m,m.copia().espejo())
 let s=0;const d=t.d
 for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a));s+=n[0]*a[0]+n[1]*(a[1]-1.15)}
 return (s<0?t.voltear():t).suavizar(60)
}
function plano(ss,xs,p,uv,dir){
 const m=new Malla(B);for(const k of [1,-1])m.mas(mirar(new Malla(B).rejilla(ss.map(s=>xs.map(x=>p(s,x,k))),{uv:(i,j)=>uv(ss[i],xs[j],k)}),dir.map(v=>v*k)))
 return m.suavizar(60)
}
export function lejos(){
 const L={pintura:new Malla(B),ala:new Malla(B),mate:new Malla()}
 const [luna,chapa]=casco([-2.69,-2.67,-2.60,-2.40,-1.9,-1.215,-1.1,-.98,-.86,-.72,-.5,-.1,.2,.6,.95,1.10,1.25,1.45,1.7,2.05,2.8,3.62,4.56],10).cortar(q=>hueco(q[1],q[2]))
 const {z:[z0,z1],y:[y0,y1]}=P.ROTULO,[letras,resto]=chapa.cortar(q=>Math.max(z0-q[2],q[2]-z1,y0-q[1],q[1]-y1))
 letras.mapear((p,n)=>P.uvLetras(p[2],p[1],p[0]>0))
 // Cada triángulo queda entero en la mitad de la lámina que le toca.
 const d=resto.d;for(let i=0;i<d.length;i+=3*N){const atras=(d[i+2]+d[i+N+2]+d[i+2*N+2])/3>1.10;for(let k=0;k<3;k++){const o=i+k*N,z=atras?Math.max(1.1000001,d[o+2]):Math.min(1.10,d[o+2]),u=P.uvCasco(z,d[o+7]);d[o+6]=u[0];d[o+7]=u[1]}}
 L.pintura.mas(resto,letras);L.mate.mas(luna.pintar(OSC).mapear(()=>BL));L.vidrio=luna.copia().deformar((p,n)=>suma(p,n,.015))
 {const r=medioAnillo(4.56,8),q=[...r,...r.slice(1,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,4.56]);L.pintura.mas(mirar(new Malla(B,P.uvPlano('rojo')).tapa(q),[0,0,1]).suavizar())}
 for(const l of [1,-1]){
  L.ala.mas(plano([.0,.55,2.6,4,5.0,5.25,5.42,5.501],[0,.03,.12,.32,.75,1],(s,x,k)=>{const e=estacion(s);return [l*s,e.y+naca(x,e.g)[k>0?0:1]*e.c,e.le+x*e.c]},(s,x,k)=>P.uvAla(s,x,k>0,l>0),[0,1,0]))
  L.pintura.mas(plano([.04,.8,1.5,1.63,1.692],[0,.05,.3,.6,1],(s,x,k)=>{const a=COLA.le(s),c=COLA.te(s)-a;return [l*s,COLA.y+k*naca(x,COLA.g(s),false)[0]*c,a+x*c]},(s,x)=>P.uvEstab(s,mezcla(COLA.le(s),COLA.te(s),x)),[0,1,0]))
  const A=[l*.545,.78,-.10],Q=[l*2.62,estacion(2.62).y-.055,-.24]
  L.pintura.mas(tubo([A,Q],()=>lagrima(.115,.034,3),{color:B,uv:blanco}),tubo([[l*.42,.60,.15],[l*.78,.48,.15],[l*1.19,.205,.16]],f=>[[.014,.05],[.014,-.05],[-.014,-.05],[-.014,.05]],{color:B,uv:blanco}))
  const y=estacion(0).y+.10;L.pintura.mas(tubo([[l*.22,y-.02,.30],[l*.23,y+.36,.50]],f=>circulo(mezcla(.03,.012,f),3),{color:B,uv:blanco}))
 }
 L.pintura.mas(plano([1.24,1.6,1.95,2.45,2.68,2.738],[0,.05,.3,.6,1],(y,x,k)=>{const a=y<1.6?DERIVA.bisagra(y):DERIVA.le(y),c=DERIVA.te(y)-a;return [k*naca(x,DERIVA.g(y),false)[0]*c*(y<1.6?2:1),y,a+x*c]},(y,x)=>P.uvDeriva(mezcla(y<1.6?DERIVA.bisagra(y):DERIVA.le(y),DERIVA.te(y),x),y),[1,0,0]))
 for(const k of [1,-1])L.pintura.mas(mirar(new Malla(B,blanco).rejilla([0,.35,.7,1].map(t=>{const z=mezcla(2.62,4.02,t),y=F.lomo(z)-.02,w=.01+.042*t;return [[k*w*1.5,y,z],[0,y+.03+.34*t**1.9,z]]})),[k,0,0]).suavizar(60))
 const goma=tono(0x1b1c1d),rin=tono(0x8a8e92)
 const rueda=(x,y,z,r,w)=>{const m=new Malla(goma,BL),a=k=>Array.from({length:12},(_,i)=>[x+k*w/2,y+r*sin(2*PI*i/12),z+r*cos(2*PI*i/12)]);const c=new Malla(goma,BL).rejilla([a(-1),a(1)],{cierra:true});m.mas(c.volumen()<0?c.voltear():c);for(const k of [-1,1]){const b=a(k).map(p=>[p[0],y+(p[1]-y)*.6,z+(p[2]-z)*.6]);m.mas(mirar(new Malla(goma,BL).rejilla([a(k),b],{cierra:true}),[k,0,0]),mirar(new Malla(rin,BL).tapa(b),[k,0,0]))};L.mate.mas(m.suavizar(40))}
 for(const l of [1,-1])rueda(l*RUEDAS.principal.x,RUEDAS.principal.r,RUEDAS.principal.z,RUEDAS.principal.r,RUEDAS.principal.w)
 rueda(0,RUEDAS.nariz.r,RUEDAS.nariz.z,RUEDAS.nariz.r,RUEDAS.nariz.w)
 L.pintura.mas(tubo([[0,.24,-1.71],[0,.72,-1.62]],()=>circulo(.034,5),{color:B,uv:blanco}))
 for(const x of [-.272,.272,0])L.mate.mas(caja(x?.14:.22,x?.17:.07,.02,.03,tono(0x0c0d0e),BL).mover([x,x?1.15:.862,-2.665]))
 return L
}
// Cuerpo sólido hasta el antepecho, techo con alas y empenaje, todo por dentro
// de la chapa: así el sol entra por las ventanas y nada se sombrea a sí mismo.
export function silueta(){
 const m=new Malla(),zs=[-2.62,-2.3,-1.25,-.9,.95,1.3,2.0,3.2,4.5],M=5,k=.05
 const filas=zs.map(z=>{const r=medioAnillo(z,M).map(([x,y])=>[Math.max(0,x-Math.min(k,x*.3)),Math.min(y-.05,z>-1.2&&z<1.6?1.44:9),z]);return [...r,...r.slice(1,-1).reverse().map(([x,y,z])=>[-x,y,z])]})
 const c=new Malla().rejilla(filas,{cierra:true});c.tapa(filas[0]);c.tapa(filas.at(-1),null,true);m.mas(c.volumen()<0?c.voltear():c)
 const solido=(a,b)=>{const q=new Malla().rejilla([a,b],{cierra:true});q.tapa(a);q.tapa(b,null,true);m.mas(q.volumen()<0?q.voltear():q)}
 const perfil=(s,l)=>{const e=estacion(s),h=.35*e.g*e.c;return [[l*s,e.y+.02,e.le+.05],[l*s,e.y+.02+h,e.le+.35*e.c],[l*s,e.y+.01,e.le+e.c-.05],[l*s,e.y-.0*h,e.le+.35*e.c]]}
 for(const l of [1,-1]){
  solido(perfil(0,l),perfil(2.6,l));solido(perfil(2.6,l),perfil(5.42,l))
  const t=s=>{const a=COLA.le(s)+.05,b=COLA.te(s)-.04;return [[l*s,1.44,a],[l*s,1.485,a+.4],[l*s,1.46,b],[l*s,1.445,a+.4]]};solido(t(.02),t(1.62))
  const w=RUEDAS.principal,r=x=>Array.from({length:8},(_,i)=>[x,w.r+(w.r-.015)*sin(PI*i/4),w.z+(w.r-.015)*cos(PI*i/4)]);solido(r(l*w.x-.055),r(l*w.x+.055))
  const g=(p,q,e)=>[[p-e,q,.10],[p+e,q,.10],[p+e,q,.20],[p-e,q,.20]];solido(g(l*.50,.60,.012),g(l*1.18,.215,.012))
  const n=(x,y,z)=>[[x-.010,y,z-.04],[x+.010,y,z-.04],[x+.010,y,z+.04],[x-.010,y,z+.04]];solido(n(l*.56,.80,-.10),n(l*2.6,2.12,-.24))
 }
 const v=y=>{const a=DERIVA.le(y)+.05,b=DERIVA.te(y)-.03;return [[-.012,y,a],[.012,y,a],[.012,y,b],[-.012,y,b]]};solido(v(1.55),v(2.68))
 const w=RUEDAS.nariz,r=x=>Array.from({length:8},(_,i)=>[x,w.r+(w.r-.015)*sin(PI*i/4),w.z+(w.r-.015)*cos(PI*i/4)]);solido(r(-.05),r(.05))
 const p=y=>[[-.02,y,-1.67],[.02,y,-1.67],[.02,y,-1.63],[-.02,y,-1.63]];solido(p(.2),p(.75))
 return m.suavizar(10)
}
