// Piloto con diadema: tronco fijo, brazos de dos tramos y manos sobre el mando.
import * as F from './forma.mjs'
import {Malla,tono,tubo,circulo,barra,torno,caja,loft,esfera,suma,resta,cruz,unir,punto,N} from './malla.mjs'
import {mirar} from './exterior.mjs'
import {uvA,BL} from './cabina.mjs'
const {abs,min,max,sin,cos,PI,mezcla,paso,hypot,sign}=F
const C={piel:tono(0xa9714d),camisa:tono(0xe6e9ec),pelo:tono(0x1d1613),pantalon:tono(0x2c3850),zapato:tono(0x15130f),negro:tono(0x1a1c1e),gris:tono(0x5e6266),oro:tono(0xd9a520),lente:tono(0x0b0d10)}
export const PILOTO={x:-.27,hombro:[.196,1.482,.060],brazo:.290,antebrazo:.272,muneca:[.150,.052,.066],polo:[.55,-1,.25]}
// Codo de una cadena de dos tramos, con el codo hacia `polo`.
export function codo(h,m,a,b,polo){
 const d=resta(m,h),l=min(hypot(...d),(a+b)*.999),u=unir(d),k=(a*a-b*b+l*l)/(2*l),s=Math.sqrt(max(0,a*a-k*k)),p=unir(suma(polo,u,-punto(polo,u)))
 return suma(suma(h,u,k),p,s)
}
const anillo=(y,z,w,d,n=16,e=2.4)=>Array.from({length:n},(_,i)=>{const a=2*PI*i/n,c=cos(a),s=sin(a);return [w*sign(c)*abs(c)**(2/e),y,z+d*sign(s)*abs(s)**(2/e)]})
export function pilotoL(){
 const m=new Malla([1,1,1],BL),ropa=uvA('camisa')
 // Tronco, cuello y hombros.
 m.mas(loft([[1.03,.10,.160,.115],[1.12,.115,.165,.115],[1.22,.12,.158,.105],[1.33,.112,.176,.112],[1.43,.098,.192,.110],[1.49,.085,.186,.094],[1.532,.078,.138,.076],[1.565,.074,.076,.066]].map(q=>anillo(...q)),{color:C.camisa,uv:ropa,quiebre:70}))
 m.mas(loft([[1.54,.070,.062,.062],[1.59,.062,.058,.060],[1.65,.055,.057,.062],[1.70,.055,.055,.060]].map(q=>anillo(...q,12,2)),{color:C.piel,uv:BL,tapas:false,quiebre:70}))
 // Cuello de la camisa, charreteras, botones y bolsillo.
 m.mas(tubo([[.012,1.546,-.004],[.050,1.566,.018],[.066,1.586,.070],[.040,1.594,.118],[0,1.596,.128],[-.040,1.594,.118],[-.066,1.586,.070],[-.050,1.566,.018],[-.012,1.546,-.004]],()=>[[.005,.017],[.005,-.017],[-.004,-.017],[-.004,.017]],{color:C.camisa,uv:ropa,ref:[0,1,0]}))
 for(const l of [-1,1]){
  const h=caja(.095,.007,.042,.002,C.negro,BL);for(const k of [0,1,2])h.mas(caja(.007,.0085,.043,.001,C.oro,BL).mover([l*(.012+k*.014),.0005,0]));m.mas(h.girar('z',-l*.42).mover([l*.146,1.533,.078]))
  // Muslo, pierna y zapato sobre el pedal.
  m.mas(tubo([[l*.080,1.075,.06],[l*.092,1.115,-.10],[l*.115,1.150,-.30],[l*.122,1.140,-.375],[l*.118,1.070,-.440],[l*.100,.93,-.610],[l*.082,.835,-.735]],f=>{const r=[.082,.080,.066,.064,.060,.054,.046][Math.round(f*6)];return circulo(r,11)},{color:C.pantalon,uv:uvA('pantalon'),ref:[0,1,0],quiebre:75}))
  m.mas(loft([[-.02,.030,.030],[.02,.040,.036],[.09,.043,.030],[.17,.041,.022],[.215,.030,.014]].map(([z,w,h])=>anillo(0,0,w,h,10,2.6).map(([x,,d])=>[x,d+h*.2,-z])),{color:C.zapato,uv:BL,quiebre:60}).girar('x',.62).mover([l*.077,.800,-.745]))
 }
 m.mas(torno([[.166,-.017],[.170,-.014],[.170,.014],[.166,.017]],18,{eje:'y',color:C.negro,uv:BL}).escalar(1,1,.71).mover([0,1.10,.112]))
 for(let k=0;k<4;k++)m.mas(torno([[.0045,0],[.0045,-.002],[1e-4,-.002]],6,{color:C.gris,uv:BL}).mover([0,1.24+k*.07,[.012,.002,-.004,-.002][k]]))
 // Cinturón cruzado.
 {const p=[[-.150,1.550,.080],[-.140,1.528,.006],[-.105,1.430,-.0175],[-.040,1.330,-.0085],[.040,1.225,.0065],[.115,1.135,.020],[.160,1.09,.075]],q=p.map((c,i)=>{const t=unir(resta(p[min(6,i+1)],p[max(0,i-1)])),b=unir(cruz(t,[0,.3,-1]));return [suma(c,b,-.022),suma(c,b,.022)]});m.mas(mirar(new Malla([1,1,1]).rejilla(q,{uv:(i,j)=>uvA('cinturon',j,i%2)}),[0,0,-1]).suavizar(60))}
 const antes=m.d.length
 // Cabeza con mandíbula, nariz, orejas y gafas.
 const K=[[1.660,.022,.026,.026],[1.672,.030,.044,.046],[1.700,.040,.058,.070],[1.735,.050,.067,.086],[1.770,.056,.072,.094],[1.805,.060,.0745,.098],[1.840,.064,.073,.097],[1.870,.067,.062,.082],[1.890,.069,.040,.054],[1.898,.070,.010,.014]]
 const cara=loft(K.map(q=>anillo(...q,18,2.15)),{color:C.piel,uv:BL,quiebre:80})
 cara.deformar(p=>{const f=p[2]<.02?1:0,o=[...p];if(f&&abs(p[1]-1.79)<.03&&abs(p[0])<.055&&abs(p[0])>.008)o[2]+=.007;return o});m.mas(cara.suavizar(80))
 m.mas(loft([[1.800,-.034,.006,.006],[1.775,-.044,.009,.013],[1.752,-.050,.014,.018],[1.742,-.042,.012,.012]].map(q=>anillo(...q,8,2)),{color:C.piel,uv:BL,quiebre:80}))
 m.mas(caja(.040,.005,.008,.002,tono(0x7c4438),BL).mover([0,1.712,-.030]))
 const pelo=loft(K.slice(3).map(([y,z,w,d])=>anillo(y,z+.004,w+.006,d+.006,18,2.15)),{color:C.pelo,uv:uvA('caja'),quiebre:80})
 // El pelo deja libre la frente y se recorta sobre las orejas.
 m.mas(pelo.cortar(q=>max(1.842-q[1]+(q[2]>.05?-.12:(q[2]-.0)*-1.2),0)-.0001)[0].mas(new Malla()))
 for(const l of [-1,1]){
  m.mas(torno([[1e-4,.004],[.019,.003],[.022,-.003]],14,{color:C.lente,uv:BL,quiebre:50}).escalar(1.12,1,-1).voltear().voltear().girar('y',l*-.20).mover([l*.030,1.788,-.0445]))
  m.mas(barra([l*.052,1.794,-.040],[l*.078,1.792,.045],.0022,C.oro,BL,5))
  // Diadema: concha, almohadilla y arco.
  m.mas(torno([[1e-4,.034],[.028,.033],[.036,.024],[.038,.008],[.034,0]],14,{color:C.negro,uv:BL,quiebre:45}).afuera().girar('y',l*PI/2).escalar(1,1.22,1).mover([l*.070,1.785,.058]))
 }
 m.mas(barra([-.010,1.791,-.046],[.010,1.791,-.046],.002,C.oro,BL,5))
 {const f=[];for(let i=0;i<=12;i++){const a=PI*i/12;f.push([.093*cos(a),1.800+.113*sin(a),.062])}m.mas(tubo(f,()=>[[.006,.013],[.006,-.013],[-.005,-.013],[-.005,.013]],{color:C.negro,uv:BL,quiebre:60}))}
 m.mas(tubo([[-.096,1.765,.050],[-.092,1.725,.0],[-.050,1.708,-.042],[-.022,1.708,-.054]],()=>circulo(.0034,5),{color:C.negro,uv:BL,quiebre:60}),esfera(.010,.008,.010,8,5,C.negro,BL).mover([-.016,1.708,-.055]))
 // La cabeza se modela aparte y se asienta sobre el cuello.
 for(let i=antes;i<m.d.length;i+=N){m.d[i]*=1.05;m.d[i+1]=1.632+(m.d[i+1]-1.660)*1.03;m.d[i+2]=.055+(m.d[i+2]-.055)*1.05}
 const L={piloto:{mate:m,pivote:[PILOTO.x,0,0],eje:[0,1,0]}}
 // Brazos: cada tramo crece hacia +y desde su articulación.
 const manga=(r,uv)=>r
 for(const [n,l] of [['I',-1],['D',1]]){
  const a=new Malla([1,1,1],BL),h=PILOTO.brazo,b=PILOTO.antebrazo
  a.mas(loft([[-.035,.034,.036],[0,.054,.056],[.05,.056,.058],[.17,.053,.054],[.176,.047,.048]].map(([y,w,d])=>anillo(y,0,w,d,10,2)),{color:C.camisa,uv:ropa,quiebre:70}),loft([[.165,.041,.042],[.22,.039,.041],[h,.037,.040],[h+.02,.024,.028]].map(([y,w,d])=>anillo(y,0,w,d,10,2)),{color:C.piel,uv:BL,quiebre:70}))
  const f=loft([[-.022,.022,.024],[0,.038,.040],[.06,.041,.043],[.14,.035,.036],[.22,.027,.024],[b+.012,.025,.020]].map(([y,w,d])=>anillo(y,0,w,d,10,2)),{color:C.piel,uv:BL,quiebre:70})
  if(l<0)f.mas(torno([[.0295,-.011],[.0315,-.008],[.0315,.008],[.0295,.011]],12,{eje:'y',color:C.negro,uv:BL}).afuera().mover([0,.225,0]),torno([[1e-4,.007],[.015,.007],[.017,.003],[.017,-.002]],12,{color:C.gris,uv:BL}).afuera().mover([0,.225,.026]))
  const H=[PILOTO.x+l*PILOTO.hombro[0],PILOTO.hombro[1],PILOTO.hombro[2]],W=[PILOTO.x+l*PILOTO.muneca[0],1.358+PILOTO.muneca[1],-.505+PILOTO.muneca[2]],E=codo(H,W,h,b,[l*PILOTO.polo[0],PILOTO.polo[1],PILOTO.polo[2]])
  L['brazo'+n]={mate:a,desde:H,hasta:E};L['antebrazo'+n]={mate:f,desde:E,hasta:W}
 }
 // Manos en el sistema del yugo: palma por fuera y dedos alrededor de la empuñadura.
 const q=new Malla(C.piel,BL)
 for(const l of [-1,1]){
  const gx=l*.130,d=new Malla(C.piel,BL)
  d.mas(loft([[0,.021,.015],[.018,.027,.018],[.050,.030,.017],[.072,.024,.012]].map(([y,w,p])=>anillo(y,0,w,p,10,2.2)),{color:C.piel,uv:BL,quiebre:75}).girar('x',-1.05).mover([l*.026,.040,.052]))
  for(let k=0;k<4;k++){const y=.086-k*.019,r=.0245,f=[];for(let i=0;i<=5;i++){const a=-.55+i/5*3.7;f.push([l*r*cos(a)*1.02,y,-r*sin(a)*1.05+.006])}d.mas(tubo(f,t=>circulo(mezcla(.0096,.0076,t),7),{color:C.piel,uv:BL,ref:[0,1,0],quiebre:75}))}
  d.mas(tubo([[l*.022,.066,.038],[l*.010,.088,.034],[l*-.004,.106,.024]],t=>circulo(mezcla(.0115,.008,t),7),{color:C.piel,uv:BL,ref:[1,0,0],quiebre:75}))
  q.mas(d.mover([gx,.004,.004]))
 }
 L.manos={mate:q,pivote:[PILOTO.x,1.358,-.505],eje:[0,0,1]}
 return L
}
