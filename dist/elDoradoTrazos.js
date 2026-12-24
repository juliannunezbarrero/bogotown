// Trazos en ejes propios para los locales y el mobiliario de la T1.
// s corre a lo largo del frente, d hacia adentro (negativo: hacia el público)
// y las cotas se cuentan desde el piso del mueble.
import {ACABADO} from './elDoradoLuz.js'
const {PI,cos,sin,hypot,max,ceil}=Math
export function marco(o,u0,v0,[su,sv],[du,dv],y0){
 const P=(s,d)=>[u0+su*s+du*d,v0+sv*s+dv*d],E=(s,y,d)=>[u0+su*s+du*d,y0+y,v0+sv*s+dv*d]
 // Lado de s que queda a la derecha de quien mira el frente.
 const der=-dv*su+du*sv>0?1:-1
 const M={
  o,P,der,y0,
  usa(k,fino=false){o.acabado=ACABADO[k];o.fino=fino;return M},
  // Cara libre: puntos [s,y,d] y normal [s,y,d].
  cara(q,[a,b,c],color,m='muro',ex){
   // Impresos y vidrios son pocas caras: van con lo grueso para no abrir mallas.
   const f=o.fino;if(m!=='muro')o.fino=false
   o.cara(m,q.map(p=>E(...p)),[su*a+du*c,b,sv*a+dv*c],color,ex);o.fino=f
  },
  // Caja sin las caras pedidas: a abajo, t techo, f frente, d fondo, i lado s0, r lado s1.
  caja(s0,s1,d0,d1,a,b,c,sin='a',m='muro',ex){
   const k=max(1,ceil((s1-s0)/4)),x=i=>s0+(s1-s0)*i/k
   for(let i=0;i<k;i++){
    const p=x(i),q=x(i+1)
    if(!sin.includes('f'))M.cara([[p,a,d0],[q,a,d0],[q,b,d0],[p,b,d0]],[0,0,-1],c,m,ex)
    if(!sin.includes('d'))M.cara([[p,a,d1],[q,a,d1],[q,b,d1],[p,b,d1]],[0,0,1],c,m,ex)
    if(!sin.includes('t'))M.cara([[p,b,d0],[q,b,d0],[q,b,d1],[p,b,d1]],[0,1,0],c,m,ex)
    if(!sin.includes('a'))M.cara([[p,a,d0],[q,a,d0],[q,a,d1],[p,a,d1]],[0,-1,0],c,m,ex)
   }
   if(!sin.includes('i'))M.cara([[s0,a,d0],[s0,a,d1],[s0,b,d1],[s0,b,d0]],[-1,0,0],c,m,ex)
   if(!sin.includes('r'))M.cara([[s1,a,d0],[s1,a,d1],[s1,b,d1],[s1,b,d0]],[1,0,0],c,m,ex)
  },
  // Placa mirando al público.
  placa(s0,s1,a,b,d,c,m='muro',ex){M.caja(s0,s1,d,d,a,b,c,'atdir',m,ex)},
  // Superficie de contorno [d,y] extruida entre s0 y s1; lado cambia la normal.
  tira(s0,s1,perfil,c,m='muro',lado=1,ex){
   for(let i=1;i<perfil.length;i++){
    const [a,b]=perfil[i-1],[e,f]=perfil[i],l=hypot(e-a,f-b)||1
    M.cara([[s0,b,a],[s1,b,a],[s1,f,e],[s0,f,e]],[0,(e-a)/l*lado,-(f-b)/l*lado],Array.isArray(c)?c[i-1]:c,m,ex)
   }
  },
  // Media caña vertical que sobresale hacia el público.
  tiraV(s,d,r,a,b,c,k=4){for(let i=0;i<k;i++){const p=i/k*PI,q=(i+1)/k*PI,m=(p+q)/2,f=.38;M.cara([[s-r*cos(p),a,d-r*f*sin(p)],[s-r*cos(q),a,d-r*f*sin(q)],[s-r*cos(q),b,d-r*f*sin(q)],[s-r*cos(p),b,d-r*f*sin(p)]],[-cos(m),0,-sin(m)],c)}},
  // Cuerpo de revolución: perfil [radio,altura] de abajo hacia arriba.
  torno(s,d,y,perfil,c,k=8,tapa=true,giro=0){
   for(let i=1;i<perfil.length;i++){
    const [r,a]=perfil[i-1],[R,b]=perfil[i],l=hypot(R-r,b-a)||1,col=Array.isArray(c)?c[i-1]:c
    for(let j=0;j<k;j++){
     const p=giro+j/k*2*PI,q=giro+(j+1)/k*2*PI,m=(p+q)/2,e=(b-a)/l,n=[cos(m)*e,-(R-r)/l,sin(m)*e]
     const A=[s+r*cos(p),y+a,d+r*sin(p)],B=[s+r*cos(q),y+a,d+r*sin(q)],C=[s+R*cos(q),y+b,d+R*sin(q)],D=[s+R*cos(p),y+b,d+R*sin(p)]
     M.cara(R<.002?[A,B,C]:r<.002?[A,C,D]:[A,B,C,D],n,col)
    }
   }
   const [r,b]=perfil.at(-1)
   if(tapa&&r>.002)M.disco(s,y+b,d,r,Array.isArray(c)?c.at(-1):c,k,giro)
  },
  cil(s,d,r,a,b,c,k=8,r1=r,tapa=true){M.torno(s,d,0,[[r,a],[r1,b]],c,k,tapa)},
  disco(s,y,d,r,c,k=8,giro=0,ny=1){
   const q=[];for(let j=0;j<k;j++)q.push([s+r*cos(giro+j/k*2*PI),y,d+r*sin(giro+j/k*2*PI)])
   for(let j=2;j<k;j++)M.cara([q[0],q[j-1],q[j]],[0,ny,0],c)
  },
  barra(A,B,r,c,k=5){o.barra(E(...A),E(...B),r,c,k)},
  // Impreso del atlas mirando al público, inclinado si dd no es cero.
  impreso(s0,s1,a,b,d,uv,tono=0xffffff,dd=0,atras=false){
   const h=(der>0)!==atras,x=h?s0:s1,z=h?s1:s0,l=hypot(b-a,dd)||1,g=atras?-1:1
   M.cara([[x,a,d],[z,a,d],[z,b,d+dd],[x,b,d+dd]],[0,dd/l*g,-(b-a)/l*g],tono,'rotulo',{uv:[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]})
  },
  // Tira de mercancía repetida cada `modulo` metros a lo largo del estante.
  mercancia(s0,s1,a,b,d,uvs,modulo=1.6,tono=0xffffff,j=0){
   const n=max(1,ceil((s1-s0)/modulo-.25)),l=(s1-s0)/n
   for(let i=0;i<n;i++)M.impreso(s0+l*i,s0+l*(i+1),a,b,d,uvs[(i+j)%uvs.length],tono)
  },
  // Impreso de costado, para letreros en bandera: se lee desde los dos lados.
  bandera(s,d,y,r,uv,k=14){
   for(const l of [1,-1]){
    const q=[],w=[]
    for(let j=0;j<k;j++){const a=j/k*2*PI,x=cos(a),z=sin(a);q.push([s+l*.045,y+z*r,d+x*r]);w.push((uv[0]+uv[2])/2+(uv[2]-uv[0])/2*x*l*der,(uv[1]+uv[3])/2+(uv[3]-uv[1])/2*z)}
    for(let j=2;j<k;j++)M.cara([q[0],q[j-1],q[j]],[l,0,0],0xffffff,'rotulo',{uv:[w[0],w[1],w[2*j-2],w[2*j-1],w[2*j],w[2*j+1]]})
   }
  },
  vidrio(s0,s1,a,b,d,alfa=.08,c=0xdfeceb){M.placa(s0,s1,a,b,d,c,'tabique',{alfa})}
 }
 return M
}
// Marco girado: s a lo largo de a y d hacia la espalda del mueble.
export const suelto=(o,u,v,a,y)=>marco(o,u,v,[cos(a),sin(a)],[sin(a),-cos(a)],y)
// Marco de un local de la planta.
export const deLocal=(o,[u0,v0,u1,v1,,cara],y)=>cara==='n'?marco(o,u0,v0,[1,0],[0,1],y):cara==='s'?marco(o,u0,v1,[1,0],[0,-1],y):marco(o,u1,v0,[0,1],[-1,0],y)
