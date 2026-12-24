// Gente del parque Tercer Milenio: quien trota, juega, patina, descansa o cruza de la Décima a San Victorino.
// La dibuja zonaTVida.js con las figuras de las estaciones, junto con la de San Victorino (sanVictorinoDatos.js).
import {canchas,gradas,trote as vuelta} from './tercerMilenioDatos.js'
const {atan2,hypot,sin,cos,PI,floor}=Math
const azar=(a,b=0)=>{const v=sin(a*12.9898+b*78.233)*43758.5453;return v-floor(v)}
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
export function genteMilenio(){
 const l=[],quieto=(x,z,a,q={})=>l.push({x,z,a,y:0,clase:'pie',desde:.1+.7*azar(x,z),...q})
 const anda=(ruta,vel,i,q={})=>l.push({clase:'camina',ruta,vel,parte:azar(i,5),desde:.1+.75*azar(i,2),y:0,...q})
 // Trote, por tramos de la pista azul.
 for(let i=0;i<9;i++){const k=floor(i*(vuelta.length-14)/9);anda(vuelta.slice(k,k+13),2.1+.7*azar(i,1),i,{desde:.05+.08*i})}
 // Equipos: unos corren, otros esperan el balón.
 for(const [i,[tipo,,,[a,b,c,d]]] of canchas.entries()){
  const P=(u,v)=>mezcla(mezcla(a,b,u),mezcla(d,c,u),v),n=tipo==='futbol'?(i===7?9:5):tipo==='basket'?4:2
  for(let k=0;k<n;k++){const u=.16+.68*azar(i,k),v=.12+.76*azar(k,i+3),p=P(u,v),q=P(Math.min(.86,Math.max(.14,u+.5*(azar(k,i)-.5))),Math.min(.88,Math.max(.12,v+.3*(azar(i+k,4)-.5))));if(k%2&&hypot(q[0]-p[0],q[1]-p[1])>3)anda([p,q],2.2,i*11+k);else quieto(...p,2*PI*azar(k,i+7))}
 }
 // Gradería: sentados en el borde de cada hilera, mirando las canchas.
 for(let k=1;k<5;k++)for(let i=0;i<4;i++){const v=.08+.84*(i+azar(k,i)*.7)/4,p=mezcla(mezcla(gradas[0],gradas[3],v),mezcla(gradas[1],gradas[2],v),k/5+.03);quieto(...p,-PI/2,{clase:'sentado',y:.42*k-.02})}
 // Juegos y plaza azul: papás y niños de pie.
 for(const [i,[x,z]] of [[1096,9143],[1108,9139],[1130,9141.5],[1139,9152],[1096,9198],[1107,9199.5],[1117,9203],[1147,9176],[1230,9131],[1240,9141],[1238,9128],[1059,9396],[1102,9391]].entries()){quieto(x,z,azar(i)*6);if(i%2)quieto(x+.9,z+.5,azar(i)*6+PI)}
 // Eje de ladrillo, de San Victorino a la Calle 7, y los senderos que lo cruzan.
 for(let i=0;i<20;i++){const x=[1160,1168.6,1182.9][i%3]-(i%5)*.4;anda(i%3===2?[[x,9116],[x-.6,9296],[1180.4+(i%2)*.3,9314],[1180.1+(i%2)*.3,9371]]:[[x+3.4,9118],[x+2.6,9160],[x+2.2,9371]].map(([a,b])=>[i%3?a:1170.5-(i%4)*.5,b]),1+.4*azar(i,9),i+40)}
 for(let i=0;i<6;i++)anda([[1192,9221.6+(i%3)*.8],[1321,9225.2+(i%3)*.8]],1+.35*azar(i,3),i+70)
 for(let i=0;i<6;i++)anda([[1020,9211.4+(i%3)*1.4],[1150,9214.2+(i%3)*1.4]],1+.35*azar(i,4),i+80)
 for(let i=0;i<8;i++)anda([[1060,9376.2+(i%2)*6.4],[1145,9377.4+(i%2)*6.8]],1+.35*azar(i,6),i+90)
 for(let i=0;i<8;i++)anda([[1154,9446+i],[1174,9470]].map(([x,z],k)=>k?[1158+i*2,9470]:[1156+i*2.2,9446]),1+.3*azar(i,8),i+100)
 // El parque va a ras con el prado, por debajo del andén corriente.
 for(const q of l)q.y-=.12
 return l
}
